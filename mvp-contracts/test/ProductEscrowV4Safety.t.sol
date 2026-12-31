// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20FlashMint} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20FlashMint.sol";
import {IERC3156FlashBorrower} from "@openzeppelin/contracts/interfaces/IERC3156FlashBorrower.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ProductCatalog as C} from "../contracts/ProductCatalog.sol";
import {ProductFunding as F} from "../contracts/ProductFunding.sol";
import {ProductEscrowV4 as E} from "../contracts/ProductEscrowV4.sol";

interface SafetyVm {
    function addr(uint256) external returns (address);
    function sign(uint256, bytes32) external returns (uint8, bytes32, bytes32);
    function warp(uint256) external;
    function getChainId() external view returns (uint256);
    function getBlockTimestamp() external view returns (uint256);
    function prank(address) external;
    function expectRevert(bytes4) external;
    function expectRevert(bytes calldata) external;
    function chainId(uint256) external;
}

/// @dev Test-only six-decimal token. Each nonstandard mode changes exactly one side of a transfer.
contract SafetyAsset is ERC20FlashMint {
    enum Mode {
        Exact,
        Reject,
        ShortCredit,
        ExtraDebit
    }
    Mode public mode;

    constructor() ERC20("Test only", "LOCAL") {}

    function decimals() public pure override returns (uint8) {
        return 6;
    }

    function mint(address to, uint256 value) external {
        _mint(to, value);
    }

    function simulateLoss(address account) external {
        _burn(account, 1);
    }

    function setMode(Mode next) external {
        mode = next;
    }

    function transfer(address to, uint256 value) public override returns (bool) {
        if (mode == Mode.Reject) return false;
        return super.transfer(to, value);
    }

    function transferFrom(address from, address to, uint256 value) public override returns (bool) {
        if (mode == Mode.Reject) return false;
        return super.transferFrom(from, to, value);
    }

    function _update(address from, address to, uint256 value) internal override {
        if (from != address(0) && to != address(0) && value != 0) {
            if (mode == Mode.ShortCredit) {
                super._update(from, address(0), 1);
                --value;
            }
            if (mode == Mode.ExtraDebit) super._update(from, address(0), 1);
        }
        super._update(from, to, value);
    }
}

abstract contract SafetyFixture {
    SafetyVm internal constant vm = SafetyVm(address(uint160(uint256(keccak256("hevm cheat code")))));
    uint256 internal constant PRICE = 7e6;
    uint256 internal constant START = 20000 days;
    uint256 internal constant VERIFIER = 711;
    address internal constant OWNER = address(0xabc1);
    address internal constant ISSUER = address(0xabc2);
    address internal constant PAYER = address(0xabc3);
    address internal constant USER = address(0xabc4);
    bytes32 internal constant STORE = bytes32("store");
    bytes32 internal constant MEAL = bytes32("meal");
    SafetyAsset internal asset;
    E internal escrow;
    bytes32 internal terms;

    function setUp() public virtual {
        vm.warp(START);
        asset = new SafetyAsset();
        escrow = new E(asset, ISSUER, vm.addr(VERIFIER), 2 hours);
        vm.prank(OWNER);
        escrow.registerStore(bytes32("register"), STORE);
        C.TermsInput memory menu = C.TermsInput(PRICE, MEAL, STORE, 1, 0, 1440, 0, 0);
        vm.prank(OWNER);
        escrow.publish(bytes32("publish"), STORE, MEAL, 0, menu, 32, START + 1 days);
        terms = escrow.getTerms(STORE, MEAL, 1).termsHash;
        asset.mint(PAYER, 100 * PRICE);
        vm.prank(PAYER);
        asset.approve(address(escrow), 32 * PRICE);
    }

    function _order(uint256 n) internal view returns (F.FundingRequest memory) {
        return F.FundingRequest(bytes32("support"), STORE, MEAL, 1, terms, n, n * PRICE, START + 1 days);
    }

    function _fund(uint256 n) internal returns (bytes32) {
        F.FundingRequest memory order = _order(n);
        vm.prank(PAYER);
        return escrow.fund(order);
    }

    function _claim(bytes32 batch) internal returns (bytes32) {
        vm.prank(ISSUER);
        return escrow.claim(bytes32("claim"), batch, 0, 1, USER);
    }

    function _permit(bytes32 voucher, uint256 verifier)
        internal
        returns (E.RedemptionPermit memory permit, bytes memory signature)
    {
        permit = E.RedemptionPermit(voucher, 1, OWNER, START, START + 120);
        (uint8 v, bytes32 r, bytes32 s) = vm.sign(verifier, escrow.redemptionDigest(permit));
        signature = abi.encodePacked(r, s, v);
    }

    function _deliver(bytes32 voucher) internal {
        (E.RedemptionPermit memory permit, bytes memory sig) = _permit(voucher, VERIFIER);
        vm.prank(OWNER);
        escrow.redeem(bytes32("handover"), voucher, 1, permit, sig);
    }

    function _secondUnit() internal pure returns (uint256[] memory units) {
        units = new uint256[](1);
        units[0] = 1;
    }
}

