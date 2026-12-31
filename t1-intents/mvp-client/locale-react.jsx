import React,{useEffect,useSyncExternalStore} from 'react';
import languageIcon from './language-icon.mjs';
import {getLanguage,getLocale,setLanguage,subscribeLanguage} from './locale.mjs';

const titles={en:'Choose language',es:'Elegir idioma',zh:'选择语言'};
const labels={en:'EN',es:'ES',zh:'中文'};
export function useLanguage(){
  return useSyncExternalStore(subscribeLanguage,getLanguage,()=> 'zh');
}
export function LanguageSwitch(){
  const language=useLanguage();
  useEffect(()=>{
    document.documentElement.lang=getLocale();
    document.title=language==='zh'?'留膳 · MealForward':'MealForward';
  },[language]);
  return <label className="language-switch" title={titles[language]}>
    <img src={languageIcon} width="24" height="24" alt="" aria-hidden="true" style={{flexShrink:0}}/>
    <span className="language-current" aria-hidden="true">{labels[language]}</span>
    <select aria-label={language==='es'?'Idioma / Language / 语言':'Language / 语言'} value={language} onChange={e=>setLanguage(e.target.value)}>
      <option value="es" lang="es-419">Español</option>
      <option value="en" lang="en">English</option>
      <option value="zh" lang="zh-CN">中文</option>
    </select>
  </label>;
}
