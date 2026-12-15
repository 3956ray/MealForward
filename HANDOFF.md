# MealForward 交接 · 2026-12-15

当前仓库 [3956ray/MealForward](https://github.com/3956ray/MealForward/tree/main)。将开发基线 3aecdb4 整理到 main，正在验收。GitHub 推送和本次 CI 结果待核对。版本、测试步骤与归档见 [README](README.md)。

## 公开环境

- [公网入口](https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html) 北京时间 09:35:21 上线。LaoDao 的 [Render 服务](https://dashboard.render.com/web/srv-dbjv7lnf3r2c73d7ri50) 部署 dep-dcg9i3cs728c73c96h60，自动部署仍关闭。发布分支 [codex/mealforward-product-mvp-20261031](https://github.com/3956ray/MealForward/tree/codex/mealforward-product-mvp-20261031)，[应用提交 d575657f1650197e0ad993117c7496c75e243cdc](https://github.com/3956ray/MealForward/commit/d575657f1650197e0ad993117c7496c75e243cdc)，[PR #48](https://github.com/3956ray/MealForward/pull/48) 未合并。codex/mealforward-v4-pstack-20261213 以 5488f23 为开发基线，V4 未上线。
- 将 bb8d117 的钱包选择、显式签名、取消和账户核对相关改动移到发布分支，保留原 V3 server-entry、V2 历史目标和交易逻辑。两份 npm 锁文件统一到 ws 8.23.2，生产依赖审计均为零。构建用 npm run build:catalog --prefix t1-intents/mvp-client，本地 MF_TEST_LOCAL_PROVIDER=1 npm test --prefix t1-intents/mvp-client 共 193 项通过。[GitHub Actions](https://github.com/3956ray/MealForward/actions/runs/49438914057) candidate 与 legacy-auth 成功。推送自动触发的 Vercel 预览中 mealforward、real-testnet-pilot 成功，experience-sandbox 的 node build-experience-preview.mjs 退出 1。三个均为预览，与本次 Render 服务独立。
- [公网截图](docs/verification/2026-12-15-live-wallet.jpg)。Chrome 实测 Sign in 后仅显示可用的 MetaMask 与 Phantom 图标行，Close、重新打开、Esc 生效，退出后仍未登录。未连接真实扩展、签名或发起交易。签名阶段取消与迟到响应见前端测试。公网 index.html、catalog.mjs、catalog.css 均 200 且与构建逐字节一致。脚本 SHA-256 为 123c738af8b5910178ceb0ea0384449e31a81fe2d7cb07aae260e398eba859b5。登录已启用且来源匹配。Monad Testnet 10143，V3 0x8718838C4B21519AEA83733DD9dC559B4cef7cae。目录 1 家，统计 complete、stale=false，5 份中 4 可领、1 已结算。
- Supabase ketfrukrcuosrqynnsay 私有 mf_product_v2，原迁移 20261102021140_product_v2_private_runtime，schema 1。只读汇总 revision 33061 → 33129，前后 pending、delayed、unresolved 都为 0，lowBalance、backlogAlert 为 false。mf_product_v2_runtime 无 state 删除和 schema 创建权限。未迁移、改密钥或调整权限。上线后检查 Render 应用错误日志未见 error/fatal。
- 下一步如需核验真实扩展，由用户本人选择账户、核对地址和请求后决定是否签名。若需回退，恢复上个 Render 部署 dep-dbmj0kmk1f9s73b5g3qg（e5aa6e0），保留现有账务和链目标，重新核对脚本、登录、目录和 worker。旧版本含本轮已替换的 ws 依赖，应优先修复前端。不得重发未知交易。

## 开发与交接

- 工作路径为本仓库根目录。原 V4 分支 codex/mealforward-v4-pstack-20261213，工作基线 3aecdb492adee069285707019d0621d521ec7c71。[原交接与历史验收记录](https://github.com/3956ray/MealForward/blob/3aecdb492adee069285707019d0621d521ec7c71/HANDOFF.md)。
- 产品入口、前端设计任务、隔离启动和 CI 见 [README](README.md)。V2 历史合约 0x999Edd25dBB7716D63a5360350dbD892b82312bD，V3 部署配置见 [approved-deployments.json](t1-intents/product-v3/approved-deployments.json)。本地 V4 仅在 31337 用临时测试数据运行。
- 继续 [整站设计和直达钱包](docs/juice-1/FRONTEND-BRIEF.md)。交接材料只定义目标，实际登录仍含网页二次确认。改版时同步中英文本、同一钱包签名、取消与迟到响应、账户切换和 F06。改版还需桌面与移动端视觉验收及本人真实扩展验证。
- 恢复历史文件先在独立分支检出 [归档](https://github.com/3956ray/MealForward/tree/archive/v4-before-cleanup-20261215)，按需恢复和复测。旧 main 位于 archive/main-before-cleanup-20261215。不要重写共享历史，不操作旧 CP30 #3560、实库或链上资金。
