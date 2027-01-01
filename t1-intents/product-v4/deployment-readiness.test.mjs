import {base as baseNetwork} from './base-sepolia.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {getAddress,Interface,keccak256,toBeHex,toQuantity} from 'ethers';
import {loadArtifact,reviewV4,verifyArtifact} from './deployment-readiness.mjs';
import monad from '../product-v2/monad-deployment.json' with {type:'json'};

const artifact=await loadArtifact();
const assetCode='0x60556000';
const local={
  profile:'local-acceptance',chainId:31337,policySeconds:7200,
  deployer:'0x'+'11'.repeat(20),asset:'0x'+'22'.repeat(20),
  claimAuthority:'0x'+'33'.repeat(20),redemptionAuthority:'0x'+'44'.repeat(20),
  assetCodeHash:keccak256(assetCode),maxFeePerGas:'30',maxDeploymentFee:'180000000'
};
const base={...local,asset:getAddress(baseNetwork.asset),profile:'base-sepolia',chainId:84532,l1FeeReserve:'100000',maxDeploymentFee:'180100000'};
const monadTarget={...local,profile:'monad-testnet',chainId:10143,
  ...Object.fromEntries(['deployer','asset','claimAuthority','redemptionAuthority','assetCodeHash'].map(k=>[k,monad[k]]))};
const run=(target=local,provider)=>reviewV4({target,artifact,provider});
function rpc(target=local,overrides={}){
  const calls=[];
  const defaults={
    eth_chainId:toQuantity(target.chainId),
    eth_getBlockByNumber:{hash:'0x'+'77'.repeat(32),number:'0x16'},
    eth_getCode:assetCode,eth_call:toBeHex(6,32),eth_getTransactionCount:'0x1',
    eth_estimateGas:toQuantity(5000000n),eth_gasPrice:'0x10',eth_getBalance:toQuantity(10n**18n)
  };
  return {calls,async send(method,args){
    calls.push({method,args});
    assert.ok(Object.hasOwn(defaults,method),'Unexpected RPC '+method);
    const result={...defaults,...overrides}[method];
    return typeof result==='function'?result(args):result;
  }};
}

test('command without a target checks only the pinned build and cannot approve it',()=>{
  const file=fileURLToPath(new URL('./deployment-readiness.mjs',import.meta.url));
  const plan=JSON.parse(execFileSync(process.execPath,[file],{encoding:'utf8'}));
  assert.equal(plan.status,'ARTIFACT_ONLY');
  assert.equal(plan.contract,'ProductEscrowV4');assert.equal(plan.approved,false);
  assert.equal(plan.version,4);assert.equal(plan.requiresHumanReview,true);
  assert.equal('chainId' in plan,false);
});

test('pin covers creation and runtime bytes, constructor type, order, names and full ABI',async()=>{
  for(const kind of ['bytecode','deployedBytecode']){
    const broken=structuredClone(artifact);
    broken[kind].object+='00';
    await assert.rejects(verifyArtifact(broken),/UNPINNED_V4/);
  }
  const mismatch=structuredClone(artifact);
  mismatch.abi.find(x=>x.type==='constructor').inputs.reverse();
  await assert.rejects(verifyArtifact(mismatch),/UNEXPECTED_V4_CONSTRUCTOR/);
  await assert.rejects(verifyArtifact({...artifact,abi:artifact.abi.filter(x=>x.name!=='claim')}),/UNPINNED_V4_ABI/);
});

test('all supported targets need explicit addresses and budgets, offline output is redacted and never approved',async()=>{
  await assert.rejects(reviewV4({artifact}),/TARGET_REQUIRED/);
  for(const target of [local,monadTarget,base]){
    const plan=await run(target);
    assert.equal(plan.status,'OFFLINE_ONLY');assert.equal(plan.checks,null);
    assert.equal(plan.requiresHumanReview,true);assert.equal(plan.approved,false);
    assert.equal(plan.policySeconds,7200);assert.equal(plan.chainId,target.chainId);
    const encoded=new Interface(artifact.abi).encodeDeploy([target.asset,target.claimAuthority,target.redemptionAuthority,7200]);
    assert.equal(plan.initCodeHash,keccak256(artifact.bytecode.object+encoded.slice(2)));
    assert.match(plan.targetSha256,/^[0-9a-f]{64}$/);
    for(const key of ['asset','claimAuthority','redemptionAuthority','deployer']){
      assert.equal(JSON.stringify(plan).toLowerCase().includes(target[key].toLowerCase()),false);
      const missing={...target};delete missing[key];
      await assert.rejects(run(missing),/INVALID_TARGET_FIELDS/);
    }
    assert.equal('data' in plan,false);assert.equal('escrow' in plan,false);
  }
});

