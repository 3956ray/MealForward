# 留膳 V4 三角色界面回归 · 2026-12-13

独立分支 `codex/mealforward-v4-pstack-20261213`，测试版本 [2dd2aca](https://github.com/3956ray/MealForward/commit/2dd2aca9968f79f2221a5489ab957775d9069dd3)。[上轮报告](2026-12-13-p1.md)记录了修复前表现。本次仅改目录前端、测试和 Pstack 指引，合约、付款接口及线上服务均未改动。

## 三个回归点

| 位置 | 修复和验证 |
| --- | --- |
| 页眉、页脚 | [入口](../../t1-intents/mvp-client/catalog-entry.jsx)沿用钱包配置校验，验证通过后传入 chainId。[布局](../../t1-intents/mvp-client/site-layout.jsx)按网络显示。Chrome 中文和英文均在两处显示本地 31337。10143 的 Monad Testnet、配置不可信时的中性提示由组件测试覆盖。 |
| 可资助数量 | [目录](../../t1-intents/mvp-client/catalog-product.jsx)在确认资助、切换钱包和进入目录时重新读取，旧响应无法覆盖新快照。读取失败时隐藏过期库存并提供重试。从下单到领取使用同一标签页，未重载。发布 3 份，资助 2 份，付款成功弹窗背后的目录、[从订单返回](runs/2026-12-13T06-31-51-795Z-b2861fff/04-donor-return.jpg)、[切换领取者](runs/2026-12-13T06-31-51-795Z-b2861fff/05-recipient.jpg)以及链上 getOffer 都显示剩余可资助 1 份。可领取数量与可资助数量分别判断。 |
| 交餐和结算 | [商家界面](../../t1-intents/mvp-client/merchant-product.jsx)用“交餐已确认”描述交餐事实，收款状态按结算列表展示。查询已确认原操作和进入收款页时重新读取，防止旧响应覆盖。[结算前](runs/2026-12-13T06-31-51-795Z-b2861fff/08-pending.jpg)仅收款列表内该餐品显示待结算。[结算后](runs/2026-12-13T06-31-51-795Z-b2861fff/09-settled.jpg)刷新两个列表，查看原处理并查询原操作。两处交餐状态一致，收款列表为“6 TEST · 已结算”，未残留该餐待结算提示。 |

## Pstack 验收路径

[实例检查](runs/2026-12-13T06-31-51-795Z-b2861fff/doctor.json)和[版本摘要](runs/2026-12-13T06-31-51-795Z-b2861fff/provenance.json)确认 PG17、Anvil 31337、V4，页面和目录均返回 200。新建的合成钱包通过本地 EIP-1193 桥在 Chrome 确认。使用预置厨房，未直接调用业务 API 代替浏览器操作。[操作记录](runs/2026-12-13T06-31-51-795Z-b2861fff/actions.json)仅保存操作名、时间与选定结果。

1. 商家保存青菜香菇饭草稿，每份 6 TEST，全天供应，审核并发布。[资助前](runs/2026-12-13T06-31-51-795Z-b2861fff/01-offer.jpg)可资助 3 份，领取禁用。
2. 支持者审核两份，[精确授权 12 TEST](runs/2026-12-13T06-31-51-795Z-b2861fff/02-approval.jpg)，独立确认[资助交易](runs/2026-12-13T06-31-51-795Z-b2861fff/03-funded.jpg)。“我的支持”显示原版本 1 和独立授权记录。
3. 领取者登录后[确认领取一份](runs/2026-12-13T06-31-51-795Z-b2861fff/06-claim.jpg)。平台发起，原生币余额不变，券有效 7200 秒。页面生成 120 秒二维码，使用其六位码手动验券，未用摄像头。
4. 商家核对同一餐品及价格，[锁定餐券](runs/2026-12-13T06-31-51-795Z-b2861fff/07-locked.jpg)，确认按钮在声明模拟交付前禁用。勾选后模拟交餐并用商家钱包核销，查询原操作。06:36:23 UTC 关闭测试页，后台实例继续运行，未快进。
5. [等待期](runs/2026-12-13T06-31-51-795Z-b2861fff/waiting.json)交餐后第 22 个链上秒商家增量为 0。[最终核账](runs/2026-12-13T06-31-51-795Z-b2861fff/settled.json)按发布与资助条款、同一批次和同一张券关联事件。商家交餐块 264 未转款，平台在块 447 发起结算，相隔 183 秒。同一结算交易由托管转给原商家 6 TEST，余额增量一致。托管余额与负债均为 69 TEST，等于预置 63 加本次资助 12 减结算 6。
6. 同一保存链接在匿名状态提示登录，支持者登录得到 VOUCHER_NOT_FOUND，两者均不含私密详情。原领取者可以找回[已使用的餐券](runs/2026-12-13T06-31-51-795Z-b2861fff/10-used.jpg)，出码按钮已禁用。

## 复现与边界

四项新增回归在原版本失败，修复后通过。开启本地提供者后前端 190/190 通过，无跳过。[GitHub CI](https://github.com/3956ray/MealForward/actions/runs/49077130148) 两任务成功，[127 项合约测试与六项产物比对](runs/2026-12-13T06-31-51-795Z-b2861fff/ci-49077130148.json)通过。

```sh
MF_TEST_LOCAL_PROVIDER=1 npm test --prefix t1-intents/mvp-client
npm run build:catalog --prefix t1-intents/mvp-client
node .agents/skills/verify-mealforward/scripts/run.mjs preview-v4
```

等待 PREVIEW_READY，按 [Feature Map](../../.agents/skills/verify-mealforward/features/README.md) F02–F04 操作，只用本轮地址。结束时 Ctrl+C，核对[清理报告](runs/2026-12-13T06-31-51-795Z-b2861fff/cleanup.json)与[证据复核](runs/2026-12-13T06-31-51-795Z-b2861fff/after-cleanup.json)。短码、二维码、私密链接、会话和签名不归档。

覆盖本地三角色主流程。未用外部钱包、真实资金或公网签名，未复测摄像头、原子支付、多人并发、停业及长期退款的浏览器分支。