contract ProductEscrowV4SafetyTest is SafetyFixture, IERC3156FlashBorrower {
    function _expectTransferError(SafetyAsset.Mode mode) internal {
        if (mode == SafetyAsset.Mode.Reject) {
            vm.expectRevert(abi.encodeWithSelector(SafeERC20.SafeERC20FailedOperation.selector, address(asset)));
        } else {
            vm.expectRevert(F.InexactTransfer.selector);
        }
    }

    function testDeploymentRejectsMissingAssetAuthoritiesAndInvalidDuration() public {
        address signer = vm.addr(VERIFIER);
        vm.expectRevert(C.InvalidAsset.selector);
        new E(SafetyAsset(address(0)), ISSUER, signer, 2 hours);
        vm.expectRevert(C.InvalidAsset.selector);
        new E(SafetyAsset(PAYER), ISSUER, signer, 2 hours);
        vm.expectRevert(E.InvalidPolicy.selector);
        new E(asset, address(0), signer, 2 hours);
        vm.expectRevert(E.InvalidPolicy.selector);
        new E(asset, ISSUER, address(0), 2 hours);
        vm.expectRevert(E.InvalidPolicy.selector);
        new E(asset, ISSUER, signer, 2 hours - 1);
        vm.expectRevert(E.InvalidPolicy.selector);
        new E(asset, ISSUER, signer, 72 hours + 1);
        require(escrow.policySeconds() == 2 hours && escrow.contractVersion() == 4);
    }

    function testFuzzFundingRollbackAndExactRetry(uint8 raw, uint8 kind) public {
        uint256 n = 1 + raw % 32;
        SafetyAsset.Mode mode = SafetyAsset.Mode(1 + kind % 3);
        asset.setMode(mode);
        F.FundingRequest memory request = _order(n);
        vm.prank(PAYER);
        _expectTransferError(mode);
        escrow.fund(request);
        require(asset.allowance(PAYER, address(escrow)) == 32 * PRICE);
        require(asset.balanceOf(PAYER) == 100 * PRICE && asset.balanceOf(address(escrow)) == 0);
        require(!escrow.getRequest(PAYER, request.requestId).exists);
        require(escrow.availableQuantity(STORE, MEAL, 1) == 32 && escrow.liability() == 0);
        asset.setMode(SafetyAsset.Mode.Exact);
        bytes32 batch = _fund(n);
        require(_fund(n) == batch && escrow.totalFundedQuantity() == n);
        require(escrow.availableQuantity(STORE, MEAL, 1) == 32 - n);
        require(asset.balanceOf(address(escrow)) == n * PRICE && escrow.liability() == n * PRICE);
        require(asset.allowance(PAYER, address(escrow)) == (32 - n) * PRICE);
    }

    function testFuzzPayoutRollbackAndExactRetry(bool refund, uint8 kind) public {
        bytes32 batch = _fund(2);
        bytes32 voucher = _claim(batch);
        _deliver(voucher);
        vm.warp(START + 180 days);
        bytes32 request = bytes32("payout");
        SafetyAsset.Mode mode = SafetyAsset.Mode(1 + kind % 3);
        asset.setMode(mode);
        uint256[] memory units = _secondUnit();
        _expectTransferError(mode);
        if (refund) escrow.refundUnused(request, batch, units);
        else escrow.settle(request, voucher, 1);
        require(!escrow.getRequest(address(this), request).exists);
        require(escrow.canRefundUnit(batch, 1) && !escrow.batchRefunded(batch));
        require(escrow.getVoucher(voucher).status == E.Status.HandedOver);
        require(escrow.liability() == 2 * PRICE && asset.balanceOf(address(escrow)) == 2 * PRICE);
        require(asset.balanceOf(OWNER) == 0 && asset.balanceOf(PAYER) == 98 * PRICE);
        asset.setMode(SafetyAsset.Mode.Exact);
        if (refund) {
            require(escrow.refundUnused(request, batch, units) == PRICE);
            escrow.settle(bytes32("other"), voucher, 1);
        } else {
            escrow.settle(request, voucher, 1);
            require(escrow.refundUnused(bytes32("other"), batch, units) == PRICE);
        }
        require(asset.balanceOf(OWNER) == PRICE && asset.balanceOf(PAYER) == 99 * PRICE);
        require(escrow.liability() == 0 && asset.balanceOf(address(escrow)) == 0);
        require(escrow.accounting().settledQuantity == 1 && escrow.accounting().refundedQuantity == 1);
    }

    function testInsolvencyStopsEveryMoneyMovement() public {
        bytes32 batch = _fund(2);
        bytes32 voucher = _claim(batch);
        _deliver(voucher);
        F.FundingRequest memory order = _order(1);
        order.requestId = bytes32("new deposit");
        asset.simulateLoss(address(escrow));
        vm.prank(PAYER);
        vm.expectRevert(F.Insolvent.selector);
        escrow.fund(order);
        vm.warp(START + 180 days);
        vm.expectRevert(F.Insolvent.selector);
        escrow.settle(bytes32("pay"), voucher, 1);
        vm.expectRevert(F.Insolvent.selector);
        escrow.refundUnused(bytes32("refund"), batch, _secondUnit());
        require(escrow.getVoucher(voucher).status == E.Status.HandedOver);
        require(escrow.canRefundUnit(batch, 1));
        require(escrow.liability() == 2 * PRICE && escrow.availableQuantity(STORE, MEAL, 1) == 30);
        require(asset.balanceOf(OWNER) == 0 && asset.balanceOf(PAYER) == 98 * PRICE);
    }

    function testOnlyIssuerAndOwnerWithFreshVerifierPermitCanHandover() public {
        bytes32 batch = _fund(2);
        vm.prank(USER);
        vm.expectRevert(E.UnauthorizedAuthority.selector);
        escrow.claim(bytes32("claim"), batch, 0, 1, USER);
        require(escrow.nextEligibleAt(USER) == 0);
        bytes32 voucher = _claim(batch);
        (E.RedemptionPermit memory permit, bytes memory sig) = _permit(voucher, VERIFIER);
        vm.prank(PAYER);
        vm.expectRevert(C.UnauthorizedOwner.selector);
        escrow.redeem(bytes32("handover"), voucher, 1, permit, sig);
        (, bytes memory wrongSigner) = _permit(voucher, VERIFIER + 1);
        vm.prank(OWNER);
        vm.expectRevert(E.InvalidPermit.selector);
        escrow.redeem(bytes32("handover"), voucher, 1, permit, wrongSigner);
        vm.warp(permit.deadline);
        vm.prank(OWNER);
        vm.expectRevert(E.InvalidPermit.selector);
        escrow.redeem(bytes32("handover"), voucher, 1, permit, sig);
        require(!escrow.getRequest(OWNER, bytes32("handover")).exists);
        require(escrow.getVoucher(voucher).status == E.Status.Claimed);
        require(escrow.getBatchAccounting(batch).claimedQuantity == 1);
    }

    function testFuzzPermitRejectsAnotherNetwork(uint32 other) public {
        bytes32 voucher = _claim(_fund(1));
        (E.RedemptionPermit memory permit, bytes memory sig) = _permit(voucher, VERIFIER);
        uint256 original = vm.getChainId();
        vm.chainId(original + uint256(other) + 1);
        vm.prank(OWNER);
        vm.expectRevert(E.InvalidPermit.selector);
        escrow.redeem(bytes32("handover"), voucher, 1, permit, sig);
        require(escrow.getVoucher(voucher).status == E.Status.Claimed);
        vm.chainId(original);
        vm.prank(OWNER);
        escrow.redeem(bytes32("handover"), voucher, 1, permit, sig);
        require(escrow.getVoucher(voucher).status == E.Status.HandedOver);
    }

    /// @dev A synthetic ERC-3156 zero-fee round trip has no role in pricing, votes or eligibility.
    function testFuzzTemporaryTokenBalanceDoesNotGrantCredit(uint128 raw, uint96 extra) public {
        bytes32 batch = _fund(2);
        asset.mint(address(escrow), extra);
        uint256 supply = asset.totalSupply();
        require(asset.flashLoan(this, address(asset), uint256(raw) + 1, abi.encode(batch)));
        require(asset.totalSupply() == supply && asset.balanceOf(address(this)) == 0);
        require(asset.allowance(address(this), address(asset)) == 0);
        require(escrow.liability() == 2 * PRICE && escrow.totalFundedAmount() == 2 * PRICE);
        bytes32 voucher = _claim(batch);
        _deliver(voucher);
        vm.warp(START + 180 days);
        escrow.settle(bytes32("pay"), voucher, 1);
        require(escrow.refundUnused(bytes32("refund"), batch, _secondUnit()) == PRICE);
        require(asset.balanceOf(OWNER) == PRICE && asset.balanceOf(PAYER) == 99 * PRICE);
        require(escrow.liability() == 0 && asset.balanceOf(address(escrow)) == extra);
    }

    function onFlashLoan(address initiator, address token, uint256 amount, uint256 fee, bytes calldata data)
        external
        returns (bytes32)
    {
        require(msg.sender == address(asset) && initiator == address(this) && token == msg.sender && fee == 0);
        require(asset.balanceOf(address(this)) == amount);
        bytes32 batch = abi.decode(data, (bytes32));
        require(escrow.getBatch(batch).unitPrice == PRICE && escrow.batchReceiver(batch) == OWNER);
        require(escrow.getOffer(STORE, MEAL, 1).funded == 2 && !escrow.canRefundUnit(batch, 1));
        require(escrow.liability() == 2 * PRICE && escrow.nextEligibleAt(USER) == 0);
        vm.expectRevert(E.UnauthorizedAuthority.selector);
        escrow.claim(bytes32("claim"), batch, 0, 1, USER);
        require(asset.approve(address(asset), amount));
        return keccak256("ERC3156FlashBorrower.onFlashLoan");
    }
}
