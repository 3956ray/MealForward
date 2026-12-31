// Run from the repository root after the 7 TEST browser scenario, before Ctrl+C.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const {Contract,JsonRpcProvider}=createRequire(new URL('../../../t1-intents/package.json',import.meta.url))('ethers');
const id=process.argv[2];
assert.match(id,/^\d{4}-\d\d-\d\dT\d\d-\d\d-\d\d-\d{3}Z-[a-f0-9]{8}$/);
const file=path=>JSON.parse(readFileSync(path,'utf8'));
const d=file('docs/verification/runs/'+id+'/doctor.json');
assert.match(d.rpcUrl,/^http:\/\/127\.0\.0\.1:\d+$/);
assert.equal(d.contractVersion,4);
const p=new JsonRpcProvider(d.rpcUrl);
try{
 assert.equal((await p.getNetwork()).chainId,31337n);
 const {merchant,recipient,donor,platform}=d.accounts;
 const {asset,escrow}=d.contracts;
 const esc=new Contract(escrow,file('mvp-contracts/out/ProductEscrowV4.sol/ProductEscrowV4.json').abi,p);
 const token=new Contract(asset,['event Transfer(address indexed from,address indexed to,uint256 value)',
    'event Approval(address indexed owner,address indexed spender,uint256 value)',
    'function balanceOf(address) view returns(uint256)','function decimals() view returns(uint8)'],p);
 const [funds,claims,delivery,settlement]=await Promise.all(['Funded','Claimed','HandedOver','Settled'].map(name=>esc.queryFilter(name,0)));
 assert.deepEqual([funds.length,claims.length,delivery.length,settlement.length],[4,1,1,1]);
 const unit=10n**await token.decimals(),price=7n*unit;
 const [claim]=claims,[hand]=delivery,[paid]=settlement;
 const funding=funds.at(-1),source=funds.find(f=>f.args.batchId===claim.args.batchId);
 assert.equal(funds.slice(0,3).reduce((n,f)=>n+f.args.amount,0n),63n*unit);
 assert(funding.args.payer===donor&&funding.args.quantity===1n&&funding.args.amount===price);
 assert(source&&source.args.unitPrice===price&&source.args.mealId===funding.args.mealId&&source.args.termsHash===claim.args.termsHash);
 assert(claim.args.recipient===recipient&&claim.args.voucherId===hand.args.voucherId&&hand.args.voucherId===paid.args.voucherId);
 assert(hand.args.owner===merchant&&paid.args.owner===merchant&&paid.args.amount===price);
 const approvals=await token.queryFilter(token.filters.Approval(donor,escrow),funds.at(-2).blockNumber+1,funding.blockNumber);
 assert(approvals.some(e=>e.args.value===price));
 const balance=(who,blockTag)=>token.balanceOf(who,{blockTag});
 const before=funding.blockNumber-1;
 assert.equal(await balance(escrow,before),63n*unit);
 assert.equal(await balance(donor,before)-await balance(donor,funding.blockNumber),price);
 const at=async e=>(await p.getBlock(e.blockNumber)).timestamp;
 const time=await at(hand),elapsed=(await at(paid))-time;
 assert.equal(Number(hand.args.settlementAvailableAt)-time,180);
 assert(elapsed>=180);
 assert.equal(Number(claim.args.expiresAt)-await at(claim),7200);
 assert.equal(await p.getBalance(recipient,claim.blockNumber-1),await p.getBalance(recipient,claim.blockNumber));
 assert((await p.getTransaction(claim.transactionHash)).from===platform);
 assert((await p.getTransaction(paid.transactionHash)).from===platform);
 const transfers=await token.queryFilter(token.filters.Transfer(escrow,merchant),0);
 assert(transfers.length===1&&transfers[0].transactionHash===paid.transactionHash&&transfers[0].args.value===price);
 assert.equal(await balance(escrow,paid.blockNumber-1),70n*unit);
 assert.equal(await balance(merchant,paid.blockNumber-1),0n);
 assert.equal(await balance(escrow,'latest'),63n*unit);
 assert.equal(await balance(merchant,'latest'),price);
 console.log(JSON.stringify({result:'PASS',run:id,chainId:31337,token:'TEST',fundedPortions:1,approved:7,
   donorDelta:-7,claimSeconds:7200,recipientGasSpent:0,platformSentClaimAndSettlement:true,
   settlementMinimum:180,elapsed,merchantDelta:7,transfers:1,escrow:[63,70,63],sameVoucher:true},null,2));
}finally{p.destroy();}
