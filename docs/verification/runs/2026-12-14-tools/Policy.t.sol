// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

// Independent specification for synthetic, nonnegative ledger amounts and clocks.
// No deployment, external calls, token code or project contract imports.
contract Policy {
    uint256 constant WAIT = 180;
    uint256 constant AGE = 180 days;

    function check_timing(uint64 handover, uint64 funding) public pure {
        uint256 due = uint256(handover) + WAIT;
        uint256 refund = uint256(funding) + AGE;
        assert(uint256(handover) + 179 < due && uint256(handover) + 180 == due);
        assert(uint256(funding) + 15_551_999 < refund && uint256(funding) + 15_552_000 == refund);
    }

    function check_deadlines(uint64 first, uint64 laterBy, uint64 nowAt) public pure {
        uint256 earlier = uint256(first) + AGE;
        uint256 later = uint256(first) + laterBy + AGE;
        if (nowAt >= later) assert(nowAt >= earlier);
        if (laterBy > 0) assert(earlier < later);
    }

    function check_disposition(uint64 nowAt, uint64 fundedAt, uint64 expiry,
                               bool closed, bool issued, bool delivered, bool finalised) public pure {
        bool aged = nowAt >= uint256(fundedAt) + AGE;
        bool protectedCoupon = issued && nowAt < expiry;
        bool refundable = !finalised && !delivered && (closed || (aged && !protectedCoupon));
        bool awaitingPayment = delivered && !finalised;
        bool retained = !finalised && !delivered && !closed && (!aged || protectedCoupon);
        uint256 buckets = (refundable ? 1 : 0) + (awaitingPayment ? 1 : 0)
                        + (retained ? 1 : 0) + (finalised ? 1 : 0);
        assert(buckets == 1);
    }

    function check_partial_refund(uint64 unclaimed, uint64 protectedValue,
                                  uint64 delivered, uint64 otherBatch) public pure {
        uint256 deposits = uint256(unclaimed) + protectedValue + delivered + otherBatch;
        uint256 afterFirst = deposits - unclaimed;
        assert(afterFirst == uint256(protectedValue) + delivered + otherBatch);
        uint256 refundThenPay = afterFirst - protectedValue - delivered;
        uint256 payThenRefund = afterFirst - delivered - protectedValue;
        assert(refundThenPay == otherBatch && payThenRefund == otherBatch);
    }

    function check_two_stores(uint64 aFree, uint64 aClaimed, uint64 aHanded,
                              uint64 aPaid, uint64 aRefunded, uint64 bPending,
                              uint64 bHanded, uint64 bPaid, uint64 bRefunded) public pure {
        uint256 aFunded = uint256(aFree) + aClaimed + aHanded + aPaid + aRefunded;
        uint256 bFunded = uint256(bPending) + bHanded + bPaid + bRefunded;
        uint256 liability = aFunded + bFunded - aPaid - bPaid - aRefunded - bRefunded;
        uint256 aAfterClosureDue = aFunded - aHanded - aPaid - aRefunded;
        assert(aAfterClosureDue == uint256(aFree) + aClaimed);
        assert(liability == aAfterClosureDue + aHanded + bPending + bHanded);
    }
}
