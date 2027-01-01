import {test} from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {build} from 'esbuild';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import React,{act,createElement as h} from 'react';
import {createRoot} from 'react-dom/client';

test('only Base keeps checking the original receipt after 16 reads and stops on confirmation',async t=>{
 const dom=new JSDOM('<main></main>');
 Object.assign(globalThis,{window:dom.window,document:dom.window.document,IS_REACT_ACT_ENVIRONMENT:true});
 const dir=await mkdtemp(tmpdir()+'/mf-receipt-');
 t.after(async()=>{dom.window.close();await rm(dir,{recursive:true,force:true});});
 const entry=new URL('../use-receipt.jsx',import.meta.url);
 await build({entryPoints:[entry.pathname],outfile:dir+'/hook.mjs',format:'esm',alias:{react:new URL(import.meta.resolve('react')).pathname},bundle:true,external:[new URL(import.meta.resolve('react')).pathname]});
 const {ReceiptNetwork,useReceipt}=await import(dir+'/hook.mjs');
 t.mock.timers.enable({apis:['setTimeout']});
 for(const [network,stop] of [[31337,17],[10143,17],[84532,62],[84532,Infinity]]){
  const root=createRoot(document.querySelector('main'));
  let reads=0,confirmed=0;
  const api=async path=>{
   assert.equal(path,'/original');
   return {state:++reads===stop?'CONFIRMED':'PENDING'};
  };
  function Probe(){useReceipt('/original',api,()=>confirmed++);return null;}
  await act(async()=>root.render(h(ReceiptNetwork.Provider,{value:network},h(Probe))));
  for(let i=0;i<120;i++)await act(async()=>{t.mock.timers.tick(30000);});
  assert.equal(reads,network===84532?Math.min(106,stop):16);
  assert.equal(confirmed,stop===62?1:0);
  await act(async()=>root.unmount());
 }
});
