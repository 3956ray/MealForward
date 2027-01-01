import {ReceiptNetwork} from './use-receipt.jsx';
import {t as tr,translateError} from './locale.mjs';
import {useLanguage} from './locale-react.jsx';
import React,{useCallback,useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {WalletPicker} from './wallet-picker.jsx';
import {CatalogProduct,Dialog} from './catalog-product.jsx';
import {createProductWallet,validateProductConfiguration} from './product-network.mjs';
import {createProductJournal,executeProductOperation} from './product-wallet.mjs';
import {validateProductChallenge} from './product-login.mjs';

/** Separate entry; no legacy role/payer/transaction guard is relaxed. */
export function CatalogEntry({fetchImpl=fetch,walletFactory=createProductWallet}) {
 useLanguage();
  const [session,setSession]=useState(null),[providers,setProviders]=useState([]),[open,setOpen]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
  const [targetId,setTargetId]=useState(()=>new URLSearchParams(globalThis.location?.search||'').get('target')||''),[targets,setTargets]=useState([]);
  const [chainId,setChainId]=useState(null);
  const targetRef=useRef(targetId);targetRef.current=targetId;
  const walletRef=useRef(null),epoch=useRef(0),csrf=useRef(null),attempt=useRef(null),signingOut=useRef(null),sessionRef=useRef(null),journalRef=useRef(null);
  const [step,setStep]=useState('');
  const dialog=useRef(null);
  sessionRef.current=session;
  function clearIdentity(){
    epoch.current++;
    csrf.current=null;
    sessionRef.current=null;
    setSession(null);
  }
  function revokeIfAuthenticated(id){
    if(id.authenticated){
      // A cancellation while /me is pending must not keep this session alive
      // or clear a newer sign-in's cookie if logout finishes after a retry.
      void api('/auth/logout',{method:'POST',body:{},preserveCookie:true}).catch(()=>{});
    }
  }
  function cancelLogin(){
    const id=attempt.current;
    if(id){
      attempt.current=null;
      id.abort.abort();
      revokeIfAuthenticated(id);
      clearIdentity();
      setBusy(false);
    }
    setStep('');setError('');
  }
  function closeLogin(){
    const opened=dialog.current;
    dialog.current=null;
    opened?.abort.abort();
    cancelLogin();setOpen(false);
    opened?.onCancel?.();
  }
  function loginError(e){
    const codes=[e?.code,e?.cause?.code,e?.cause?.cause?.code].map(String);
    if(codes.some(code=>code==='4001'||code==='ACTION_REJECTED')||e?.name==='UserRejectedRequestError')
      return '已取消钱包授权或签名。需要登录时可重新选择钱包。';
    if(codes.includes('-32002'))
      return '钱包有一项待处理请求，请先在钱包中完成或取消。';
    if(e?.message==='LOCAL_WALLET_SELECTION_REQUIRED'||e?.code===4100&&location.hostname==='127.0.0.1')return '请先选择本地测试身份。';
    if(e?.message==='CHALLENGE_EXPIRED_OR_CONSUMED')return '签名请求已过期，请重新登录。';
    if(e?.message==='WALLET_LOGIN_REJECTED')return '签名未通过验证，请核对钱包后重试。';
    const message=e?.message||'';
    if(['PRODUCT_WALLET_ACCOUNT_OR_NETWORK','PRODUCT_WALLET_CONTEXT_CHANGED'].includes(message))return '钱包已变化，请重新登录。';
    if(['请在钱包中选择 Base Sepolia。','PRODUCT_CONFIGURATION_UNVERIFIED','INVALID_LOGIN_CHALLENGE','登录身份不匹配。','钱包已变化，请重新登录。','新产品登录尚未接通。','请选择可用的钱包账户。','请在钱包中选择本地验收网络。','请在钱包中选择 Monad Testnet。','此钱包未连接到 Monad Testnet。若不支持该网络，请改用 MetaMask。'].includes(message))return message;
    return '钱包登录未完成，请检查连接后重试。';
  }
  const api=useCallback(async(path,options={})=>{
    const ticket=epoch.current;
    const headers={'Content-Type':'application/json'},method=options.method||'GET';
    if(targetRef.current)headers['x-mf-product-target']=targetRef.current;
    if(csrf.current)headers['x-mf-product-v2-csrf']=csrf.current;
    if(path==='/auth/logout'&&options.preserveCookie)headers['x-c1-preserve-session-cookie']='1';
    if(path==='/auth/pre-session')headers['x-mf-product-v2-bootstrap']='1';
    const response=await fetchImpl('/v1/product'+path,{method,headers,signal:options.signal,credentials:'same-origin',cache:'no-store',...(options.body?{body:JSON.stringify(options.body)}:{})});
    let value;try{value=await response.json();}catch{throw Error('新产品服务尚未接通。');}
    if(!response.ok){
      if(response.status===401&&epoch.current===ticket){
        if(sessionRef.current)setError('登录已过期，请使用原钱包重新登录。');
        clearIdentity();
      }
      const error=Object.assign(Error(value.error==='PRODUCT_NOT_CONNECTED'?tr("新产品服务尚未开放，原钱包版仍可使用。"):value.error||tr("请求未完成，请查询原记录。")),{code:value.error,status:response.status});
      if(response.status===409&&value.error==='CLAIM_WINDOW_UNAVAILABLE'){
        error.nextClaimAt=value.nextClaimAt;
        error.nextPickupAt=value.nextPickupAt;
      }
      throw error;
    }
    if(epoch.current!==ticket)throw Error('钱包已变化，请重新登录。');
    if(method==='GET'&&/^\/(intents|approvals|catalog-operations|merchant\/operations)\/[a-zA-Z0-9_-]+$/.test(path)&&['SEND_UNKNOWN','HASH_BOUND'].includes(value.state)&&sessionRef.current){
      const record=journalRef.current?.get(sessionRef.current.wallet,value);
      if(record?.txHash&&!value.txHash&&record.txHash!==value.candidateHash){
        await api(path+'/hash',{method:'POST',body:{txHash:record.txHash}});
        if(epoch.current!==ticket)throw Error('钱包已变化，请重新登录。');
        value=await api(path+'/reconcile',{method:'POST',body:{}});
      }
    }
    return value;
  },[fetchImpl]);
  useEffect(()=>{
    const invalidate=()=>{
      if(attempt.current?.connected){
        cancelLogin();setError('钱包已变化，请重新登录。');return;
      }
      if(sessionRef.current){
        setError('钱包已变化，请重新登录。');
        // Revoke only this session. Never expire a newer login's cookie on a late response.
        void api('/auth/logout',{method:'POST',body:{},preserveCookie:true}).catch(()=>{});
      }
      clearIdentity();
    };
    try{journalRef.current=createProductJournal();}catch{}
    walletRef.current=walletFactory({onChange:invalidate,onDiscovery:()=>setProviders(walletRef.current?.providers()||[])});
    setProviders(walletRef.current.providers());
    return()=>{dialog.current?.abort.abort();dialog.current=null;cancelLogin();clearIdentity();walletRef.current?.dispose();};
  },[walletFactory]);
  useEffect(()=>{let live=true;api('/configuration').then(c=>{if(!live)return;
    try{setChainId(validateProductConfiguration(c,location.origin).chainId);}catch{setChainId(null);}
    setTargets(c.targets||[]);if(!targetRef.current&&c.targetId){const oldLink=globalThis.location?.hash?.startsWith('#voucher=');const selected=oldLink?c.targets?.find(t=>t.automaticSettlement!==true)?.id:c.targetId;if(selected){targetRef.current=selected;setTargetId(selected);}}}).catch(()=>{});return()=>{live=false;};},[api]);
  async function switchTarget(id){
    if(!targets.some(t=>t.id===id)||busy||dialog.current||attempt.current)return;const previous=sessionRef.current,previousCsrf=csrf.current;epoch.current++;sessionRef.current=null;setSession(null);setBusy(true);setError('');setChainId(null);targetRef.current=id;setTargetId(id);
    const url=new URL(location.href);url.searchParams.set('target',id);url.hash='';window.history.replaceState(null,'',url);
    try{const config=await api('/configuration');setChainId(validateProductConfiguration(config,location.origin).chainId);walletRef.current.configure(config);const ticket=epoch.current;
      if(previous){const inspected=await walletRef.current.inspect();if(ticket!==epoch.current||inspected.account?.toLowerCase()!==previous.wallet.toLowerCase()||inspected.chainId!==config.chainId)throw Error('钱包已变化，请重新登录。');const me=await api('/me');if(ticket!==epoch.current||me.wallet?.toLowerCase()!==previous.wallet.toLowerCase())throw Error('登录身份不匹配。');csrf.current=previousCsrf;setSession(me);}
    }catch(e){csrf.current=null;setSession(null);setError(e.message);}finally{setBusy(false);}
  }
  function prepareLogin(opened){
    // Only fetch public capabilities. Never probe accounts, connect or request
    // a signature until the visitor explicitly chooses a wallet.
    const signal=opened.abort.signal;
    opened.ready=null;
    opened.pending=Promise.all([api('/identity/setup',{signal}),api('/configuration',{signal})])
      .then(([setup,configuration])=>{
        const target=validateProductConfiguration(configuration,location.origin);
        if(setup.walletLoginEnabled!==true||setup.walletLoginChainId!==target.chainId||setup.walletLoginOrigin!==location.origin)
          throw Error('新产品登录尚未接通。');
        opened.ready=target;
        return target;
      }).catch(error=>({error}));
  }
  function openLogin({onCancel}={}){
    if(dialog.current||attempt.current||busy||sessionRef.current)return;
    const opened={abort:new AbortController(),onCancel};
    dialog.current=opened;
    setError('');setOpen(true);
    prepareLogin(opened);
  }
  async function login(providerId){
    const opened=dialog.current;
    if(!opened||attempt.current||signingOut.current||busy||sessionRef.current)return;
    const id={abort:new AbortController()};
    const request=(path,options)=>api(path,{...options,signal:id.abort.signal});
    attempt.current=id;
    const active=()=>attempt.current===id&&dialog.current===opened;
    const ensureActive=()=>{if(!active())throw Error('钱包已变化，请重新登录。');};
    setBusy(true);setError('');setStep('正在核对登录网络…');
    try {
      // With completed preflight the extension receives eth_requestAccounts
      // directly in the wallet row's click handler, without a second site CTA.
      const configuration=opened.ready||await opened.pending;
      ensureActive();
      if(configuration.error)throw configuration.error;
      setChainId(configuration.chainId);
      const wallet=walletRef.current;
      wallet.configure(configuration);
      wallet.select(providerId);
      setStep('请在钱包中确认连接。');
      const connection=await wallet.connect(),ticket=epoch.current;
      ensureActive();
      if(!/^0x[0-9a-f]{40}$/i.test(connection.account||'')||BigInt(connection.account)===0n)throw Error('请选择可用的钱包账户。');
      if(connection.chainId!==configuration.chainId){
        const phantom=providers.some(p=>p.id===providerId&&p.name==='Phantom');
        throw Error(configuration.profile==='local-acceptance'?'请在钱包中选择本地验收网络。':
          configuration.chainId===84532?'请在钱包中选择 Base Sepolia。':phantom?'此钱包未连接到 Monad Testnet。若不支持该网络，请改用 MetaMask。':'请在钱包中选择 Monad Testnet。');
      }
      id.connected=true;
      const check=()=>{ensureActive();if(epoch.current!==ticket)throw Error('钱包已变化，请重新登录。');};
      const checkAccount=async()=>{
        const live=await wallet.inspect();check();
        if(live.chainId!==configuration.chainId||live.account?.toLowerCase()!==connection.account.toLowerCase())
          throw Error('钱包已变化，请重新登录。');
      };
      setStep('正在核对登录网络…');
      const pre=await request('/auth/pre-session',{method:'POST',body:{}});check();
      if(typeof pre.csrf!=='string'||!pre.csrf)throw Error('登录身份不匹配。');
      csrf.current=pre.csrf;
      const challenge=await request('/identity/wallet/challenge',{method:'POST',body:{address:connection.account}});check();
      await checkAccount();
      validateProductChallenge(challenge,connection.account,location.origin,configuration);
      setStep('连接成功，请在钱包中签名登录。');
      const signature=await wallet.signMessage(connection.account,challenge.message,check);check();
      await checkAccount();
      setStep('正在验证签名和账户…');
      const result=await request('/identity/wallet/login',{method:'POST',body:{challengeId:challenge.challengeId,signature}});check();
      if(typeof result.csrf!=='string'||!result.csrf)throw Error('登录身份不匹配。');
      csrf.current=result.csrf;
      id.authenticated=true;
      const identity=await request('/me');check();
      await checkAccount();
      if(identity.wallet?.toLowerCase()!==connection.account.toLowerCase())throw Error('登录身份不匹配。');
      sessionRef.current=identity;
      setSession(identity);setOpen(false);
    } catch(e){
      if(active()){
        revokeIfAuthenticated(id);clearIdentity();setError(loginError(e));
        prepareLogin(opened);
      }
    } finally{
      if(active()){
        if(sessionRef.current)dialog.current=null;
        attempt.current=null;setBusy(false);setStep('');
      }
    }
  }
  async function refresh(){
    const ticket=epoch.current,previous=sessionRef.current;
    if(!previous)return;
    const me=await api('/me');
    if(ticket!==epoch.current)return;
    if(me.wallet?.toLowerCase()!==previous.wallet.toLowerCase()){
      clearIdentity();setError('登录身份不匹配。');throw Error('登录身份不匹配。');
    }
    setSession(me);
  }
  async function sendOperation(operation){
    const ticket=epoch.current,currentSession=sessionRef.current,configuration=await api('/configuration');
    if(!journalRef.current)journalRef.current=createProductJournal();
    const result=await executeProductOperation({operation,session:currentSession,configuration,wallet:walletRef.current,api,journal:journalRef.current,isCurrent:()=>ticket===epoch.current&&sessionRef.current?.wallet===currentSession?.wallet});
    if(result.state==='CONFIRMED')await refresh();return result;
  }
  async function logout(){
    if(signingOut.current)return;
    epoch.current++;sessionRef.current=null;setSession(null);setError('');setBusy(true);
    // Read the outgoing session header before clearing local state.
    signingOut.current=api('/auth/logout',{method:'POST',body:{}});
    csrf.current=null;
    try{await signingOut.current;}
    catch(e){if(e.status!==401)setError('本页已退出，服务端退出结果未确认。');}
    finally{signingOut.current=null;setBusy(false);}
  }
  const cancellationEpoch=epoch.current;
  return <ReceiptNetwork.Provider value={chainId}><CatalogProduct key={targetId} chainId={chainId} walletClient={walletRef.current} configuration={()=>api('/configuration')} isCurrent={()=>epoch.current===cancellationEpoch&&sessionRef.current?.wallet===session?.wallet} api={api} session={session} onLogin={openLogin} onLogout={logout} onRefresh={refresh} onWalletOperation={sendOperation}/>{targets.length>1&&<details className="container history-target"><summary>{tr("查看历史订单与餐券")}</summary><label>{tr("订单范围")}<select aria-label={tr("业务版本")} disabled={busy||open} value={targetId} onChange={e=>switchTarget(e.target.value)}>{targets.map(t=><option key={t.id} value={t.id}>{tr(t.label)}</option>)}</select></label>{targets.find(t=>t.id===targetId)?.acceptingFunding===false&&<p>{tr("这里保留历史餐券与订单，已资助餐食仍可领取；新增资助请切换新版业务。")}</p>}</details>}{open&&<Dialog title={tr("钱包登录")} onClose={closeLogin}>
    {!busy?<>
      <p className="wallet-intro">{tr("请在钱包中确认登录签名。不会付款，也不收取 Gas。")}</p>
      <WalletPicker providers={providers} choose={login}/>
      {!providers.length&&<p>{tr("未发现钱包扩展。请在钱包内置浏览器打开此页面，或安装钱包后刷新。")}</p>}
    </>:<div className="wallet-review">
      <p role="status">{tr(step)}</p>
      <small>{tr("取消后，若钱包窗口仍打开，请在钱包中拒绝请求。")}</small>
      <button type="button" className="button outline wallet-cancel" onClick={closeLogin}>{tr("取消")}</button>
    </div>}
    <p role="alert">{translateError(error)}</p>
  </Dialog>}{error&&!open&&<p className="container" role="alert">{translateError(error)}</p>}</ReceiptNetwork.Provider>;
}
if(document.getElementById('root'))createRoot(document.getElementById('root')).render(<CatalogEntry/>);
