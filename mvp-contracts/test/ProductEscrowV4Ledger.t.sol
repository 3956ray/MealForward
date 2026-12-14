// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {AcceptanceTestAsset} from "./AcceptanceTestAsset.sol";
import {ProductCatalog as C} from "../contracts/ProductCatalog.sol";
import {ProductFunding as F} from "../contracts/ProductFunding.sol";
import {ProductEscrowV4 as E} from "../contracts/ProductEscrowV4.sol";

interface LedgerClock {
    function addr(uint256) external returns (address);
    function sign(uint256, bytes32) external returns (uint8, bytes32, bytes32);
    function warp(uint256) external;
    function prank(address) external;
    function getBlockTimestamp() external view returns (uint256);
}

// A single synthetic donor funds two stores, with different prices, using normal requests.
contract LedgerDonor {
    LedgerClock private constant vm = LedgerClock(address(uint160(uint256(keccak256("hevm cheat code")))));
    E private immutable escrow;
    bytes32[] private batches;
    uint256 private cursor;
    uint256 private next;
    uint256 public deposits;
    uint256 public returnsPaid;

    constructor(E e, AcceptanceTestAsset asset) {
        escrow = e;
        asset.approve(address(e), type(uint256).max);
    }

    function step(bool second, uint8 quantity, bool mature) external {
        bytes32 shop = bytes32(uint256(second ? 2 : 1));
        uint256 count = 1 + uint256(quantity) % 8;
        uint256 amount = count * (second ? 11 : 7) * 1e6;
        bytes32 terms = escrow.getTerms(shop, shop, 1).termsHash;
        batches.push(
            escrow.fund(F.FundingRequest(bytes32(++next), shop, shop, 1, terms, count, amount, type(uint256).max))
        );
        deposits += amount;
        if (mature) {
            bytes32 batch = batches[cursor++];
            F.Batch memory b = escrow.getBatch(batch);
            uint256 due = b.fundedAt + 180 days;
            if (due > vm.getBlockTimestamp()) vm.warp(due);
            uint256[] memory indices = new uint256[](b.quantity);
            for (uint256 i; i < b.quantity; ++i) {
                indices[i] = i;
            }
            uint256 paid = escrow.refundUnused(bytes32(++next), batch, indices);
            require(paid == b.amount, "whole matured batch");
            returnsPaid += b.amount;
        }
    }
}

