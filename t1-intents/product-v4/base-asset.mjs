import {keccak256,zeroPadValue} from 'ethers';
import {base} from './base-sepolia.mjs';

export async function verifyBaseAsset(provider,block){
 const [code,slot,implementation,decimals,symbol]=await Promise.all([
   provider.getCode(base.asset,block),provider.getStorage(base.asset,base.slot,block),
   provider.getCode(base.implementation,block),
   provider.call({to:base.asset,data:'0x313ce567',blockTag:block}),
   provider.call({to:base.asset,data:'0x95d89b41',blockTag:block})
 ]);
 if(keccak256(code)!==base.assetCodeHash||slot!==zeroPadValue(base.implementation,32)||
    keccak256(implementation)!==base.implementationHash||BigInt(decimals)!==6n||
    symbol!=='0x'+'20'.padStart(64,'0')+'4'.padStart(64,'0')+'55534443'.padEnd(64,'0'))
   throw Error('BASE_USDC_PIN_MISMATCH');
}
