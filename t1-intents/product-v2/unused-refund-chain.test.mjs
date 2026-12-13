/** Disposable local Anvil integration. Not a production persistent refund worker test. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createServer} from 'node:net';
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {ContractFactory,JsonRpcProvider,Wallet,keccak256,parseEther} from 'ethers';
import {makeProductChain} from './chain-adapter.mjs';
import {makeAutoRefund} from './auto-refund.mjs';
import {chainReference} from './funding-wire.mjs';
const artifact=async(name,file=name)=>JSON.parse(await readFile(new URL(`../../mvp-contracts/out/${file}.sol/${name}.json`,import.meta.url),'utf8'));

test('real V4 durable automatic refund worker, restart and lost broadcast response',{timeout:120000},async()=>{
 const root=await mkdtemp(tmpdir()+'/mf-auto-chain-');let child,provider;
 try{
  const port=await new Promise(resolve=>{const s=createServer();s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>resolve(p));});});
  child=spawn('anvil',['--host','127.0.0.1','--port',String(port),'--chain-id','31337','--slots-in-an-epoch','1','--silent'],{stdio:'ignore'});let spawnError;child.on('error',e=>spawnError=e);
  for(let i=0;i<100;i++){if(spawnError)throw Error('ANVIL_START_FAILED');try{const r=await fetch(`http://127.0.0.1:${port}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'eth_chainId',params:[]})});assert.equal((await r.json()).result,'0x7a69');break;}catch{if(i===99)throw Error('ANVIL_NOT_READY');await new Promise(r=>setTimeout(r,20));}}
  provider=new JsonRpcProvider(`http://127.0.0.1:${port}`,31337,{cacheTimeout:-1,pollingInterval:10});
  const finalize=()=>provider.send('anvil_mine',['0x2','0x0']),now=async()=>Number((await provider.getBlock('latest')).timestamp);
  const merchant=await provider.getSigner(0),donor=await provider.getSigner(1),other=await provider.getSigner(8),owner=(await merchant.getAddress()).toLowerCase();
  const platform=Wallet.createRandom().connect(provider),verifier=Wallet.createRandom();await (await merchant.sendTransaction({to:platform.address,value:parseEther('2')})).wait();
  const ta=await artifact('AcceptanceTestAsset'),ea=await artifact('ProductEscrowV4');
  const token=await new ContractFactory(ta.abi,ta.bytecode.object,merchant).deploy();await token.waitForDeployment();
  const escrow=await new ContractFactory(ea.abi,ea.bytecode.object,merchant).deploy(await token.getAddress(),platform.address,verifier.address,7200);await escrow.waitForDeployment();
  const deploymentBlock=(await escrow.deploymentTransaction().wait()).blockNumber,E=(await escrow.getAddress()).toLowerCase(),T=(await token.getAddress()).toLowerCase();
  const sid=chainReference('kitchen'),mid=chainReference('meal'),price=7000000n,terms={unitPrice:price,bodyDigest:chainReference('body'),imageDigest:chainReference('image'),windowCount:1,startMinute0:0,endMinute0:1440,startMinute1:0,endMinute1:0};
  await (await escrow.registerStore(chainReference('register'),sid)).wait();await (await escrow.publish(chainReference('publish'),sid,mid,0,terms,4,(await now())+86400)).wait();
  const termsHash=(await escrow.getTerms(sid,mid,1)).termsHash;await (await token.mint(await donor.getAddress(),price*4n)).wait();await (await token.connect(donor).approve(E,price*4n)).wait();
  await (await escrow.connect(donor).fund({requestId:chainReference('fund'),storeId:sid,mealId:mid,version:1,termsHash,quantity:4,expectedAmount:price*4n,deadline:(await now())+600})).wait();
  const batch=await escrow.requestKey(await donor.getAddress(),chainReference('fund'));
  const fundedAt=Number((await escrow.getBatch(batch)).fundedAt),deadline=fundedAt+15552000,confirmedBlock=await provider.getBlockNumber();
  let serial=Promise.resolve();const file=root+'/state.json';
  await writeFile(file,JSON.stringify({publications:{registration:{id:'register',wallet:owner,kind:'registration',storeId:'kitchen',state:'CONFIRMED',confirmedBlock}},intents:{fund:{id:'fund',wallet:(await donor.getAddress()).toLowerCase(),kind:'support',state:'CONFIRMED',confirmedBlock,storeId:'kitchen',mealId:'meal',version:1,termsHash,quantity:'4',unitPrice:String(price),amount:String(price*4n)}}}));
  const store={read:async()=>JSON.parse(await readFile(file,'utf8')),transact(fn){const r=serial.then(async()=>{const state=await this.read(),result=await fn(state);await writeFile(file,JSON.stringify(state));return structuredClone(result);});serial=r.catch(()=>{});return r;}};
  const manifest={chainId:31337,contractVersion:4,escrow:E,asset:T,claimAuthority:platform.address,redemptionAuthority:verifier.address,policySeconds:7200,assetDecimals:6,deploymentBlock,escrowCodeHash:keccak256(await provider.getCode(E)),assetCodeHash:keccak256(await provider.getCode(T)),maxFeePerGas:'10000000000',maxTransactionFee:'100000000000000000',claimGasLimit:'1000000'};
  const chain=makeProductChain({provider,manifest,store,claimSigner:platform,redemptionSigner:verifier,profile:'local-acceptance'});
  await finalize();await chain.verifyTarget();let worker=makeAutoRefund({store,chain});await worker.tick();assert.equal(Object.keys((await store.read()).autoRefunds||{}).length,0);
  await provider.send('evm_setNextBlockTimestamp',[deadline-1]);
  await (await escrow.connect(platform).claim(chainReference('claim'),batch,0,1,await other.getAddress())).wait();
  const voucher=await escrow.getVoucher((await escrow.getUnit(batch,0)).voucherId);
  await provider.send('evm_setNextBlockTimestamp',[deadline]);await provider.send('evm_mine',[]);await finalize();
  const before=await token.balanceOf(await donor.getAddress()),gasBefore=await provider.getBalance(platform.address);
  const broadcast=chain.broadcastAutoRefund;let broadcasts=0;
  chain.broadcastAutoRefund=async raw=>{broadcasts++;await broadcast(raw);throw Error('simulated response loss');};
  await worker.tick();assert.equal(broadcasts,1);
  assert.equal(Object.values((await store.read()).autoRefunds).filter(t=>t.state==='SEND_UNKNOWN').length,1);
  worker=makeAutoRefund({store,chain}); // new worker reads persisted JSON, never re-signs unknown business
  const second=makeAutoRefund({store,chain});
  for(let i=0;i<6;i++){await finalize();await Promise.all([worker.tick(),second.tick()]);}
  assert.equal(broadcasts,3);assert.equal(await token.balanceOf(await donor.getAddress()),before+3n*price);
  assert.ok(await provider.getBalance(platform.address)<gasBefore);
  assert.equal((await escrow.getVoucher((await escrow.getUnit(batch,0)).voucherId)).status,1n);
  const summary=await chain.supportRefundStatus((await store.read()).intents.fund);assert.equal(summary.refundedQuantity,'3');assert.equal(summary.transactions.length,3);
  await provider.send('evm_setNextBlockTimestamp',[Number(voucher.expiresAt)]);await provider.send('evm_mine',[]);
  for(let i=0;i<4;i++){await finalize();await worker.tick();}
  assert.equal(broadcasts,4);assert.equal(await token.balanceOf(await donor.getAddress()),before+4n*price);
  await (await escrow.connect(other).refundUnused(chainReference('competing'),batch,[0,1,2,3])).wait();
  assert.equal(await token.balanceOf(await donor.getAddress()),before+4n*price);assert.equal(await escrow.liability(),0n);assert.equal(await token.balanceOf(E),0n);
 }finally{provider?.destroy();if(child&&!child.killed){child.kill('SIGTERM');await new Promise(r=>{child.once('exit',r);setTimeout(r,1000).unref();});}await rm(root,{recursive:true,force:true});}
});
