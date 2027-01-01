# MealForward 交接 · 2027-01-01

## Base Sepolia 双钱包演练 · 测试分支

- [独立分支](https://github.com/3956ray/MealForward/tree/codex/mealforward-base-sepolia) 从 d1e491e 继续，产品提交 9db768e，补充测试 80df869。无 PR、合并、公开部署、迁移、权限修改或公网签名。main 仍为 b7fd478。回退开发环境可检出 d1e491e，不需线上回滚。
- [范围、证据及复跑](docs/verification/2027-01-01-base-sepolia/README.md)。Base Sepolia 84532 公共 RPC 只读。Circle 测试 USDC 本机分叉部署 V4，7 USDC 授权核对成功，金额偏差一个最小单位被拒，未划转。两次区块时间差 1217 与 1422 秒，已延长页面回执轮询。仍需验证两小时领取的实际可用时长。
- 前端 231、服务端 368、Foundry 146、三组 Pstack HTTP 回归通过。浏览器历史记录见下，本次钱包为模拟提供者，实际扩展签名和公开链资金闭环待验。[产品 CI](https://github.com/3956ray/MealForward/actions/runs/53115636413) 与[补充测试 CI](https://github.com/3956ray/MealForward/actions/runs/53115921873) 各三项任务通过。
- 推送后复核 Render V3 仍为 d575657，Supabase 原库 schema 1、revision 38061，最近 worker 时间北京时间 13:42:59，当时 pending、unresolved、delayed 为零。16:56 查询时记录已过三小时，需核实常驻结算能力。部署、发券、验券账户、测试 ETH 和费用策略仍待准备。保持原服务与历史目标隔离。

## 菜单、钱包和 V4 · 独立开发分支

- [3956ray/MealForward](https://github.com/3956ray/MealForward) 的 `codex/mealforward-redesign-20270101` 从领取时段 P0 的 `dfc085b` 开始。产品与测试提交 `d78ddc29bde6b20607ab8a32008d36507e1b0d7b`。无合并、无 PR、无站点发布。GitHub CI 需按分支最新提交查看，下面 P0 的旧 CI 不覆盖本轮。
- [产品范围](PRODUCT.md) · [视觉与交互](DESIGN.md) · [三角色证据](docs/verification/2027-01-01-redesign/README.md) · [合约检查](docs/verification/2027-01-01-contracts/README.md)。从 `t1-intents/mvp-client/catalog-entry.jsx` 进入。新版菜单采用已资助版本时段，保留原始 UTC+8 承诺并展示用户当地时间。支持中英西三语。选择 MetaMask 或 Phantom 后直接请求连接及 SIWE，取消、切账号和未决交易恢复仍有保护。
- [本地步骤](README.md) 中 `preview-v4` 为每轮创建隔离的本地测试合约、PostgreSQL 17、模拟账户和后台工作进程。228 项前端、365 项服务与兼容性、146 项 Foundry、适配器及三套 Pstack 集成通过。Chrome 实测领取者未花 Gas，商家交餐后第 183 秒收到 7 TEST，只结算一次。清理后已和原哈希比对。没有使用用户钱包、私钥或真实资产，没有验证真实餐食交付。
- 未修改生产数据库、权限、迁移、合约字节码或线上运行配置。公开入口仍指向 [Render V3](https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html#stores)，上次核实的服务、部署 d575657、数据库及链信息见下方，不能视作今天的健康检查。本轮只在本机 Anvil 31337 部署了 V4，原有 CP30 和所有未决原交易保持不动。
- 公网阻塞。Phantom 已弃用 Monad 支持，待定是否转 Base Sepolia 84532。详见 [V4 产物和部署预检](t1-intents/product-v4/README.md)。还要确认资产、发券与验券权限、部署账户、费用上限、常驻结算和真实扩展签名。预检认识目标不代表前端、服务端、索引与历史路由已经迁移。独立安全审计和 Forge lint 警告复核未完成。仅回退本次开发可新建分支检出 `dfc085b`，不动公开状态，保留验收证据。

## P0 领取时段 · 仅独立分支

- [功能分支 codex/mealforward-claim-window-20261229](https://github.com/3956ray/MealForward/tree/codex/mealforward-claim-window-20261229) 从 main 的 b7fd4784f6c08bc5cfe5e240280c0a754f3e9c7c 建立。应用与测试提交 [d3b293d424888258130706b451ad043675cb6d48](https://github.com/3956ray/MealForward/commit/d3b293d424888258130706b451ad043675cb6d48)，其后仅补验收证据和交接。最新文档 HEAD 见[分支提交](https://github.com/3956ray/MealForward/commits/codex/mealforward-claim-window-20261229)。未创建 PR、合并、部署、迁移或签署任何公网交易。
- 用户确认若领取后两小时内没有可取餐时段，拒绝领取，不占资格，直接提示下次可领时间。检查锁定版本的北京时间供餐时段。17:00 开餐最早 15:00:01 可领，到期瞬间不可核销。按正交集实施，没有增加额外到店缓冲。时段、队列、延迟入块、冻结交易边界和复跑步骤见 [Pstack 三角色证据](docs/verification/2026-12-29-claim-window/README.md)及 [F03](.agents/skills/verify-mealforward/features/claim.md)。
- 本轮 [GitHub CI #52503688730](https://github.com/3956ray/MealForward/actions/runs/52503688730) 三任务通过。完整本地回归通过 138 项合约、354 项服务端和 207 项前端。三轮 HTTP 集成和一轮 Chrome 三角色使用 PostgreSQL 17、Anvil 31337 合成账户。被拒餐品已领和钱包冷却均为零，同一账户可立即领另一餐。关闭浏览器标签后 183 秒结算 7 TEST。已核查证据与清理。未验证真人钱包、现场交餐或公网新功能。
- 推送后只读核对 Render 仍是下方 V3 服务与部署 d575657，自动部署关闭，三个 Vercel 项目部署 ID 未变。实库只读汇总在北京时间 18:44 为 revision 37646，pending、unresolved、delayed 为 0，lowBalance 为 false。后台时间停在 18:20:41，不能据此保证公网实时结算。数据库、权限、链目标沿用下方发布记录。
- 后续若评估发布，需先单独复核 V4 新字节码、旧合约兼容性和真实值守条件。旧 V2/V3 没有新增的入块时段保护。当前无需线上回滚。要恢复开发基线可另建分支检出 b7fd478，保留证据。禁止恢复冻结 CP30 或重新发送 UNKNOWN。

## 历史交接 · 2026-12-15

[3956ray/MealForward · 默认分支 main](https://github.com/3956ray/MealForward/tree/main) 已从 83ccc99 快进到 [整理提交 02079677a5a7b557ac3b10db6ce62117cd62b89f](https://github.com/3956ray/MealForward/commit/02079677a5a7b557ac3b10db6ce62117cd62b89f)。本次记录所在的后续提交仅更新交接和验收文档。[最新提交](https://github.com/3956ray/MealForward/commits/main/) 可查，检出后运行 `git rev-parse HEAD`。未修改发布分支、旧开发分支或 PR #48。

## 本轮验收与环境

- [GitHub Actions #49500609665](https://github.com/3956ray/MealForward/actions/runs/49500609665) 在 0207967 上三个任务全部通过。本地 134 项合约、346 项服务和兼容性、202 项前端测试全部通过。V4 长期退款、V4 永久停业、兼容版三角色 HTTP 验收与清理结果见 [Pstack 报告](docs/verification/2026-12-15-main.md)。没有新一轮浏览器验收、真人签名或公网交易。
- 推送后只读复核 Render 仍在线，自动部署关闭，部署 ID 和应用提交与下方一致。关联的三个 Vercel 项目最新部署 ID 未变化。Supabase schema 1，revision 35218，pending、delayed、unresolved 全为 0，lowBalance、backlogAlert 均为 false。运行角色无 state 删除或 schema 创建权限。此次没有部署、迁移或改线上数据。
- [README](README.md) 提供安装、构建、预览、测试和恢复入口。新工作从 main 创建分支，避免将旧发布分支直接覆盖到主线。

## 既有 V3 发布记录 · 2026-12-15 上午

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
