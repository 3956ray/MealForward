import test from 'node:test';
import assert from 'node:assert/strict';
import {Wallet,keccak256} from 'ethers';
import {makeClaimService} from './claims.mjs';
import {claimWindowBlock,selectClaimBatch} from './claim-window.mjs';
import {claimCalldata} from './claim-wire.mjs';
import {emptyState} from './service.mjs';
const A='0x'+'a'.repeat(40),B='0x'+'b'.repeat(40),OWNER='0x'+'d'.repeat(40),BATCH='0x'+'1'.repeat(64),TERMS='0x'+'2'.repeat(64);
// Fresh synthetic signing identity; no network and never a user's wallet/key.
const platform=Wallet.createRandom();
function fixture(policySeconds=7200) {
  let state=emptyState(),queue=Promise.resolve(),now=Date.parse('2026-10-30T12:00:00+08:00')/1000,seq=0,sends=0;
  const store={read:async()=>structuredClone(state),transact(fn){const run=queue.then(async()=>{const next=structuredClone(state),result=await fn(next);state=next;return structuredClone(result);});queue=run.catch(()=>{});return run;}};
  const candidate={verified:true,storeId:'kitchen',mealId:'meal',name:'Original meal',batchId:BATCH,unitIndex:'0',expectedGeneration:1,version:1,windows:[[660,840]],termsHash:TERMS};
  const target={chainId:31337,escrow:'0x'+'e'.repeat(40),claimAuthority:platform.address,maxFeePerGas:'1000000000',maxTransactionFee:'1000000000000000'};
  const chain={target,claimEnabled:true,
    claimCandidate:async(storeId,mealId)=>({...candidate,storeId,mealId}),
    eligibility:async()=>({verified:true,policySeconds,nextEligibleAt:0}),
    signClaim:async intent=>{const raw=await platform.signTransaction({chainId:31337,to:target.escrow,nonce:0,value:0,gasLimit:1000000,gasPrice:1,data:claimCalldata(intent)});return {verified:true,raw,hash:keccak256(raw)};},
    broadcastClaim:async raw=>{sends++;return keccak256(raw);},
    verifyClaim:async()=>({verified:false}),
    voucherState:async v=>({verified:true,voucherId:v.id,state:'ISSUED',recipient:v.wallet,generation:v.generation}),
  };
  const service=makeClaimService({store,chain,policySeconds,pepper:'synthetic-test-pepper-no-real-secret-000',clock:()=>now,newId:()=>`claim-${++seq}`});
  const review=(w=A,storeId='kitchen')=>service.review(w,{storeId,mealId:'meal',requestId:`review-${++seq}`});
  const confirm=(w,r)=>service.confirm(w,{reviewId:r.id,requestId:`confirm-${++seq}`});
  async function finish(w=A){const intent=await confirm(w,await review(w));await service.signNext();await service.dispatch(intent.id);
    chain.verifyClaim=async i=>({verified:true,txHash:i.txHash,finalized:true,outcome:'CONFIRMED',recipient:i.wallet,batchId:i.batchId,unitIndex:i.unitIndex,termsHash:i.termsHash,generation:i.expectedGeneration,claimedAt:now,expiresAt:now+policySeconds,voucherId:`voucher-${i.id}`});
    const result=await service.reconcile(w,intent.id);return {intent:result,voucher:await service.voucher(w,result.voucherId)};
  }
  return {service,store,chain,candidate,target,review,confirm,finish,now:()=>now,tick:s=>now+=s,sends:()=>sends};
}
const rejects=(fn,code)=>assert.rejects(fn,e=>e.code===code);
test('only two exact policies are supported; a funded meal opening within two hours may be claimed',async()=>{
  for(const seconds of [7200,259200]){
    const f=fixture(seconds);f.candidate.windows=[[780,840]];
    const review=await f.review();assert.equal(review.lifetimeSeconds,seconds);assert.equal((await f.confirm(A,review)).state,'QUEUED');
  }
  assert.throws(()=>fixture(3600),e=>e.code==='INVALID_CLAIM_POLICY');
});
test('cross-store same-wallet claim and same funded unit cannot be reserved twice',async()=>{
  const f=fixture(),r1=await f.review(),r2=await f.review(A,'second'),r3=await f.review(B);
  await f.confirm(A,r1);await rejects(()=>f.confirm(A,r2),'CLAIM_PENDING');await rejects(()=>f.confirm(B,r3),'UNIT_RESERVED');
});
test('lost confirm response recovers by original request; wrong wallet cannot read it',async()=>{
  const f=fixture(),r=await f.review(),body={reviewId:r.id,requestId:'original'};
  const first=await f.service.confirm(A,body);assert.deepEqual(await f.service.confirm(A,body),first);
  assert.equal((await f.service.byRequest(A,'original')).id,first.id);await rejects(()=>f.service.byRequest(B,'original'),'CLAIM_NOT_FOUND');
  assert.equal(f.sends(),0);
});
test('platform signs and broadcasts once; unknown retains the original hash and never resends',async()=>{
  const f=fixture(),i=await f.confirm(A,await f.review());await f.service.signNext();
  const dto=await f.service.get(A,i.id);assert.equal(dto.packet,undefined);assert.equal(dto.raw,undefined);
  f.chain.broadcastClaim=async()=>{throw Error('response lost');};
  await f.service.dispatch(i.id);await rejects(()=>f.service.dispatch(i.id),'CLAIM_ALREADY_ATTEMPTED');
  assert.equal((await f.service.reconcile(A,i.id)).state,'SEND_UNKNOWN');
  f.tick(7201);await rejects(()=>f.review(),'CLAIM_PENDING');
  assert.equal(await f.service.signNext(),null);
});
test('raw platform packet is verified against original receiver and calldata before outbox acceptance',async()=>{
  const f=fixture(),i=await f.confirm(A,await f.review());
  f.chain.signClaim=async intent=>{const raw=await platform.signTransaction({chainId:31337,to:f.target.escrow,nonce:0,gasLimit:1000000,gasPrice:1,data:claimCalldata({...intent,wallet:B})});return {verified:true,raw,hash:keccak256(raw)};};
  await rejects(()=>f.service.signNext(),'CLAIM_PACKET_UNVERIFIED');assert.equal((await f.service.get(A,i.id)).state,'QUEUED');
});
test('successful claim freezes original terms, enforces global cooldown and binds saved link to wallet',async()=>{
  const f=fixture();f.candidate.windows=[[660,900]];const {voucher}=await f.finish();
  assert.equal(voucher.expiresAt-voucher.claimedAt,7200);assert.equal(f.sends(),1);
  assert.equal((await f.service.vouchers(A)).items.length,1);assert.equal((await f.service.vouchers(B)).items.length,0);
  await rejects(()=>f.service.voucher(B,voucher.id),'VOUCHER_NOT_FOUND');
  const review=await f.review(A,'other-store');await rejects(()=>f.confirm(A,review),'CLAIM_COOLDOWN');
  f.tick(7200);assert.equal((await f.service.voucher(A,voucher.id)).state,'EXPIRED');
  f.candidate.expectedGeneration=2;
  assert.equal((await f.confirm(A,await f.review())).state,'QUEUED');
});
test('platform signing requires explicit fee and transaction budgets',async()=>{
  const f=fixture();await f.confirm(A,await f.review());f.target.maxTransactionFee='999999';
  await rejects(()=>f.service.signNext(),'CLAIM_PACKET_UNVERIFIED');assert.equal(f.sends(),0);
  delete f.target.maxFeePerGas;await rejects(()=>f.service.signNext(),'CLAIM_PACKET_UNVERIFIED');assert.equal(f.sends(),0);
});
test('definitive claim revert does not consume cooldown and original confirmation stays failed',async()=>{
  const f=fixture(),r=await f.review(),body={reviewId:r.id,requestId:'failed-original'},i=await f.service.confirm(A,body);
  await f.service.signNext();await f.service.dispatch(i.id);
  f.chain.verifyClaim=async c=>({verified:true,txHash:c.txHash,finalized:true,outcome:'REVERTED'});
  assert.equal((await f.service.reconcile(A,i.id)).state,'REVERTED');assert.equal((await f.service.confirm(A,body)).state,'REVERTED');
  assert.equal((await f.confirm(A,await f.review())).state,'QUEUED');
});
test('short display is wallet-bound, hash-only, <=120 sec and limited by original window/expiry',async()=>{
  const f=fixture(),{voucher}=await f.finish();
  const first=await f.service.display(A,voucher.id);assert.match(first.code,/^\d{6}$/);assert.equal(first.expiresAt-f.now(),120);
  const before=(await f.store.read()).displays[voucher.id];assert.equal(before.code,undefined);assert.match(before.hash,/^[0-9a-f]{64}$/);
  await f.service.display(A,voucher.id);assert.equal((await f.store.read()).displays[voucher.id].generation,2);
  await rejects(()=>f.service.display(B,voucher.id),'VOUCHER_NOT_FOUND');
  f.tick(7190);assert.equal((await f.service.display(A,voucher.id)).expiresAt-f.now(),10);
  f.tick(10);await rejects(()=>f.service.display(A,voucher.id),'VOUCHER_EXPIRED');
});
test('outside original service time or changed chain state cannot issue a display',async()=>{
  const f=fixture();f.candidate.windows=[[720,721]];const {voucher}=await f.finish();f.tick(60);
  await rejects(()=>f.service.display(A,voucher.id),'OUTSIDE_SERVICE_WINDOW');
  f.chain.voucherState=async()=>({verified:true,state:'HANDED_OVER',recipient:A,generation:1});
  await rejects(()=>f.service.display(A,voucher.id),'VOUCHER_UNAVAILABLE');
});

