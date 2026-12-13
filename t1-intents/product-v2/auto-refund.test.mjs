import test from 'node:test';
import assert from 'node:assert/strict';
import {Wallet,keccak256} from 'ethers';
import {makeAutoRefund,refundKey} from './auto-refund.mjs';
import {refundData} from './refund-wire.mjs';
import {laneAvailable} from './platform-outbox.mjs';
const platform=Wallet.createRandom();
function fixture(){
 let state={},tail=Promise.resolve(),now=100,receipt=null,sends=0,nonce=0;
 const target={chainId:31337,escrow:'0x'+'ab'.repeat(20),claimAuthority:platform.address.toLowerCase(),contractVersion:4,automaticRefund:true,maxFeePerGas:'100',maxTransactionFee:'100000000'};
 const unit={batchId:'0x'+'cd'.repeat(32),unitIndex:'0',receiver:'0x'+'ef'.repeat(20),amount:'7000000',availableAt:1,eligible:true};
 const store={read:async()=>structuredClone(state),transact(fn){const r=tail.then(async()=>{const next=structuredClone(state),out=await fn(next);state=next;return out;});tail=r.catch(()=>{});return r;}};
 const chain={target,refundScanPage:async()=>({verified:true,finalized:true,units:[unit]}),refundUnitState:async()=>({verified:true,finalized:true,...unit}),signAutoRefund:async op=>{const raw=await platform.signTransaction({chainId:31337,to:target.escrow,nonce:nonce++,gasPrice:1,gasLimit:100000,value:0,data:refundData(op)});return {verified:true,raw,hash:keccak256(raw)};},broadcastAutoRefund:async raw=>{sends++;return keccak256(raw);},verifyAutoRefund:async op=>receipt?{verified:true,finalized:true,txHash:op.txHash,batchId:op.batchId,unitIndex:op.unitIndex,receiver:op.receiver,amount:op.amount,...receipt}:{verified:false}};
 const worker=makeAutoRefund({store,chain,clock:()=>now}),key=refundKey(target,unit.batchId,'0');return {store,chain,worker,key,target,unit,sends:()=>sends,setReceipt:r=>receipt=r,advance:()=>now+=31};
}
test('concurrent workers and restart keep one unknown packet and release only on final proof',async()=>{const f=fixture(),other=makeAutoRefund({store:f.store,chain:f.chain});await Promise.all([f.worker.tick(),other.tick()]);assert.equal(f.sends(),1);await other.tick();assert.equal(f.sends(),1);assert.equal(laneAvailable(await f.store.read(),f.target),false);f.setReceipt({outcome:'CONFIRMED'});await other.tick();assert.equal(laneAvailable(await f.store.read(),f.target),true);assert.equal((await f.store.read()).autoRefunds[f.key].actualAmount,f.unit.amount);});
test('lost broadcast response cannot release lane or create a new nonce',async()=>{const f=fixture();let calls=0;f.chain.broadcastAutoRefund=async()=>{calls++;throw Error('lost');};await f.worker.tick();await f.worker.tick();assert.equal(calls,1);assert.equal((await f.store.read()).autoRefunds[f.key].state,'SEND_UNKNOWN');assert.equal(laneAvailable(await f.store.read(),f.target),false);});
test('wrong payer/finality/amount evidence never marks paid',async()=>{for(const invalid of [{receiver:'0x'+'11'.repeat(20)},{finalized:false},{amount:'1'}]){const f=fixture();await f.worker.tick();f.setReceipt({outcome:'CONFIRMED',...invalid});await f.worker.tick();assert.equal((await f.store.read()).autoRefunds[f.key].state,'SEND_UNKNOWN');}});
test('balance and budget checks defer without signing or sending',async()=>{for(const error of ['PLATFORM_BALANCE_LOW','REFUND_GAS_BUDGET_EXCEEDED']){const f=fixture();f.chain.signAutoRefund=async()=>{throw Error(error);};await f.worker.tick();const op=(await f.store.read()).autoRefunds[f.key];assert.equal(op.state,'DELAYED');assert.equal(op.reason,error);assert.equal(f.sends(),0);assert.equal(laneAvailable(await f.store.read(),f.target),true);}});
test('claim or settlement nonce lane prevents refund signing',async()=>{const f=fixture();await f.store.transact(s=>{s.autoSettlements={old:{state:'SIGNED'}};});await f.worker.tick();assert.equal(f.sends(),0);});
test('final reverted transaction may retry but unknown never does',async()=>{const f=fixture();await f.worker.tick();f.setReceipt({outcome:'REVERTED'});await f.worker.tick();assert.equal(f.sends(),2);assert.equal((await f.store.read()).autoRefunds[f.key].attempts.length,1);});
test('legacy targets do not scan, sign or submit refunds',async()=>{const f=fixture();f.chain.target={...f.target,automaticRefund:false};await makeAutoRefund({store:f.store,chain:f.chain}).tick();assert.equal(f.sends(),0);assert.deepEqual(await f.store.read(),{});});
test('zero-amount successful race is not reported as a paid refund',async()=>{const f=fixture();await f.worker.tick();f.setReceipt({outcome:'CONFIRMED',amount:'0'});await f.worker.tick();assert.equal((await f.store.read()).autoRefunds[f.key].actualAmount,'0');assert.equal(f.sends(),1);});

test('temporarily ineligible evidence delays rather than loses the original task',async()=>{
 const f=fixture();f.chain.refundUnitState=async()=>({verified:true,finalized:true,...f.unit,eligible:false,terminal:false});await f.worker.tick();assert.equal((await f.store.read()).autoRefunds[f.key].state,'DELAYED');assert.equal(f.sends(),0);
});
