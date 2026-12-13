# MealForward 开发接手基线 · 2026-12-13

## 先确认工作树

用户指定主库 /Users/mili/Documents/Developer/mealforward-phase6-release，与同名项目其他 worktree 分开。先读根 HANDOFF 和 AGENTS，再读 [.agents 项目技能](../../.agents/skills/verify-mealforward/SKILL.md) 与 [Feature Map](../../.agents/skills/verify-mealforward/features/README.md)。README 开头仍为历史 CP 阶段。

[GitHub PR 48](https://github.com/3956ray/MealForward/pull/48) open/draft，head codex/mealforward-product-mvp-20261031 与本地均为 4285f31fae93e6dbc35d0a44f47e174c48cbcb6e，base codex/mealforward-t1f-phase6-release-review-20261026。检查开始时 1,489 个跟踪文件，19 个修改，89 个未跟踪，暂存区空。未跟踪含 10 个产品及测试文件、11 个技能文件、1 份退款规格及 67 个验证文件。单独 checkout HEAD、只复制 git diff 都会丢 V4 部分依赖。先按产品、测试、验证工具、脱敏证据分类审阅，避免将全部运行目录直接提交。

## 代码地图与数据流

| 区域 | 接手入口及边界 |
|---|---|
| 当前网页 | t1-intents/mvp-client/catalog-entry.jsx → catalog-product.jsx，site-route.mjs、site-layout.jsx、voucher-product.jsx、closure-product.jsx、refund-status.jsx。build:catalog 输出 t1-intents/public/product-v2 |
| 线上入口 | t1-intents/product-v3/server-entry.mjs 创建多目标运行时。product-v2/host.mjs 提供网页和 API，multi-target-runtime.mjs 分发目标与 impact，runtime.mjs 组合 SIWE、业务及后台循环 |
| 状态 | product-v2/schema.sql 版本 1，mf_product_v2 的会话、挑战、预会话及 state。store.mjs 锁根行，target-store.mjs 隔离版本，platform-outbox.mjs 统一平台账户 nonce。数据库角色 mf_product_v2_runtime。本轮未查询云数据库、迁移实况或实时积压 |
| 业务 | publication、approval、atomic-funding、service、claims、redemption、auto-settlement、auto-refund、chain-adapter 分工。未知结果保留原操作，只查原 Hash。平台签名和任务执行不交给模型 |
| 合约 | mvp-contracts/contracts/ProductCatalog → ProductFunding → ProductEscrow、V3、V4。每个版本独立托管。V2 旧结算，V3 自动结算，V4 增加逐份长期退款。旧目标保持原资金归属 |
| 历史区 | 根 src、server、contracts、tests、cp30-backend、cp30-contracts、各 harness、indexer、pilot、staging、t1-intents/mvp 和 T1 旧试点按历史用途保留。旧 T0、CP30 #3560 不恢复。本站不从根 Vite demo 启动 |
| CI | .github/workflows/mealforward-product-v2.yml 使用 Node 22、Foundry 1.3.1。product-v2/v3-entrypoints.test.mjs 已导入 V3 测试。路径过滤未包含仅 product-v3 或 .agents 的修改，不能假设每次变更均触发 CI |

资助走精确 approve + fund，支持钱包批处理需另核验。批次固定付款人、版本、份数和金额。平台付 Gas 发券，钱包冷却与份额在后端和链上均核对，跨版本由后台补足。Voucher 为合约记录，QR 为最多 120 秒的链下短码。商家验码并取得处理权后确认实际交餐，redeem 校验平台短时许可，记录交餐。满 180 链上秒后 settle 才向固定商家付款。V4 自每笔资助区块时间满 180 天后停止新领，原有效券保留至到期，未用款退原付款人。永久停业另有立即撤券规则。延时不证明实际交付，也不保证到点立即执行。

## 公网与本地的差异

[Render 入口](https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html) 服务 srv-dbjv7lnf3r2c73d7ri50，Free，自动部署关闭，dep-dbmj0kmk1f9s73b5g3qg 为 live，提交 e5aa6e0ec538890fb77197b5e3080e706121d17f。[该提交 CI 成功](https://github.com/3956ray/MealForward/actions/runs/42145208661)。HEAD 未查到对应工作流。历史运行模式 web-with-worker，本轮未读取环境变量。

匿名 GET 首页、catalog.mjs、configuration、catalog、impact?days=all 均 200。配置为 Monad Testnet 10143，V3 0x8718838C4B21519AEA83733DD9dC559B4cef7cae，自动结算开启，策略 7200 秒。目录 1 厨房 1 餐品，资助与领取开关开启。汇总 complete、stale=false，累计 5 份，4 可领，1 已结算。旧 V2 清单为 0x999Edd25dBB7716D63a5360350dbD892b82312bD。没有发起公网钱包交易、重验链上余额或新浏览器验收。

本地 acceptance-stack.mjs:78 直接创建单目标 host，host.mjs:11 默认走 makeProductRuntime。impact 路由只挂在 multi-target-runtime.mjs:27，线上入口另启动 tickImpact。由此可解释此前本机看板提示，属源码判断，尚未浏览器复现。V3 入口仍要求登记目标版本为 3，不能直接接收 V4。

## 可复现验证

本机 Node 24.21.0、Forge 1.9.0、Solc 0.8.28。默认重建额外加入 @openzeppelin/=node_modules/@openzeppelin/，V2/V3 部署校验均触发 UNPINNED_DEPLOYMENT_ARTIFACT。独立构建去掉自动推断后两份创建码匹配原值，部署审核回归通过。保留原 hash。以下命令从主库执行。

```sh
(cd mvp-contracts && FOUNDRY_AUTO_DETECT_REMAPPINGS=false forge test --offline --force --summary)
npm run build:catalog --prefix t1-intents/mvp-client
npm test --prefix t1-intents/mvp-client
node --test --test-concurrency=1 t1-intents/product-v2/*.test.mjs t1-intents/mvp-runtime.test.mjs t1-intents/mvp/http.test.mjs
MEALFORWARD_RUN_LOCAL_ACCEPTANCE=1 MEALFORWARD_RUN_LOCAL_NONCE=1 MF_TEST_LOCAL_PROVIDER=1 MEALFORWARD_RUN_LOCAL_SEED=1 node --test --test-concurrency=1 t1-intents/product-v2/acceptance-stack.test.mjs t1-intents/product-v2/nonce-cancellation.test.mjs t1-intents/product-v2/seed-acceptance.test.mjs t1-intents/mvp-client/tests/product-network.test.mjs
node .agents/skills/verify-mealforward/scripts/run.mjs verify-v4
```

前端首轮因临时目录 EPERM 中断，获本机写权限后通过。默认套件合约 127 通过，后台含兼容测试 328 通过 3 跳过，前端 185 通过 1 跳过。显式启用后两组复测 22/22 和 5/5 通过，其中新增覆盖 4 项，去重后共 644 项通过。[V4 结果](runs/2026-12-13T03-33-28-696Z-493dc384/result.json) 和 [清理](runs/2026-12-13T03-33-28-696Z-493dc384/cleanup.json) 证明本地 HTTP、PG17、Anvil、三角色合成登录、发布、资助、领取、交餐、自动结算及到期退款。未运行全仓历史套件、全部 CI 步骤或独立安全审计。11 月 19 日旧预览只有启动记录，勿复用历史端口。

## LangChain 与 Pstack 接续建议

当前搜索未发现 LangChain、LangGraph 或 LangSmith 已接入。按用户“后续开发”理解，先作为开发辅助，具体产品用途待定。本轮未安装依赖。

1. 先保存完整候选和工具的可复现版本，补 CI 构建差异、路径触发与本地统计入口。按 F01–F05 补三角色浏览器验收，统计单列，单独记录 V4 停业与长期退款。
2. 首个 LangChain 任务建议做只读核查助手。输入功能编号和问题，只读取许可的规格、源码索引、脱敏验证摘要及公开聚合状态。输出需求依据、实测日期、版本、证据链接、未测项。旧证据不得覆盖新失败，不把代码推断写成用户决定。
3. 用已知案例验收助手。应能回答线上版本、180 秒与 180 天的区别、短码和链上记录的区别、UNKNOWN 的恢复限制。缺失或矛盾证据要指出，避免输出私密券、凭据和原始交易包。保留现有确定性执行器处理资金。
4. 每次迭代由 Pstack 风格的 verify-mealforward 维护功能地图，先定义预期再启动、检查实例、实际操作、留证、清理并核验证据。LangChain 可辅助整理结果，验收结论以可复现证据为准。
