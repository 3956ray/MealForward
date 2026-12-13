import React,{useEffect,useRef,useState} from 'react';
import jsQR from 'jsqr';
import {t as tr} from './locale.mjs';
import {useLanguage} from './locale-react.jsx';

// Frames stay in memory. A scan only fills the field, never checks or redeems a voucher.
export function PickupScanner({onCode,decode=jsQR}){
 useLanguage();
 const video=useRef(null),receive=useRef(onCode);
 receive.current=onCode;
 const [active,setActive]=useState(false),[error,setError]=useState('');
 useEffect(()=>{
  if(!active)return;
  let closed=false,stream,timer;
  const element=video.current;
  const stop=()=>{
   closed=true;
   clearTimeout(timer);
   stream?.getTracks().forEach(track=>track.stop());
   stream=null;
   element.srcObject=null;
  };
  const fail=()=>{
   if(closed)return;
   stop();setActive(false);setError('无法使用相机，请允许相机权限或手动输入六位码。');
  };
  const canvas=document.createElement('canvas');
  function scan(){
   if(closed)return;
   try{
    if(element.readyState>=2&&element.videoWidth&&element.videoHeight){
     const scale=Math.min(1,720/Math.max(element.videoWidth,element.videoHeight));
     const w=canvas.width=Math.max(1,Math.round(element.videoWidth*scale));
     const h=canvas.height=Math.max(1,Math.round(element.videoHeight*scale));
     const ctx=canvas.getContext('2d',{willReadFrequently:true});
     ctx.drawImage(element,0,0,w,h);
     const result=decode(ctx.getImageData(0,0,w,h).data,w,h);
     if(result){
      stop();setActive(false);
      if(typeof result.data==='string'&&/^[0-9]{6}$/.test(result.data))receive.current(result.data);
      else setError('不是六位取餐码，请重新扫码或手动输入。');
      return;
     }
    }
    timer=setTimeout(scan,180);
   }catch{fail();}
  }
  async function start(){
   try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
    if(closed){stop();return;}
    element.srcObject=stream;
    await element.play();
    scan();
   }catch{fail();}
  }
  void start();
  return stop;
 },[active,decode]);
 return <div className="pickup-scan">
  {active&&<video aria-label={tr('对准取餐二维码')} ref={video} muted playsInline/>}
  <button type="button" className="button outline" onClick={()=>{setError('');setActive(!active);}}>
   {active?tr('关闭相机'):tr('开启相机扫码')}
  </button>
  {error&&<p role="alert">{tr(error)}</p>}
 </div>;
}
