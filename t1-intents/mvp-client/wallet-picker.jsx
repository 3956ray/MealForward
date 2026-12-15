import React from 'react';
import {ChevronRight, Wallet} from 'lucide-react';
import {t as tr} from './locale.mjs';
import {logos} from './wallet-logos.mjs';

export function WalletPicker({providers,choose}){
 const wallets=['MetaMask','Phantom'].map(name=>({
  name,provider:providers.find(p=>p.name===name)
 }));
 for(const provider of providers){
  if(!Object.hasOwn(logos,provider.name))wallets.push({name:provider.name,provider});
 }
 return <div className="wallet-choices">
  {wallets.map(({name,provider})=>
   <button type="button" key={provider?.id??'missing-'+name} className="wallet-choice"
    disabled={!provider} onClick={()=>choose(provider.id)}>
    {Object.hasOwn(logos,name)?<img src={logos[name]} width="40" height="40" alt=""/>:<Wallet size={28} aria-hidden="true"/>}
    <span>{tr(name)}</span>
    {provider?<ChevronRight size={20} aria-hidden="true"/>:<small>{tr('未检测到')}</small>}
   </button>)}
 </div>;
}
