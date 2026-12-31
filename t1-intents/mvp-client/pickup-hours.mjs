import {claimWindowBlock,windowEnd} from '../product-v2/claim-window.mjs';
import {getLocale,t} from './locale.mjs';

// Convert the daily, immutable UTC+8 intervals for display. Each local end is
// formatted separately so dates around midnight and DST remain meaningful.
const day=86400, offset=8*3600;
export function localTime(seconds,includeDate=true,secondsVisible=false,timeZone){
  const options={hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone};
  if(secondsVisible)options.second='2-digit';
  if(includeDate)Object.assign(options,{day:'numeric',month:'short'});
  return new Intl.DateTimeFormat(getLocale(),options).format(seconds*1000);
}
export function localHours(windows, now=Math.floor(Date.now()/1000),timeZone){
  const start=Math.floor((now+offset)/day)*day-offset;
  return windows.map(([a,b])=>{
    if(a===0&&b===1440)return t('全天可取');
    const next=start+(start+b*60<=now?day:0);
    const startAt=next+a*60,endAt=next+b*60;
    const date=new Intl.DateTimeFormat('en-CA',{timeZone});
    const rollover=date.format(startAt*1000)!==date.format(endAt*1000);
    return localTime(startAt,false,false,timeZone)+'–'+localTime(endAt,false,false,timeZone)+(rollover?' (+1)':'');
  }).join(' · ');
}
export function pickupSummary(meal,now){
  const options=meal.pickupOptions??[{windows:meal.windows,quantity:meal.claimable??'0'}];
  let count=0n,opening=null,current=false;
  const slots=[];
  for(const {windows,quantity} of options){
    if(!/^\d+$/.test(quantity)||BigInt(quantity)===0n||!windows?.length)continue;
    const blocked=claimWindowBlock(windows,now);
    if(blocked){
      if(!opening||blocked.nextClaimAt<opening.nextClaimAt)opening=blocked;
    }else{
      count+=BigInt(quantity);
      current ||= windowEnd(windows,now)>0;
      slots.push(windows);
    }
  }
  return {count,current,slots,opening:count?null:opening};
}
