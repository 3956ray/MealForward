import {base as baseNetwork} from './base-sepolia.mjs';
// V4 review only. No network unless the caller explicitly injects a read-only provider.
// This module never loads secrets, registers a target, signs, or broadcasts.
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {Interface, getAddress, keccak256} from 'ethers';
import monad from '../product-v2/monad-deployment.json' with {type:'json'};

const artifactFile = new URL('../../mvp-contracts/out/ProductEscrowV4.sol/ProductEscrowV4.json', import.meta.url);
const digestFile = new URL('../../mvp-contracts/escrow-digests.sha256', import.meta.url);
const ABI_DIGEST = '35d759555af8b5271152afca4fc8bb5b038eb446d094c632c5bf2cb2040d8662';
const roles = ['deployer','asset','claimAuthority','redemptionAuthority'];
const profiles = new Map([['local-acceptance',31337],['monad-testnet',10143],['base-sepolia',84532]]);
const baseFields = ['profile','chainId','policySeconds',...roles,'assetCodeHash','maxFeePerGas','maxDeploymentFee'];
const check = (valid,code) => {if(!valid)throw Error(code);};
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const canonical = v => Array.isArray(v) ? v.map(canonical) :
  v && typeof v==='object' ? Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])) : v;
const digestObject = value => sha(JSON.stringify(canonical(value)));
const hash = n => typeof n==='string' && /^0x[0-9a-f]{64}$/i.test(n) && BigInt(n)>0n;
const bytes = n => typeof n==='string' && /^0x(?:[0-9a-f]{2})+$/i.test(n);

export async function loadArtifact(){
  return JSON.parse(await readFile(artifactFile,'utf8'));
}

export async function verifyArtifact(artifact){
  const declarations=artifact?.abi?.filter?.(item=>item.type==='constructor');
  check(declarations?.length===1 && declarations[0].stateMutability==='nonpayable' &&
    declarations[0].inputs?.map(x=>x.name+':'+x.type).join(',')==='token:address,issuer:address,verifier:address,duration:uint256',
    'UNEXPECTED_V4_CONSTRUCTOR');
  check(digestObject(artifact.abi)===ABI_DIGEST,'UNPINNED_V4_ABI');
  const pins=(await readFile(digestFile,'utf8')).trim().split(/\r?\n/);
  const hashes={};
  for(const kind of ['bytecode','deployedBytecode']){
    const object=artifact[kind]?.object;
    check(bytes(object),'INVALID_BYTECODE');
    const digest=sha(Buffer.from(object.slice(2),'hex'));
    const prefix='SHA256 ProductEscrowV4 '+kind+' ';
    const matches=pins.filter(line=>line.startsWith(prefix));
    check(matches.length===1 && matches[0]===prefix+digest,'UNPINNED_V4_'+kind.toUpperCase());
    hashes[kind]=digest;
  }
  return {contract:'ProductEscrowV4',version:4,abiSha256:ABI_DIGEST,sha256:hashes};
}

function targetFor(input){
  check(input && typeof input==='object' && !Array.isArray(input),'TARGET_REQUIRED');
  const base=input.profile==='base-sepolia';
  const allowed=base?[...baseFields,'l1FeeReserve']:baseFields;
  check(Object.keys(input).sort().join()===allowed.slice().sort().join(),'INVALID_TARGET_FIELDS');
  check(profiles.has(input.profile) && profiles.get(input.profile)===input.chainId,'WRONG_CHAIN');
  check(input.policySeconds===7200,'INVALID_POLICY');
  const target={...input};
  for(const key of roles){
    const address=input[key];
    check(typeof address==='string' && /^0x[0-9a-f]{40}$/i.test(address) && BigInt(address)>0n,'INVALID_IDENTITY');
    try{target[key]=getAddress(address);}catch{throw Error('INVALID_IDENTITY');}
  }
  check(new Set(roles.map(k=>target[k])).size===roles.length,'OVERLAPPING_IDENTITIES');
  check(hash(target.assetCodeHash),'INVALID_ASSET_HASH');
  target.assetCodeHash=target.assetCodeHash.toLowerCase();
  if(base)check(target.asset.toLowerCase()===baseNetwork.asset,'BASE_ASSET_MISMATCH');
  // Monad has previously reviewed public identities. Read only those fields,
  // never inherit a deployed escrow, V3 approval, RPC, or active business target.
  if(input.profile==='monad-testnet'){
    for(const k of [...roles,'assetCodeHash'])check(target[k].toLowerCase()===monad[k].toLowerCase(),'MONAD_PIN_MISMATCH');
  }
  for(const key of ['maxFeePerGas','maxDeploymentFee',...(base?['l1FeeReserve']:[])]){
    check(typeof input[key]==='string' && /^[1-9][0-9]{0,77}$/.test(input[key]) && BigInt(input[key])<2n**256n,'INVALID_FEE_BUDGET');
  }
  if(base)check(BigInt(input.l1FeeReserve)<BigInt(input.maxDeploymentFee),'INVALID_FEE_BUDGET');
  if(input.profile==='monad-testnet'){
    check(BigInt(input.maxFeePerGas)<=300_000_000_000n && BigInt(input.maxDeploymentFee)<=2n*10n**18n,'MONAD_BUDGET_EXCEEDED');
  }
  return Object.freeze(target);
}

