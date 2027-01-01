import test from 'node:test';
import assert from 'node:assert/strict';
import {Wallet,getBytes} from 'ethers';
import {base} from './base-sepolia.mjs';
import {makeProductSiwe} from '../product-v2/siwe.mjs';
import {validateProductChallenge} from '../mvp-client/product-login.mjs';
import {createProductWallet,validateProductConfiguration} from '../mvp-client/product-network.mjs';
import {approvalTransaction} from '../product-v2/approval-wire.mjs';
import {makeProductChain} from '../product-v2/chain-adapter.mjs';
const origin='https://mf-base-test.onrender.com';
const config={profile:base.profile,asset:base.asset,escrow:'0x'+'42'.repeat(20),chainId:84532,verified:true,contractVersion:4,policySeconds:7200};
const siwe=makeProductSiwe({profile:base.profile,origin});
for(const brand of ['MetaMask','Phantom'])test(brand+' synthetic EIP-1193 signs only the Base Sepolia SIWE domain',async()=>{
 const signer=Wallet.createRandom(),account=signer.address.toLowerCase(),calls=[];
 const injected={['is'+brand]:true,async request({method,params}){
   calls.push(method);
   if(method==='eth_accounts'||method==='eth_requestAccounts')return [account];
   if(method==='eth_chainId')return '0x14a34';
   if(method==='personal_sign')return signer.signMessage(getBytes(params[0]));
   throw Error(method);
 }};
 const view=Object.assign(new EventTarget(),{Event,location:{origin},ethereum:injected});
 const wallet=createProductWallet({view,configuration:config});
 assert.deepEqual(calls,[]);wallet.select('injected');
 const connected=await wallet.connect();
 assert.equal(connected.chainId,84532);assert.equal(connected.account,account);
 const now=Math.floor(Date.now()/1000);
 const c=siwe.makeChallenge({wallet:account,origin,chainId:84532,nonce:'a'.repeat(64),
    challengeId:'10101010-1111-4444-8888-999999999999',issuedAt:now,expiresAt:now+180});
 validateProductChallenge(c,account,origin,config);
 const signature=await wallet.signMessage(account,c.message);
 assert.equal(await siwe.verifyChallenge(c,signature,now+2),account);
 await assert.rejects(siwe.verifyChallenge({...c,chainId:10143},signature,now+2));
 await assert.rejects(siwe.verifyChallenge(c,signature,now+180));
 assert.equal(calls.filter(x=>x==='personal_sign').length,1);
 assert(!calls.includes('eth_sendTransaction'));wallet.dispose();
});
test('Base V4 is bound to its profile, HTTPS origin, policy and Circle token',()=>{
 for(const patch of [{asset:config.escrow},{chainId:8453},{chainId:10143},{profile:'monad-testnet'},{contractVersion:3},{policySeconds:259200}])
   assert.throws(()=>validateProductConfiguration({...config,...patch},origin));
 assert.throws(()=>makeProductSiwe({profile:base.profile,origin:'http://127.0.0.1:9999'}));
 assert.throws(()=>makeProductChain({manifest:{...config,claimAuthority:'0x'+'22'.repeat(20),redemptionAuthority:'0x'+'33'.repeat(20),contractVersion:3},profile:base.profile,provider:{},store:{read(){},transact(){}}}),/BASE_TARGET_REQUIRED/);
 const op={amount:'7000000',wallet:'0x'+'11'.repeat(20),spender:config.escrow,asset:base.asset};
 const tx=approvalTransaction(op,config,0);
 assert.equal(tx.chainId,'0x14a34');assert.equal(tx.to,base.asset);assert.equal(BigInt('0x'+tx.data.slice(-64)),7000000n);
 assert.throws(()=>approvalTransaction(op,{...config,chainId:8453},0));
});
