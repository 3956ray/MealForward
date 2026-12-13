import {createHash} from 'node:crypto';
import {laneAvailable,reservePacket,updatePacket,platformPending} from './platform-outbox.mjs';
import {validateRefundPacket} from './refund-wire.mjs';
const copy=structuredClone,check=(v,m)=>{if(!v)throw Error(m);};
export const refundKey=(t,b,i)=>`${t.chainId}:${t.escrow.toLowerCase()}:${b.toLowerCase()}:${i}`;
/** One unit per packet bounds gas. Persistent scan cursors revisit valid vouchers after expiry. */
export function makeAutoRefund({store,chain,clock=()=>Math.floor(Date.now()/1000)}){
 const target=chain.target,enabled=target.automaticRefund===true;
 async function scan(){if(!enabled)return;const page=await chain.refundScanPage();check(page?.verified&&page.finalized,'REFUND_SCAN_UNVERIFIED');
  await store.transact(s=>{s.autoRefunds||={};if(page.cursor)s.refundScanCursor=page.cursor;for(const u of page.units){if(!u.eligible)continue;const key=refundKey(target,u.batchId,u.unitIndex);if(s.autoRefunds[key])continue;s.autoRefunds[key]={id:createHash('sha256').update(key).digest('hex'),key,batchId:u.batchId,unitIndex:u.unitIndex,receiver:u.receiver,amount:u.amount,state:'QUEUED',createdAt:clock(),availableAt:u.availableAt,updatedAt:clock()};}});
 }
 async function reconcile(key){const t=(await store.read()).autoRefunds?.[key];if(!t||!platformPending(t.state))return;const e=await chain.verifyAutoRefund(copy(t));if(!e?.verified||!e.finalized)return;
  check(e.batchId===t.batchId&&e.unitIndex===t.unitIndex&&e.txHash===t.txHash,'REFUND_EVIDENCE_MISMATCH');
  await store.transact(s=>{const current=s.autoRefunds[key];if(!platformPending(current.state)||current.txHash!==t.txHash)return;
   check(['CONFIRMED','REVERTED'].includes(e.outcome),'REFUND_EVIDENCE_MISMATCH');
   if(e.outcome==='CONFIRMED')check(e.receiver===current.receiver&&['0',current.amount].includes(e.amount),'REFUND_TRANSFER_MISMATCH');
   updatePacket(s,target,current,e.outcome);current.state=e.outcome;current.actualAmount=e.amount;delete current.packet;delete current.reason;current.updatedAt=clock();
  });
 }
 async function signNext(){if(!enabled)return null;return store.transact(async s=>{s.autoRefunds||={};if(!laneAvailable(s,target))return null;
  for(const t of Object.values(s.autoRefunds).filter(t=>['QUEUED','DELAYED','REVERTED'].includes(t.state)&&(!t.retryAt||t.retryAt<=clock())&&(t.attempts?.length||0)<3)){
   try{const e=await chain.refundUnitState(t);check(e?.verified&&e.finalized&&e.receiver===t.receiver&&e.amount===t.amount,'REFUND_EVIDENCE_MISMATCH');
    if(!e.eligible){t.state=e.terminal?'CANCELLED':'DELAYED';t.reason='REFUND_NO_LONGER_ELIGIBLE';t.retryAt=clock()+30;continue;}
    if(t.state==='REVERTED'){t.attempts||=[];t.attempts.push({hash:t.txHash,outcome:'REVERTED'});delete t.txHash;delete t.adapterBroadcastHash;}
    const packet=await chain.signAutoRefund(copy(t));check(packet?.verified,'REFUND_PACKET_UNVERIFIED');validateRefundPacket(t,target,packet);reservePacket(s,target,t,'refund',packet);t.packet=packet.raw;t.txHash=packet.hash.toLowerCase();t.state='SIGNED';delete t.reason;t.updatedAt=clock();return copy(t);
   }catch(e){t.state='DELAYED';t.reason=['PLATFORM_BALANCE_LOW','REFUND_GAS_BUDGET_EXCEEDED'].includes(e.message)?e.message:'REFUND_CHECK_UNAVAILABLE';t.retryAt=clock()+30;t.updatedAt=clock();}
  }return null;
 });}
 async function dispatch(key){const p=await store.transact(s=>{const t=s.autoRefunds?.[key];check(t?.state==='SIGNED','REFUND_ALREADY_ATTEMPTED');t.state='SEND_UNKNOWN';updatePacket(s,target,t,t.state);return {raw:t.packet,hash:t.txHash};});try{check((await chain.broadcastAutoRefund(p.raw)).toLowerCase()===p.hash,'REFUND_HASH_MISMATCH');}catch{/* original packet/hash retained; never allocate a replacement nonce on uncertainty */}}
 return {scan,reconcile,signNext,dispatch,async tick(){if(!enabled)return;for(const t of Object.values((await store.read()).autoRefunds||{})){try{if(t.state==='SIGNED')await dispatch(t.key);else await reconcile(t.key);}catch{}}try{await scan();}catch{/* recovery remains possible during scan outages */}const signed=await signNext();if(signed)try{await dispatch(signed.key);}catch{/* another worker may already own dispatch */}}};
}
