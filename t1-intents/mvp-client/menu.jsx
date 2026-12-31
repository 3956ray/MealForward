import React,{useState,useEffect} from 'react';
import {Search,RefreshCw,Clock3,ChevronDown,ArrowLeft,MapPin,ArrowUpRight} from 'lucide-react';
import {t as tr} from './locale.mjs';
import {useLanguage} from './locale-react.jsx';
import {beijingInput,timeLabel} from './catalog-state.mjs';
import {filterMeals} from './ux-state.mjs';
import {localTime,localHours,pickupSummary} from './pickup-hours.mjs';

const pictures=['hero-meal.jpg','bowl.jpg','vegetables.jpg'];
export function Menu({catalog,page,storeId,money,support,claim,refresh,busy,query,setQuery,filter,setFilter}) {
 useLanguage();
 const [now,setNow]=useState(()=>Math.floor(Date.now()/1000));
 useEffect(()=>{
   const tick=()=>setNow(Math.floor(Date.now()/1000));
   // Schedule boundary seconds instead of reformatting the entire catalogue
   // every second. The first claimable second is one second past the minute.
   const nextMinute=(Math.floor(now/60)+1)*60;
   let next=now%60===0?now+1:nextMinute;
   for(const meal of catalog.meals){
     const deadline=Number(meal.fundingDeadline);
     if(deadline>now&&deadline<next)next=deadline;
   }
   const id=setTimeout(tick,Math.max(10,next*1000-Date.now()+5));
   document.addEventListener('visibilitychange',tick);
   return ()=>{clearTimeout(id);document.removeEventListener('visibilitychange',tick);};
 },[catalog,now]);
 const single=page==='store';
 const kitchen=id=>catalog.stores.find(s=>s.id===id);
 const localZone=Intl.DateTimeFormat().resolvedOptions().timeZone;
 const all=filterMeals(catalog,query,filter,single?storeId:null,now);
 const list=all.map(meal=>({meal,pickup:pickupSummary(meal,now)}))
   .filter(({meal,pickup})=>{
     if(filter==='all')return true;
     const store=kitchen(meal.storeId);
     if(meal.closed||store?.closed||store?.syncPending)return false;
     return filter!=='claim'||catalog.claimEnabled===true&&pickup.count>0n;
   });
 return <section className="menu" id="stores">
  {single&&<a className="back" href="#stores"><ArrowLeft size={16}/>{tr('返回厨房列表')}</a>}
  <div className="menu-intro">
   <div><h1>{single?kitchen(storeId)?.name||tr('厨房暂不可用'):tr('今天的菜单')}</h1>
    <p>{single?kitchen(storeId)?.announcement:tr('为自己领一餐，或请下一位吃饭。')}</p>
   </div>
   <div className="search-box">
    <label><Search size={19} aria-hidden="true"/><input type="search" aria-label={tr('寻找厨房或餐品')} placeholder={tr('搜索厨房、餐名')} value={query} onChange={e=>setQuery(e.target.value)}/></label>
    <button className="icon" onClick={refresh} disabled={busy} title={tr('刷新目录')} aria-label={tr('刷新目录')}><RefreshCw size={17}/><span className="sr-only">{tr('刷新目录')}</span></button>
   </div>
  </div>
  <div className="menu-bar">
   <div className="filters" role="group" aria-label={tr('餐品筛选')}>
    {[['all','全部餐品'],['claim','可领取'],['support','可资助']].map(([key,text])=>
     <button key={key} aria-pressed={key===filter} onClick={()=>setFilter(key)}>{tr(text)}</button>)}
   </div>
   <small><Clock3 size={14}/>{tr('你的当地时间')} · {localZone?.replaceAll('_',' ')}</small>
  </div>
  <div className={'store-grid'+(list.length===1?' single-meal':'')}>
   {list.map(({meal,pickup})=>{
     const store=kitchen(meal.storeId);
     const expired=Number(meal.fundingDeadline)<=now;
     const available=!meal.closed&&!store?.closed&&!store?.syncPending;
     const canFund=available&&meal.listed&&!expired&&BigInt(meal.remaining||0)>0n;
     const canClaim=available&&catalog.claimEnabled===true&&pickup.count>0n;
     const image=pictures[catalog.meals.indexOf(meal)%pictures.length];
     const slots=pickup.slots.length?[...new Set(pickup.slots.map(w=>localHours(w,now)))].join(' / '):localHours(meal.windows,now);
     return <article className="store-card" key={meal.storeId+':'+meal.id}>
      <div className="store-photo">
       <img src={'./assets/'+image} alt={tr('餐食示意图，以商家餐品说明为准')} loading="lazy"/>
       <span>{tr('餐食示意')}</span>
      </div>
      <div className="store-body">
       <a className="store-heading" href={'#store/'+encodeURIComponent(meal.storeId)}><MapPin size={15}/>{store?.name}<ArrowUpRight size={14}/></a>
       <div className="meal-name"><h2>{meal.name}</h2><strong>{money(meal.unitPrice)}</strong></div>
       <div className="meal-meta">
        <span><Clock3 size={16}/>{pickup.opening?tr('取餐 · {0}',[localTime(pickup.opening.nextPickupAt)]):slots}</span>
        {canClaim&&<span className="available">{tr('可领取 {0} 份',[String(pickup.count)])}</span>}
       </div>
       {!available?<p>{tr(store?.syncPending?'店铺正在核对链上记录，暂时不能新增资助或领取。':'店铺已永久停业，未交餐餐券已失效，餐款按原资助退回。')}</p>:
        catalog.claimEnabled!==true?<p>{tr('自助领取尚未开放。')}</p>:
        pickup.opening?<p className="next-slot">{tr('下次可领 · {0}',[localTime(pickup.opening.nextClaimAt,true,true)])}</p>:
        !canClaim&&<p>{tr('等待资助')}</p>}
       {store?.restingToday&&<p>{tr('今日休息')}</p>}
       {meal.metadataPending&&<p>{tr('餐品更新正在同步；已有餐券仍按原版本使用。')}</p>}
       {expired&&meal.listed&&<p>{tr('已过资助截止时间')}</p>}
       <div className="meal-actions">
        {filter!=='support'&&<button className="button" disabled={!canClaim} onClick={()=>claim(meal)}>{tr('领取餐食')}</button>}
        {filter!=='claim'&&<button className={filter==='support'||!canClaim?'button':'button outline'} disabled={!canFund} onClick={()=>support(meal)}>{tr('支持餐食')}</button>}
       </div>
       <details className="meal-details">
        <summary>{tr('查看详情')}<ChevronDown size={15}/></summary>
        <p>{meal.description}</p>
        {store?.announcement&&<p>{tr('商家公告：')}{store.announcement}</p>}
        <p>{store?.hours?tr('营业时间（北京时间）：{0}',[store.hours.map(w=>w.map(timeLabel).join('–')).join(' / ')]):tr('营业时间待商家设置')}</p>
        <p>{tr('用餐时段（北京时间）：')}{meal.windows.map(w=>w.map(timeLabel).join('–')).join(' / ')}</p>
        {canFund&&<p>{tr('可资助')} {meal.remaining} {tr('份 · 截止')} {beijingInput(meal.fundingDeadline).replace('T',' ')} (UTC+8)</p>}
        {!meal.listed&&!meal.closed&&<p>{tr('已停止新资助；已获资助餐食的领取不受下架影响。')}</p>}
        <p>{tr('取餐时段以餐券为准')}</p>
       </details>
      </div>
     </article>;
   })}
  </div>
  {!list.length&&<section className="empty">
   <h2>{tr(!catalog.meals.length?'暂无已发布餐品。商家草稿不会显示在这里。':filter==='claim'&&!query?'没有可立即领取的餐食':'暂时没有匹配的餐品')}</h2>
   {(query||filter!=='all')&&<button className="button outline" onClick={()=>{setQuery('');setFilter('all');}}>{tr('清除筛选')}</button>}
  </section>}
 </section>;
}
