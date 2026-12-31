// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {SafetyFixture, SafetyVm} from "./ProductEscrowV4Safety.t.sol";
import {ProductEscrowV4 as E} from "../contracts/ProductEscrowV4.sol";

/// @dev Independent six-unit model. Local counters determine the next transition.
/// A stale voucher requires explicit expiry. The settlement caller never owns the store.
contract LifecycleDriver {
    SafetyVm private constant vm = SafetyVm(address(uint160(uint256(keccak256("hevm cheat code")))));
    enum Phase {
        Pool,
        Reserved,
        Delivered,
        Paid,
        Refunded
    }

    struct Portion {
        Phase phase;
        uint256 generation;
        uint256 due;
        bytes32 voucher;
    }

    E private immutable escrow;
    address private immutable owner;
    address private immutable platform;
    bytes32 private immutable batch;
    uint256 private immutable verifier;
    Portion[6] private units;
    uint256 private count;
    bool public closed;

    constructor(E target, bytes32 id, uint256 key) {
        escrow = target;
        batch = id;
        platform = target.claimAuthority();
        owner = target.batchReceiver(id);
        verifier = key;
    }

    function _reserve(Portion storage p, uint256 index, uint256 nowAt) private {
        address recipient = address(uint160(0x8000 + count));
        ++p.generation;
        vm.prank(platform);
        p.voucher = escrow.claim(bytes32(count), batch, index, p.generation, recipient);
        p.phase = Phase.Reserved;
        p.due = nowAt + 2 hours;
        require(escrow.nextEligibleAt(recipient) == p.due);
    }

    function _deliver(Portion storage p, uint256 nowAt) private {
        uint256 deadline = nowAt + 120 < p.due ? nowAt + 120 : p.due;
        E.RedemptionPermit memory permit = E.RedemptionPermit(p.voucher, p.generation, owner, nowAt, deadline);
        (uint8 v, bytes32 r, bytes32 s) = vm.sign(verifier, escrow.redemptionDigest(permit));
        vm.prank(owner);
        escrow.redeem(bytes32(count), p.voucher, p.generation, permit, abi.encodePacked(r, s, v));
        p.phase = Phase.Delivered;
        p.due = nowAt + 180;
    }

    function step(uint8 rawIndex, uint16 secondsLater, uint8 choice) external {
        // Forced time only in the disposable Foundry EVM. Exercise both sides of 2h expiry.
        uint256 nowAt = vm.getBlockTimestamp() + secondsLater % 2401;
        vm.warp(nowAt);
        uint256 index = rawIndex % units.length;
        Portion storage p = units[index];
        ++count;
        if (!closed && count >= 10 && choice % 8 == 0) {
            vm.prank(owner);
            escrow.closeStore(bytes32(count), bytes32("store"));
            closed = true;
        } else if (p.phase == Phase.Delivered && nowAt >= p.due) {
            escrow.settle(bytes32(count), p.voucher, p.generation);
            p.phase = Phase.Paid;
        } else if (closed && (p.phase == Phase.Pool || p.phase == Phase.Reserved)) {
            uint256[] memory item = new uint256[](1);
            item[0] = index;
            require(escrow.refundUnused(bytes32(count), batch, item) == 7e6);
            p.phase = Phase.Refunded;
        } else if (p.phase == Phase.Pool) {
            _reserve(p, index, nowAt);
        } else if (p.phase == Phase.Reserved && nowAt >= p.due) {
            escrow.expire(p.voucher);
            p.phase = Phase.Pool;
        } else if (p.phase == Phase.Reserved) {
            _deliver(p, nowAt);
        }
    }

    function reconcile() external view returns (uint256[6] memory totals) {
        for (uint256 i; i < units.length; ++i) {
            Portion storage p = units[i];
            E.Unit memory actual = escrow.getUnit(batch, i);
            bool pending = closed && (p.phase == Phase.Pool || p.phase == Phase.Reserved);
            E.Status expected;
            if (pending || p.phase == Phase.Refunded) expected = E.Status.Cancelled;
            else if (p.phase == Phase.Pool) expected = E.Status.Available;
            else if (p.phase == Phase.Reserved) expected = E.Status.Claimed;
            else if (p.phase == Phase.Delivered) expected = E.Status.HandedOver;
            else expected = E.Status.Settled;
            require(actual.status == expected && actual.generation == p.generation, "unit state");
            require(escrow.canRefundUnit(batch, i) == pending, "refund eligibility");
            if (p.phase == Phase.Delivered || p.phase == Phase.Paid) {
                require(escrow.getVoucher(p.voucher).settlementAvailableAt == p.due, "timer");
            }
            ++totals[pending ? 5 : uint256(p.phase)];
        }
    }
}

contract ProductEscrowV4LifecycleTest is SafetyFixture {
    LifecycleDriver private driver;
    bytes32 private batch;

    function setUp() public override {
        super.setUp();
        batch = _fund(6);
        driver = new LifecycleDriver(escrow, batch, VERIFIER);
    }

    function targetContracts() public view returns (address[] memory targets) {
        targets = new address[](1);
        targets[0] = address(driver);
    }

    /// forge-config: default.invariant.runs = 128
    /// forge-config: default.invariant.depth = 32
    /// forge-config: default.invariant.fail-on-revert = true
    function invariant_unitModelMatchesEveryBalance() public view {
        uint256[6] memory q = driver.reconcile();
        E.Accounting memory all = escrow.accounting();
        E.BatchAccounting memory b = escrow.getBatchAccounting(batch);
        require(keccak256(abi.encode(all)) == keccak256(abi.encode(escrow.getStoreAccounting(STORE))));
        require(all.fundedQuantity == 6 && all.fundedAmount == 6 * PRICE);
        require(all.availableQuantity == q[0] && all.availableAmount == q[0] * PRICE);
        require(all.claimedQuantity == q[1] && b.claimedQuantity == q[1] && b.claimedAmount == q[1] * PRICE);
        require(all.handedOverQuantity == q[2] && b.handedOverQuantity == q[2] && b.handedOverAmount == q[2] * PRICE);
        require(all.settledQuantity == q[3] && b.settledQuantity == q[3] && b.settledAmount == q[3] * PRICE);
        require(all.refundedQuantity == q[4] && b.refundedQuantity == q[4] && b.refundedAmount == q[4] * PRICE);
        require(
            all.refundPendingQuantity == q[5] && b.refundPendingQuantity == q[5]
                && b.refundPendingAmount == q[5] * PRICE
        );
        require(all.claimedAmount == b.claimedAmount && all.handedOverAmount == b.handedOverAmount);
        require(all.settledAmount == b.settledAmount && all.refundedAmount == b.refundedAmount);
        require(all.refundPendingAmount == b.refundPendingAmount);
        require(all.liability == (6 - q[3] - q[4]) * PRICE && all.liability == escrow.liability());
        require(escrow.availableQuantity(STORE, MEAL, 1) == (driver.closed() ? 0 : 26));
        require(asset.balanceOf(address(driver)) == 0 && asset.balanceOf(ISSUER) == 0);
        require(asset.balanceOf(OWNER) == q[3] * PRICE && asset.balanceOf(PAYER) == (94 + q[4]) * PRICE);
        require(asset.balanceOf(address(escrow)) == all.liability);
    }
}
