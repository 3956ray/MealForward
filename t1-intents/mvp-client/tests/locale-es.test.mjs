import {test,afterEach} from 'node:test';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {JSDOM} from 'jsdom';
import en from '../messages-en.json' with {type:'json'};
import es from '../messages-es.json' with {type:'json'};
import ui from '../messages-ui.mjs';
import {getLocale,setLanguage,t,translateError} from '../locale.mjs';
import {priceInput,draftPayload,formatAmount,amountFor} from '../catalog-state.mjs';

afterEach(()=>setLanguage('zh'));

test('all published ES strings are non-empty, preserve parameter slots and avoid source-language leakage',()=>{
  assert.deepEqual(Object.keys(es).sort(),Object.keys(en).sort());
  const slots=value=>Array.from(value.matchAll(/\{(\d+)\}/g),m=>m[1]).sort();
  for(const [source,target] of [...Object.entries(es),...Object.entries(ui).map(([zh,tr])=>[zh,tr.es])]){
    assert.ok(target?.trim(),source);
    assert.deepEqual(slots(target),slots(source),source);
    assert.doesNotMatch(target,/\p{Script=Han}/u,source);
  }
});

test('client startup recognizes regional Spanish or English and respects a stored choice across tabs',async()=>{
  const built=await build({entryPoints:[new URL('../locale.mjs',import.meta.url).pathname],bundle:true,write:false,format:'iife',globalName:'languageTest'});
  for(const [browser,preference,expected] of [
    ['es-AR',null,'es'],['es-CO','en','en'],['es-PE','zh','zh'],['en-CA',null,'en'],
    ['en-US','es','es'],['fr-FR',null,'zh'],['es-CL','bad','es']
  ]){
    const {window}=new JSDOM('',{url:'https://example.test',runScripts:'outside-only'});
    try{
      Object.defineProperty(window.navigator,'language',{value:browser});
      if(preference)window.localStorage.setItem('mf-language',preference);
      window.eval(built.outputFiles[0].text);
      const locale=window.languageTest;
      assert.equal(locale.getLanguage(),expected,browser);
      const unsubscribe=locale.subscribeLanguage(()=>{});
      window.dispatchEvent(new window.StorageEvent('storage',{key:'mf-language',newValue:'es'}));
      assert.equal(locale.getLocale(),'es-419');
      window.dispatchEvent(new window.StorageEvent('storage',{key:'mf-language',newValue:null}));
      assert.equal(locale.getLanguage(),locale.preferredLanguage(browser));
      unsubscribe();
    }finally{window.close();}
  }
});

test('Spanish translates wallet and payout states, preserves Beijing deadlines and recovers errors across language changes',()=>{
  setLanguage('es');
  assert.equal(getLocale(),'es-419');
  assert.equal(t('钱包登录'),'Iniciar sesión');
  assert.equal(t('厨房 {0}',[3]),'Cocina 3');
  assert.equal(t('{0} 份',[1]),'1 porción');
  assert.equal(t('{0} 份',[2]),'2 porciones');
  assert.equal(t('确认已交餐'),'Confirmar entrega');
  assert.equal(t('结算已经完成'),'Pago completado');
  assert.equal(t('商家输入的菜名'),'商家输入的菜名');
  const expiry=t('下次可领取时间（北京时间） {0}',['17:00:01']);
  assert.match(expiry,/17:00:01.*UTC\+8/);
  assert.match(t('未来两小时内没有取餐时段，未占用领取资格。'),/dos horas/);
  const error=translateError('CLAIM_COOLDOWN');
  assert.match(error,/otra comida/);
  setLanguage('en');
  assert.equal(translateError(error),translateError('CLAIM_COOLDOWN'));
  assert.equal(t('Cocina {0}',[3]),'Kitchen 3');
  setLanguage('zh');
  assert.equal(translateError(error),translateError('CLAIM_COOLDOWN'));
});

test('Spanish decimal keyboards and a language change preserve amounts in base units with no float conversion',()=>{
  const draft={name:'Sopa',description:'Con arroz',price:'7,000001',quantity:'3',deadline:'2099-03-01',windows:[['11:00','14:00']]};
  setLanguage('es');
  const before=draftPayload(draft,6);
  assert.equal(before.unitPrice,'7000001');
  assert.equal(formatAmount(before.unitPrice,6),'7.000001');
  assert.equal(amountFor(before.unitPrice,before.quantity),'21000003');
  assert.equal(priceInput('0,123',6),'123000');
  assert.equal(priceInput('8,50',6),'8500000');
  assert.equal(priceInput('9007199254740993,01',2),'900719925474099301');
  for(const invalid of ['1,000','42,345','1.234,56','1,234.56','12,34,56','0,0000001','7,','0,0','7e2']){
    assert.throws(()=>priceInput(invalid,6),invalid);
  }
  let message;
  try{priceInput('1,000',6);}catch(error){message=error.message;}
  assert.match(translateError(message),/punto decimal/);
  assert.throws(()=>priceInput('1,1',0));
  setLanguage('zh');
  assert.deepEqual(draftPayload(draft,6),before);
  setLanguage('en');
  assert.match(translateError(message),/decimal point/);
  assert.deepEqual(draftPayload(draft,6),before);
});