contract ProductEscrowV4LedgerTest {
    LedgerClock private constant vm = LedgerClock(address(uint160(uint256(keccak256("hevm cheat code")))));
    uint256 constant SYNTHETIC_SIGNER = 0x1214;
    uint256 constant START = 20000 days;
    uint256 constant INITIAL = 1e24;
    bytes32 constant A = bytes32(uint256(1));
    bytes32 constant B = bytes32(uint256(2));
    address constant OWNER_A = address(0x1111);
    address constant OWNER_B = address(0x2222);
    address constant USER = address(0x3333);
    AcceptanceTestAsset asset;
    E escrow;
    LedgerDonor donor;

    function setUp() public {
        vm.warp(START);
        asset = new AcceptanceTestAsset();
        escrow = new E(asset, address(this), vm.addr(SYNTHETIC_SIGNER), 259200);
        _open(A, OWNER_A, 7e6);
        _open(B, OWNER_B, 11e6);
        donor = new LedgerDonor(escrow, asset);
        asset.mint(address(donor), INITIAL);
        asset.mint(address(this), INITIAL);
        asset.approve(address(escrow), INITIAL);
    }

    function _open(bytes32 shop, address owner, uint256 price) private {
        C.TermsInput memory terms = C.TermsInput(price, A, B, 1, 0, 1440, 0, 0);
        vm.prank(owner);
        escrow.registerStore(A, shop);
        vm.prank(owner);
        escrow.publish(B, shop, shop, 0, terms, 1e12, type(uint256).max);
    }

    function _fund(bytes32 shop, uint256 id, uint256 quantity) private returns (bytes32) {
        bytes32 terms = escrow.getTerms(shop, shop, 1).termsHash;
        return escrow.fund(
            F.FundingRequest(
                bytes32(id), shop, shop, 1, terms, quantity, quantity * (shop == A ? 7e6 : 11e6), START + 2 days
            )
        );
    }

    function _refund(bytes32 batch, uint256 id, uint256 first, uint256 n) private returns (uint256) {
        uint256[] memory indices = new uint256[](n);
        for (uint256 i; i < n; ++i) {
            indices[i] = first + i;
        }
        return escrow.refundUnused(bytes32(id), batch, indices);
    }

    function _check(E.Accounting memory a) private pure {
        require(
            a.fundedQuantity
                == a.availableQuantity + a.claimedQuantity + a.handedOverQuantity + a.settledQuantity
                    + a.refundPendingQuantity + a.refundedQuantity,
            "portions"
        );
        require(a.fundedAmount == a.liability + a.refundedAmount + a.settledAmount, "ledger");
        require(
            a.liability == a.availableAmount + a.claimedAmount + a.handedOverAmount + a.refundPendingAmount, "unpaid"
        );
    }

    function _reconcile() private view {
        E.Accounting memory a = escrow.getStoreAccounting(A);
        E.Accounting memory b = escrow.getStoreAccounting(B);
        E.Accounting memory all = escrow.accounting();
        _check(a);
        _check(b);
        _check(all);
        require(a.liability + b.liability == all.liability, "store totals");
        require(a.fundedQuantity + b.fundedQuantity == all.fundedQuantity, "store counts");
        require(a.refundedAmount + b.refundedAmount == all.refundedAmount, "store refunds");
        require(asset.balanceOf(address(escrow)) == all.liability, "escrow balance");
    }

    function testFuzzTwoStoresDifferentDeadlines(uint16 secondsApart, uint8 x, uint8 y) public {
        uint256 gap = uint256(secondsApart) + 1;
        uint256 a = 1 + uint256(x) % 50;
        uint256 b = 1 + uint256(y) % 50;
        bytes32 early = _fund(A, 1, a);
        vm.warp(START + gap);
        bytes32 later = _fund(B, 2, b);
        vm.warp(START + 180 days);
        require(_refund(early, 3, 0, a) == a * 7e6);
        require(!escrow.canRefundUnit(later, 0));
        require(escrow.liability() == b * 11e6);
        _reconcile();
        vm.warp(START + gap + 180 days);
        require(_refund(later, 4, 0, b) == b * 11e6);
        require(asset.balanceOf(address(this)) == INITIAL);
        _reconcile();
    }

    function testFuzzRefundPages(uint8 split, uint8 rest) public {
        uint256 first = 1 + uint256(split) % 50;
        uint256 last = 1 + uint256(rest) % 50;
        bytes32 batch = _fund(A, 1, first + last);
        vm.warp(START + 180 days);
        require(_refund(batch, 2, 0, first) == first * 7e6);
        require(escrow.getBatchAccounting(batch).refundedQuantity == first);
        _reconcile();
        require(_refund(batch, 3, first, last) == last * 7e6);
        require(escrow.getBatchAccounting(batch).refundedAmount == (first + last) * 7e6);
        require(escrow.liability() == 0);
        _reconcile();
    }

    function testFuzzActiveVoucherExpiry(uint16 lead, uint8 rawIndex) public {
        uint256 index = uint256(rawIndex) % 5;
        bytes32 batch = _fund(A, 1, 5);
        uint256 claimedAt = START + 180 days - uint256(lead) - 1;
        vm.warp(claimedAt);
        bytes32 coupon = escrow.claim(B, batch, index, 1, USER);
        uint256 expiry = claimedAt + 72 hours;
        require(escrow.getVoucher(coupon).expiresAt == expiry);
        vm.warp(START + 180 days);
        require(_refund(batch, 3, 0, 5) == 28e6);
        require(escrow.getBatchAccounting(batch).claimedQuantity == 1);
        _reconcile();
        vm.warp(expiry);
        require(_refund(batch, 4, index, 1) == 7e6);
        require(escrow.getVoucher(coupon).status == E.Status.Expired);
        _reconcile();
    }

    function testClosureReleasesClaimAndPreservesSecondStore() public {
        bytes32 first = _fund(A, 1, 2);
        bytes32 second = _fund(B, 2, 1);
        bytes32 old = escrow.claim(bytes32(uint256(3)), first, 0, 1, USER);
        vm.prank(OWNER_A);
        escrow.closeStore(bytes32(uint256(4)), A);
        require(escrow.getVoucher(old).status == E.Status.Cancelled && escrow.nextEligibleAt(USER) == 0);
        require(escrow.getBatchAccounting(first).refundPendingAmount == 14e6);
        _reconcile();
        escrow.claim(bytes32(uint256(5)), second, 0, 1, USER);
        require(_refund(first, 6, 0, 2) == 14e6);
        require(escrow.getStoreAccounting(B).claimedAmount == 11e6);
        require(escrow.liability() == 11e6);
        _reconcile();
    }

    function testExpiryReturnsPortionToOriginalBatch() public {
        bytes32 batch = _fund(B, 1, 1);
        bytes32 first = escrow.claim(B, batch, 0, 1, USER);
        vm.warp(START + 72 hours);
        escrow.expire(first);
        require(escrow.getStoreAccounting(B).availableQuantity == 1);
        bytes32 again = escrow.claim(bytes32(uint256(3)), batch, 0, 2, USER);
        require(again != first && escrow.getVoucher(again).generation == 2);
        require(escrow.getBatchAccounting(batch).claimedAmount == 11e6);
        _reconcile();
    }

    function testFuzzHandoverAndSettlement(uint16 pickupDelay, uint16 workerDelay, bool close) public {
        bytes32 batch = _fund(A, 1, 2);
        bytes32 coupon = escrow.claim(B, batch, 0, 1, USER);
        uint256 nowAt = START + pickupDelay;
        vm.warp(nowAt);
        E.RedemptionPermit memory permit = E.RedemptionPermit(coupon, 1, OWNER_A, nowAt, nowAt + 120);
        (uint8 v, bytes32 r, bytes32 s) = vm.sign(SYNTHETIC_SIGNER, escrow.redemptionDigest(permit));
        vm.prank(OWNER_A);
        escrow.redeem(bytes32(uint256(3)), coupon, 1, permit, abi.encodePacked(r, s, v));
        require(escrow.getVoucher(coupon).settlementAvailableAt == nowAt + 180);
        require(asset.balanceOf(OWNER_A) == 0);
        if (close) {
            vm.prank(OWNER_A);
            escrow.closeStore(bytes32(uint256(4)), A);
            require(_refund(batch, 5, 0, 2) == 7e6);
        }
        _reconcile();
        vm.warp(nowAt + 180 + workerDelay);
        escrow.settle(bytes32(uint256(6)), coupon, 1);
        require(escrow.getBatchAccounting(batch).settledAmount == 7e6);
        require(asset.balanceOf(OWNER_A) == 7e6);
        require(escrow.liability() == (close ? 0 : 7e6));
        _reconcile();
    }

    function targetContracts() public view returns (address[] memory targets) {
        targets = new address[](1);
        targets[0] = address(donor);
    }

    /// forge-config: default.invariant.runs = 64
    /// forge-config: default.invariant.depth = 32
    /// forge-config: default.invariant.fail-on-revert = true
    function invariant_twoStoreBalances() public view {
        _reconcile();
        require(escrow.liability() == donor.deposits() - donor.returnsPaid());
        require(asset.balanceOf(address(donor)) + escrow.liability() == INITIAL);
    }
}
