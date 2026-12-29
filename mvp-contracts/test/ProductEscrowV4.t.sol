// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ProductCatalog as C} from "../contracts/ProductCatalog.sol";
import {ProductFunding as F} from "../contracts/ProductFunding.sol";
import {ProductEscrowV4 as E} from "../contracts/ProductEscrowV4.sol";

interface EscrowV4Vm {
    function prank(address) external;
    function warp(uint256) external;
    function addr(uint256) external returns (address);
    function sign(uint256, bytes32) external returns (uint8, bytes32, bytes32);
    function expectRevert(bytes4) external;
    function expectRevert() external;
    function etch(address, bytes calldata) external;
    function expectEmit(bool, bool, bool, bool, address) external;
}

contract EscrowV4TestAsset is ERC20 {
    bool public rejectTransfer;
    bool public chargeFee;
    address private callbackTarget;
    bytes private callbackPayload;
    bool public callbackAttempted;
    bool public callbackSucceeded;
    bytes4 public callbackError;
    constructor() ERC20("Local lifecycle asset", "LOCAL") {}
    function mint(address to, uint256 amount) external { _mint(to, amount); }
    function rejectForTest() external { rejectTransfer = true; }
    function acceptForTest() external { rejectTransfer = false; }
    function enableFeeForTest() external { chargeFee = true; }
    function setCallbackForTest(address target, bytes calldata payload) external {
        callbackTarget = target; callbackPayload = payload;
    }
    function transfer(address to, uint256 amount) public override returns (bool) {
        if (rejectTransfer) return false;
        if (callbackTarget != address(0)) {
            callbackAttempted = true;
            (bool succeeded, bytes memory result) = callbackTarget.call(callbackPayload);
            callbackSucceeded = succeeded;
            if (result.length >= 4) callbackError = bytes4(result);
        }
        if (chargeFee && amount != 0) {
            _burn(msg.sender, 1);
            return super.transfer(to, amount - 1);
        }
        return super.transfer(to, amount);
    }
}

