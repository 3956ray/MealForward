// Public requests read chain state only. All signing is ephemeral and confined to Anvil.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createServer} from 'node:net';
import {setTimeout as delay} from 'node:timers/promises';
import {JsonRpcProvider,ContractFactory,Contract,Wallet,keccak256} from 'ethers';
import {base} from './base-sepolia.mjs';
import {verifyBaseAsset} from './base-asset.mjs';
import {loadArtifact,verifyArtifact} from './deployment-readiness.mjs';
import {approvalTransaction} from '../product-v2/approval-wire.mjs';
import {makeProductChain} from '../product-v2/chain-adapter.mjs';
const artifact=await loadArtifact();
await verifyArtifact(artifact);
const url='https://sepolia.base.org';
const remote=new JsonRpcProvider(url,84532,{batchMaxCount:1,staticNetwork:true});
let child,p;
try{
 assert.equal(await remote.send('eth_chainId',[]),'0x14a34');
 const [head,safe,final]=await Promise.all(['latest','safe','finalized'].map(tag=>remote.getBlock(tag)));
 assert(head.number>=safe.number&&safe.number>=final.number);
 for(const block of [final.number,head.number])await verifyBaseAsset(remote,block);
 console.log(JSON.stringify({chainId:84532,head:head.number,safe:safe.number,finalized:final.number,
   finalizedHash:final.hash,finalityGapSeconds:head.timestamp-final.timestamp,asset:base.asset,assetChecks:'PASS'}));
 const sock=createServer().listen(0,'127.0.0.1');await once(sock,'listening');
 const port=sock.address().port; sock.close();await once(sock,'close');
 child=spawn('anvil',['--host','127.0.0.1','--port',String(port),'--accounts','0','--chain-id','84532',
   '--fork-url',url,'--fork-block-number',String(final.number),'--slots-in-an-epoch','1','--silent'],{stdio:['ignore','ignore','inherit']});
 const local='http://127.0.0.1:'+port;
 for(let i=0;;i++){
  if(i>240||child.exitCode!==null)throw Error('FORK_START_FAILED');
  try{await fetch(local,{signal:AbortSignal.timeout(500)});break;}catch{await delay(125);}
 }
 p=new JsonRpcProvider(local,84532,{batchMaxCount:1,cacheTimeout:-1,pollingInterval:100});
 assert.match(await p.send('web3_clientVersion',[]),/anvil/i);
 assert.equal((await p.getBlock(final.number)).hash,final.hash);
 const owner=Wallet.createRandom().connect(p),issuer=Wallet.createRandom(),verifier=Wallet.createRandom();
 await p.send('anvil_setBalance',[owner.address,'0xde0b6b3a7640000']);
 const token=new Contract(base.asset,['function approve(address,uint256) returns(bool)','function allowance(address,address) view returns(uint256)'],owner);
 const factory=new ContractFactory(artifact.abi,artifact.bytecode.object,owner);
 const esc=await factory.deploy(base.asset,issuer.address,verifier.address,7200);
 const receipt=await esc.deploymentTransaction().wait(),address=await esc.getAddress();
 const approval=await token.approve(address,7000000n);
 await approval.wait();
 assert.equal(await token.allowance(owner.address,address),7000000n);
 await p.send('anvil_mine',['0x3']);
 const manifest={chainId:84532,contractVersion:4,asset:base.asset,assetCodeHash:base.assetCodeHash,
   escrow:address,escrowCodeHash:keccak256(await p.getCode(address)),claimAuthority:issuer.address,
   redemptionAuthority:verifier.address,policySeconds:7200,assetDecimals:6,deploymentBlock:receipt.blockNumber,
   maxFeePerGas:'1000000000',maxTransactionFee:'10000000000000000',claimGasLimit:'1000000'};
 const chain=makeProductChain({manifest,profile:base.profile,provider:p,store:{read:async()=>({}),transact:()=>{throw Error('READ_ONLY')}}});
 const target=await chain.verifyTarget();
 assert.equal(target.verified,true);
 const op={wallet:owner.address,amount:'7000000',asset:base.asset,spender:address};
 op.transaction=approvalTransaction(op,manifest,approval.nonce);
 const proof=await chain.verifyApproval(op,approval.hash);
 assert.equal(proof.finalized,true);assert.equal(proof.outcome,'CONFIRMED');
 assert.equal(proof.allowance,op.amount);
 const wrong={...op,amount:'7000001'};
 wrong.transaction=approvalTransaction(wrong,manifest,approval.nonce);
 assert.equal((await chain.verifyApproval(wrong,approval.hash)).verified,false);
 assert.equal(target.contractVersion,4);assert.equal(target.chainId,84532);
 assert.equal((await remote.getBlock(final.number)).hash,final.hash);
 console.log(JSON.stringify({scope:'Anvil fork only',deployedVersion:4,gasUsed:String(receipt.gasUsed),
   verified:target.verified,approval:proof.outcome,wrongAmountRejected:true,allowanceUnits:7000000,publicTransactions:0}));
}finally{
 p?.destroy();remote.destroy();
 if(child?.pid&&child.exitCode===null){const stopped=once(child,'exit');child.kill('SIGTERM');await stopped;}
}