test('local confirmed voucher defeats a stale candidate and only the next expired generation can queue',async()=>{
  const f=fixture();f.candidate.windows=[[660,900]];await f.finish(A);
  const held=await f.review(B);await rejects(()=>f.confirm(B,held),'UNIT_RESERVED');
  f.tick(7200);const stale=await f.review(B);await rejects(()=>f.confirm(B,stale),'UNIT_GENERATION_CHANGED');
  f.candidate.expectedGeneration=2;
  const next=await f.review(B);assert.equal((await f.confirm(B,next)).state,'QUEUED');
});
test('handed-over units remain unavailable after nominal expiry and malformed terms never reach a queue',async()=>{
  const f=fixture();f.candidate.windows=[[660,900]];const done=await f.finish(A);f.tick(7200);f.candidate.expectedGeneration=2;
  await f.store.transact(s=>{s.vouchers[done.voucher.id].state='HANDED_OVER';});
  const r=await f.review(B);await rejects(()=>f.confirm(B,r),'UNIT_RESERVED');
  f.candidate.termsHash='broken';await rejects(()=>f.review(B),'CANDIDATE_UNVERIFIED');
});

const splitDay=[[660,840],[1020,1200]];
test('14:00 cannot use a voucher by 16:00; 15:00:01 is the first valid claim for 17:00',async()=>{
  for(const seconds of [7200,259200]){
    const f=fixture(seconds);f.candidate.windows=splitDay;
    f.tick(7200);
    const nextClaimAt=f.now()+3601,nextPickupAt=f.now()+10800;
    for(const delay of [0,3600]){
      const before=await f.store.read();
      f.tick(delay);
      await assert.rejects(f.review(),{code:'CLAIM_WINDOW_UNAVAILABLE',status:409,nextClaimAt,nextPickupAt});
      assert.deepEqual(await f.store.read(),before);
      assert.equal(await f.service.signNext(),null);
      assert.equal(f.sends(),0);
    }
    f.tick(1);
    const {voucher}=await f.finish();
    assert.equal(voucher.claimedAt,nextClaimAt);
    assert.equal(voucher.expiresAt,nextClaimAt+seconds);
    await rejects(()=>f.service.display(A,voucher.id),'OUTSIDE_SERVICE_WINDOW');
    f.tick(nextPickupAt-f.now());
    assert.equal((await f.service.display(A,voucher.id)).expiresAt,Math.min(nextPickupAt+120,voucher.expiresAt));
  }
});
test('review just before close does not reserve a unit if confirmed at close; same wallet can claim elsewhere',async()=>{
  const f=fixture();f.candidate.windows=splitDay;f.tick(7199);
  const review=await f.review();f.tick(1);
  const before=await f.store.read();
  await assert.rejects(f.confirm(A,review),{code:'CLAIM_WINDOW_UNAVAILABLE',nextClaimAt:f.now()+3601});
  assert.deepEqual(await f.store.read(),before);
  f.candidate.windows=[[840,900]];f.candidate.batchId='0x'+'3'.repeat(64);
  assert.equal((await f.finish()).intent.state,'CONFIRMED');
});
test('stale queue and delayed signer both release eligibility without reserving a nonce',async()=>{
  for(const mode of ['busy','signing']){
    const f=fixture();f.candidate.windows=splitDay;f.tick(7199);
    const intent=await f.confirm(A,await f.review());
    let signs=0;const sign=f.chain.signClaim;
    f.chain.signClaim=async c=>{signs++;f.tick(1);return sign(c);};
    if(mode==='busy'){
      f.tick(1);
      await f.store.transact(s=>{s.autoSettlements={other:{state:'SIGNED'}};});
    }
    const result=await f.service.signNext();
    assert.equal(signs,mode==='busy'?0:1);
    assert.equal(result.state,'REJECTED');assert.equal(result.error,'CLAIM_WINDOW_UNAVAILABLE');
    assert.equal(result.nextClaimAt,f.now()+3601);
    assert.equal(result.nextPickupAt,f.now()+10800);
    assert.deepEqual(await f.service.byRequest(A,intent.requestId),result);
    assert.equal((await f.store.read()).platformOutbox,undefined);
    await rejects(()=>f.service.dispatch(intent.id),'CLAIM_ALREADY_ATTEMPTED');
    assert.equal(f.sends(),0);
    f.candidate.windows=[[840,900]];
    assert.equal((await f.confirm(A,await f.review())).state,'QUEUED');
  }
});
test('mined after close: preserve the reverted hash, release eligibility and show the next time',async()=>{
  const f=fixture();f.candidate.windows=splitDay;f.tick(7199);
  const intent=await f.confirm(A,await f.review());
  const signed=await f.service.signNext();await f.service.dispatch(intent.id);f.tick(1);
  f.chain.verifyClaim=async c=>({verified:true,finalized:true,txHash:c.txHash,outcome:'REVERTED',blockTime:f.now()});
  const result=await f.service.reconcile(A,intent.id);
  assert.equal(result.state,'REVERTED');assert.equal(result.txHash,signed.txHash);
  assert.equal(result.nextClaimAt,f.now()+3601);
  assert.equal((await f.service.vouchers(A)).items.length,0);
  assert.equal(f.sends(),1);
  f.candidate.windows=[[840,900]];
  assert.equal((await f.confirm(A,await f.review())).state,'QUEUED');
});
test('UTC+8 midnight, closing and rollover use exclusive expiry and inclusive opening',()=>{
  const day=Date.parse('2026-12-29T00:00:00+08:00')/1000;
  assert.equal(claimWindowBlock([[1380,1440]],day+86399),null);
  assert.equal(claimWindowBlock([[0,60]],day+79200).nextClaimAt,day+79201);
  assert.equal(claimWindowBlock([[0,60]],day+79201),null);
  assert.equal(claimWindowBlock([[0,60]],day+86400),null);
  assert.equal(claimWindowBlock(splitDay,day+20*3600).nextClaimAt,day+86400+9*3600+1);
});
test('choose first usable funded version, or earliest next time across versions',()=>{
  const batch=(start,claimable=1n)=>({intent:{storeId:'s',mealId:'m'},meal:{windows:[[start,start+30]]},claimable});
  const select=(...entries)=>selectClaimBatch(entries,'s','m',fixture().now());
  const early=batch(960),late=batch(1020),soon=batch(825),open=batch(720);
  assert.equal(select(late,early,batch(720,0n)),early);
  assert.equal(select(late,soon,open),soon);
  assert.equal(select(batch(720,0n)),undefined);
});