test('invalid inputs fail before provider calls, with no leaked extra fields',async()=>{
  const provider=rpc();
  for(const patch of [{chainId:1},{chainId:'31337'},{profile:'monad-testnet'},{policySeconds:259200},
    {deployer:'0x'+'00'.repeat(20)},{asset:local.claimAuthority},{claimAuthority:local.redemptionAuthority},
    {redemptionAuthority:local.deployer},{assetCodeHash:'0x'+'0'.repeat(64)},{maxFeePerGas:30},
    {maxDeploymentFee:'1e9'},{maxDeploymentFee:'0'},{rpcUrl:'untrusted-value'},{privateKey:'untrusted-value'}]){
    await assert.rejects(run({...local,...patch},provider),e=>/^[A-Z_]+$/.test(e.message));
  }
  for(const key of ['deployer','asset','assetCodeHash','claimAuthority','redemptionAuthority']){
    await assert.rejects(run({...monadTarget,[key]:local[key]},provider),/MONAD_PIN_MISMATCH/);
  }
  await assert.rejects(run({...monadTarget,maxFeePerGas:'300000000001'},provider),/MONAD_BUDGET_EXCEEDED/);
  await assert.rejects(run({...monadTarget,maxDeploymentFee:'2000000000000000001'},provider),/MONAD_BUDGET_EXCEEDED/);
  const {l1FeeReserve,...withoutReserve}=base;
  await assert.rejects(run(withoutReserve,provider),/INVALID_TARGET_FIELDS/);
  await assert.rejects(run({...base,l1FeeReserve:'0'},provider),/INVALID_FEE_BUDGET/);
  assert.deepEqual(provider.calls,[]);
});

test('read-only provider checks chain, asset, constructor, pending nonce, balance and bounded fees',async()=>{
  for(const target of [local,base]){
    const provider=rpc(target);
    const plan=await run(target,provider);
    assert.equal(plan.status,'READ_ONLY_CHECKS_PASSED');assert.equal(plan.approved,false);
    assert.equal(plan.checks.bufferedGas,'6000000');
    assert.equal(plan.checks.budgetedCostWei,target.maxDeploymentFee);
    const estimate=provider.calls.find(c=>c.method==='eth_estimateGas').args[0];
    assert.equal(estimate.value,'0x0');assert.equal(estimate.from,target.deployer);
    assert.equal(keccak256(estimate.data),plan.initCodeHash);
    assert.deepEqual(provider.calls.filter(c=>c.method==='eth_call').map(c=>c.args),[
      [{to:target.asset,data:'0x313ce567'},'0x16'],[{to:target.asset,data:'0x313ce567'},'latest']
    ]);
  }
});

test('unverified RPC evidence, pending transactions and gas shortfalls block readiness',async()=>{
  for(const [patch,reason] of [
    [{eth_chainId:'0x1'},/WRONG_CHAIN/],
    [{eth_getBlockByNumber:null},/FINALITY_UNAVAILABLE/],
    [{eth_getCode:([,tag])=>tag==='latest'?'0x1234':assetCode},/ASSET_CODE_MISMATCH/],
    [{eth_call:toBeHex(18,32)},/ASSET_DECIMALS_MISMATCH/],
    [{eth_getTransactionCount:([,tag])=>tag==='pending'?'0x3':'0x2'},/PENDING_DEPLOYER/],
    [{eth_estimateGas:'0x0'},/FEE_OUT_OF_RANGE/],
    [{eth_estimateGas:toQuantity(5000001)},/DEPLOYMENT_BUDGET_EXCEEDED/],
    [{eth_gasPrice:'0x1f'},/FEE_OUT_OF_RANGE/],
    [{eth_getBalance:toQuantity(BigInt(local.maxDeploymentFee)-1n)},/INSUFFICIENT_GAS/],
    [{eth_getBalance:'0x00'},/INVALID_RPC_QUANTITY/],
    [{eth_getCode:()=>{throw Error('confidential provider detail');}},/^Error: READ_ONLY_RPC_FAILED$/]
  ])await assert.rejects(run(local,rpc(local,patch)),reason);
  await assert.rejects(run({...base,maxDeploymentFee:local.maxDeploymentFee},rpc(base)),/DEPLOYMENT_BUDGET_EXCEEDED/);
});

test('chain, finality and nonce stay stable through the last RPC read',async()=>{
  let chains=0,nonces=0;
  await assert.rejects(run(local,rpc(local,{eth_chainId:()=>++chains===1?'0x7a69':'0x1'})),/WRONG_CHAIN/);
  await assert.rejects(run(local,rpc(local,{eth_getTransactionCount:()=>++nonces<=2?'0x1':'0x2'})),/NONCE_CHANGED/);
  await assert.rejects(run(local,rpc(local,{eth_getBlockByNumber:([tag])=>({number:'0x16',hash:'0x'+(tag==='finalized'?'11':'22').repeat(32)})})),/FINALITY_CHANGED/);
});
