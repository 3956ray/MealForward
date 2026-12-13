import React from 'react';
import {t as tr,getLocale} from './locale.mjs';
import {formatAmount} from './catalog-state.mjs';
export function RefundStatus({refund,quantity,assetSymbol='USDC'}){
 if(!refund)return null;
 if(!refund.verified)return <p role="status">{tr('退款状态暂时无法核验，请稍后刷新。')}</p>;
 const paid=BigInt(refund.refundedQuantity||'0'),all=paid===BigInt(quantity),due=refund.chainTime>=refund.availableAt;
 const label=all?'已退款':refund.pending?'退款处理中':refund.delayed?'退款延迟':paid>0n?'部分已退款':due?'已到退款期限':'等待退款期限';
 return <section aria-label={tr('退款进度')} className="notice"><strong>{tr(label)}</strong>
 <p>{tr('未使用餐款退款日期：')}{new Intl.DateTimeFormat(getLocale(),{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Shanghai'}).format(refund.availableAt*1000)}{tr('（北京时间）')}</p>
 {paid>0n&&<p>{tr('已退回原资助钱包：')}{formatAmount(refund.refundedAmount)} {assetSymbol} · {String(paid)} {tr('份')}</p>}
 {due&&BigInt(refund.protectedQuantity||'0')>0n&&<p>{tr('仍有效的餐券可继续使用，到期未用部分再退款。')}</p>}
 {!all&&<p>{tr('平台承担退款手续费；到期不代表已经到账，已交餐部分正常结算。')}</p>}
 {(refund.transactions||[]).length>0&&<details><summary>{tr('查看退款交易')}</summary>{refund.transactions.map(t=><p key={t.txHash} style={{overflowWrap:'anywhere'}}>{t.txHash}</p>)}</details>}
 </section>;
}
