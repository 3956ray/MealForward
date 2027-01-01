import React,{useEffect,useRef} from 'react';
import {t as tr} from './locale.mjs';
import {useLanguage,LanguageSwitch} from './locale-react.jsx';
import {BookOpen,Ticket,UserRound,LayoutDashboard,ChevronDown,Heart,ReceiptText,Store,ScanLine,Settings2,Utensils,ArrowLeft,Wallet} from 'lucide-react';

function networkLabel(chainId){
 if(chainId===31337)return tr("本地验收网络 · 31337 · 测试资产无货币价值");
 if(chainId===84532)return tr("Base Sepolia · 测试 USDC 无货币价值");
 if(chainId===10143)return tr("Monad Testnet · 测试资产无货币价值");
 return tr("网络未确认 · 测试资产无货币价值");
}
function Mark(){
 return <svg viewBox="0 0 40 36" width="38" height="34" fill="currentColor" aria-hidden="true">
   <path d="M2 17h36c-.5 9-7 16-18 16S2.5 26 2 17Z"/>
   <path d="M8 13C9.3 6.4 13.7 2 20 2s10.7 4.4 12 11h-6.5C24.8 10 23 8 20 8s-4.8 2-5.5 5Z"/>
 </svg>;
}
export function SiteHeader({chainId,session,onLogin,onLogout,navigate,page}) {
 useLanguage();
 const accountRef=useRef(null);
 useEffect(()=>{
   const close=e=>{if(accountRef.current&&!accountRef.current.contains(e.target))accountRef.current.open=false;};
   document.addEventListener('pointerdown',close);document.addEventListener('focusin',close);
   return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('focusin',close);};
 },[]);
 useEffect(()=>{if(accountRef.current)accountRef.current.open=false;},[page,session?.wallet]);
 const current=['store','home'].includes(page)?'catalog':page;
 const link=(p,label,Icon)=><button key={p} aria-current={current===p?'page':undefined} onClick={()=>navigate(p)}>
   {Icon&&<Icon size={19} aria-hidden="true"/>}<span>{label}</span>
 </button>;
 return <>
  <a className="skip" href="#main-content" onClick={e=>{e.preventDefault();document.getElementById('main-content')?.focus();}}>{tr("跳到菜单")}</a>
  <div className="demo-bar">{networkLabel(chainId)}</div>
  <header className="site-header">
   <a className="brand" href="#home" aria-label={tr("留膳首页")}><Mark/>MealForward</a>
   <nav className="primary-navigation" aria-label={tr("主要导航")}>
    {link('catalog',tr('厨房与餐品'))}
    {link('vouchers',tr('我的餐券'))}
    {link('ledger',tr('善意足迹'))}
   </nav>
   <div className="header-actions">
    <LanguageSwitch/>
    {session?<details ref={accountRef} className="account-navigation" onKeyDown={e=>{
     if(e.key==='Escape'){e.currentTarget.open=false;e.currentTarget.querySelector('summary').focus();}
    }}>
     <summary aria-label={tr('我的')}><UserRound size={17}/><span>{session.wallet.slice(0,6)}…{session.wallet.slice(-4)}</span><ChevronDown size={15}/></summary>
     <div className="account-links" onClick={e=>{if(e.target.closest('button'))e.currentTarget.parentElement.open=false;}}>
      <small>{tr("当前登录钱包")} · {session.wallet.slice(0,6)}…{session.wallet.slice(-4)}</small>
      {link('vouchers',tr('我的餐券'),Ticket)}
      {link('orders',tr('我的支持'),Heart)}
      {session.stores?.length>0&&link('overview',tr('商家工作台'),LayoutDashboard)}
      <button onClick={onLogout}>{tr('退出登录')}</button>
     </div>
    </details>:<button className="button wallet-entry" onClick={()=>onLogin()}><Wallet size={17} aria-hidden="true"/>{tr('钱包登录')}</button>}
   </div>
  </header>
  <nav className="mobile-nav" aria-label={tr("手机导航")}>
   {link('catalog',tr('厨房'),Utensils)}
   {link('vouchers',tr('餐券'),Ticket)}
   {link('orders',tr('我的支持'),Heart)}
   {session?.stores?.length?link('overview',tr('工作台'),LayoutDashboard):link('ledger',tr('善意足迹'),BookOpen)}
  </nav>
 </>;
}
export function SiteHow(){
 useLanguage();
 return <section className="how" id="how">
  <h2>{tr('如何参与')}</h2>
  <div>{[
   ['支持一餐','选择餐品和份数，审核总价后付款。付款确认后，餐食进入可领取池。'],
   ['免费领取','领取手续费由平台承担。保存餐券后，使用领取时的钱包随时找回。'],
   ['到店取餐','出示短时取餐码，商家交餐后确认。链上交餐满180秒后，由平台处理结算。']
  ].map(([title,body])=><details key={title}><summary>{tr(title)}<ChevronDown size={18} aria-hidden="true"/></summary><p>{tr(body)}</p></details>)}</div>
 </section>;
}
export function SiteFooter({chainId}){
 useLanguage();return <footer className="site-footer">
   <a href="#home" className="brand"><Mark/>MealForward</a>
   <nav><a href="#how">{tr("如何参与")}</a><a href="#about">{tr("关于留膳")}</a><a href="#merchant/overview">{tr("商家工作台")}</a><a href="#register">{tr("开设厨房")}</a></nav>
   <small>{networkLabel(chainId)}</small>
 </footer>;
}
export function WorkspaceNav({page,navigate,session,catalog}){
 useLanguage();
 return <aside className="merchant-sidebar">
   <h2>{catalog.stores.find(s=>s.id===session?.stores?.[0])?.name||tr("我的厨房")}</h2>
   <nav aria-label={tr("商家工作台")}>{[
     ['overview','工作台概览',LayoutDashboard],['merchant','商家餐品管理',Store],['fulfillment','验券与结算',ScanLine],
     ['payouts','收款记录',ReceiptText],['kitchen','厨房设置',Settings2]
   ].map(([p,label,Icon])=><button key={p} aria-current={page===p?'page':undefined} onClick={()=>navigate(p)}>
    <Icon size={18} aria-hidden="true"/>{tr(label)}</button>)}</nav>
   <a href="#stores"><ArrowLeft size={16}/>{tr("返回厨房列表")}</a>
 </aside>;
}
export function SiteAbout(){
 useLanguage();return <section className="about">
  <h1>{tr("关于留膳")}</h1>
  <h2>{tr("为下一位留一餐")}</h2><p>{tr("资助者选择厨房与餐品，领取人在原用餐时段到店使用。善意足迹展示餐款的履约去向。")}</p>
  <h2>{tr("每一餐，清楚记录")}</h2><p>{tr("餐款先进入托管合约。商家确认交餐后，满180秒才可结算至原订单的固定商家地址。")}</p>
  <p className="notice">{tr("当前为测试网版本。免费托管服务休眠期间，自动结算会延迟，唤醒后继续处理原任务。餐券的原时段和有效期以领取记录为准。")}</p>
 </section>;
}
