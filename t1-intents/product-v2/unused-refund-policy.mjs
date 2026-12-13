/** V4 read-only policy. This is not signing permission or proof of a paid refund. */
export const UNUSED_REFUND_SECONDS=15_552_000;
const check=(ok,code)=>{if(!ok)throw Error(code);};
const time=v=>{check(Number.isSafeInteger(v)&&v>=0,'REFUND_INVALID_TIMESTAMP');return v;};
export function unusedRefundDeadline(fundedAt){return time(time(fundedAt)+UNUSED_REFUND_SECONDS);}
export function unusedRefundUnit({fundedAt,chainTime,status,expiresAt,closed=false,refunded=false}){
 const availableAt=unusedRefundDeadline(fundedAt);time(chainTime);
 check(typeof closed==='boolean'&&typeof refunded==='boolean','REFUND_INVALID_FLAGS');
 check(['AVAILABLE','ISSUED','EXPIRED','CANCELLED','HANDED_OVER','SETTLED'].includes(status),'REFUND_INVALID_STATE');
 if(refunded)return {state:'REFUNDED',eligible:false,availableAt};
 if(['HANDED_OVER','SETTLED'].includes(status))return {state:'FULFILLED',eligible:false,availableAt};
 if(closed)return {state:'DUE',eligible:true,availableAt};
 check(status!=='CANCELLED','REFUND_UNEXPLAINED_CANCELLATION');
 const effectiveAt=status==='ISSUED'?Math.max(availableAt,time(expiresAt)):availableAt;
 return {state:chainTime>=effectiveAt?'DUE':chainTime>=availableAt?'WAITING_VOUCHER_EXPIRY':'WAITING_DEADLINE',eligible:chainTime>=effectiveAt,availableAt,effectiveAt};
}
export function planUnusedRefundPage({target,evidence,units}){
 check(target?.contractVersion===4&&target.unusedRefundSeconds===UNUSED_REFUND_SECONDS,'REFUND_TARGET_UNSUPPORTED');
 check(evidence?.verified===true&&evidence.finalized===true,'REFUND_EVIDENCE_UNVERIFIED');
 check(evidence.chainId===target.chainId&&evidence.escrow?.toLowerCase()===target.escrow?.toLowerCase(),'REFUND_TARGET_MISMATCH');
 check(/^0x[0-9a-f]{64}$/i.test(evidence.batchId||'')&&/^0x[0-9a-f]{64}$/i.test(evidence.blockHash||''),'REFUND_EVIDENCE_INVALID');
 check(/^0x[0-9a-f]{40}$/i.test(evidence.payer||'')&&!/^0x0{40}$/i.test(evidence.payer),'REFUND_PAYER_INVALID');
 check(/^[1-9][0-9]*$/.test(evidence.unitPrice||'')&&/^[1-9][0-9]*$/.test(evidence.quantity||''),'REFUND_AMOUNT_INVALID');
 check(Array.isArray(units)&&units.length>0&&units.length<=50,'REFUND_PAGE_INVALID');
 let previous=-1n;const eligible=[],waiting=[];
 for(const unit of units){check(/^(0|[1-9][0-9]*)$/.test(unit.index||''),'REFUND_INDEX_INVALID');const index=BigInt(unit.index);check(index>previous&&index<BigInt(evidence.quantity),'REFUND_INDEX_INVALID');previous=index;
  const decision=unusedRefundUnit({fundedAt:evidence.fundedAt,chainTime:evidence.chainTime,status:unit.status,expiresAt:unit.expiresAt,closed:evidence.closed,refunded:unit.refunded});
  (decision.eligible?eligible:waiting).push({index:unit.index,...decision});
 }
 return {batchId:evidence.batchId,receiver:evidence.payer.toLowerCase(),availableAt:unusedRefundDeadline(evidence.fundedAt),indices:eligible.map(x=>x.index),amount:(BigInt(eligible.length)*BigInt(evidence.unitPrice)).toString(),waiting,blockHash:evidence.blockHash,state:eligible.length?'REFUND_DUE':'NOT_DUE'};
}
