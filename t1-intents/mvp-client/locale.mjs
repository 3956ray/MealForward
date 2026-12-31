import en from './messages-en.json' with {type:'json'};
import es from './messages-es.json' with {type:'json'};
import ui from './messages-ui.mjs';

const key='mf-language';
const listeners=new Set();
const locales={zh:'zh-CN',en:'en-US',es:'es-419'};
const copy=new Map(Object.keys(en).map(zh=>[zh,{en:en[zh],es:es[zh]}]));
for(const [zh,translations] of Object.entries(ui))copy.set(zh,translations);
// Some recoverable errors arrive as already translated messages, then the user
// changes language. Translate only known system copy. Never translate meal names.
const reverse=new Map();
for(const [zh,translations] of copy){
  for(const text of Object.values(translations))reverse.set(text,zh);
}

export function preferredLanguage(locale){
  const tag=typeof locale==='string'?locale.toLowerCase().split('-')[0]:'';
  return Object.hasOwn(locales,tag)?tag:'zh';
}
function resolveLanguage(value){
  if(Object.hasOwn(locales,value))return value;
  // Only use the browser's locale in the client. Server rendering has no device preference.
  return preferredLanguage(globalThis.window===globalThis?globalThis.navigator?.language:undefined);
}
let language;
export function getLanguage(){
  if(language===undefined){
    let stored;
    try{stored=globalThis.localStorage?.getItem(key);}catch{/* Private browsing may block storage. */}
    language=resolveLanguage(stored);
  }
  return language;
}
export const getLocale=()=>locales[getLanguage()];
function notify(){for(const fn of listeners)fn();}
export function setLanguage(value){
  if(typeof value!=='string'||!Object.hasOwn(locales,value))return;
  language=value;
  try{globalThis.localStorage?.setItem(key,value);}catch{/* In-memory preference still works. */}
  notify();
}
function storageChanged(event){
  if(event.key!==key&&event.key!==null)return;
  language=resolveLanguage(event.newValue);
  notify();
}
export function subscribeLanguage(fn){
  if(!listeners.size)globalThis.window?.addEventListener('storage',storageChanged);
  listeners.add(fn);
  return()=>{
    listeners.delete(fn);
    if(!listeners.size)globalThis.window?.removeEventListener('storage',storageChanged);
  };
}
export function t(message,values){
  if(typeof message!=='string')return message;
  const source=copy.has(message)?message:reverse.get(message)??message;
  const lang=getLanguage();
  const result=copy.get(source)?.[lang]??source;
  if(lang==='es'&&source==='{0} 份'&&String(values?.[0])==='1')return '1 porción';
  return values?result.replace(/\{(\d+)\}/g,(match,index)=>String(values[index]??match)):result;
}
// Translate system errors at display time. Technical codes are retained for recovery.
const errors={
 WALLET_OPERATION_PENDING:'你还有一笔待处理操作，请先继续或取消原操作。',
 OPERATION_EXPIRED:'审核已过期。请查询原请求；尚未发送时可取消并重新审核。',
 REVIEW_EXPIRED:'审核已过期，请重新核对金额与条件。',
 UNAUTHENTICATED:'请使用原钱包重新登录。',
 ACTION_REJECTED:'你取消了钱包确认，请查看原操作状态。',
 CLAIM_COOLDOWN:'还未到下一次可领取时间，请查看已有餐券。',
 PRODUCT_NOT_CONNECTED:'服务正在恢复，请稍后重试。',
 REGISTRATION_PENDING:'厨房登记正在处理中，请继续原登记。',
 WRONG_CHAIN:'请在钱包中切换到 Monad Testnet。',
 ACCOUNT_CHANGED:'钱包账户已改变，请使用当前钱包重新登录。',
 SESSION_EXPIRED:'登录已过期，请使用原钱包重新登录。',
 Failed_to_fetch:'网络连接中断，请重试查询原记录。'
};
export function translateError(message){const known=errors[message==='Failed to fetch'?'Failed_to_fetch':message];if(known)return t(known);if(typeof message==='string'&&/^[A-Z][A-Z0-9_]{2,}$/.test(message))return t('暂时无法完成，请查看原操作状态。')+' ('+message+')';return t(message);}