contract ProductEscrowV4Test {
    EscrowV4Vm constant vm = EscrowV4Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
    uint256 constant SYNTHETIC_VERIFIER = 0xbecafe;
    address constant PLATFORM = address(0x300);
    address constant OWNER = address(0x101);
    address constant OWNER2 = address(0x102);
    address constant DONOR = address(0x200);
    address constant ALICE = address(0x401);
    address constant BOB = address(0x402);
    bytes32 constant STORE = keccak256("escrow-store");
    bytes32 constant STORE2 = keccak256("escrow-store-two");
    bytes32 constant MEAL = keccak256("escrow-meal");
    uint256 constant PRICE = 7_000_000;
    // 11:00 Asia/Shanghai.
    uint256 constant START = 20_000 days + 3 hours;
    EscrowV4TestAsset token;
    E escrow;
    address verifier;
    bytes32 batch;

    function setUp() public {
        vm.warp(START);
        verifier = vm.addr(SYNTHETIC_VERIFIER);
        token = new EscrowV4TestAsset();
        escrow = new E(token, PLATFORM, verifier, 7200);
        token.mint(DONOR, 1e24);
        vm.prank(DONOR); token.approve(address(escrow), type(uint256).max);
        _store(OWNER, STORE, PRICE, 30);
        _store(OWNER2, STORE2, PRICE * 2, 30);
        batch = _fund(STORE, 1, 25, PRICE);
    }

    function _terms(uint256 price) private pure returns (C.TermsInput memory) {
        return C.TermsInput(price, keccak256("food"), keccak256("photo"), 2, 660, 840, 1020, 1260);
    }
    function _store(address owner, bytes32 store, uint256 price, uint256 quantity) private {
        vm.prank(owner); escrow.registerStore(bytes32(uint256(1)), store);
        vm.prank(owner); escrow.publish(bytes32(uint256(2)), store, MEAL, 0, _terms(price), quantity, START + 1 days);
    }
    function _fund(bytes32 store, uint256 id, uint256 quantity, uint256 price) private returns (bytes32) {
        F.FundingRequest memory request = F.FundingRequest(bytes32(id), store, MEAL, 1,
            escrow.getTerms(store, MEAL, 1).termsHash, quantity, quantity * price, START + 1 days);
        vm.prank(DONOR); return escrow.fund(request);
    }
    function _claim(uint256 requestId, bytes32 target, uint256 index, uint256 generation, address recipient)
        private returns (bytes32)
    {
        vm.prank(PLATFORM); return escrow.claim(bytes32(requestId), target, index, generation, recipient);
    }
    function _permit(bytes32 voucherId, address owner) private view returns (E.RedemptionPermit memory permit) {
        E.Voucher memory voucher = escrow.getVoucher(voucherId);
        uint256 deadline = block.timestamp + 120;
        if (deadline > voucher.expiresAt) deadline = voucher.expiresAt;
        return E.RedemptionPermit(voucherId, voucher.generation, owner, block.timestamp, deadline);
    }
    function _sign(E.RedemptionPermit memory permit) private returns (bytes memory) {
        (uint8 v, bytes32 r, bytes32 s) = vm.sign(SYNTHETIC_VERIFIER, escrow.redemptionDigest(permit));
        return abi.encodePacked(r, s, v);
    }
    function _redeem(bytes32 voucherId, address owner, uint256 requestId) private {
        E.RedemptionPermit memory permit = _permit(voucherId, owner);
        bytes memory signature = _sign(permit);
        vm.prank(owner); escrow.redeem(bytes32(requestId), voucherId, permit.generation, permit, signature);
    }
    function _settle(bytes32 voucherId, address owner, uint256 requestId) private {
        uint256 generation = escrow.getVoucher(voucherId).generation;
        vm.prank(owner); escrow.settle(bytes32(requestId), voucherId, generation);
    }
    function _conserved() private view {
        E.Accounting memory a = escrow.accounting();
        require(a.fundedQuantity == a.availableQuantity + a.claimedQuantity + a.handedOverQuantity + a.settledQuantity + a.refundPendingQuantity + a.refundedQuantity, "quantity");
        require(a.fundedAmount == a.availableAmount + a.claimedAmount + a.handedOverAmount + a.settledAmount + a.refundPendingAmount + a.refundedAmount, "amount");
        require(a.liability == a.availableAmount + a.claimedAmount + a.handedOverAmount + a.refundPendingAmount, "liability");
        require(token.balanceOf(address(escrow)) == a.liability, "asset conservation");
    }

    function _refund(uint256 id, uint256 first, uint256 count) private returns(uint256) {
        uint256[] memory indices = new uint256[](count);
        for(uint256 i; i<count; ++i) indices[i]=first+i;
        vm.prank(PLATFORM); return escrow.refundUnused(bytes32(id), batch, indices);
    }

    function testClaimCheckedAtInclusionAndReplaysKeepOriginalVoucher() public {
        vm.warp(START + 3 hours - 1); // 13:59:59
        bytes32 original = _claim(1, batch, 0, 1, ALICE);
        vm.warp(START + 3 hours); // 14:00, lunch has closed
        require(_claim(1, batch, 0, 1, ALICE) == original);
        vm.expectRevert(E.ClaimWindowUnavailable.selector);
        _claim(2, batch, 1, 1, BOB);
        require(escrow.nextEligibleAt(BOB) == 0);
        require(!escrow.getRequest(PLATFORM, bytes32(uint256(2))).exists);
        E.Unit memory unit = escrow.getUnit(batch, 1);
        require(unit.status == E.Status.Available && unit.generation == 0 && unit.voucherId == 0);
        require(escrow.getBatchAccounting(batch).claimedQuantity == 1);
        _conserved();
    }

    function testClaimNeedsPositiveOverlapAndRedemptionStillNeedsOpenService() public {
        vm.warp(START + 4 hours); // 15:00, expiry would coincide with 17:00 opening
        vm.expectRevert(E.ClaimWindowUnavailable.selector);
        _claim(1, batch, 0, 1, ALICE);
        vm.warp(START + 4 hours + 1);
        bytes32 id = _claim(1, batch, 0, 1, ALICE);
        require(escrow.nextEligibleAt(ALICE) == START + 6 hours + 1);
        E.RedemptionPermit memory permit = _permit(id, OWNER);
        bytes memory signature = _sign(permit);
        vm.prank(OWNER); vm.expectRevert(E.OutsideServiceWindow.selector);
        escrow.redeem(bytes32(uint256(50)), id, 1, permit, signature);
        vm.warp(START + 6 hours);
        _redeem(id, OWNER, 50);
        _conserved();
    }

    function testNextDayWindowUsesFundedVersion() public {
        C.TermsInput memory terms = C.TermsInput(PRICE, keccak256("food"), keccak256("photo"), 1, 0, 60, 0, 0);
        vm.prank(OWNER); escrow.publish(bytes32(uint256(3)), STORE, MEAL, 1, terms, 1, START + 1 days);
        F.FundingRequest memory request = F.FundingRequest(bytes32(uint256(2)), STORE, MEAL, 2,
            escrow.getTerms(STORE, MEAL, 2).termsHash, 1, PRICE, START + 1 days);
        vm.prank(DONOR); bytes32 midnightBatch = escrow.fund(request);
        vm.warp(START + 11 hours); // 22:00, opening tomorrow exactly two hours away
        vm.expectRevert(E.ClaimWindowUnavailable.selector);
        _claim(1, midnightBatch, 0, 1, ALICE);
        vm.warp(START + 11 hours + 1);
        vm.expectRevert(E.ClaimWindowUnavailable.selector);
        _claim(1, batch, 0, 1, ALICE);
        bytes32 id = _claim(1, midnightBatch, 0, 1, ALICE);
        vm.warp(START + 13 hours);
        _redeem(id, OWNER, 50);
        _conserved();
    }

    function testLongPolicyStillRequiresPickupWithinTwoHours() public {
        escrow = new E(token, PLATFORM, verifier, 72 hours);
        vm.prank(DONOR); token.approve(address(escrow), type(uint256).max);
        _store(OWNER, STORE, PRICE, 1);
        bytes32 funded = _fund(STORE, 1, 1, PRICE);
        vm.warp(START + 3 hours);
        vm.expectRevert(E.ClaimWindowUnavailable.selector);
        _claim(1, funded, 0, 1, ALICE);
        vm.warp(START + 6 hours);
        bytes32 id = _claim(1, funded, 0, 1, ALICE);
        require(escrow.getVoucher(id).expiresAt == START + 78 hours);
        require(escrow.nextEligibleAt(ALICE) == START + 78 hours);
    }

    function testDeadlineAndDifferentFundingTimes() public {
        vm.warp(START+1 hours); bytes32 second=_fund(STORE,2,1,PRICE);
        require(escrow.refundAvailableAt(second)==START+1 hours+180 days);
        vm.warp(START+180 days-1); require(_refund(10,0,25)==0); _conserved();
        vm.warp(START+180 days); require(_refund(11,0,25)==25*PRICE);
        require(!escrow.canRefundUnit(second,0)); _conserved();
    }
    function testValidVoucherSurvivesDeadlineAndCanBeDelivered() public {
        vm.warp(START+180 days-1); bytes32 v=_claim(1,batch,0,1,ALICE);
        vm.warp(START+180 days); require(_refund(10,0,25)==24*PRICE);
        require(escrow.getVoucher(v).status==E.Status.Claimed);
        vm.prank(PLATFORM); vm.expectRevert(E.FundingRefundDue.selector);
        escrow.claim(bytes32(uint256(2)),batch,1,1,BOB);
        _redeem(v,OWNER,50); vm.warp(block.timestamp+179);
        vm.prank(PLATFORM); vm.expectRevert(E.SettlementTooEarly.selector); escrow.settle(bytes32(uint256(51)),v,1);
        vm.warp(block.timestamp+1); _settle(v,PLATFORM,52);
        require(token.balanceOf(OWNER)==PRICE); require(_refund(12,0,25)==0); _conserved();
    }
    function testExpiredVoucherRefundAndNoReallocation() public {
        vm.warp(START+180 days-1); bytes32 v=_claim(1,batch,0,1,ALICE);
        vm.warp(START+180 days+7198); require(_refund(10,0,25)==24*PRICE);
        vm.warp(START+180 days+7199); require(_refund(11,0,25)==PRICE);
        require(escrow.getVoucher(v).status==E.Status.Expired);
        require(escrow.getUnit(batch,0).status==E.Status.Cancelled);
        vm.prank(PLATFORM); vm.expectRevert(E.FundingRefundDue.selector);
        escrow.claim(bytes32(uint256(2)),batch,0,2,BOB); _conserved();
    }
    function testClosureAfterPartialAgedRefundConserves() public {
        vm.warp(START+180 days-1); bytes32 v=_claim(1,batch,0,1,ALICE);
        vm.warp(START+180 days); require(_refund(10,0,25)==24*PRICE);
        vm.prank(OWNER); escrow.closeStore(bytes32(uint256(60)),STORE);
        require(escrow.getVoucher(v).status==E.Status.Cancelled && escrow.nextEligibleAt(ALICE)==0);
        require(_refund(11,0,25)==PRICE); _conserved();
    }
    function testDifferentCallersCannotRefundTwiceOrRedirect() public {
        vm.warp(START+180 days); uint256 before=token.balanceOf(DONOR);
        require(_refund(10,0,25)==25*PRICE); require(_refund(10,0,25)==25*PRICE);
        uint256[] memory indices=new uint256[](1); indices[0]=0;
        vm.prank(BOB); require(escrow.refundUnused(bytes32(uint256(99)),batch,indices)==0);
        require(token.balanceOf(DONOR)==before+25*PRICE && token.balanceOf(BOB)==0); _conserved();
    }
    function testTransferFailureRollsBackUnitAndRequest() public {
        vm.warp(START+180 days); token.rejectForTest();
        vm.expectRevert(); this.refundExternal();
        require(escrow.canRefundUnit(batch,0));
        require(!escrow.getRequest(PLATFORM,bytes32(uint256(10))).exists); _conserved();
        token.acceptForTest(); require(_refund(10,0,25)==25*PRICE); _conserved();
    }
    function refundExternal() external { _refund(10,0,25); }
    function testDuplicateAndOversizePagesReject() public {
        vm.warp(START+180 days); uint256[] memory indices=new uint256[](2);
        vm.expectRevert(E.InvalidRefundPage.selector); escrow.refundUnused(bytes32(uint256(10)),batch,indices);
        indices=new uint256[](51);
        vm.expectRevert(E.InvalidRefundPage.selector); escrow.refundUnused(bytes32(uint256(11)),batch,indices); _conserved();
    }
}
