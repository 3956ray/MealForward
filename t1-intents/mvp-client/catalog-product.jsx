import {t as tr,translateError} from './locale.mjs';
import {useLanguage} from './locale-react.jsx';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {errorText,orderGroup} from './ux-state.mjs';
import {localHours} from './pickup-hours.mjs';
import {TimeInput} from './time-input.jsx';
import {Menu} from './menu.jsx';
import {X,Minus,Plus} from 'lucide-react';
import {useReceipt} from './use-receipt.jsx';
import {SiteHeader,SiteHow,SiteFooter,WorkspaceNav,SiteAbout} from './site-layout.jsx';
import {readSiteRoute,pageHash} from './site-route.mjs';
import {AtomicFundingChoice} from './atomic-funding.jsx';
import {OriginalTransactionRecovery} from './original-transaction-recovery.jsx';
import {RefundStatus} from './refund-status.jsx';
import {ClosureProduct} from './closure-product.jsx';
import {ImpactProduct} from './impact-product.jsx';
import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {amountFor, beijingInput, draftPayload, formatAmount, intentLabel, supportPayload, timeLabel, windowMinutes} from './catalog-state.mjs';
import {KitchenProduct} from './kitchen-product.jsx';
import {MerchantProduct} from './merchant-product.jsx';
import {VoucherProduct} from './voucher-product.jsx';
const operationPath=o=>(o.kind==='support'?'/intents/':o.kind==='approval'?'/approvals/':'/catalog-operations/')+encodeURIComponent(o.id);
const operationLabel=o=>o.kind==='support'?intentLabel(o.state):({PREPARED:tr("等待钱包确认"),SEND_UNKNOWN:tr("原操作结果待核对"),HASH_BOUND:tr("原交易确认中"),CONFIRMED:tr("操作已确认"),REVERTED:tr("原操作已失败"),CANCELLED:tr("已取消")}[o.state]||tr("处理中"));
const uid = () => crypto.randomUUID();
function DraftHours({values}){
  let a,b;
  try{[a,b]=values.map(value=>windowMinutes(value));}catch{return null;}
  if(a>=b)return null;
  return <p className="pickup-local">{tr('你的当地时间')} · {localHours([[a,b]])} ({Intl.DateTimeFormat().resolvedOptions().timeZone})</p>;
}
const emptyForm = () => ({name:'',description:'',price:'',quantity:'',deadline:'',windows:[['11:00','14:00']]});
export function Dialog({title,onClose,children}) {
 useLanguage();
 return <DialogPrimitive.Root open onOpenChange={open=>{if(!open)onClose();}}><DialogPrimitive.Portal><DialogPrimitive.Overlay className="modal-backdrop"><DialogPrimitive.Content className="panel" aria-describedby={undefined} onPointerDownOutside={e=>e.preventDefault()}><DialogPrimitive.Close asChild><button className="icon dialog-close" aria-label={tr("关闭")}><X size={18}/><span className="sr-only">{tr("关闭")}</span></button></DialogPrimitive.Close><DialogPrimitive.Title asChild><h2>{title}</h2></DialogPrimitive.Title>{children}</DialogPrimitive.Content></DialogPrimitive.Overlay></DialogPrimitive.Portal></DialogPrimitive.Root>;
}
export function CatalogProduct({chainId,api,walletClient,configuration,isCurrent,session=null,onLogin=()=>{},onLogout=()=>{},onWalletOperation,onRefresh=async()=>{}}) {
 useLanguage();
  const [voucherTarget,setVoucherTarget]=useState(null);
  const [query,setQuery]=useState(''),[filter,setFilter]=useState('all'),[orderFilter,setOrderFilter]=useState('all'),[pendingOps,setPendingOps]=useState([]);
  const positions=useRef(new Map()),previousRoute=useRef(window.location.hash);
  useEffect(()=>{const save=()=>positions.current.set(previousRoute.current,window.scrollY);const move=()=>{previousRoute.current=window.location.hash;window.requestAnimationFrame?.(()=>window.scrollTo?.(0,positions.current.get(window.location.hash)||0));};window.addEventListener('scroll',save);window.addEventListener('hashchange',move);return()=>{window.removeEventListener('scroll',save);window.removeEventListener('hashchange',move);};},[]);
  const [catalogValue,setCatalog]=useState(null),[route,setRoute]=useState(()=>readSiteRoute(window.location.hash)),[drafts,setDrafts]=useState([]),[orders,setOrders]=useState([]),[catalogOperations,setCatalogOperations]=useState([]),[approvals,setApprovals]=useState([]),[modal,writeModal]=useState(null),[form,setForm]=useState(emptyForm),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  const page=route.page,hasKitchen=!!session?.stores?.length;
  function setPage(value){setModal(null);setRoute({page:value});if(!(value==='vouchers'&&window.location.hash.startsWith('#voucher='))){window.history.pushState(null,'',pageHash(value));window.dispatchEvent(new window.HashChangeEvent('hashchange'));}}
  useEffect(()=>{const changed=()=>{setModal(null);setRoute(readSiteRoute(window.location.hash));};window.addEventListener('hashchange',changed);window.addEventListener('popstate',changed);return()=>{window.removeEventListener('hashchange',changed);window.removeEventListener('popstate',changed);};},[]);
  useEffect(()=>{if(route.anchor)document.getElementById(route.anchor)?.scrollIntoView?.();},[route]);
  const identity=session?.wallet?.toLowerCase()||'',scope=useRef({identity,epoch:0}),pendingSelection=useRef(null),requestKeys=useRef(new Map()),lock=useRef(false),modalGeneration=useRef(0);
  function setModal(value){modalGeneration.current++;writeModal(value);}
  if(scope.current.identity!==identity){scope.current={identity,epoch:scope.current.epoch+1};lock.current=false;}
  const epoch=scope.current.epoch;
  const valid=token=>scope.current.epoch===token;
  const catalog=catalogValue||{stores:[],meals:[],asset:{decimals:6,symbol:tr("资产")},fundingEnabled:false,approvalEnabled:false,publicationEnabled:false,claimEnabled:false};
  const money=v=>formatAmount(v,catalog?.asset?.decimals??6)+' '+(catalog?.asset?.symbol??'USDC');
  const key=(action,payload)=>{const k=JSON.stringify([identity,action,payload]);if(!requestKeys.current.has(k))requestKeys.current.set(k,uid());return requestKeys.current.get(k);};
  const finishReview=(action,body)=>{const {requestId,...payload}=body;requestKeys.current.delete(JSON.stringify([identity,action,payload]));};
  // Only the latest snapshot for this wallet may enable catalog actions.
  const catalogRequest=useRef(0),[catalogStatus,setCatalogStatus]=useState('loading');
  async function loadCatalog(background=false){
    if(!valid(epoch))return;
    const request=++catalogRequest.current;
    const current=()=>valid(epoch)&&request===catalogRequest.current;
    if(background!==true)setCatalogStatus('loading');
    try{
      const value=await api('/catalog');
      if(current()){setCatalog(value);setCatalogStatus('ready');}
    }catch(e){if(current()){setCatalogStatus('failed');setError(errorText(e));}}
  }
  const catalogPage=['home','catalog','store'].includes(page);
  useLayoutEffect(()=>{void loadCatalog();},[api,identity,catalogPage?page:null,route.storeId]);
  // Retry only while the indexer is catching up. Keep the menu mounted so
  // the reader's focus and filters survive, with pending kitchens disabled.
  const syncAttempts=useRef(0);
  useEffect(()=>{
    if(!catalogPage||catalogStatus!=='ready'||!catalogValue?.stores.some(s=>s.syncPending)){
      syncAttempts.current=0;return;
    }
    if(syncAttempts.current>=8)return;
    const timer=setTimeout(()=>{syncAttempts.current++;void loadCatalog(true);},Math.min(2000*2**syncAttempts.current,15000));
    return ()=>clearTimeout(timer);
  },[catalogPage,catalogStatus,catalogValue,api,identity]);
  const confirmed=modal?.epoch===epoch&&['intent','catalog-intent'].includes(modal.kind)
    &&modal.intent.state==='CONFIRMED'&&modal.intent.mode!=='atomic'?modal.intent.id:null;
  useLayoutEffect(()=>{if(confirmed)void loadCatalog();},[confirmed]);

  useLayoutEffect(()=>{setDrafts([]);setOrders([]);setCatalogOperations([]);setApprovals([]);setPendingOps([]);setModal(null);setError('');setBusy(false);if(identity&&pendingSelection.current){
    const next=pendingSelection.current;pendingSelection.current=null;
    if(next.kind==='claim'){setVoucherTarget(next.selection);setPage('vouchers');}
    else setModal({...next,epoch});
  }else setVoucherTarget(null);},[identity]);
  useEffect(()=>{let active=true;const token=scope.current.epoch;if(!identity)return;const path=page==='orders'?'/orders':page==='merchant'&&session.stores?.[0]?'/drafts?storeId='+encodeURIComponent(session.stores[0]):null;if(path)api(path).then(result=>{if(active&&valid(token))(page==='orders'?setOrders:setDrafts)(result.items);}).catch(e=>{if(active&&valid(token))setError(e.message);});return()=>{active=false;};},[api,identity,page,session?.stores?.join(',')]);
  useEffect(()=>{let active=true;const token=scope.current.epoch;if(identity&&['merchant','kitchen'].includes(page))api('/catalog-operations').then(r=>{if(active&&valid(token))setCatalogOperations(r.items);}).catch(e=>{if(active&&valid(token))setError(e.message);});return()=>{active=false;};},[api,identity,page]);
  useEffect(()=>{let active=true;const token=scope.current.epoch;if(identity&&page==='orders')api('/approvals').then(r=>{if(active&&valid(token))setApprovals(r.items);}).catch(e=>{if(active&&valid(token))setError(e.message);});return()=>{active=false;};},[api,identity,page]);
  // UI and mutations are epoch-bound: old identity responses cannot restore private content.
  async function task(fn){if(lock.current)return;lock.current=true;setBusy(true);setError('');const token=scope.current.epoch,dialog=modalGeneration.current;try{await fn(token,dialog);}catch(e){if(valid(token)){setError(errorText(e));if((e.code||e.message)==='WALLET_OPERATION_PENDING')try{const r=await api('/pending-operations');if(valid(token))setPendingOps(r.items);}catch{}}}finally{if(valid(token)){lock.current=false;setBusy(false);}}}
  function support(meal){const value={kind:'support',meal,quantity:'1',epoch};if(!identity){pendingSelection.current=value;onLogin({onCancel:()=>{pendingSelection.current=null;}});}else setModal(value);}
  function edit(draft){if(!hasKitchen)return;setForm(draft?{name:draft.name,description:draft.description,price:formatAmount(draft.unitPrice,catalog.asset.decimals),quantity:String(draft.quantity),deadline:beijingInput(draft.fundingDeadline).slice(0,10),windows:draft.windows.map(w=>w.map(timeLabel))}:emptyForm());setModal({kind:'draft',id:draft?.id||uid(),revision:draft?.revision||0,storeId:draft?.storeId||session.stores[0],epoch});}
  async function save(){await task(async (token,dialog)=>{const fields=draftPayload(form,catalog.asset.decimals);const body={...fields,storeId:modal.storeId,expectedRevision:modal.revision};body.requestId=key('save:'+modal.id,body);const draft=await api('/drafts/'+encodeURIComponent(modal.id),{method:'PUT',body});if(valid(token)){setDrafts(items=>[draft,...items.filter(x=>x.id!==draft.id)]);if(modalGeneration.current===dialog){setModal(null);setPage('merchant');}}});}
  async function publication(draft){await task(async (token,dialog)=>{const body={draftId:draft.id,revision:draft.revision};body.requestId=key('publish-review',body);const review=await api('/publication-reviews',{method:'POST',body});finishReview('publish-review',body);if(valid(token)&&modalGeneration.current===dialog)setModal({kind:'publication',review,epoch});});}
  async function reviewSupport(){await task(async (token,dialog)=>{const body=supportPayload(modal.meal,modal.quantity);body.requestId=key('support-review',body);const review=await api('/support-reviews',{method:'POST',body});finishReview('support-review',body);if(valid(token)&&modalGeneration.current===dialog)setModal({...modal,review,epoch});});}
  async function confirm(){if(!catalog?.fundingEnabled||!modal.review)return;await task(async (token,dialog)=>{const body={reviewId:modal.review.id};body.requestId=key('support-confirm',body);const intent=await api('/support-intents',{method:'POST',body});if(valid(token)&&modalGeneration.current===dialog)setModal({kind:'intent',intent,epoch});});}
  async function recover(id){await task(async (token,dialog)=>{const intent=await api('/intents/'+encodeURIComponent(id));if(valid(token)&&modalGeneration.current===dialog)setModal({kind:'intent',intent,epoch});});}
  async function confirmPublication(){await task(async(token,dialog)=>{const body={reviewId:modal.review.id};body.requestId=key('publication-confirm',body);const operation=await api('/publications',{method:'POST',body});if(valid(token)&&modalGeneration.current===dialog)setModal({kind:'catalog-intent',intent:operation,epoch});});}
  async function recoverCatalog(id){await task(async(token,dialog)=>{const operation=await api('/catalog-operations/'+encodeURIComponent(id));if(valid(token)&&modalGeneration.current===dialog)setModal({kind:'catalog-intent',intent:operation,epoch});});}
  async function prepareApproval(){await task(async(token,dialog)=>{const body={reviewId:modal.review.id};body.requestId=key('approval-prepare',body);const intent=await api('/approvals',{method:'POST',body});if(valid(token)&&modalGeneration.current===dialog)setModal({kind:'approval',intent,epoch});});}
  async function recoverApproval(id){await task(async(token,dialog)=>{const intent=await api('/approvals/'+encodeURIComponent(id));if(valid(token)&&modalGeneration.current===dialog)setModal({kind:'approval',intent,epoch});});}
  async function continueSupport(){await task(async(token,dialog)=>{const body={reviewId:modal.intent.reviewId};body.requestId=key('support-confirm',body);const intent=await api('/support-intents',{method:'POST',body});if(valid(token)&&modalGeneration.current===dialog)setModal({kind:'intent',intent,epoch});});}
  async function cancelOperation(){await task(async(token,dialog)=>{const intent=await api(operationPath(modal.intent)+'/cancel',{method:'POST',body:{}});if(valid(token)&&modalGeneration.current===dialog)setModal({...modal,intent,epoch});});}
  async function send(){const original=modal.intent,kind=modal.kind;await task(async(token,dialog)=>{setModal({...modal,intent:{...original,state:'SEND_UNKNOWN'}});const currentDialog=modalGeneration.current;let failure;try{await onWalletOperation(original);}catch(error){failure=error;}if(!valid(token))return;let operation;try{operation=await api(operationPath(original));}catch(error){throw failure||error;}if(valid(token)&&modalGeneration.current===currentDialog)setModal({kind,intent:operation,epoch});if(failure)throw failure;});}
  const update=(field,value)=>setForm({...form,[field]:value});
  // A changed wallet invalidates the old modal synchronously, before effects run.
  const visibleModal=modal?.epoch===epoch?modal:null;
  function claim(meal){
    const selection={storeId:meal.storeId,mealId:meal.id,nonce:uid()};
    if(!identity){
      pendingSelection.current={kind:'claim',selection};
      onLogin({onCancel:()=>{pendingSelection.current=null;}});
      return;
    }
    setVoucherTarget(selection);
    setPage('vouchers');
  }
  const receipt=visibleModal?.intent;
  const watching=!busy&&receipt?.mode!=='atomic'&&['SEND_UNKNOWN','HASH_BOUND'].includes(receipt?.state);
  useReceipt(watching?operationPath(receipt):null,api,result=>{
    if(valid(epoch)&&result.id===receipt.id&&!lock.current)setModal({...visibleModal,intent:result});
  });
  const workspace=['overview','merchant','fulfillment','payouts','kitchen'].includes(page);
  return <div className="product-app site-product"><SiteHeader chainId={chainId} session={session} onLogin={onLogin} onLogout={onLogout} navigate={setPage} page={page}/><main className="container" id="main-content" tabIndex={-1}>
    {session?.stores?.length>0&&catalogPage&&<div className="workspace-entry"><button className="text-button" onClick={()=>setPage('overview')}>{tr("商家工作台")}</button><button className="text-button" onClick={()=>setPage('merchant')}>{tr("商家餐品管理")}</button><button className="text-button" onClick={()=>setPage('kitchen')}>{tr("厨房设置")}</button></div>}
    <div className={workspace&&identity&&hasKitchen?'merchant-shell':'site-content'}>{workspace&&identity&&hasKitchen&&<WorkspaceNav page={page} navigate={setPage} session={session} catalog={catalog}/>}<div className={workspace?'merchant-content':'site-content'}>

    {page==='about'&&<SiteAbout/>}{['vouchers','orders'].includes(page)&&<nav className="filters" aria-label={tr("我的记录")}><a className="button outline" aria-current={page==='vouchers'?'page':undefined} href="#mine/coupons">{tr("餐券")}</a><a className="button outline" aria-current={page==='orders'?'page':undefined} href="#mine/orders">{tr("支持记录")}</a></nav>}
    {page==='missing'&&<section className="empty"><h1>{tr("页面不存在")}</h1><a className="button" href="#stores">{tr("返回厨房列表")}</a></section>}
    {!identity&&['orders','overview','merchant','fulfillment','payouts','kitchen'].includes(page)&&<section className="empty"><h1>{workspace?tr("登录后管理厨房"):tr("登录后查看我的支持")}</h1><p>{tr("请使用原钱包登录，继续当前操作。")}</p><button className="button" onClick={onLogin}>{tr("钱包登录")}</button></section>}
    {workspace&&identity&&!hasKitchen&&page!=='kitchen'&&<section className="empty"><h1>{tr("开设你的厨房")}</h1><p>{tr("登记厨房后即可管理餐品、验券与收款。")}</p><a className="button" href="#register">{tr("开设厨房")}</a></section>}
    {page==='overview'&&identity&&hasKitchen&&<section className="page"><div className="page-heading"><h1>{tr("商家工作台")}</h1><p>{tr("管理餐品、到店交餐与餐款去向。")}</p></div><div className="overview-grid"><section className="panel"><h2>{tr("为到店的人准备热餐")}</h2><p>{tr("检查短时取餐码，取得处理权，实际交餐后确认。")}</p><button className="button" onClick={()=>setPage('fulfillment')}>{tr("开始验券")}</button></section><section className="panel"><h2>{tr("餐品与营业安排")}</h2><p>{tr("新增餐品、补充份数，或更新今日休息与商家公告。")}</p><button className="button outline" onClick={()=>setPage('merchant')}>{tr("管理餐品")}</button><button className="button outline" onClick={()=>setPage('kitchen')}>{tr("营业设置")}</button></section></div></section>}
    <div role="alert">{translateError(error)}</div>{pendingOps.length>0&&<section className="notice"><h2>{tr("继续原操作")}</h2>{pendingOps.map(o=><p key={(o.targetId||'')+o.id}>{operationLabel(o)} · {o.kind==='support'?tr("资助"):o.kind==='approval'?tr("授权"):tr("商家操作")} <button className="button outline" onClick={()=>{if(o.targetId&&o.targetId!==session?.targetId){const url=new URL(window.location.href);url.searchParams.set('target',o.targetId);url.hash=['intents','approvals'].includes(o.collection)?'mine/orders':'merchant/overview';window.location.assign(url);return;}if(o.collection==='intents')recover(o.id);else if(o.collection==='approvals')recoverApproval(o.id);else if(o.collection==='publications')recoverCatalog(o.id);else setPage('fulfillment');}}>{tr("查看原操作")}</button></p>)}</section>}{<>{(catalogStatus==='failed')&&<p role="status">{tr("目录正在核验或暂时无法读取。你仍可查看支持记录和商家原操作，恢复未完成的交易。")}</p>}
    {page==='ledger'&&<ImpactProduct api={api}/>}
    {catalogPage&&catalogStatus==='loading'&&<p className="loading" role="status">{tr("核对餐品中…")}</p>}
    {catalogPage&&catalogStatus==='failed'&&<button className="text-button" disabled={busy} onClick={()=>task(loadCatalog)}>{tr("刷新目录")}</button>}
    {catalogPage&&catalogStatus==='ready'&&catalogValue&&
     <Menu {...{catalog,page,money,support,claim,query,setQuery,filter,setFilter,busy}}
      storeId={route.storeId} refresh={()=>task(async()=>{await onRefresh();await loadCatalog();})}/>}
    {page==='merchant'&&identity&&hasKitchen&&<><h1>{tr("餐品管理")}</h1><p>{tr("先保存草稿，再审核发布。修改不会覆盖历史订单的原承诺。")}</p><button className="button" onClick={()=>edit(null)}>{tr("新增餐品")}</button>{drafts.map(d=><article className="panel" key={d.id}><h2>{d.name}</h2><p>{tr("草稿 ·")}{" "}{d.quantity}{" "}{tr("份 ·")}{" "}{money(d.unitPrice)}</p><button className="button outline" onClick={()=>edit(d)}>{tr("编辑草稿")}</button><button className="button" disabled={busy} onClick={()=>publication(d)}>{tr("审核发布")}</button></article>)}</>}
    {page==='orders'&&identity&&<><h1>{tr("我的支持")}</h1><button className="button outline" disabled={busy} onClick={()=>task(async token=>{const result=await api('/orders');if(valid(token))setOrders(result.items);})}>{tr("刷新支持记录")}</button><p className="muted">{tr("每一份支持，都有清楚的去向。")}</p><div className="filters" aria-label={tr("支持记录筛选")}>{[['all',tr("全部")],['pending',tr("待处理")],['confirmed',tr("已确认")],['refunded',tr("已退款")]].map(([v,label])=><button key={v} aria-pressed={orderFilter===v} className={orderFilter===v?'selected':''} onClick={()=>setOrderFilter(v)}>{label}</button>)}</div>{orders.filter(o=>orderFilter==='all'||orderGroup(o)===orderFilter).map(o=><article className="panel" key={o.id}><h2>{o.name}</h2><p>{o.quantity}{" "}{tr("份 ·")}{" "}{money(o.amount)}{" "}{tr("· 原版本")}{" "}{o.version}</p><p>{intentLabel(o.state)}</p><RefundStatus refund={o.refund} quantity={o.quantity} assetSymbol={catalog.asset.symbol}/><button className="button outline" disabled={busy} onClick={()=>recover(o.id)}>{tr("查看原请求")}</button></article>)}{!orders.length&&<p>{tr("暂无支持记录。")}</p>}</>}
    </>}
    {page==='orders'&&identity&&approvals.length>0&&<section><h2>{tr("授权记录")}</h2><p>{tr("额度授权本身不会付款。")}</p>{approvals.map(o=><article className="panel" key={o.id}><p>{o.name} · {money(o.amount)} · {operationLabel(o)}</p><button disabled={busy} onClick={()=>recoverApproval(o.id)}>{tr("查询原授权")}</button></article>)}</section>}
    <KitchenProduct walletClient={walletClient} configuration={configuration} isCurrent={isCurrent} api={api} session={session} active={page==='kitchen'} catalog={catalog} onWalletOperation={onWalletOperation} onChanged={async()=>{await onRefresh();await loadCatalog();}}/><ClosureProduct walletClient={walletClient} configuration={configuration} isCurrent={isCurrent} api={api} session={session} active={page==='kitchen'} catalog={catalog} onWalletOperation={onWalletOperation} onChanged={async()=>{await onRefresh();await loadCatalog();}}/>
    {identity&&['merchant','kitchen'].includes(page)&&catalogOperations.length>0&&<section><h2>{tr("厨房操作历史")}</h2>{catalogOperations.map(o=><article className="panel" key={o.id}><p>{o.name||o.kind} · {operationLabel(o)}</p><button disabled={busy} onClick={()=>recoverCatalog(o.id)}>{tr("查询原厨房操作")}</button></article>)}</section>}
    <MerchantProduct catalog={catalog} walletClient={walletClient} configuration={configuration} isCurrent={isCurrent} api={api} session={session} active={hasKitchen&&['fulfillment','payouts'].includes(page)} viewMode={page==='payouts'?'payouts':'all'} asset={catalog?.asset} onWalletOperation={onWalletOperation}/>
    <VoucherProduct api={api} session={session} active={page==='vouchers'} target={voucherTarget} claimEnabled={catalog?.claimEnabled===true} onLogin={onLogin} onNavigate={()=>setPage('vouchers')}/>
    {visibleModal&&<Dialog title={{draft:tr("编辑餐品草稿"),publication:tr("审核餐品发布"),support:tr("支持餐食"),intent:tr("原资助请求"),approval:tr("本次金额授权"),'catalog-intent':tr("原厨房操作")}[visibleModal.kind]} onClose={()=>setModal(null)}>
      {error&&<p role="alert">{translateError(error)}</p>}{pendingOps.length>0&&<button className="button outline" onClick={()=>setModal(null)}>{tr("查看待处理操作")}</button>}
      {visibleModal.kind==='draft'&&<><fieldset disabled={busy} style={{border:0,padding:0,display:'grid',gap:14}}><label>{tr("餐品名称")}<input value={form.name} onChange={e=>update('name',e.target.value)}/></label><label>{tr("餐品说明")}<textarea value={form.description} onChange={e=>update('description',e.target.value)}/></label><label>{tr("单价（")}{catalog.asset.symbol}）<input inputMode="decimal" value={form.price} onChange={e=>update('price',e.target.value)}/></label><label>{tr("可资助数量")}<input inputMode="numeric" value={form.quantity} onChange={e=>update('quantity',e.target.value)}/></label><label>{tr("资助截止日期（北京时间，当日结束）")}<input type="date" value={form.deadline} onChange={e=>update('deadline',e.target.value)}/></label>{form.windows.map((w,i)=><div key={i}><p>{tr("用餐时段")}{" "}{i+1}{tr("（北京时间，结束可填24:00）")}</p>{w.map((v,j)=><TimeInput key={j} label={tr("用餐时段")+(i+1)+(j?tr("结束"):tr("开始"))} value={v} onChange={value=>update('windows',form.windows.map((row,k)=>k===i?row.map((x,l)=>l===j?value:x):row))}/>)}<DraftHours values={w}/>{form.windows.length>1&&<button onClick={()=>update('windows',form.windows.filter((_,k)=>k!==i))}>{tr("删除此时段")}</button>}</div>)}{form.windows.length<2&&<button onClick={()=>update('windows',[...form.windows,['17:00','20:00']])}>{tr("增加用餐时段")}</button>}<button className="button" onClick={save}>{tr("保存草稿")}</button></fieldset>{visibleModal.saved&&<p role="status">{tr("草稿已保存；公开菜单尚未改变。关闭后可在餐品管理中审核发布。")}</p>}</>}
      {visibleModal.kind==='publication'&&<><h3>{visibleModal.review.name}</h3><p>{visibleModal.review.quantity}{" "}{tr("份 ·")}{" "}{money(visibleModal.review.unitPrice)}</p><p>{tr("审核通过后，使用商家钱包确认发布。")}</p><button className="button" disabled={busy||catalog.publicationEnabled!==true} onClick={confirmPublication}>{tr("准备发布")}</button>{catalog.publicationEnabled!==true&&<p>{tr("发布服务尚未开放。")}</p>}</>}
      {visibleModal.kind==='support'&&<>{configuration?.automaticRefund&&<p className="notice">{tr('本次资助链上确认后180天，未使用餐款将自动退回原钱包，手续费由平台承担。仍有效的餐券可用至原到期时间。')}</p>}<h3>{visibleModal.meal.name}</h3><div className="quantity"><span>{tr("支持份数")}</span>
       <button className="icon" aria-label={tr("减少一份")} disabled={busy||!!visibleModal.review||!/^\d+$/.test(visibleModal.quantity)||BigInt(visibleModal.quantity)<=1n} onClick={()=>setModal({...visibleModal,quantity:String(BigInt(visibleModal.quantity)-1n)})}><Minus size={16}/></button><input aria-label={tr("支持份数")} inputMode="numeric" disabled={busy||!!visibleModal.review} value={visibleModal.quantity} onChange={e=>setModal({...visibleModal,quantity:e.target.value})}/>
       <button className="icon" aria-label={tr("增加一份")} disabled={busy||!!visibleModal.review||!/^\d+$/.test(visibleModal.quantity)||BigInt(visibleModal.quantity)>=BigInt(visibleModal.meal.remaining||0)} onClick={()=>setModal({...visibleModal,quantity:String(BigInt(visibleModal.quantity)+1n)})}><Plus size={16}/></button></div>
       <p className="amount">{tr("总额：")}{(()=>{try{return money(amountFor(visibleModal.meal.unitPrice,visibleModal.quantity));}catch{return tr("请填写整数份数");}})()}</p>{!catalog.fundingEnabled&&<p>{tr("付款功能尚未开放，可以查看餐品及审核金额。")}</p>}{visibleModal.review?<><p>{tr("审核总额：")}{money(visibleModal.review.amount)}</p><AtomicFundingChoice onConfirmed={loadCatalog} key={visibleModal.review.id} api={api} walletClient={walletClient} session={session} configuration={configuration} isCurrent={isCurrent} review={visibleModal.review}>{visibleModal.review.approvalRequired===true?<><p>{tr("请先授权本次金额，授权完成后再确认付款。")}</p><button className="button" disabled={busy||catalog.approvalEnabled!==true||Number(visibleModal.review.expiresAt)<=Date.now()/1000} onClick={prepareApproval}>{tr("授权本次金额")}</button></>:<button className="button" disabled={busy||!catalog.fundingEnabled||Number(visibleModal.review.expiresAt)<=Date.now()/1000} onClick={confirm}>{tr("确认原资助请求")}</button>}</AtomicFundingChoice><button disabled={busy} onClick={()=>setModal({...visibleModal,review:null})}>{tr("修改份数")}</button></>:<button className="button" disabled={busy} onClick={reviewSupport}>{tr("审核资助")}</button>}</>}
      {['intent','catalog-intent','approval'].includes(visibleModal.kind)&&visibleModal.intent.mode==='atomic'&&<AtomicFundingChoice onConfirmed={loadCatalog} key={visibleModal.intent.id} operation={visibleModal.intent} api={api} walletClient={walletClient} session={session} configuration={configuration} isCurrent={isCurrent}/>}{['intent','catalog-intent','approval'].includes(visibleModal.kind)&&visibleModal.intent.mode!=='atomic'&&<><OriginalTransactionRecovery walletClient={walletClient} session={session} configuration={configuration} isCurrent={isCurrent} operation={visibleModal.intent} api={api} onRecovered={result=>setModal({...visibleModal,intent:result})}/><p role="status">{operationLabel(visibleModal.intent)}</p><p>{visibleModal.intent.quantity&&tr("{0} 份",[visibleModal.intent.quantity])}{visibleModal.intent.amount&&` · ${money(visibleModal.intent.amount)}`}</p>{visibleModal.kind==='intent'&&visibleModal.intent.state==='CONFIRMED'?<div className="success-panel"><h3>{tr("谢谢你，为下一位留了一餐。")}</h3><button className="button" onClick={()=>setPage('orders')}>{tr("查看我的支持")}</button><button className="button outline" onClick={()=>setPage('catalog')}>{tr("继续浏览")}</button></div>:watching&&<p>{tr("结果未确认时，可继续查询原请求。")}</p>}{visibleModal.kind==='approval'&&<p>{tr("仅授权本次金额，尚未付款。")}</p>}{visibleModal.kind==='approval'&&visibleModal.intent.state==='CONFIRMED'&&<button className="button" disabled={busy} onClick={continueSupport}>{tr("继续确认资助")}</button>}{visibleModal.intent.state==='PREPARED'&&visibleModal.intent.expiresAt<=Date.now()/1000&&<p>{tr("原请求已过期，尚未发送。请取消未发送操作后重新审核。")}</p>}{visibleModal.intent.state==='PREPARED'&&<button className="button" disabled={busy||!onWalletOperation||!visibleModal.intent.transaction||visibleModal.intent.expiresAt<=Date.now()/1000} onClick={send}>{tr("钱包确认")}</button>}<button className="button outline" disabled={busy} onClick={()=>visibleModal.kind==='intent'?recover(visibleModal.intent.id):visibleModal.kind==='approval'?recoverApproval(visibleModal.intent.id):recoverCatalog(visibleModal.intent.id)}>{tr("查询原请求")}</button>{visibleModal.intent.state==='PREPARED'&&<button className="button outline" disabled={busy} onClick={cancelOperation}>{tr("取消未发送操作")}</button>}</>}
    </Dialog>}
    {page==='home'&&<SiteHow/>}

  </div></div></main><SiteFooter chainId={chainId}/></div>;
}
