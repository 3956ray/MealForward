import {useEffect,useRef} from 'react';

// Only reconcile the original request. A missing response never resubmits
// a payment, signs a message, or creates a second claim.
export function useReceipt(path,api,accept){
 const apply=useRef(accept);
 apply.current=accept;
 useEffect(()=>{
   if(!path)return;
   let active=true,attempt=0,timer;
   function schedule(){
     if(active&&attempt<16)timer=setTimeout(check,Math.min(1500+attempt*500,5500));
   }
   async function check(){
     if(!active)return;
     attempt++;
     try{
       const value=await api(path);
       if(!active)return;
       if(['CONFIRMED','REJECTED','REVERTED','CANCELLED'].includes(value.state)){
         apply.current(value);return;
       }
     }catch(error){if(error.status===401||error.status===403)return;}
     schedule();
   }
   schedule();
   return ()=>{active=false;clearTimeout(timer);};
 },[path,api]);
}
