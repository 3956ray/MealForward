import {t as tr,translateError} from './locale.mjs';
import {useLanguage} from './locale-react.jsx';
import {useReceipt} from './use-receipt.jsx';
import {localHours,localTime} from './pickup-hours.mjs';
import {QRCodeSVG} from 'qrcode.react';
import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {beijingInput,timeLabel} from './catalog-state.mjs';
const validId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,96}$/.test(id);
export function voucherTarget(hash){const p=new URLSearchParams(hash.replace(/^#/,''));return [...p].length===1&&validId(p.get('voucher'))?p.get('voucher'):null;}
export function inVoucherWindow(v,now){const minute=Math.floor(now/60+480)%1440;return Array.isArray(v?.windows)&&v.windows.some(([a,b])=>a<=minute&&minute<b);}
const reference=value=>Object.fromEntries(['requestId','reviewId','id','state','voucherId'].filter(k=>value[k]!==undefined).map(k=>[k,value[k]]));
const windowUnavailable='CLAIM_WINDOW_UNAVAILABLE';
const windowConflict=err=>err.status===409&&err.code===windowUnavailable;
function windowTime(seconds){
 if(!Number.isSafeInteger(seconds)||seconds<=0)return '';
 const date=new Date((seconds+8*3600)*1000);
 return Number.isFinite(date.getTime())?date.toISOString().slice(0,19).replace('T',' '):'';
}
function claimError(error){
 if(!error||typeof error==='string')return translateError(error);
 const claim=windowTime(error.nextClaimAt),pickup=windowTime(error.nextPickupAt);
 return <>{tr("未来两小时内没有取餐时段，未占用领取资格。")}
   {claim&&<><br/>{tr('你的当地时间')} · {tr('下次可领 · {0}',[localTime(error.nextClaimAt,true,true)])}</>}
   {pickup&&<><br/>{tr('取餐 · {0}',[localTime(error.nextPickupAt)])}</>}
   {claim&&<><br/><strong>{tr("下次可领取时间（北京时间） {0}",[claim])}</strong></>}
   {pickup&&<><br/>{tr("下次可取餐时间（北京时间） {0}",[pickup])}</>}
 </>;
}
const hours=windows=>(windows||[]).map(w=>w.map(timeLabel).join('–')).join('、');
const claimText=state=>state==='CONFIRMED'?tr("领取已确认"):['REVERTED','REJECTED'].includes(state)?tr("原领取未成功"):tr("领取结果待核对");
export function VoucherProduct({api,session,active=false,target=null,claimEnabled=false,onLogin,onNavigate,storage=globalThis.sessionStorage,clock=()=>Date.now()/1000}) {
 useLanguage();
 const identity=session?.wallet?.toLowerCase()||'';
 const [items,setItems]=useState([]),[voucher,setVoucher]=useState(null),[review,setReview]=useState(null),[pending,setPending]=useState(null),[display,setDisplay]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[linkId,setLinkId]=useState(()=>voucherTarget(globalThis.window?.location.hash||'')),[now,setNow]=useState(clock);
 const scope=useRef({identity,epoch:0}),view=useRef(0),lock=useRef(false),reviewKeys=useRef(new Map()),pendingRef=useRef(null),navigate=useRef(onNavigate),lastTarget=useRef(null),lastActive=useRef(active);
 navigate.current=onNavigate;
 if(scope.current.identity!==identity){scope.current={identity,epoch:scope.current.epoch+1};view.current++;lock.current=false;}
 if(lastActive.current!==active){lastActive.current=active;view.current++;}
 const epoch=scope.current.epoch;
 const live=(e,v)=>scope.current.epoch===e&&view.current===v;
 const pendingKey='mealforward-product-claim:'+identity+(session?.targetId&&!session.legacyTarget?':'+session.targetId:'');
 function persist(value,visible=true){
   if(['REJECTED','REVERTED'].includes(value.state)&&value.error===windowUnavailable){
     // The service ruled out issuance. Never restore this as SEND_UNKNOWN on reload.
     pendingRef.current=null;
     setPending(null);
     storage?.removeItem(pendingKey);
     if(visible)setError(value);
     return;
   }
   if(!storage?.setItem)throw Error('无法保存原领取引用，请先启用浏览器存储');
   pendingRef.current=value;
   storage.setItem(pendingKey,JSON.stringify(reference(value)));
   if(visible)setPending(value);
 }
 function close(){view.current++;setVoucher(null);setDisplay(null);setReview(null);setError('');}
 useEffect(()=>{const change=()=>{const id=voucherTarget(window.location.hash);setLinkId(id);if(id)navigate.current?.();};window.addEventListener('hashchange',change);change();return()=>window.removeEventListener('hashchange',change);},[]);
 useEffect(()=>{const timer=setInterval(()=>setNow(clock()),500);return()=>clearInterval(timer);},[clock]);
 useLayoutEffect(()=>{setItems([]);setVoucher(null);setDisplay(null);setReview(null);setError('');setBusy(false);lastTarget.current=null;let saved=null;try{saved=JSON.parse(storage?.getItem(pendingKey)||'null');}catch{}pendingRef.current=identity&&saved&&validId(saved.requestId)?{...reference(saved),state:'SEND_UNKNOWN'}:null;setPending(pendingRef.current);},[identity]);
 useEffect(()=>{if(!active){setDisplay(null);setReview(null);setVoucher(null);}},[active]);
 useEffect(()=>{if(!active||!identity)return;let current=true;const e=epoch;api('/vouchers').then(r=>{if(current&&scope.current.epoch===e)setItems(r.items);}).catch(err=>{if(current&&scope.current.epoch===e)setError(err.message);});return()=>{current=false;};},[active,identity,api]);
 async function action(fn){if(lock.current)return;lock.current=true;setBusy(true);setError('');const e=scope.current.epoch,v=view.current;try{await fn(e,v);}catch(err){if(live(e,v))setError(windowConflict(err)?err:err.message);}finally{if(scope.current.epoch===e){lock.current=false;setBusy(false);}}}
 async function open(id){if(!validId(id))return;close();const e=scope.current.epoch,v=view.current;setBusy(true);try{const value=await api('/vouchers/'+encodeURIComponent(id));if(live(e,v)){if(value.id!==id)throw Error('餐券不匹配');setVoucher(value);}}catch(err){if(live(e,v)){setVoucher(null);setError(err.message);}}finally{if(scope.current.epoch===e)setBusy(false);}}
 useEffect(()=>{if(active&&identity&&linkId)void open(linkId);},[active,identity,linkId]);
 async function loadReview(){if(linkId||!identity||claimEnabled!==true||!target||pendingRef.current&&!['CONFIRMED','REVERTED','REJECTED'].includes(pendingRef.current.state))return;close();await action(async(e,v)=>{const payload={storeId:target.storeId,mealId:target.mealId},key=JSON.stringify([identity,payload]);if(!reviewKeys.current.has(key))reviewKeys.current.set(key,crypto.randomUUID());payload.requestId=reviewKeys.current.get(key);const result=await api('/claim-reviews',{method:'POST',body:payload});reviewKeys.current.delete(key);if(live(e,v))setReview(result);});}
 useEffect(()=>{if(active&&identity&&claimEnabled===true&&!linkId&&target&&target!==lastTarget.current){lastTarget.current=target;void loadReview();}},[active,identity,target,claimEnabled,pending,linkId]);
 async function confirm(){
   if(!review||claimEnabled!==true||review.expiresAt<=clock()||pendingRef.current&&!['CONFIRMED','REVERTED','REJECTED'].includes(pendingRef.current.state))return;
   await action(async(e,v)=>{
     const original={requestId:crypto.randomUUID(),reviewId:review.id,state:'SEND_UNKNOWN'};
     persist(original);setReview(null);
     let result;
     try{
       result=await api('/claim-intents',{method:'POST',body:{reviewId:original.reviewId,requestId:original.requestId}});
     }catch(err){
       if(scope.current.epoch===e){
         if(windowConflict(err)){
           persist({state:'REJECTED',error:err.code,nextClaimAt:err.nextClaimAt,nextPickupAt:err.nextPickupAt},live(e,v));
           return;
         }
         if(err.status>=400&&err.status<500&&['REVIEW_EXPIRED','CLAIM_COOLDOWN','UNIT_RESERVED','CLAIM_PENDING','REVIEW_NOT_FOUND','INVALID_REQUEST'].includes(err.code)){
           persist({...original,state:'REJECTED'},live(e,v));
         }
       }
       throw err;
     }
     if(scope.current.epoch===e){
       persist({...original,...result},live(e,v));
       if(live(e,v)&&result.state==='CONFIRMED'&&validId(result.voucherId))await open(result.voucherId);
     }
   });
 }
 async function recover(){if(!pending)return;await action(async(e,v)=>{const path=pending.id?'/claims/'+encodeURIComponent(pending.id):'/claims/by-request/'+encodeURIComponent(pending.requestId);const result=await api(path);if(live(e,v))persist({...pending,...result});});}
 async function show(){if(!voucher||!canDisplay)return;setDisplay(null);await action(async(e,v)=>{const result=await api('/vouchers/'+encodeURIComponent(voucher.id)+'/display',{method:'POST',body:{}});if(live(e,v)){const expiry=Number(result.expiresAt),at=clock(),minute=Math.floor(at/60+480)%1440,window=voucher.windows.find(([a,b])=>a<=minute&&minute<b),windowEnd=window?Math.floor(at/60)*60+(window[1]-minute)*60:0;if(typeof result.code!=='string'||!/^\d{6}$/.test(result.code)||expiry<=clock()||expiry>Math.min(clock()+120,voucher.expiresAt,windowEnd))throw Error('短时凭证无效');setNow(at);setDisplay({...result,voucherId:voucher.id});}});}
 const [copied,setCopied]=useState(false);
 useEffect(()=>{setCopied(false);},[voucher?.id]);
 const awaiting=pending&&!['CONFIRMED','REVERTED','REJECTED'].includes(pending.state);
 const checkPath=awaiting&&active&&identity&&!busy&&!linkId
   ? pending.id?'/claims/'+encodeURIComponent(pending.id):'/claims/by-request/'+encodeURIComponent(pending.requestId)
   : null;
 useReceipt(checkPath,api,result=>{
   if(!active||scope.current.epoch!==epoch||pendingRef.current!==pending||lock.current)return;
   if(pending.id&&result.id!==pending.id||result.requestId&&result.requestId!==pending.requestId)return;
   persist({...pending,...result});
   if(result.state==='CONFIRMED'&&validId(result.voucherId))void open(result.voucherId);
 });
 const voucherLabel=v=>({ISSUED:Number(v.expiresAt)<=now?tr("已过期"):tr("待使用"),HANDED_OVER:tr("已交餐，等待商家结算"),SETTLED:tr("已使用"),EXPIRED:tr("已过期"),CANCELLED:tr("店铺已永久停业，餐券已失效，可领取其他餐食")}[v.state]||tr("状态待确认"));
 const canDisplay=voucher&&['ISSUED','issued'].includes(voucher.state)&&Number(voucher.expiresAt)>now&&inVoucherWindow(voucher,now);
 const shown=active&&canDisplay&&display?.voucherId===voucher.id&&display.expiresAt>now?display:null;
 const link=voucher?new URL('/product-v2/index.html'+(session?.targetId?'?target='+encodeURIComponent(session.targetId):'')+'#voucher='+encodeURIComponent(voucher.id),window.location.origin).href:null;
 if(!active)return null;
 return <section className="panel voucher-page"><h1>{tr("我的餐券")}</h1>
 {review&&<p>{tr("领取手续费由平台承担 · 无需说明个人境遇")}</p>}{!identity?<><p>{tr("请用原领取钱包登录后查看。分享此链接不会转移餐券。")}</p><button className="button" onClick={onLogin}>{tr("登录查看餐券")}</button></>:<>
 <p role="alert">{claimError(error)}</p>{busy&&<p role="status">{tr("正在核对原记录…")}</p>}
 {review&&<section className="claim-review" aria-label={tr("领取审核")}><h2>{review.name}</h2><p className="pickup-local">{tr("取餐时间")} · {localHours(review.windows,now)} · {tr("你的当地时间")}</p><p>{tr("原版本")}{" "}{review.version}{" "}{tr("· 用餐时段")}{" "}{hours(review.windows)}（UTC+8）</p><p>{tr("领取成功后有效")}{" "}{review.lifetimeSeconds/3600}{" "}{tr("小时。")}</p><button className="button" disabled={busy||claimEnabled!==true||review.expiresAt<=now} onClick={confirm}>{tr("确认领取")}</button><button onClick={close}>{tr("取消")}</button></section>}
 {pending&&!review&&!voucher&&<section className="receipt"><p role="status">{claimText(pending.state)}</p>{!['CONFIRMED','REVERTED','REJECTED'].includes(pending.state)&&<p>{tr("仅查询原领取，不重新提交；结果未知时不能再领一份。")}</p>}<button className="button outline" disabled={busy} onClick={recover}>{tr("查询原领取")}</button>{pending.state==='CONFIRMED'&&validId(pending.voucherId)&&<button className="button" onClick={()=>open(pending.voucherId)}>{tr("打开餐券")}</button>}</section>}
 {!linkId&&!review&&!voucher&&target&&(!pending||['REVERTED','REJECTED'].includes(pending.state))&&<button className="button" disabled={busy||claimEnabled!==true} onClick={loadReview}>{tr("重新读取领取审核")}</button>}
 {!review&&!voucher&&!awaiting&&!busy&&!items.length&&!pending&&!error&&!linkId&&!target&&<p>{tr("还没有餐券")}</p>}
 {!review&&!voucher&&!awaiting&&!busy&&!pending&&!linkId&&<a className="back" href="#stores">{tr("查看其他餐品")}</a>}
 {voucher&&<article className="voucher-ticket" aria-label={tr("原餐券")}>
  {pending?.state==='CONFIRMED'&&pending.voucherId===voucher.id&&voucher.state==='ISSUED'&&voucher.expiresAt>now&&<p role="status">{tr('领取已确认')}</p>}
  <h2>{voucher.name}</h2>
  <p>{voucherLabel(voucher)} · {localHours(voucher.windows,now)}</p>
  <p>{tr("有效至")} {localTime(voucher.expiresAt,true,true)} · {tr('你的当地时间')}</p>
  {shown&&<div role="status" className="qr" aria-label={tr("短时取餐码")}>
   <p>{tr("在店内出示取餐码")}</p>
   <QRCodeSVG value={shown.code} size={186} marginSize={4} title={tr("短时取餐码二维码")}/>
   <strong>{shown.code}</strong>
   <progress value={Math.max(0,Math.min(120,Math.ceil(shown.expiresAt-now)))} max={120} aria-label={tr('剩余')}/>
   <p>{tr("剩余")} {Math.min(120,Math.ceil(shown.expiresAt-now))} {tr("秒")}</p>
  </div>}
  <button className="button" disabled={busy||!canDisplay} onClick={show}>{tr("生成短时取餐码")}</button>
  {!canDisplay&&<p>{tr("仅在原用餐时段及餐券有效期内生成取餐码。")}</p>}
  <details><summary>{tr("餐券保存链接")}</summary>
   <p>{tr("原版本")} {voucher.version} · {hours(voucher.windows)}（UTC+8）</p>
   <p>{tr("有效至")} {beijingInput(voucher.expiresAt).replace('T',' ')}{tr("（北京时间） ·")} {voucherLabel(voucher)}</p>
   <label>{tr("餐券保存链接")}<input readOnly value={link}/></label>
   <button className="button outline" onClick={()=>action(async(e,v)=>{await navigator.clipboard.writeText(link);if(live(e,v))setCopied(true);})}>{tr("复制保存链接")}</button>
   {copied&&<span role="status">{tr("已复制")}</span>}
   <p>{tr("这不是取餐码，商家请检查下方短时凭证。")}</p>
  </details>
  <button onClick={close}>{tr("关闭餐券")}</button>
 </article>}
 {!review&&!voucher&&[...items].sort((a,b)=>Number(b.state==='ISSUED'&&b.expiresAt>now)-Number(a.state==='ISSUED'&&a.expiresAt>now)).map(item=><article key={item.id}><h2>{item.name}</h2><p>{voucherLabel(item)}{" "}{tr("· 有效至")}{" "}{localTime(item.expiresAt)} · {tr('你的当地时间')}</p><button className="button outline" onClick={()=>open(item.id)}>{tr("查看餐券")}</button></article>)}
 </>}</section>;
}