function quantity(value){
  check(typeof value==='string' && /^0x(?:0|[1-9a-f][0-9a-f]{0,63})$/i.test(value),'INVALID_RPC_QUANTITY');
  return BigInt(value);
}

async function readChecks(provider,target,data){
  const rpc=async (method,params=[])=>{
    try{return await provider.send(method,params);}catch{throw Error('READ_ONLY_RPC_FAILED');}
  };
  const verifyChain=async()=>check(quantity(await rpc('eth_chainId'))===BigInt(target.chainId),'WRONG_CHAIN');
  await verifyChain();
  const block=await rpc('eth_getBlockByNumber',['finalized',false]);
  check(hash(block?.hash),'FINALITY_UNAVAILABLE');
  const finalizedBlock=quantity(block.number);
  for(const tag of [block.number,'latest']){
    const code=await rpc('eth_getCode',[target.asset,tag]);
    check(bytes(code) && keccak256(code)===target.assetCodeHash,'ASSET_CODE_MISMATCH');
    const decimals=await rpc('eth_call',[{to:target.asset,data:'0x313ce567'},tag]);
    check(decimals==='0x'+'6'.padStart(64,'0'),'ASSET_DECIMALS_MISMATCH');
  }
  const nonce=async tag=>quantity(await rpc('eth_getTransactionCount',[target.deployer,tag]));
  const initial=await nonce('latest');
  check(await nonce('pending')===initial,'PENDING_DEPLOYER_TRANSACTION');
  const estimate=quantity(await rpc('eth_estimateGas',[{from:target.deployer,data,value:'0x0'}]));
  const gasPrice=quantity(await rpc('eth_gasPrice'));
  check(estimate>0n && gasPrice>0n && gasPrice<=BigInt(target.maxFeePerGas),'FEE_OUT_OF_RANGE');
  const gasLimit=(estimate*120n+99n)/100n;
  const reserve=BigInt(target.l1FeeReserve??'0');
  const cost=gasLimit*BigInt(target.maxFeePerGas)+reserve;
  check(cost<=BigInt(target.maxDeploymentFee),'DEPLOYMENT_BUDGET_EXCEEDED');
  check(quantity(await rpc('eth_getBalance',[target.deployer,'pending']))>=cost,'INSUFFICIENT_GAS');
  check(await nonce('latest')===initial && await nonce('pending')===initial,'NONCE_CHANGED');
  const replay=await rpc('eth_getBlockByNumber',[block.number,false]);
  check(replay?.hash===block.hash && replay?.number===block.number,'FINALITY_CHANGED');
  await verifyChain();
  return {finalizedBlock:String(finalizedBlock),estimatedGas:String(estimate),bufferedGas:String(gasLimit),
    gasPriceWei:String(gasPrice),budgetedCostWei:String(cost),l1ReserveWei:String(reserve)};
}

export async function reviewV4({target,provider,artifact}={}){
  const checked=targetFor(target);
  const input=artifact??await loadArtifact();
  const manifest=await verifyArtifact(input);
  const args=new Interface(input.abi).encodeDeploy([checked.asset,checked.claimAuthority,checked.redemptionAuthority,checked.policySeconds]);
  const data=input.bytecode.object+args.slice(2);
  const checks=provider===undefined?null:await readChecks(provider,checked,data);
  return {...manifest,profile:checked.profile,chainId:checked.chainId,policySeconds:checked.policySeconds,
    targetSha256:digestObject(checked),initCodeHash:keccak256(data),
    roles:Object.fromEntries(roles.map(k=>[k,checked[k].slice(0,6)+'…'+checked[k].slice(-4)])),
    status:checks?'READ_ONLY_CHECKS_PASSED':'OFFLINE_ONLY',checks,approved:false,requiresHumanReview:true};
}

async function main(args){
  if(args.length===0){
    const manifest=await verifyArtifact(await loadArtifact());
    return {...manifest,status:'ARTIFACT_ONLY',approved:false,requiresHumanReview:true};
  }
  check(args.length===2 && args[0]==='--target' && args[1].endsWith('.json'),'EXPECTED_PUBLIC_TARGET_JSON');
  const target=JSON.parse(await readFile(args[1],'utf8'));
  return reviewV4({target});
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  main(process.argv.slice(2)).then(plan=>console.log(JSON.stringify(plan,null,2))).catch(error=>{
    console.error(/^[A-Z_]{3,80}$/.test(error?.message)?error.message:'READINESS_CHECK_FAILED');
    process.exitCode=1;
  });
}
