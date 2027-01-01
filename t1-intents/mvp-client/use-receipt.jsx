import {createContext,useContext,useEffect,useRef} from 'react';

export const ReceiptNetwork=createContext(null);

// Only reconcile the original request. A missing response never resubmits
// a payment, signs a message, or creates a second claim.
export function useReceipt(path,api,accept){
 const base=useContext(ReceiptNetwork)===84532;
 const apply=useRef(accept);
 apply.current=accept;
 useEffect(()=>{
   if(!path)return;
   let active=true,attempt=0,timer;
   function schedule(){
     if(!active)return;
     if(attempt<16)timer=setTimeout(check,Math.min(1500+attempt*500,5500));
     // Allow up to 45 more minutes for Base finality without a new submission.
     else if(base&&attempt<106)timer=setTimeout(check,30000);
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
 },[path,api,base]);
}
