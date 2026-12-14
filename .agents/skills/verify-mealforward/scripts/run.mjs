#!/usr/bin/env node
// Durable, sanitized evidence around the existing isolated acceptance stack.
import {fileURLToPath} from 'node:url';
import {resolve,join,dirname} from 'node:path';
import {mkdir,readFile,writeFile,rm,lstat} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash,randomUUID} from 'node:crypto';
import {startAcceptanceStack} from '../../../../t1-intents/product-v2/acceptance-stack.mjs';
const root=fileURLToPath(new URL('../../../../',import.meta.url));
const mode=process.argv[2]||'verify';
if(!['verify','verify-v4','verify-closure-v4','preview','preview-v4'].includes(mode))throw Error('Usage: node run.mjs verify|verify-v4|verify-closure-v4|preview|preview-v4');
const id=new Date().toISOString().replace(/[:.]/g,'-')+'-'+randomUUID().slice(0,8);
const evidence=join(root,'docs/verification/runs',id),scratch=join(root,'.local-product-acceptance',id);
await mkdir(evidence,{recursive:true});
const save=(name,data)=>writeFile(join(evidence,name),JSON.stringify(data,null,2)+'\n');
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const sourceFiles=['t1-intents/product-v2/acceptance-stack.mjs','t1-intents/public/product-v2/catalog.mjs','t1-intents/public/product-v2/catalog.css','t1-intents/product-v2/chain-adapter.mjs','t1-intents/product-v2/auto-refund.mjs','t1-intents/product-v2/refund-wire.mjs','mvp-contracts/contracts/ProductEscrowV4.sol','.agents/skills/verify-mealforward/scripts/run.mjs'];
const hashes=Object.fromEntries(await Promise.all(sourceFiles.map(async p=>[p,hash(await readFile(join(root,p)))])));
await save('provenance.json',{mode,startedAt:new Date().toISOString(),head:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),node:process.version,hashes,scope:mode.endsWith('-v4')?'V4 local PostgreSQL 17 + Anvil 31337, synthetic identities, persistent runtime worker; NOT real-wallet/public network acceptance':'Local PostgreSQL 17 + Anvil 31337, synthetic identities, ProductEscrow compatibility contract; NOT V3 auto-settlement or real-wallet acceptance'});
let stack,failed=false;
const abort=new AbortController();let release;
const held=new Promise(r=>{release=r;});
const interrupt=()=>{abort.abort();release();};
process.once('SIGINT',interrupt);process.once('SIGTERM',interrupt);
try{
 stack=await startAcceptanceStack({workdir:scratch,localWallet:mode.startsWith('preview'),contractVersion:mode.endsWith('-v4')?4:2,signal:abort.signal});
 const origin=new URL(stack.public.url).origin;
 const page=await fetch(stack.public.url),catalog=await fetch(origin+'/v1/product/catalog');
 const rpc=await fetch(stack.public.rpcUrl,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'eth_chainId',params:[]})}).then(r=>r.json());
 const bundle=await fetch(origin+'/product-v2/catalog.mjs').then(r=>r.arrayBuffer());
 const doctor={...stack.public,uiStatus:page.status,catalogStatus:catalog.status,chainId:Number(rpc.result),servedBundleHash:hash(Buffer.from(bundle)),status:stack.status()};
 await save('doctor.json',doctor);
 if(page.status!==200||catalog.status!==200||doctor.chainId!==31337||doctor.contractVersion!==(mode.endsWith('-v4')?4:2)||doctor.servedBundleHash!==hashes[sourceFiles[1]]||doctor.status.phase!=='READY'||doctor.status.workerError)throw Error('DOCTOR_FAILED');
 console.log(JSON.stringify({evidence,url:stack.public.url,mode}));
 if(mode.startsWith('verify'))await save('result.json',await stack.verify({closure:mode==='verify-closure-v4'}));
 else{await save('seed.json',await stack.seed());console.log('PREVIEW_READY — Ctrl+C stops only this run.');await held;}
}catch(e){failed=true;await save('failure.json',{code:/^[A-Z0-9_]{3,80}$/.test(e.message)?e.message:'RUN_FAILED',errorType:e.name,...(e.diagnostics?{diagnostics:e.diagnostics}:{}),frames:(e.stack||'').split('\n').filter(line=>/^\s+at /.test(line)&&line.includes('acceptance-stack.mjs')),note:'No raw error dump, credentials, signatures or response bodies persisted.'});console.error('Verification failed; inspect sanitized evidence.');}
finally{
 try{
  if(stack)await stack.stop();
  const status=JSON.parse(await readFile(join(scratch,'status.json'),'utf8'));
  if(status.status!=='STOPPED')throw Error('NOT_STOPPED');
  const closed=async url=>{try{await fetch(url,{signal:AbortSignal.timeout(2000)});return false;}catch(e){return e.name!=='TimeoutError';}};
  const httpClosed=status.url?await closed(status.url):null,rpcClosed=status.rpcUrl?await closed(status.rpcUrl):null;
  let pgStopped=true;
  try{execFileSync('/opt/homebrew/opt/postgresql@17/bin/pg_ctl',['-D',join(scratch,'database'),'status'],{stdio:'ignore'});pgStopped=false;}catch(e){pgStopped=e.status===3||e.status===4;}
  if(httpClosed===false||rpcClosed===false||!pgStopped)throw Error('CLEANUP_UNCONFIRMED');
  // Evidence lives outside scratch. Never remove an existing/reused run or a symlink.
  if(dirname(scratch)!==join(root,'.local-product-acceptance')||(await lstat(scratch)).isSymbolicLink())throw Error('UNSAFE_CLEANUP');
  const kept=['provenance.json',...(stack?['doctor.json']:[]),...(mode.startsWith('verify')&&!failed?['result.json']:[])];
  const before=Object.fromEntries(await Promise.all(kept.map(async p=>[p,hash(await readFile(join(evidence,p)))])));
  await rm(scratch,{recursive:true});
  const after=Object.fromEntries(await Promise.all(kept.map(async p=>[p,hash(await readFile(join(evidence,p)))])));
  await save('cleanup.json',{stoppedAt:new Date().toISOString(),status:status.status,httpClosed,rpcClosed,pgStopped,scratchRemoved:true,evidenceSurvived:JSON.stringify(before)===JSON.stringify(after),hashes:after});
 }catch{failed=true;await save('cleanup-blocked.json',{scratch,note:'Cleanup not proven. Inspect this run only; do not kill unrelated processes or delete unverified data.'});}
 process.removeListener('SIGINT',interrupt);process.removeListener('SIGTERM',interrupt);
}
console.log(JSON.stringify({result:failed?'BLOCKED_OR_FAILED':'COMPLETE',evidence}));
if(failed)process.exitCode=1;
