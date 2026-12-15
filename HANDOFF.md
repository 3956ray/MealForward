# 2026-12-15 · 钱包登录修复已发布至原 Render 站点

- [公网入口](https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html) 北京时间 09:35:21 上线。LaoDao 的 [Render 服务](https://dashboard.render.com/web/srv-dbjv7lnf3r2c73d7ri50) 部署 dep-dcg9i3cs728c73c96h60，自动部署仍关闭。发布分支 [codex/mealforward-product-mvp-20261031](https://github.com/3956ray/MealForward/tree/codex/mealforward-product-mvp-20261031)，[应用提交 d575657f1650197e0ad993117c7496c75e243cdc](https://github.com/3956ray/MealForward/commit/d575657f1650197e0ad993117c7496c75e243cdc)，[PR #48](https://github.com/3956ray/MealForward/pull/48) 未合并。codex/mealforward-v4-pstack-20261213 以 5488f23 为开发基线，V4 未上线。
- 将 bb8d117 的钱包选择、显式签名、取消和账户核对相关改动移到发布分支，保留原 V3 server-entry、V2 历史目标和交易逻辑。两份 npm 锁文件统一到 ws 8.23.2，生产依赖审计均为零。构建用 npm run build:catalog --prefix t1-intents/mvp-client，本地 MF_TEST_LOCAL_PROVIDER=1 npm test --prefix t1-intents/mvp-client 共 193 项通过。[GitHub Actions](https://github.com/3956ray/MealForward/actions/runs/49438914057) candidate 与 legacy-auth 成功。推送自动触发的 Vercel 预览中 mealforward、real-testnet-pilot 成功，experience-sandbox 的 node build-experience-preview.mjs 退出 1。三个均为预览，与本次 Render 服务独立。
- [公网截图](docs/verification/2026-12-15-live-wallet.jpg)。Chrome 实测 Sign in 后仅显示可用的 MetaMask 与 Phantom 图标行，Close、重新打开、Esc 生效，退出后仍未登录。未连接真实扩展、签名或发起交易。签名阶段取消与迟到响应见前端测试。公网 index.html、catalog.mjs、catalog.css 均 200 且与构建逐字节一致。脚本 SHA-256 为 123c738af8b5910178ceb0ea0384449e31a81fe2d7cb07aae260e398eba859b5。登录已启用且来源匹配。Monad Testnet 10143，V3 0x8718838C4B21519AEA83733DD9dC559B4cef7cae。目录 1 家，统计 complete、stale=false，5 份中 4 可领、1 已结算。
- Supabase ketfrukrcuosrqynnsay 私有 mf_product_v2，原迁移 20261102021140_product_v2_private_runtime，schema 1。只读汇总 revision 33061 → 33129，前后 pending、delayed、unresolved 都为 0，lowBalance、backlogAlert 为 false。mf_product_v2_runtime 无 state 删除和 schema 创建权限。未迁移、改密钥或调整权限。上线后检查 Render 应用错误日志未见 error/fatal。
- 下一步如需核验真实扩展，由用户本人选择账户、核对地址和请求后决定是否签名。若需回退，恢复上个 Render 部署 dep-dbmj0kmk1f9s73b5g3qg（e5aa6e0），保留现有账务和链目标，重新核对脚本、登录、目录和 worker。旧版本含本轮已替换的 ws 依赖，应优先修复前端。不得重发未知交易。

# 2026-12-14 · F06 钱包选择、签名确认与取消

- [3956ray/MealForward 工作分支](https://github.com/3956ray/MealForward/tree/codex/mealforward-v4-pstack-20261213) 从 58b0b36 开始。[钱包源码 bb8d117](https://github.com/3956ray/MealForward/commit/bb8d117f15e8e0d4ab78bf996937e6f4c4109e20) 与本地验收提交相同。891abb1941d3083a18ec05f9e4a3819046f3d6e6 增加 [F06 操作说明](.agents/skills/verify-mealforward/features/wallet-login.md) 与[证据](docs/verification/runs/2026-12-14T10-01-36-635Z-42fe1511/README.md)，后续只更新交接。未合并、未部署，未更改 [PR #48](https://github.com/3956ray/MealForward/pull/48)。
- t1-intents/mvp-client 的 wallet-picker.jsx 和 product-network.mjs 显示品牌图标、名称和可用状态。仅有无法识别的注入钱包时保留通用入口。catalog-entry.jsx 让注入钱包先连接、核对账户，再主动签名。连接或签名等待时可以退出，旧结果不继续提交登录。外部钱包请求窗口仍需用户在扩展中拒绝。
- 本地构建和前端 202 项通过。Chrome 验证 V4 支持者合成钱包的取消、关闭、Esc、切换、拒签重试、登录与退出，另检查静态英文弹窗。清理后 8 个文件摘要相符。[代码 CI](https://github.com/3956ray/MealForward/actions/runs/49261915849) 通过，合约 134 项，6 项摘要与本地一致。[含技能的 CI](https://github.com/3956ray/MealForward/actions/runs/49262430007) 两项任务也均通过。
- Render srv-dbjv7lnf3r2c73d7ri50 自动部署关闭，[公网入口](https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html) 仍为 dep-dbmj0kmk1f9s73b5g3qg、e5aa6e0 live，未包含本修复。Vercel 三个部署 ID 未变，experience-sandbox 旧失败仍在。配置 200，Monad Testnet 10143，V3 0x8718838C4B21519AEA83733DD9dC559B4cef7cae。公开统计两次读取均 stale=true，缓存 5 份、4 可领、1 已结算，不能视为实时账务。云端私有库未直接复查，项目、迁移和最小权限见[基线](docs/verification/2026-12-13-repo-baseline.md)，本次未改权限、数据或合约。
- 本轮无用户签名或公网交易。后续如需真实扩展签名，先完成既有门禁再由用户操作。其他角色和永久停业退款不在本次验收内。复验用 `node .agents/skills/verify-mealforward/scripts/run.mjs preview-v4`。如需回退，仅撤销 bb8d117 的客户端变更并同步操作说明。保留证据，不重发未知交易。

# 2026-12-14 · 主代码库同步审计成果与 Pstack 复验

- [GitHub 独立分支](https://github.com/3956ray/MealForward/tree/codex/mealforward-v4-pstack-20261213) 起点 c5df53a，测试与 Pstack 源码 138ddfeb2c01d5d5a8ec8b33bd6a8e868b361a8d。交付包 30 项与该提交逐字节相符，前两轮归档同时保留。下方各轮的“未提交”是当时状态。本次 [主仓库复验](docs/verification/2026-12-14-audit-sync.md) 与 [GitHub Actions](https://github.com/3956ray/MealForward/actions/runs/49215268786) 对应 6b70666941b31dee728aa67e068874e17c29b11c。产品与旧版登录任务均成功，CI 合约 134 项通过，六项摘要与本地一致。其后仅更新本交接。未合并、未部署，原 [PR #48](https://github.com/3956ray/MealForward/pull/48) 分支未动。
- 本地 664 项全部通过，含前端 198、服务端 332、合约 134。F02–F05 按 [Pstack 合约步骤](.agents/skills/verify-mealforward/features/contracts.md) 复验，V4 到期、兼容停业与 V4 停业使用独立 PG17、Anvil 31337、合成钱包。三次清理后摘要相符。两店合计 26 TEST 等于原路退还 14、结算 7、有效券负债 5。账务读取五条条件证明、独立模型五项和负向对照结果见报告。未修改产品合约、服务逻辑或依赖。
- 0c6adfc 在根目录与 pilot 的 vercel.json 中仅对上述分支关闭自动预览。三项 Vercel 部署 ID 推送前后相同，experience-sandbox 沿用旧失败。Render srv-dbjv7lnf3r2c73d7ri50 自动部署关闭，[线上入口](https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html) 仍为 dep-dbmj0kmk1f9s73b5g3qg、e5aa6e0 live。公开配置 200，Monad Testnet 10143，V3 0x8718838C4B21519AEA83733DD9dC559B4cef7cae。公开统计首次读取标为过期，刷新后 complete、stale=false，累计 5 份、4 可领、1 已结算。未直接查询云端私有数据，未迁移或改权限。mf_product_v2_runtime 与 schema 见[基线](docs/verification/2026-12-13-repo-baseline.md)，当前实库授权和积压未验证。
- 没有真实签名或公网交易。本轮未重验浏览器。后续单独验证永久停业浏览器路径、真实钱包，复核目标链成本、事件顺序与完整安全性。回看同步前检出 c5df53a，保留证据，不变更存量账务、不重发未知交易。

# 2026-12-14 · V4 账务、随机测试与永久停业 HTTP

- [3956ray/MealForward 工作分支](https://github.com/3956ray/MealForward/tree/codex/mealforward-v4-pstack-20261213)，基线 c5df53a0374fd701408e48fc7f30becbdcfe8940，新增本地测试和验收代码尚未提交。[报告和限制](docs/verification/2026-12-14-v4-ledger.md) · [操作手册](.agents/skills/verify-mealforward/features/contracts.md)。合约及业务实现未改，未推送、合并、部署或操作实库。原 PR、V3 公网和旧 CI 记录沿用历史交接，未重新核实。
- 本地 134/134，直接测 V4 共 14 项。4 项随机测试共 1,024 组，64 轮不变量共 2,048 次调用，零回退。Slither 和 Z3 对有效计数前提下的 5 条读取路径完成检查。三轮隔离 PG17 和 Anvil 31337 通过并清理。V4 停业后跨店再领，26 TEST 中 14 退款、7 结算、5 对应有效券负债。单独 Node 测试 9 通过、1 按配置跳过。
- 归档运行 `node .agents/skills/verify-mealforward/scripts/check-contracts.mjs --ledger`。停业用 `verify-closure-v4`，长期未用用 `verify-v4`。前两轮文档是历史范围。下步补 V4 停业浏览器操作、独立安全评估及目标链成本和事件顺序复核。未使用真实钱包，未做发布放行。回退限于本轮测试和验收工具变化，保留证据，不回退资金或重发未知交易。

# 2026-12-14 · V4 Slither 与 Halmos 补充验证

[工具报告、复现命令和证据](docs/verification/runs/2026-12-14-tools/README.md)。沿用下节 c5df53a。Slither 0.11.6 核对实际 V4、Funding、Catalog 的结构、规则常量及两个 V4 模板摘要，优化后运行时 22,547 字节。Halmos 0.2.0 和 Z3 4.12.6 仅对独立规则模型完成 5 项检查，另有一个预期失败的对照。归档检查为 `python3 docs/verification/runs/2026-12-14-tools/verify.py`。未运行漏洞检测器，未验证公网合约或完成独立安全审计。未重跑首轮 127 项与 HTTP 场景。本轮仅追加本地证据、技能与交接，未提交、推送、部署、改动产品代码或操作云资源。下一步与回退边界沿用下节。

# 2026-12-14 · V4 合约核对与 Pstack F02–F05

- [3956ray/MealForward 分支](https://github.com/3956ray/MealForward/tree/codex/mealforward-v4-pstack-20261213) 基线 c5df53a0374fd701408e48fc7f30becbdcfe8940。[合约报告、证据和范围](docs/verification/2026-12-14-contracts.md) · [Pstack 复现](.agents/skills/verify-mealforward/features/contracts.md)。本轮只更新技能、核对脚本、记录与交接，未修改产品或合约，未提交、推送、合并或部署。
- 本地 Foundry 127 项通过，其中直接测试 V4 的 7 项。六项编译摘要匹配仓库基准。V4 在交餐后第 179 秒拒绝，第 180 秒结算成功。独立的 verify-v4 本地 HTTP、PG17、Anvil 31337 验证 21 TEST 中 14 退原付款人、7 付商家，剩余负债为 0。verify 兼容版另验永久停业，两轮清理及摘要均复核。归档检查命令为 `node .agents/skills/verify-mealforward/scripts/check-contracts.mjs --recorded`。
- 当前基线没有新的 push 产品 Actions，前一提交 CI 见下文。Vercel experience-sandbox 状态失败，原因未查，链接见报告。未复查公网 V3、实库、钱包或浏览器，沿用下文历史状态。未做真实签名、交易、数据变更或迁移。未完成独立安全审计。下一步先补 V4 多批次守恒与永久停业集成验收。回退仅撤销本轮文档和技能变更，保留归档，勿改账或重发交易。

# 2026-12-14 · V4 钱包绑定、扫码和统计回归

- [独立分支](https://github.com/3956ray/MealForward/tree/codex/mealforward-v4-pstack-20261213) 的产品版本 25a46fe2f4605401530b009ef66d4ee4834ce14d，测试、技能与证据版本 3d860aa5b41724809731958344dd5069c5a46440。后续交接提交只改本文。[报告、复现命令、操作和截图](docs/verification/2026-12-14-wallet-regression.md) · [GitHub Actions](https://github.com/3956ray/MealForward/actions/runs/49140198879) 产品与旧版登录任务均成功，六项合约摘要与本地一致。未合并、未部署。
- 登录使用签名账户，支持拒签重试、关闭弹窗后丢弃迟到结果、换号清空旧身份、会话读取校验。「我的」显示脱敏钱包。商家扫码只填入短码，仍需手动检查。接通本地 V4 善意足迹。未变更链上合约或交易规则。
- Pstack F02–F04、F06，Chrome、合成钱包、隔离 PG17 和 Anvil 31337。发布 3 份、资助 2 份、领取并交餐 1 份，关页后 184 链上秒平台结算 6 TEST。看板 9 份累计、8 可领、1 已结算。独立 HTTP 验证含 180 天退款。清理后 16 + 3 份证据摘要一致。随后本地前端 198、服务端 332、Foundry 127 项全过，无跳过。
- 线上 [Render](https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html) srv-dbjv7lnf3r2c73d7ri50，dep-dbmj0kmk1f9s73b5g3qg，e5aa6e0 live。匿名配置 200，Monad Testnet 10143，原 V3 目标 0x8718838C4B21519AEA83733DD9dC559B4cef7cae。公开汇总 200，首次读取 stale=true，刷新后 complete、stale=false，5 份累计、4 可领、1 已结算。 未直连生产数据库、执行迁移或更改角色权限。mf_product_v2_runtime、schema 与历史数据见[基线](docs/verification/2026-12-13-repo-baseline.md)，未重新核实云端授权和积压。
- 后续单独验真实钱包、实体摄像头、移动端、多标签并发及 F05 停业页面。本次只使用合成图像测试扫码，浏览器实际手输。错误钱包会看到通用 VOUCHER_NOT_FOUND。未做真人签名、公网交易或云端写入。回看本轮前代码可单独检出 2b7eac2，勿回退账务或重发未知交易。

# 2026-12-13 · 三项界面修复与 V4 三角色回归

- [GitHub 独立分支](https://github.com/3956ray/MealForward/tree/codex/mealforward-v4-pstack-20261213)，产品提交 2dd2aca9968f79f2221a5489ab957775d9069dd3，后续提交仅报告、交接与证据。git rev-parse HEAD 获取归档版本。[原 PR 48](https://github.com/3956ray/MealForward/pull/48) 未变更。未合并、部署或更改链上合约。
- [报告与复现步骤](docs/verification/2026-12-13-ui-regression.md) · [GitHub CI](https://github.com/3956ray/MealForward/actions/runs/49077130148) 双任务成功。前端启用本地钱包测试 190/190，合约 127/127，六项产物摘要一致。改动集中在 t1-intents/mvp-client 和 .agents/skills/verify-mealforward。
- Chrome、PG17、Anvil 31337、V4 合成钱包。F02–F04 三角色主流程和原券访问对照通过。中英文网络标签正确，3 份资助 2 份后原页、返回与切换身份均显示可资助 1 份。原交餐操作显示交餐已确认，关页后第 183 链上秒平台结算 6 TEST。刷新原操作和结算列表一致。17 份证据清理前后哈希一致。
- 线上仍为 Render srv-dbjv7lnf3r2c73d7ri50，e5aa6e0 live。V3 URL、目标与数据库权限见[基线](docs/verification/2026-12-13-repo-baseline.md)。本轮不涉及实库访问、真实签名或云数据变更。后续另验统计、F05 停业退款、并发及外部钱包。回看修复前版本检出 7710ffd，勿回退真实账务。

# 2026-12-13 · P1 构建一致性和三角色浏览器验收

- [独立保存分支](https://github.com/3956ray/MealForward/tree/codex/mealforward-v4-pstack-20261213)，浏览器版本 3944e424ff6294b063b057444d59959e5a96de65，最终构建门禁 d25224308b9d99c0612ce7222837e2ff0e340ac5。两者差异仅技能、CI、摘要基准。后续文档提交用 git rev-parse HEAD 定位。原草稿 [PR 48](https://github.com/3956ray/MealForward/pull/48) 未改动。本轮没有合并、部署、真实钱包签名或云数据库操作。
- [复现命令、截图和核账报告](docs/verification/2026-12-13-p1.md) · [产品 CI](https://github.com/3956ray/MealForward/actions/runs/49070526964) 两任务通过。Foundry 1.9.0，Solc 0.8.28，显式 remapping，本地与 GitHub 六项产物一致，合约 127 通过，本地部署回归 27 通过。前后端 ws 固定 8.23.2。基准用于构建回归，保留原部署校验。
- Pstack preview-v4 仅隔离 PG17 + Anvil 31337，合成钱包，预置厨房。Chrome 中发布、资助两份、领取一份、六位码核验、模拟交付、关页后自动结算跑通。平台在交餐后 183 链上秒付给商家 6 TEST，已使用餐券访问对照通过。清理后 16 份证据摘要一致。
- 先处理收款记录显示冲突，再复测同页切换身份时可资助数刷新、本地网络标签。后续另验 F05、统计页、外部钱包。Render 服务 srv-dbjv7lnf3r2c73d7ri50 仍为 e5aa6e0，V3 环境、链上目标和数据权限边界见[基线](docs/verification/2026-12-13-repo-baseline.md)。未重新查询实库。需要回看 P1 之前状态可单独检出 54c9e5b，勿将旧依赖发布或回退链上记录。

# 2026-12-13 · V4 与 Pstack 独立保存分支

- [GitHub 保存分支](https://github.com/3956ray/MealForward/tree/codex/mealforward-v4-pstack-20261213) 为 codex/mealforward-v4-pstack-20261213。起点 4285f31，V4 源码、规格和测试提交 ae216a7050383356be9e91ec926a1fb095e47579。后续提交收录 .agents/skills/verify-mealforward、验证记录和本交接。使用 git rev-parse HEAD 获取包含文档的完整版本。
- [原草稿 PR #48](https://github.com/3956ray/MealForward/pull/48) 仍指向 codex/mealforward-product-mvp-20261031。保存范围仅为新分支，不合并、部署或更改云资源。Render 原服务自动部署关闭，线上版本、数据库与合约边界见下节及[仓库基线](docs/verification/2026-12-13-repo-baseline.md)。恢复旧代码可另行检出原分支，不回退线上数据或款项。
- 本次保存复核已通过的本地 V4 记录中列出的七份源码和构建产物 SHA-256、历史 cleanup 摘要、技能链接和脚本语法。归档中的失败尝试和工作树基线保留原日期。此前 644 项为本地结果，独立分支不匹配产品工作流触发条件。未新增真人签名、实库读写或新 CI 通过声明。
- 后续从保存分支接续，使用项目技能的显式 Foundry 映射复现，优先处理本地统计和角色 UI 验收。LangChain 仍为规划项。

# 2026-12-13 · 仓库复核及 LangChain / Pstack 接续

- [接手基线](docs/verification/2026-12-13-repo-baseline.md) 含路径、环境、版本、测试、证据与下一步。3956ray/MealForward，codex/mealforward-product-mvp-20261031，草稿 PR48 与工作树 HEAD 4285f31 一致。V4 与项目验证技能仍包含未跟踪文件。
- Render srv-dbjv7lnf3r2c73d7ri50，e5aa6e0 live，原 CI 成功。公开 V3 配置、目录和汇总本轮均 200。无真实钱包操作或实库检查。
- Forge 1.9 自动映射导致 V2/V3 产物校验失败，禁用自动映射后原校验通过，技能已记录。当前产品测试含四项补测去重 644 通过，V4 隔离验证与清理通过，两轮摘要复核成功。未验全角色浏览器和历史全仓。
- 后续先保全未提交候选，处理 CI 复现、本地统计和浏览器覆盖。LangChain 尚未接入，只读开发辅助为建议。未修改产品源文件、推送、部署或迁移。回退仅撤本轮文档，保留原工作区和证据。

# 2026-11-19 · 提供可使用的本机V4演示入口

- 用户请求可使用网址；公网原Render入口curl 45秒超时（HTTP000），不能据此判断永久下线。
- 已启动preview-v4，PREVIEW_READY，入口 http://127.0.0.1:53329/product-v2/index.html 。自有进程session80230，证据 docs/verification/runs/2026-11-19T08-25-35-184Z-666d6127/，doctor通过，种子准备完成；为用户操作暂保留运行，不声明已清理。
- 本机合成钱包/测试资产，仅此电脑可访问，非公网MetaMask验收。用户结束后对本轮启动器SIGINT并检查cleanup.json；不停止其它实例。无部署/产品修改。

# 2026-11-17 · 支付标准与核销数据结构澄清

- 当前普通approve本身是标准ERC20路径。Permit2需先授权其合约并核验目标链部署；3009依赖实际资产实现。两者不能仅替换前端：当前fund将msg.sender作为payer，代提交需新入口绑定原付款人及餐品条款/份数/截止/requestId，配套更新恢复与转账验证。未确认当前测试资产3009能力，未执行迁移。
- Voucher为Escrow struct记录，非NFT；batchId为某付款人某次资助请求，unitIndex为该批份额，generation为份额重新发券代次，非业务status。
- QR仅展示后端随机六位短码，数据库关联voucher；上链redeem携RedemptionPermit(voucherId,generation,owner,issuedAt,deadline)+平台签名，owner此处为商家，recipient与batch从链上原券读取。redeem不转餐款，settle才转ERC20；180秒从redeem区块时间起。
- 平台nonce通道按chainId+平台发送账户，不是全用户共用nonce，也不能未经确认等同Orderly的业务globalNonce。数据库根锁覆盖面比通道更广；本轮只读解释，无产品修改或测试执行。

# 2026-11-17 · 授权、Claim、核销与nonce概念核对

- 只读源码核对：当前资助是ERC20 approve(escrow, amount)+fund内部safeTransferFrom；不是Permit2或EIP-3009。批处理候选仍组合approve/fund。
- Claim为后台与链上双检查；单次一份，policy冷却非终身每钱包一份，链上权限仅claimAuthority；跨版本限制由共享后台补足，不是自然人身份防女巫证明。
- 当前voucher-product二维码仅编码六位短码，非chainId拼接；voucherId哈希及EIP712域绑定链/合约。后端短码/处理锁与链上redeem是不同阶段；180秒从链上交餐时间算。
- 未找到180秒可单独防共谋的依据；历史记录提及共谋信任边界和旧Issue17未强制冷却。现V4强制时间门槛但无据此认定抗共谋机制。
- 平台nonce通过PG根行FOR UPDATE、跨target lane/outbox、先持久签名/Hash与SEND_UNKNOWN再广播协调；未知只查原Hash，可能阻塞后续，不承诺自动消除所有卡单。未改产品/部署，未新增运行测试。

# 2026-11-17 · 架构与演示可运行性核验

- 本轮新鲜verify-v4完成PASS：HTTP/PG17/Anvil31337，证据 docs/verification/runs/2026-11-17T13-02-49-013Z-007086f9；清理完成证据保留。使用已有构建并核对served bundle hash，非新全量测试/CI/浏览器验收。
- 架构、合约机制、历史链上问题及演示步骤：docs/verification/2026-11-17-architecture-demo.md。本地可运行并可分层技术演示；完整角色UI尚待彩排，impact提示未定位，不能认证生产就绪。
- MIRROR在检查范围未找到独立架构命名，暂按MealForward解释。未改产品/部署/合并，未查公网实况；下一步preview-v4完整角色浏览器彩排。

# 2026-11-17 · Pstack 文档状态同步

- 已按最新交接更新项目专属 Codex verification skill；新增 `.agents/skills/verify-mealforward/references/current-status.md`，记录主库/分支/HEAD、五项功能证据层级、待验证分支及下一步。
- 修正退款地图“未实现”和“CUA仍阻塞”的过时说明；V4本地集成与HTTP证据不代表资金UI或生产验收。impact数据提示根因仍未知。
- 本轮仅文档同步，非完整Pstack live maintenance；未重跑业务。复核11月17日两轮cleanup及记录的文件hash、Markdown相对链接通过。未修改产品代码、合并、部署或查询生产/CI；既有未提交修改保留。上一节运行结果保持原证据日期。
- 下一步按current-status启动preview-v4核验impact提示及F02–F05浏览器流程。若撤回本轮，只撤文档同步，不动产品与历史证据。

# 2026-11-17 · Verification 基础设施复核

- 聊天已更名 Main | Mealforward。复用现有 .agents/skills/verify-mealforward 和五项 Feature Map，更新浏览器操作说明与覆盖记录。无产品代码修改、合并、推送或部署；既有未提交 V4 工作保留。
- 新鲜 V4 HTTP/PG/Anvil PASS，以及 F01 真实浏览器语言切换、导航返回、刷新记忆和个人菜单验证。浏览器连接已恢复。两轮自有实例清理完成，证据存续/hash复核完成。
- 报告 docs/verification/2026-11-17-refresh.md，含两轮证据路径与复现说明。善意足迹出现数据不可用提示，未验统计正确性；真实钱包、手机、资金 UI 与全部失败恢复未验证。视频本轮读取受限，不冒称完整阅读。
- 生产、实库、CI、部署资料沿用历史记录，本轮未查询。下一步定位本地 impact 数据提示并补各角色浏览器流程；本轮无需部署/回退产品。

# 2026-11-11 · 用户批准浏览器测试，但连接仍阻塞

- 用户明确允许直接使用其浏览器测试，授权持续有效，不需要再次询问。拟测试本地V4及合成钱包/资产，不因此执行真实钱包签名、线上餐款或发布操作。
- 本轮三种CUA入口（getState、按原站URL找浏览器、直接Chrome about:blank测试标签页）均约30秒超时并重置kernel；无DOM/截图/交互结果。只读宿主检查显示Chrome与桌面应用进程存在。空白页连接亦失败，不能把问题仅归因于网站停服；具体原因未确认。
- 未启动新的PG/Anvil业务实例；未重启用户应用、关闭用户标签页或读浏览器私密存储。Chrome创建标签页结果未知。没有将已有组件/HTTP测试改称浏览器验收。
- 证据 docs/verification/runs/2026-11-11-browser-authorization/ ，文件保留及摘要已核验。建议用户重新打开当前ChatGPT/Codex桌面应用，保持Chrome开启、电脑解锁；连接恢复后使用preview-v4继续UI验收，沿用已批准权限。
- 本轮仅新增诊断记录与交接，无产品代码/合约/部署变更；之前V4本地623项通过、4项跳过及PG全流程结果保持原证据范围。

# 2026-11-11 · V4退款已完成本地接入与全流程验证（未上线）

- 用户批准本地Foundry部署及全部合约测试。当前基线4285f31及未提交候选；无公网部署/合并/资金迁移，无新增付费资源，旧V2/V3代码和允许列表不变。
- 已接通 chain-adapter 的V4代码/角色/180天能力与事件/转账证据，auto-refund持久化扫描/逐份退款任务，refund-wire参数及费用校验，runtime后台执行循环、共享platform-outbox与跨target pending阻断；worker-monitor统计退款延迟和积压。原交易UNKNOWN只核验原hash，最终失败才有限重试。
- service /orders原钱包返回退款日期、部分退款金额和已核验交易；前端资助前180天说明、双语退款状态、刷新支持记录；V4商家停业走平台自动退款，旧手动入口保留。到期资金排除Claim并转入统计待退款分类，保护原有效餐券。没有缩短已领取券或改变180秒结算。
- 复现：mvp-contracts内forge build；npm run build:catalog --prefix t1-intents/mvp-client；仓库根 node .agents/skills/verify-mealforward/scripts/run.mjs verify-v4。可视本机入口用preview-v4，保持隔离synthetic桥，不是MetaMask；默认verify/preview仍为旧兼容合约。
- 完整本地测试：合约127通过，后台311通过/3跳过，前端185通过/1跳过；合计623通过、4跳过、0失败。独立V4真实Anvil+落盘状态验证重建worker/双worker/真实广播响应丢失，无重复退款。真实PG17+HTTP+V4常驻执行循环也通过，覆盖180天部分退款、有效券保留、过期补退、自动结算、支持记录及目录过滤。
- 最终PG证据 docs/verification/runs/2026-11-11T10-44-58-595Z-314042b6/；全部回归日志及源码hash docs/verification/runs/2026-11-11-v4-integration/summary.json；读者入口 docs/verification/2026-11-11-v4-integration.md。清理后HTTP/RPC不可用、PG已停、scratch已移除，证据hash复核一致。前期失败run保留且已清理，脚本字段/轮询问题和修复写入报告。
- 浏览器CUA getState仍30秒超时，未完成视觉/真实点击、实际MetaMask、手机钱包或公网验收；无独立安全审计/新CI通过声明。V4生产入口尚未审批，当前线上沿用下文历史V3记录，本轮未查询Render实况。
- 已同步verification skill/Feature Map、验收README、退款规格和产品演进MD/HTML（HTML仅增文字节，未通过shell浏览器重渲染）。下一步恢复CUA做UI验收与独立审查，再单独准备V4测试网部署。不能以本地通过直接开放线上新资助。UI回退须保留能恢复V4任务的后台；当前线上尚无V4资金。

# 2026-11-11 · 180天退款设计与核心候选开发（未集成上线）

- 用户进一步确认：有效券先允许用完，到期未用才退款；平台自动提交并承担Gas。已交餐款继续180秒结算。新规则满180天后不再从该批资助发新券；不提前取消原有效券，也不提前清除其领取间隔。永久停业即时撤券另按原规则。
- 设计入口 `docs/superpowers/2026-11-11-unused-funding-refund.md`，包含前后端/新合约流程、状态、持久化任务及验收清单。新合约 `mvp-contracts/contracts/ProductEscrowV4.sol` 独立候选：逐份资格、最多50个升序索引、固定原payer退款、重复/竞争不双付、有效券宽限、到期阻断新Claim；保留原180秒商家结算。旧V2/V3和共享基础合约未改。
- 新后台只读规划模块 `t1-intents/product-v2/unused-refund-policy.mjs` 计算逐份到期与可退款页，拒绝旧目标/错误或未最终确认的证据。**尚未接入生产chain adapter、nonce outbox、持久化worker、HTTP和前端，不能称自动退款功能已完整交付。** 原adapter有整批/停业退款假定，必须先改成V4显式能力，不能只放宽版本号检查。
- 本地验证：V4新增7项Foundry通过，V3原49项回归通过；后台policy6项与真实隔离Anvil1项通过，共63项。真实链核验平台支付Gas、部分退款至原payer、有效券保留、到期补退、竞争请求无重复退款及负债清零。这是脚本驱动本机测试身份，不是常驻worker/实际MetaMask/公网验收。
- 证据 `docs/verification/runs/2026-11-11-unused-refund/{contracts.log,backend.log,results.json}`；合约runtime22547字节低于EIP170限制；未独立安全审计。构建首次误用根目录失败后已纠正至mvp-contracts；stack-too-deep拆分辅助函数后通过。新链测试退出时关闭自有Anvil并删除临时目录，证据另存仓库。
- 后续必做：V4固定目标/部分退款链证据适配→持久化扫描和共享nonce退款worker→Claim可领取过滤/统计投影/双语支持记录→重启与广播丢失/并发/余额与Gas预算测试→浏览器及真实钱包验收。未达到开放新V4资助条件；不自动部署或迁移旧资金。浏览器CUA连接故障尚未解除。
- 本轮无合并/部署，保留先前未提交技能/证据/文档；当前HEAD仍4285f31。此前Render生产记录未重新检查。撤回候选只移除新增V4及policy/test文件，不改旧资金和服务。

# 2026-11-11 · 长期未用退款起算时间确认

- 用户明确确认：从 **每笔资助的链上确认时间** 开始计算固定180天（15,552,000秒），逐笔独立计时。到期时间 = 该笔资助链上确认时间 + 15,552,000秒；不使用前端提交时间或整店统一日期。覆盖历史“起算时间待定”的记录。
- 已同步当前 verification skill 的 sources 和退款 Feature Map；新增应验证的不同资助独立到期、到期前/到期时边界要求。尚未实现或执行这些新测试，不代表已上线或到期必然即时到账。
- 退款触发机制、到期时仍有效/锁定券的处理仍待具体规格；当前停业退款规则不自动扩展到长期未用退款。本轮仅文档更新，无产品代码、资金、合并或部署操作。

# 2026-11-11 · 长期未用退款最终期限：固定180天

- 用户最终决定固定 **180天（15,552,000秒）**，不是六个自然月；覆盖此前“半年”中计算方式待定的表述。验证技能 sources 和退款 Feature Map 已同步。计时起点（例如资助链上确认时刻）尚未被用户明确指定；不得把固定时长误写成已确认起点。触发方式和边界上的有效/锁定券处理仍需规格。
- 固定时长便于链上时间比较和边界测试；不能承诺显著降低Gas或托管费用，尚无费用实测。本轮未实现/部署退款逻辑。
- 用户提出网站可能关闭或托管平台记忆不清。历史交接记录为 Render Free 服务 srv-dbjv7lnf3r2c73d7ri50，原站 https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html ，不是Vercel；此为已有部署记录，非本轮在线状态核验。此前CUA getState也超时，不能把工具连接故障直接判为站点下线；后续分开核验。

# 2026-11-11 · 半年退款规则确认与验证续接

- 用户明确确认：长期无人使用餐款退款期限为 **半年**，覆盖下文及历史文档“期限未定”的说法。已同步当前验证技能的 sources 与停业/退款 Feature Map。起算事件、日历六个月或固定天数、触发方式及届时有效/锁定券处理尚未明确；不得默认为180天。规则确认不代表已实现或上线。
- 已复查 ProductEscrowV3.sol 的 refundBatch：要求 storeClosed，退款调用者为原付款人或商家；当前这一路径不能直接用来证明正常营业厨房的半年退款。自动结算模块处理已交餐到期任务，不能冒称已覆盖长期退款。本轮未改合约或资金逻辑。
- 用户授权排查浏览器及继续了解完整前后端/合约。已定位现有前端 catalog-product/site-layout、后台 host/service/chain-adapter、auto-settlement 及 ProductEscrowV3；后续依 HANDOFF 与源码核对，不以实现代替需求。
- 本轮 CUA getState 在30秒后再次超时，尚未到页面操作；说明工具连接仍不可用，不是已证明的网站故障。未启动新业务实例、未执行钱包操作、未触碰线上服务。浏览器连接仍是待解决阻塞，原证据保持。
- 后续沿用 PStack 的需求/Feature Map→实施→实例核对→真实操作→证据/清理→交接流程。优先修复浏览器连通性及补齐V3自动结算隔离验证；涉及半年退款实现时先明确上述边界。本轮仅文档更新，无合并、部署或产品代码修改。

# 2026-11-11 · 项目验证技能与 Feature Map（未提交、未部署）

- 用户授权仅建立验证基础设施；本轮不修改产品代码、不合并、不部署，不读取云凭据或真实钱包密钥。调查基线 HEAD `4285f31fae93e6dbc35d0a44f47e174c48cbcb6e`，repo/分支/PR48及历史生产信息沿用下方，未重新查询线上实况。
- 新入口 `.agents/skills/verify-mealforward/SKILL.md`；五项 Feature Map 在其 `features/README.md`：导航语言、发布资助、领取私密券、交餐结算、停业退款。调查/引用/预期规则见 `references/`；Pstack 创建与维护文档已读，演讲取得英文自动字幕并阅读相关前24分钟，未冒称完整观看。
- 复现：先 `(cd mvp-contracts && forge build)` 与 `npm run build:catalog --prefix t1-intents/mvp-client`，再 `node .agents/skills/verify-mealforward/scripts/run.mjs verify`；可视预览用 `preview`，只操作输出的本轮随机 loopback 地址，结束 SIGINT。详见 `docs/verification/2026-11-11-foundation.md`。
- 本轮真实 HTTP + PG17 + Anvil31337 隔离链路 PASS：SIWE、登记发布、精确授权/三份资助、平台付费领取、原会话读券、交餐、永久停业撤券/解除间隔、原资助者退款且重复请求不二次退款、跨店再次领取、旧版手动结算及余额/债务守恒。证据 `docs/verification/runs/2026-11-11T09-04-04-194Z-1b0f7a5e/`。
- **不等于 V3 验收**：启动器部署 ProductEscrow 兼容合约；未测自动结算worker、179秒边界、原子批次、真实MetaMask、公网、移动钱包或全部失败恢复。浏览器新建tab与getState两次30秒超时，导航/语言未验证；独立preview证据 `docs/verification/runs/2026-11-11T09-07-09-729Z-220c8628/`，无截图，不以HTTP冒充UI。两轮均STOPPED，HTTP/RPC关闭、PG停止、自有scratch移除，证据独立保留并重新验hash，见 `docs/verification/evidence-audit.json`。
- 构建通过（Foundry既有lint提示）；skill结构、相对链接、脚本语法与证据清理后存续检查通过。stock quick_validate 因系统Python缺PyYAML未运行成功；未宣称全量测试/新CI通过。
- BLOCKERS/下一步：恢复CUA连接后重跑F01；为V3另建隔离worker验证，不用兼容手动结算替代需求。长期无人使用退款期限仍未定，涉及该断言前问用户。本轮无产品变更，回退仅移除新增验证资产/撤销本节，不动历史与资金。

# 2026-11-06 · 公开 Logo 资源

- 依据网站现有碗和蒸汽图案制作 512×512 PNG，奶油白背景和森林绿图案，用于 MonadVision 项目登记。文件 assets/mealforward-logo.png，公开链接指向 GitHub 公共仓库原始文件。
- 仅添加品牌静态资源，无应用部署或服务配置变更。MonadVision 项目申请中还需项目 X 账号及联系 Telegram，测试网项目是否被接受由平台审核。
- 仓库、线上服务和测试网业务目标沿用下方最新记录。

# 2026-11-06 · 导航重设计已上线

- 应用提交 `e5aa6e0ec538890fb77197b5e3080e706121d17f`，repo3956ray/MealForward，分支codex/mealforward-product-mvp-20261031，PR48；CI SUCCESS：https://github.com/3956ray/MealForward/actions/runs/42145208661 。
- 原Render Free服务 `srv-dbjv7lnf3r2c73d7ri50`，部署 `dep-dbmj0kmk1f9s73b5g3qg` 于北京时间2026-11-06 09:43:18 LIVE。原URL https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html 。自动部署关闭、环境/套餐/权限未改。
- 导航改品牌/主页面/个人工具三分区；「我的」收纳支持、餐券及商家工作台；语言入口保留用户图标，去边框白底。页面选中浅绿、钱包入口圆角实色。手机保留公共页面和底部快捷入口。Escape回焦、点击外部/焦点移出/账户或页面变化收起菜单。
- 前端原181项通过/1跳过，新增菜单导航验证通过（合计182通过/1跳过）；完整CI与构建通过。CUA本地390英文、768/1440中文布局无横向溢出，切换及菜单检查通过。截图 /Users/mili/.codex/visualizations/2026/11/05/01a1ab55-8a04-7773-933d-89b5294e0712/navigation-preview.png 是本地预览；公网浏览器读取超时，未冒充线上视觉截图。未执行真实钱包操作。
- 公网文件摘要一致：catalog.mjs `518e6e4684ec7e554f8bae64e42cd242ef2f365e21fdfcd8f370ae1e82067d62`；catalog.css `0eba48b530dc65c782961e005b6deba39778b09eb455c9b232b901274708f382`。真实impact complete/stale=false，资助5/交餐1/受助钱包1/厨房2。
- 发布后只读实库revision17444，pending/delayed/unresolved=0、lowBalance/backlogAlert=false。原V2/V3、180秒、钱包、数据和业务参数不变。产品演进HTML/Markdown已更新；后续仅交接文档提交。
- 下一步用户刷新原网址查看；回退可使用cfb54e4，保持V3后台与原数据/任务，不回滚资金。

# 2026-11-06 · 导航栏重设计候选

- 品牌/主导航/个人操作三分区；支持和餐券收进「我的」原生details，商家可进入工作台。语言图标去边框白底，仍用用户提供PNG；页面选中态浅绿，钱包入口圆角实色。
- 手机保留顶部公共导航和底部快捷入口，英文长标签换行避免溢出。菜单支持Esc并回焦、外部点击/焦点移出/页面或账户变化关闭。原路由/语言记忆/交易规则不变。
- 本地原181项前端通过/1跳过，加新增菜单交互测试通过（聚焦语言+导航共5项）；生产构建通过。CUA英文390、中文768/1440无横向溢出，菜单开关、Esc及语言切换核验；本地截图navigation-preview.png，未冒充线上截图。
- 修改site-layout.jsx/catalog.css及已有locale测试，无新依赖或服务配置。当前线上仍cfb54e4；下一步CI及原免费服务发布，不执行钱包交易。原repo/分支/PR48、服务、V2/V3及资金规则沿用下方。

# 2026-11-06 · 用户指定语言图标已上线

- 应用提交 `cfb54e4860134bfeb2922d801f0587190c2bb6ab`；原repo/分支/PR48不变。CI SUCCESS：https://github.com/3956ray/MealForward/actions/runs/42067833401 。
- 原Render Free服务 `srv-dbjv7lnf3r2c73d7ri50`，部署 `dep-dbmb781srm7s73fkalg0` 于北京时间2026-11-06 00:50:49 LIVE；原URL：https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html 。自动部署仍关闭，套餐/环境/权限不变。
- 用户指定48px PNG完整原始1008字节内嵌，显示24px；保留语言下拉、选择记忆与无障碍标签。代码language-icon.mjs/locale-react.jsx，无额外图片请求或依赖。钱包/后台/数据不改。
- 生产构建、4项已有语言测试及完整CI通过。公网脚本SHA256 `0a1553fe9c5c5f7a9a54c1762945e1de842e2b9b9fdd18afdf882906dc2417e9` 与本地一致，确认包含用户PNG原始数据；本轮未重复浏览器视觉或钱包验收。
- 发布后只读实库revision16063：pending/delayed/unresolved=0，lowBalance/backlogAlert=false。下一步用户刷新原站查看；可用上一f181057回退UI，保留V3后台和业务数据。后续仅交接文档提交。

# 2026-11-06 · 用户指定语言图标替换候选

- 以用户提供的 icons8-语言技能-48.png 原始字节替换语言入口Lucide图标，按24px显示；内嵌本地PNG，无外部图片请求。中文/English选择、44px触控及无障碍标签保持。
- 代码：t1-intents/mvp-client/language-icon.mjs 与 locale-react.jsx。当前线上仍为下方f181057，待构建、既有语言测试、CI及原免费服务发布。
- 不改钱包/后台/数据/配置/费用。当前repo/分支/PR48/服务/链目标沿用下方记录。

# 2026-11-06 · 全站中文 / English 已上线

- 应用提交 `f1810578dad689d2868d3eff2325043b11a69ed2`；仓库3956ray/MealForward，分支codex/mealforward-product-mvp-20261031，PR48；CI SUCCESS：https://github.com/3956ray/MealForward/actions/runs/42060040283 。后续仅文档收尾提交。
- 原Render Free服务 `srv-dbjv7lnf3r2c73d7ri50`，重试部署 `dep-dbmahi59fdbs73cahha0` 于北京时间2026-11-06 00:04:47 LIVE，目标f181057。原网址：https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html 。自动部署关闭、套餐/环境/权限未改。
- 导航语言图标选择中文/English，默认中文、保存偏好、跨标签页同步；当前应用各角色页面/弹窗/恢复提示翻译。商家输入与签名协议原文不改；第三方钱包本身语言由钱包控制。无新依赖、付费服务或迁移，thirdweb继续关闭。
- 181项前端测试通过、1跳过，完整CI通过。新增验证切换保留路由、份数和弹窗，不重放业务；存储受限/跨标签页/错误翻译通过。CUA本地英文390/768/1440无横向溢出，刷新偏好保留；完整应用英文钱包选择与只读目录检查通过。
- 公网文件HTTP200及SHA256核对一致：catalog.mjs `7eab77e09b8e2898a1bbb0baabe924e233d2cad3745d2728711e237b52120315`；catalog.css `6ec80da9fc1ee13ea344cbaa56c749595289966946cd858a1445ced5bb6da9d6`。真实impact API complete/stale=false，资助5/交餐1/受助钱包1/厨房2。
- 公网Chrome原生AX确认中文首页导航已有语言选择及真实看板。随后浏览器交互被用户窗口变化/工具超时中断，未完成公网英文切换截图；不把本地英文样例截图当成线上验收。未执行实际钱包签名或付款。
- 发布后只读实库revision15219：pending/delayed/unresolved均0，lowBalance/backlogAlert=false，impact_stale=false。后台继续原V2/V3、180秒规则与任务恢复。
- 首次部署dep-dbmaftegekts738gqgng为update_failed，启动仅给出PRODUCT_MULTI_TARGET_STARTUP_REJECTED，根因未细分；同提交重试成功，不关闭启动校验。后续若再发生，应按启动阶段增补脱敏诊断，不先放宽校验。
- 文档：[双语说明](docs/superpowers/2026-11-05-bilingual-ui.md)，演进HTML/Markdown已同步。下一步用户在原站语言图标切换查看；如需回退，用上一仍识别V3的应用7f37705，不回滚业务数据或资金。

# 2026-11-06 · 双语首次部署启动失败，保留原服务并重试

- dep-dbmaftegekts738gqgng 为 update_failed；构建成功，启动输出 PRODUCT_MULTI_TARGET_STARTUP_REJECTED。异常未细分，不把临时RPC问题写成已确认根因；后台代码/环境未改。
- 日志随后显示原服务正常ready及worker无待办。保留全部启动校验，重试同一个已通过CI的f181057，不修改合约、数据、权限或签名逻辑。待第二次部署核验。

# 2026-11-05 · 双语CI通过，原站部署中

- 应用远端HEAD `f1810578dad689d2868d3eff2325043b11a69ed2`，CI SUCCESS：https://github.com/3956ray/MealForward/actions/runs/42060040283 ，包括依赖审计、合约、UI/服务兼容与隔离链。
- 原Render Free服务 `srv-dbjv7lnf3r2c73d7ri50` 自动部署仍关闭，手动部署 `dep-dbmaftegekts738gqgng`，已核对提交，当前build_in_progress。未修改套餐、环境或权限。
- 部署前只读实库revision15033；pending/delayed/unresolved均0、lowBalance/backlogAlert=false、impact_stale=false。下一步等待LIVE、核验静态文件/公开API与线上语言入口。

# 2026-11-05 · 全站双语候选已验证，准备发布

- 当前应用新增中文/English图标下拉，默认中文、记忆选择、跨标签页同步；覆盖公开页面、商家工作台、钱包提示与交易恢复。用户内容保留原文，不改变签名或业务参数。
- 本地前端181通过/1跳过，生产构建通过；新增切换保留弹窗/份数/路由且无重放、错误翻译、存储受限测试。英文390/768/1440本地浏览器无横向溢出、刷新保留语言。样例看板不冒充真实数据。
- 范围与维护见 docs/superpowers/2026-11-05-bilingual-ui.md。源码 t1-intents/mvp-client/locale*、messages-en.json 与现有页面；无依赖/数据库/服务配置变更。第三方钱包自身语言由钱包控制，thirdweb仍关闭。
- 下一步应用提交、CI、原Render Free服务手动发布及公网核验；当前线上仍是下方7f37705。原repo/分支/PR48/服务/链目标不变，未操作钱包或业务资金。

# 2026-11-05 · 善意足迹第二版已上线

- 应用提交 `7f377057312e880654a78051f41242a65a21a8c3`；仓库3956ray/MealForward，分支codex/mealforward-product-mvp-20261031，原PR48；CI SUCCESS：https://github.com/3956ray/MealForward/actions/runs/42051790357 。
- 原Render Free服务 `srv-dbjv7lnf3r2c73d7ri50`，部署 `dep-dbm9rv1srm7s73fgpbqg` LIVE，完成北京时间2026-11-05 23:18:30。原URL：https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html#impact 。自动部署关闭，环境/服务费用/权限/钱包/资金/180秒规则不变。
- 改动：突出交餐成果；累计阶梯面积图/每日并列柱状图，默认全部历史并保留日期窗口前累计基数；领取状态卡、前5家贡献条榜单、前5笔记录、展开细节。页面可见每60秒读取且回到页面刷新，非实时推送。
- 公网GET impact?days=all HTTP200，coverage=complete、stale=false，资助5/交餐1/受助钱包1/厨房2；11月2日新增3餐/交1餐，11月5日新增2餐/交0餐，中间两日新增0。累计末值5/1与指标一致，新增和亦一致。真实公开数据，不含预览示例。
- 线上catalog.mjs SHA256 `a8b2388e5f554ad76f5fe32e6f08fe901f39e6dc894c0b0bffa5251bd1dde515` 与本地一致；CSS摘要也核对一致。本地前端177通过/1跳过、后台298通过/3跳过，CI含完整隔离链与依赖审计。
- 发布后只读实库revision14353：pending/delayed/unresolved均0，lowBalance/backlogAlert=false，impact_stale=false。未读取私人凭据或直接写业务数据库。
- CUA本地390/768/1440样例页面布局、阶梯/柱状模式、键盘数据表及全部12家榜单通过，console无error。公网最终浏览器操作被Mac锁屏阻断，未获得第二版公网截图，不宣称已完成公网视觉或真实钱包验收；已完成Render LIVE、文件摘要、真实API和后台状态核验。后续解锁后可打开原#impact复查。
- 实施边界见docs/superpowers/2026-11-05-impact-dashboard.md第二版小节；产品演进HTML/Markdown同步。统计投影/游标不迁移，回退必须保留V3-aware后台与原全部订单/任务。此后仅文档收尾提交，不触发部署。

# 2026-11-05 · Dashboard第二版CI通过，原站部署中

- 远端应用HEAD `7f377057312e880654a78051f41242a65a21a8c3`，CI SUCCESS：https://github.com/3956ray/MealForward/actions/runs/42051790357 ，包含完整合约/服务/钱包/UI/隔离链及旧认证门禁。
- 原免费服务 `srv-dbjv7lnf3r2c73d7ri50` 部署 `dep-dbm9rv1srm7s73fgpbqg`，已核对目标7f37705，当前build_in_progress。未调整服务套餐、环境或权限。
- 发布前只读实库revision14299，pending/delayed/unresolved均0，余额与积压无告警。下一步等待LIVE并核验公开API与页面。

# 2026-11-05 · 善意足迹第二版候选：成果优先/累计图/自动刷新

- 用户已确认重设计并复用原开源组件。突出已送出热餐，默认「累计成果＋全部」阶梯面积图，新增模式为并列柱状图；右侧改为状态卡，榜单前5家+贡献条，最近记录前5笔。已删除的标题副文案未恢复。
- API新增days=all及累计字段，7/30/90天包含历史基数；长历史按月有界汇总。前端可见时每60秒读取，返回页面刷新；隐藏暂停、同一请求防并发、卸载清理。后台核验周期/钱包/合约/180秒均不改。
- 本地前端177通过/1跳过、后台298通过/3跳过、聚焦27项通过；390/768/1440示例页面检查通过，真实Recharts阶梯/柱状切换、键盘数据表、榜单展开与console无错误。示例仅本地，不冒充线上数据。
- 文档已补充：[第二版实施记录](docs/superpowers/2026-11-05-impact-dashboard.md)。下一步提交、CI通过、原免费Render部署及公网核验；当前真实部署仍为下方636aea8。

# 2026-11-05 · 看板标题下文案已删除并上线

- 应用提交 `636aea864cab938dcf8b4ba95ab08c9b23444ed7`；CI SUCCESS：https://github.com/3956ray/MealForward/actions/runs/42039852638 。仅删除impact标题下指定整行文案；首页/页脚标语保留。
- 原免费Render服务 `srv-dbjv7lnf3r2c73d7ri50` 部署 `dep-dbm8ulo8v5cc73du1im0` LIVE，完成北京时间2026-11-05 22:16:27；线上入口仍为原URL #impact。套餐/配置/资金/钱包/统计逻辑均不变。
- 本地构建通过；发布后核对线上脚本摘要。最新本地catalog.mjs SHA256 `11a903542b2591b841991193c57d87ceed8428bd3b3c666c4c60781405ca8d39`。未重复真实钱包交易或浏览器视觉验收。
- 已明确向用户说明：后台一轮核验结束后等待30秒再同步；前端打开、手动刷新或范围切换才读取，不是实时推送。休眠及RPC/链最终确认可能延迟，保留旧快照与更新时间。

# 2026-11-05 · 善意足迹标题文案精简（发布准备）

- 按用户要求删除看板标题下整行「留一膳，待一人。看看这一份份善意，走到了哪里。」；品牌与页脚标语保留。
- 更新机制未改：后台完成一轮同步后等待30秒，页面打开/手动刷新/范围切换时读取快照；并非实时推送。免费服务休眠、RPC/最终确认延迟会影响新鲜度，旧快照状态仍保留。
- 仅展示文案改动，构建验证后沿用原免费服务发布，资金/钱包/合约/数据接口不变。实际部署状态在完成后补记。

# 2026-11-05 · 善意足迹 Dashboard 已上线并核对真实数据

- 应用提交 `1e95dbc0d28665268dbf7090b1c654314e7b74de`；GitHub `3956ray/MealForward`，分支 `codex/mealforward-product-mvp-20261031`，原PR48。CI SUCCESS：https://github.com/3956ray/MealForward/actions/runs/42036160424 。
- Render Free `srv-dbjv7lnf3r2c73d7ri50`，部署 `dep-dbm8amu1egvs73bl9nh0` LIVE，完成北京时间2026-11-05 21:33:52。入口：https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html#impact 。自动部署仍关闭，套餐/环境组/合约/钱包/180秒规则不变。
- 公网匿名API HTTP200、coverage=complete、stale=false，30日趋势30行，榜单2家。真实聚合：funded=5、delivered=1、users=1（钱包去重）、kitchens=2；available=4、settled=1，其余份额0。六类份额守恒，公开DTO未含recipient/voucherId/secret/displayCode。
- 线上 catalog.mjs SHA256 `11c0fb57fd126a401c92d9596a22370dfb5b9e6276422f2008d80a215e5af868` 与本地构建相同。CSS也已逐字节摘要核验一致。前端175通过/1跳过、后台295通过/3跳过；CI含Anvil和合约完整回归，生产依赖0漏洞。
- 发布后只读实库revision12825：V2核验块77207924、V3块77207931，二者complete=true；任务pending/delayed/unresolved=0，lowBalance/backlogAlert=false。原私有JSONB追加统计投影与游标，无SQL迁移，不读取私人凭据。
- CUA Chrome普通线上标签已实际显示上述指标、折线/环形图、两家榜单和两笔资助记录。浏览器扩展控制最初超时，改用CUA原生浏览器操作完成核验；不是仅HTTP验收。本地390/768/1440示例数据响应式及键盘/范围/榜单交互已检查。未代用户登录或签名，真实钱包原业务验收未重复。
- 文档：[实现与统计边界](docs/superpowers/2026-11-05-impact-dashboard.md)，产品演进HTML/Markdown同步。后续扩容注意4096事件边界、每轮10块回填及免费休眠延迟；同名厨房未批准映射时分别标注版本。回退保留V3后台、全部订单/任务与统计快照，不能恢复旧V2 signer。
- 本条为部署后的文档收尾，后续文档提交不触发部署；线上应用版本仍1e95dbc。

# 2026-11-05 · Dashboard CI 通过，原免费服务部署中

- 候选/远端 HEAD `1e95dbc0d28665268dbf7090b1c654314e7b74de`；CI SUCCESS：https://github.com/3956ray/MealForward/actions/runs/42036160424 （包含合约、服务/钱包/UI、隔离链和旧认证）。
- 原 Render Free 服务 `srv-dbjv7lnf3r2c73d7ri50`，工作区 `tea-db7q3ou7bikc73bp2bt0`，部署 `dep-dbm8amu1egvs73bl9nh0` 已确认目标1e95dbc，当前 build_in_progress，尚不宣称上线。
- 发布前只读实库revision12702，任务pending/delayed/unresolved均0，余额/积压无告警。未读取或修改私人凭据，未改权限/套餐/环境变量/合约。

# 2026-11-05 · 善意足迹 Dashboard 候选完成，待 CI 与上线核验

- 原免费服务不变，留膳品牌/「留一膳，待一人」/ #impact（兼容 #ledger）已实现；Recharts 3.10.1 + shadcn Dashboard 信息结构，许可证随构建。
- 实施、统计口径、数据隐私与扩容边界：[Dashboard 文档](docs/superpowers/2026-11-05-impact-dashboard.md)。根 impactProjection/各 target impactHistory 持久化原私有 JSONB，最终链上核验；匿名接口只返回白名单聚合，无领取地址/餐券秘密。
- 本地前端175通过/1跳过、后台295通过/3跳过、Anvil adapter完整链路通过；构建通过，生产依赖审计0漏洞。CUA Chrome检查390/768/1440无横向溢出；切换7天、键盘数据表、扩展榜单通过。页面预览为明确标注示例数据，不冒充真实统计。
- 本阶段未部署、未真实钱包签名，未更改资金规则/合约/180秒调度。下一步：提交原分支、CI通过、原服务部署、核验公网数据与浏览器页面。上次实际LIVE仍为下方 d71c423。

# 2026-11-05 · 用户反馈新版视觉不明显

- 用户在正式原URL看不到明显新页面。重新请求线上CSS/JS核对发布摘要；CSS仍为ee765092…且包含Warm kitchen设计规则。此次是原页增量样式/组件更新，不是完整高保真页面重设计；不能继续称为整体UI方案已完成，也不能无证据归因浏览器缓存。
- 新功能可见入口为#stores搜索/可资助/可领取筛选和手机底部导航；桌面首页结构/图片沿用旧版，thirdweb未启用。已向用户澄清实际交付范围。当前浏览器读取再次超时，未获得用户可见页面截图；未做新部署或业务操作。

# 2026-11-05 · 温暖厨房 UI 已上线

- 用户明确授权更新线上；应用提交 `d71c423da2ba9b2cd5baedf1e62c073c600f01b2`，Render部署 `dep-dbm6v8h5efls73cm71rg` 已核验LIVE，完成北京时间2026-11-05 20:00:42。原免费服务/URL/配置不变：https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html 。
- CI SUCCESS：https://github.com/3956ray/MealForward/actions/runs/42023084136 。前端171通过/1跳过、后台283通过/3跳过；完整CI包括合约/隔离实链/旧认证。前端运行依赖审计0漏洞。未替用户进行真实钱包验收。
- 公网 catalog.mjs SHA256 `c03c961d4a25524dfe0f081f7c9ec5dfcc9e291b37c243f947afef3c0c395abc`、catalog.css `ee76509233afae0f175f2d15a649aa2811729358f454b327583b3655f25d5c07` 与本地完全一致；configuration HTTP200，V3自动结算/新资助开启，V2新资助关闭且历史保留。
- 发布后只读实库revision10743，worker checkedAt1793880122，pending/delayed/unresolved=0，lowBalance/backlogAlert=false。未改业务记录、合约、资金或凭据权限。
- CUA本轮线上浏览器打开超时、重取标签失败；未宣称完成新的公网浏览器视觉检查。发布依据为Render LIVE、线上文件摘要、配置与后台状态；此前390/768/1440本地合成浏览器检查保持有效。
- thirdweb 代码保留但SDK从本次安装隔离，未启用；未来需解决其依赖审计、配置Client ID及真实钱包验证后再启用。仍需完成实施文档中的后续UX项，不将本次上线冒充完整方案验收。
- 本条以后仅文档提交，不触发autoDeploy（off）。回退保留V3-aware后台和原持久任务，不能重启旧V2 signer。

# 2026-11-05 · UI 发布 CI 通过，Render 部署中

- 修正后提交 `d71c423da2ba9b2cd5baedf1e62c073c600f01b2` 已核验远端一致；CI https://github.com/3956ray/MealForward/actions/runs/42023084136 SUCCESS，两任务全部通过。此前8886b8d CI因新增SDK依赖审计失败，未部署。
- 当前前端依赖审计0漏洞，清洁npm ci、默认构建和前端171通过/1跳过；后台283通过/3跳过。thirdweb隔离代码保留、默认安装不包含SDK。
- 已触发原服务部署 `dep-dbm6v8h5efls73cm71rg`，确认源提交d71c423；当前build_in_progress，尚未标记LIVE。配置/费用不变。
- 发布前只读实库 revision10634，任务pending/delayed/unresolved均0，lowBalance/backlogAlert=false。只读聚合，不读领取秘密。

# 2026-11-05 · 发布依赖审计修正

- 首次候选8886b8d的本地审计发现thirdweb引入间接高风险依赖（34条含24 high），未部署该提交。保留thirdweb-login.jsx代码，但从默认package安装移除SDK；构建在关闭开关时显式隔离该模块，恢复此前已验证钱包依赖锁作为基线，再增加Radix/Lucide。
- 无Client ID，线上继续现有连接器。未来启用thirdweb必须先选取安全依赖组合、重新安装/审计/实际钱包验收，不可仅填写Client ID就视为可上线。
- Render Markdown文档直连超时，已通过官方HTML部署与健康检查文档核对生命周期；服务配置未改。最终审计/CI/部署结果待下方后续记录。

# 2026-11-05 · 商家/餐品存储与审核边界说明

- 只读核对ProductCatalog的storeOwner/currentVersion/_terms/_offers mappings与service草稿/发布审核。商家归属、餐品价格/时段/库存/截止/版本在链上；名称说明草稿及发布快照在Supabase PostgreSQL JSONB状态，正文摘要绑定上链。
- 明确告知用户：当前registerStore无平台入驻审批，reviewPublication是格式/权限/版本校验，不是人工真实性/定价审核；非零digest不能证明图片真实。单钱包单店为后台规则，合约尚可直接调用注册多个ID。讨论建议不等于已实现审核功能。
- 本轮无代码/业务数据/部署变化。

# 2026-11-05 · 用户授权发布当前 UI 候选

- 用户已查看本地预览并明确要求“更新线上网站”。本轮发布当前界面改动、原付款状态恢复与最小待处理引用接口；完整后续 UX 项仍按实施文档列为待办，不混称全量计划完成。
- 继续使用原 Render Free 服务 srv-dbjv7lnf3r2c73d7ri50 / tea-db7q3ou7bikc73bp2bt0，分支 codex/mealforward-product-mvp-20261031，autoDeploy=off，原 V3 start command 不变。thirdweb 无 Client ID，默认 legacy 连接器；不更改配置、资金、合约或任务规则。
- 发布前本地回归：前端171通过/1跳过，后台283通过/3跳过；git diff --check通过。新增依赖审计与本次CI/部署尚待完成，不能标记线上完成。
- 回退以之前 V3-aware 构建8c297319为界面回退目标，保留当前数据库与平台任务；不可重启旧 V2 signer 或撤销原交易。

# 2026-11-05 · 仅查看新版界面

- 用户要求先看效果，不做测试。已打开本地构建预览 http://127.0.0.1:5188/product-v2/index.html ，使用现有最新 catalog 构建，不新建演示前端。
- 临时预览入口 `/tmp/mealforward-ui-preview.mjs` 仅监听127.0.0.1，公开catalog/ledger/configuration读取原测试站；禁止写请求、登录和私人记录，不加载签名凭据。此轮未运行测试、未部署。页面已在内置浏览器保留。

# 2026-11-05 · UI/UX 本地候选与 thirdweb 配置分支

- 用户确认暂无 thirdweb Client ID，要求先完成接入代码。已锁定依赖、增加显式配置开关与 EIP1193 桥接，默认保留现有连接器；无线上环境配置变更。详细范围、配置与未完成项：[UI 实施记录](docs/superpowers/2026-11-05-ui-ux-implementation.md)。
- 本地新增温暖厨房样式、Radix 弹窗、Lucide 手机导航、搜索筛选、支持记录分类、短时二维码与可用券优先；保留原服务/路由/交易保护。付款预检失败后重读后台，新增当前钱包最小待处理引用接口。
- 前端171通过/1跳过；后台原全套281通过/3跳过，新服务隔离测试单独通过。390/768/1440合成API浏览器最终补测通过，0页面异常，证据目录 `/var/folders/9y/_gzp7rc975z1g51l_2mszz0m0000gn/T/mealforward-product-browser-QJwJ6N`。thirdweb启用/关闭均可构建，真实 SDK/钱包验收未运行。
- 未提交、未推送、未部署；线上仍为下方 8c297319 / dep-dbm3pddg1s2s73c22400。没有动真实资金、业务记录或签名配置。当前工作树包含用户先前未提交的预检恢复修复，须继续保留。
- 后续补齐批次退款/履约展示、商家概览指标、登录真实验收与全量可访问性；不能把这一阶段称为完整 UI 计划交付或已上线。

# 2026-11-05 · 当前合约架构说明核对

- 只读核对 ProductEscrowV3 / ProductFunding / ProductCatalog 源码。V3为单个共享Escrow，目录/资金模块通过继承组合，不是每店独立部署；claim限定平台，redeem要求原商家与平台短时许可，settle任何人可触发但固定原商家且至少180秒。
- 向用户说明当前两步approve/fund、后台操作状态与链上状态分层、共享托管及平台信任边界、跨版本领取/单店规则中的后台职责，以及此前OPERATION_EXPIRED乐观UI错误。无应用、部署、数据库业务或链上操作变更。

# 2026-11-05 · 过期资助被前端误显示为结果未知

- 用户提供授权Hash并报告 OPERATION_EXPIRED。只读实库确认原support仍PREPARED，attemptedAt/txHash为空；不是已进入SEND_UNKNOWN的付款。
- 根因：CatalogProduct.send在调用钱包模块前乐观设SEND_UNKNOWN；validateProductOperation在到期校验抛OPERATION_EXPIRED（早于journal、/attempt和钱包发送），异常后UI没有重读后台状态，错误显示零转账作废入口。
- 安全即时恢复：点击“查询原请求”恢复服务端PREPARED显示，再“取消未发送操作”，重新选择餐品审核付款；不需零转账、不要把approve Hash粘贴为fund交易。未取消任何业务或广播；前端异常状态恢复修复仍待开发。

# 2026-11-05 · 资助 WALLET_OPERATION_PENDING 排查

- 用户确认错误出现在资助付款。只读实库查到 V3 一笔 support intent 为 PREPARED，未绑定 txHash/candidateHash；这是已准备的原资助请求仍占用钱包操作位，新请求因防重复付款而被拒绝。没有据此宣称链上付款成功。
- 用户恢复入口：同一钱包、同一新版业务 → #mine/orders → 查看原请求 → 钱包确认；若不继续，原 PREPARED 请求可由用户点击“取消未发送操作”。不得通过数据库删除/解锁或重建付款绕过。
- 本轮仅只读排查与交接更新，没有签名、发送、取消或更改任何业务记录。另有商家 publication SEND_UNKNOWN，须单独保留原恢复路径，与用户本次确认的资助问题分开处理。原始错误码的用户提示仍有改善空间。

# 2026-11-05 · 表单优化最终验证通过

- 完整CI复核 SUCCESS：https://github.com/3956ray/MealForward/actions/runs/41994517721 ，提交 `4b7767cf344e05f25c216de1245b51b3cb4fe5d5`。相对线上 `8c29731` 仅调整测试夹具和文档，应用代码完全相同，无需再次部署；原首次CI失败原因及修复保留在下方。
- 本地 Anvil 实链适配验收 PASS，明确验证重复厨房登记被拒绝，不同商家独立厨房仍完整履约。前端168通过/1跳过、后台281通过/3跳过、390/1440表单浏览器及公网匿名浏览检查通过，独立审查无阻断。
- 用户可刷新原测试网站验证：固定冒号双数字营业/用餐时间、日期截止（UTC+8当日23:59:59）、草稿保存后回餐品管理、单账户禁止新增第二家厨房。已有交易/历史条款、V3合约、自动结算与免费部署配置未改写。
- HANDOFF 与产品演进 Markdown/HTML 已更新；最终文档提交不触发服务部署。应用仍为下方记录的 LIVE 部署；真实钱包交易仍由用户亲自确认。

# 2026-11-05 · 表单优化已上线，实链测试夹具修正中

- 线上代码 `8c297319fcabd6cad4cd1dfacf7621e7f23b12c1`；Render `dep-dbm3pddg1s2s73c22400` LIVE（2026-11-05T08:23:37Z），原免费服务和原URL不变。
- 公网390/1440匿名浏览检查通过，0页面异常/0写请求。线上catalog bundle与本地构建SHA256相同：ae88f0d228595f187768ddad7197e0655580c127ec2a3fbff33df75c1a7c9656。登录后的新表单通过本地浏览器合成接口验证，未代用户签名。
- 发布后Supabase只读汇总：revision8135，worker checkedAt1793867056，pending/unresolved/delayed=0，lowBalance/backlogAlert=false；不读取真实领券秘密。
- 首次CI https://github.com/3956ray/MealForward/actions/runs/41993826593 FAIL：旧 adapter-local.ci 在同一钱包注册第二/第三家厨房，被新 ACCOUNT_STORE_EXISTS 规则拦截。合约、服务/UI及旧身份测试阶段通过。已将独立厨房测试场景改用独立合成商家钱包，并新增原账户再次登记拒绝的实链断言；不放松业务规则。最终重跑状态待后续记录。

# 2026-11-05 · 商家表单与单店规则（开发记录，已由上方发布记录覆盖）

- 用户要求已实现：营业/用餐时段使用 HH : MM 两个只接受数字的输入框，冒号固定，失焦补齐单数字；提交仍检查0–24小时、0–59分钟、24:00、倒置及重叠。餐品新增和补量的资助截止改为 date，按北京时间当日23:59:59；既有已发布记录和订单不改写。
- 保存草稿成功且原弹窗仍有效时关闭弹窗，回 #merchant/meals；失败保留输入，旧账户/已关闭弹窗的迟到响应不跳页。
- 后台 publication review/confirm 在持久化事务内校验单钱包单店，已登记及未决登记均计入，并通过 target-store.globalRecords 跨新旧版本校验；原请求重放/恢复优先保留。已部署permissionless合约未改动，此为应用服务登记规则；不自动删除/合并既存店铺，也不阻断历史履约。
- 本地后台281通过/3显式跳过；前端168通过/1显式跳过。390/1440浏览器通过，覆盖拆分营业时间、日期、草稿自动返回及原资金/券流程；独立审查无阻断，publication11项复核通过。浏览器验收脚本已适配新控件；本轮未重复真实链钱包付款。
- 仍在原分支 codex/mealforward-product-mvp-20261031 / PR48。计划部署原 Render 免费服务，不新增资源、密钥权限或费用；上一上线为 e4f7632，待本轮最终上线证据覆盖。

# 2026-11-05 · 原 Site 产品前端已上线

- 线上代码 `e4f7632bc57bc85654800a17a36f80e921836b59`；Render `dep-dbm325o8v5cc73dedej0` 已核验 LIVE（2026-11-05T07:34:02Z）。同一免费服务 `srv-dbjv7lnf3r2c73d7ri50`，入口 https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html 。未新增服务/费用/环境变量，未部署合约或迁移资金。
- 对应完整 CI SUCCESS：https://github.com/3956ray/MealForward/actions/runs/41987926954 。前端本地167通过/1显式跳过，Host 5项通过；独立审查与修复复核通过。390/1440本地浏览器覆盖首页/厨房详情刷新、支持审核、草稿、工作台验券与收款页面、休息、Claim恢复、私有码退出清理，通过，无页面异常。
- 公网浏览器390/1440均通过：真实页面首页图片、目录跳转与刷新、未登录支持记录/厨房权限、公共账；0页面异常、0写请求。线上 catalog.mjs SHA256与本地构建相同（d7dd5763f106a6a2d17d45c02570c2e0980de302d0b98bfd29ff30e062b9f695）。此检查未登录钱包，不替代真人业务验收。
- 发布后公网 configuration 核验 V3 自动结算开启、新资助开放、V2 新资助关闭且历史保留。Supabase 仅只读聚合核验：state revision6751，worker checkedAt1793864074，pending/unresolved/delayed=0，lowBalance/backlogAlert=false；未读取领取人私密数据。
- 原 Site 结构通过 React 接入现有服务；仅复用原样式/资产/页面边界，未运行模拟模型。餐品卡片通用照片明确标注“餐食示意”，不是商家实拍。V3目录仍需商家真实登记与发布；NFT不构造模拟铸造成功。
- 真实钱包 V3 资助→领取→交餐→自动到账仍待用户验收。原子付款钱包实现准入仍关闭，当前预期 donor 两步兼容付款；不得宣称单次钱包确认已实现公网验收。免费休眠延迟限制保留。
- 后续提交仅更新证据文档与扩充商家页面浏览器检查，不改变本次部署的应用代码。继续沿用当前分支、PR48及原回退约束。

# 2026-11-05 · 原 Site 产品界面接回真实服务（本地候选）

- 用户纠正：通过原 Site 产品前端验收，不再提供另一套简化测试界面。继承 `sites-frontend/dist` 的首页 Hero、照片、厨房卡片、工作台侧栏与页内付款/编辑弹窗；React 仅承载现有真实 V3 接口与已验证钱包模块，不加载演示 model 或虚构身份/库存。
- 实现入口仍为 `t1-intents/mvp-client/catalog-entry.jsx`，构建仍输出 `/product-v2/index.html`；未新增网站或服务。新 `site-layout.jsx`、`site-route.mjs` 支持 #home / #stores / #store/:id / #mine/orders / #mine/coupons / #merchant/* / #register / #ledger / #about。旧 #voucher= 与 target 保持；浏览器刷新/返回不发付款或领券交易。资助审核与餐品编辑继续弹窗。
- 历史版本选择收进页尾“查看历史订单与餐券”，默认新业务不展示技术选择器。原样复用 V3 交易恢复、权限和自动结算后台；未修改合约、环境变量、私钥或存量资金。
- 独立审查发现普通钱包可直接打开商家餐品路由的 UI 权限缺口，已加入厨房权限门禁及 edit guard；后台始终拒绝越权。独立复核通过，新增路由权限回归通过。
- 本轮已验证：前端最终167通过/1跳过；390px/1440px浏览器流程通过，包含厨房详情刷新、草稿、资助审核、休息、Claim未知恢复、私密码退出清理；Host 5项通过。最终修复后浏览器再次通过；发布结果待后续记录。不冒充真实钱包验收。
- 旧部署 b46dbe9 的 CI 已完成 SUCCESS：https://github.com/3956ray/MealForward/actions/runs/41878849088 。本轮改动尚未上线；线上仍为下方记录，计划原免费服务 srv-dbjv7lnf3r2c73d7ri50 手动部署。回退保留 V3-aware runtime 和所有任务，不能重启旧 V2 signer。

# 2026-11-05 · Free web V3 deployment

- User chose existing Render Free web; paid Worker creation cancelled, no billing/card needed for this rollout. Service srv-dbjv7lnf3r2c73d7ri50 suspended and verified stopped; database recheck found only CONFIRMED operations. Start command changed to product-v3/server-entry.mjs, process role web-with-worker, legacy handoff true. Existing signer/environment/database configuration reused.
- Commit b46dbe9 live as dep-dblmqpijnfac73a5iqq0; new target configuration verified publicly, legacy catalog read succeeded, persistent workerStatus pending/delayed/unresolved=0, lowBalance=false. Final deployment dep-dblmruajnfac73a5lha0 is LIVE at commit b46dbe9. Public configuration confirms new target acceptingFunding=true, legacy=false and automaticSettlement=true. Ready for user wallet testing.
- Local full backend: 296 pass/3 explicit integration skips; targeted free-mode/settlement checks 16 pass. CI https://github.com/3956ray/MealForward/actions/runs/41878849088 remains queued, not PASS. Prior full registration CI passed. No real V3 fund/claim/handover/settlement performed.
- Test URL https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html uses V3 default, history selector retains V2. New V3 catalog empty, merchant must register kitchen/publish a test meal using wallet. Atomic implementation allowlist remains off; two-step donor compatibility is expected for the current accounts. Platform wallet is reserved for automated submissions.
- Free service suspends when idle; queue is persistent in PostgreSQL and resumes on wake. 180 seconds is earliest settlement, not a wake/scheduling guarantee. No keepalive workaround added. Rollback: NEW_FUNDING_ENABLED=false, retain V3-aware runtime/queue; never restart the pre-outbox V2 signer.

# 2026-11-05 · 用户改用 Render 免费 Web

- 覆盖前述付费 Worker 方案；不再要求银行卡，不创建 Worker。新增明确 web-with-worker 模式，同一免费服务运行网页、Claim 与结算队列。休眠期间任务暂停，唤醒后恢复原操作；用户已选择此限制。
- 当前为实现/发布阶段，尚未切换线上；需旧进程停机交接，不能仅设置交接字符串就声称完成。

# 2026-11-05 · Worker creation awaits billing setup

- User explicitly approved linking mealforward-product-v2-secrets. Selected that group in the prepared creation form; Auto-Deploy visibly Off, $7/month Singapore worker, new funding false and legacy handoff false.
- Clicking Deploy background worker opened Render Add Card modal. It states a temporary $1 verification authorization. No card details entered. Render service inventory confirms no mealforward-product-settlement-worker exists yet. Ask user to complete billing directly in Render; never request card details in chat.
- Existing web/legacy signing process remain unchanged. Continue from prepared worker form after billing is ready, then configure database/manifest/pepper, perform actual old-process shutdown and pending-operation audit before enabling worker. No new service or V3 website rollout is claimed.

# 2026-11-05 · Worker rollout preparation

- User approved the $7/month worker and proceeding until real-wallet testing. Production web remains V2 commit 75e207f; no production configuration or signing process changed yet.
- Registration commit 19619b7 passed full CI: https://github.com/3956ray/MealForward/actions/runs/41875724633 . Read-only database aggregates: approvals 1, claims 1, intents 1, publications 2, redemptions 2, all CONFIRMED; no pending signatures found.
- Render creation form prepared for mealforward-product-settlement-worker, Singapore, 0.5c-512mb, $7/month, V3 start command. Creation not submitted. New funding and legacy-worker handoff flags remain false.
- Browser extension timed out; native Chrome UI works. Signing environment group mealforward-product-v2-secrets is available. Browser policy requires action-time confirmation before granting this new process access to signing credentials; async confirmation requested, association not performed. Check user's reply before continuing. Do not mark legacy handoff complete until the old process actually stops.

# 2026-11-05 · V3 用户部署已核验并登记

- 用户部署交易 0xc18a31a07599226b7e1e0819fd0da14e9a988cf1a9e562b377932c0e4717f910，新合约 0x8718838C4B21519AEA83733DD9dC559B4cef7cae，Monad Testnet 10143，部署区块 76968957。再次调用审核器验证最终交易、代码、资产及角色，finalizedBlock 76969067。已登记 product-v3/approved-deployments.json。
- 登记不代表上线：新资助仍默认关闭，生产尚未切换，旧签名进程未交接，未创建收费服务。下一步为常驻 worker 费用确认、双版本后台部署和真实钱包验收。批处理实现允许列表仍关闭。本节覆盖此前待部署及空清单状态。

# 2026-11-05 · 恢复本机 V3 部署审核入口

- 用户反馈无法访问；原 54849 端口连接失败，已重启现有 review-server，固定 http://127.0.0.1:54849/ 。页面 HTTP 200、preflight 返回 V3 / Monad Testnet 10143 及原部署账户；仅本机 Chrome 使用。服务退出后须重新启动；不是公网入口。未发送部署或钱包交易，未改应用及云服务。

# 2026-11-03 · 单次资助与自动结算（V3 候选，未上线）

- [实现说明、费用及发布步骤](docs/superpowers/2026-11-03-atomic-funding-auto-settlement.md) · [产品演进 HTML](docs/product-evolution/index.html) · [演进 Markdown](docs/product-evolution/mealforward-evolution.md)。本节更新下方同日早期记录；此前的线上验收属于 V2。
- 已开发：新共享托管合约 ProductEscrowV3；合并精确金额授权和资助，真实钱包不支持时明确提示两步。商家交餐后链上等待 180 秒，独立 worker 付 Gas、自动提交，合约只能付给固定商家。到账由最终结算事件及 USDC 转账共同证明；退款回原资助者。已上架一份餐成功利用批处理时，共四笔交易：资助、发券、交餐、结算。既有 V2 合约、数据与资金不迁移。
- 平台 Claim/结算共享持久签名记录；未知结果只恢复原包。目标、领取限制及用户会话跨版本校验。为防平台 nonce 争用，平台签名账户只允许领取及恢复已有操作。回退默认关闭新资助（MF_PRODUCT_NEW_FUNDING_ENABLED=false），保留 dual-target web/worker 和旧券手动结算。
- 源码提交 fc4339a；[候选 CI 已通过](https://github.com/3956ray/MealForward/actions/runs/41568752496)，包括独立链集成与旧登录检查。[草稿 PR #48](https://github.com/3956ray/MealForward/pull/48)。
- 本地验证：120 项合约测试通过；后台与部署工具全套、前端套件、390/1440px 浏览器检查、临时 PostgreSQL 及 Anvil 集成通过。Anvil 验证同笔授权/付款回滚、179/180 秒边界、第三方触发及手动竞争只支付一次。本地兼容账户是测试账户，不代表真实 MetaMask 一次确认已验收。
- 公网现况：[现网 V2](https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html) 保持旧规则；V3 允许列表为空。三个用户地址核查时未启用已验证的委托账户；默认显示两步。已准备本机部署审核页，本人用 MetaMask 签署部署后要核验原 Hash，再登记新目标。还需实际钱包批次验收、旧签名进程停机交接、独立 worker 运行并关页验到账，才能开放新资助。
- 收费资源尚未创建。新 Render 单实例独立 worker 估算 US$7/月，另计税费、超额使用及链上 Gas；[预配置清单](t1-intents/product-v3/worker-deployment-plan.json)。不得让旧执行器与新 worker 同时创建签名。未合并 PR、未部署 V3，未改动原有资金。

# 2026-11-03 产品演进 HTML 与 Markdown 交付

- 用户要求建立持续记录MealForward变化的HTML文档，纳入架构图、流程图、精简说明并配套MD。已新增 `docs/product-evolution/index.html`（离线生成页）与 `mealforward-evolution.md`（维护源），包含当前版本、系统架构、一份餐流程、资金路径、按日期的演进、已定规则及下一步、证据入口。
- 绘图复用Mermaid 11.12.0（MIT，2026-11-03 GitHub API查询90,983 Stars），Markdown转换固定Marked 16.4.1；依赖和lockfile只在独立文档目录，不改应用依赖。HTML内嵌3张SVG和许可证，无运行时CDN、字体或外部请求。`template.html`管理版式；`build.mjs`从MD元数据生成日期、版本状态和7/5/180指标，避免另改HTML。后续产品变更应同步更新此MD的当前说明与日期变更记录，再重建HTML。
- 构建：`npm ci --prefix docs/product-evolution --ignore-scripts`；`npm run build --prefix docs/product-evolution`。使用已有Playwright和隔离的无头Google Chrome；可通过PLAYWRIGHT_MODULE/PLAYWRIGHT_CHANNEL指定本机安装。用户阅读HTML无需安装任何依赖。预览 http://127.0.0.1:59345/ （仅本机临时文档服务，非公网部署；只允许文档及两个证据文件）。
- 验证：构建成功；离线file页面1440px/390px均显示3图/6节、无整页横向溢出、目录跳转/缩放/适配/打印样式通过，无外部网络请求与浏览器错误；最终版本元数据、MD下载入口和HTTP本地预览再次检查通过。独立只读内容/离线审查通过，其日期指标维护建议已改为MD元数据驱动。截图 `/tmp/mealforward-evolution-final-1440.png`、`/tmp/mealforward-evolution-final-390.png`。本轮没有重跑应用链上测试或新增真实钱包验收。
- 应用状态仍采用2026-11-02已核验快照75e207f，不是2026-11-03实时云端审计；授权付款合并、自动结算仍明确待开发。未部署应用、未提交/推送、未改云库或签名账户。保留已有未提交HANDOFF内容及交易流程MD，未覆盖其他工作。

# 2026-11-02 当前完整交易/签名数量说明

- 用户要求明确一份餐从创建到商家收到USDC的全过程。本轮核对已部署源码对应的catalog、fund、claim、redeem、settle、登录与前端入口，仅更新文档。
- 完整说明：[交易与签名流程](docs/superpowers/2026-11-02-transaction-and-signature-flow.md)。正常无足额授权：新厨房+新餐品到第一份到账7笔；已登记厨房+新餐品6笔；已上架餐品5笔。首次7笔=商家4+donor2+平台1；有效会话外，每次登录另有消息签名但无链上交易。
- 全部履约不能一笔原子交易完成；授权付款可探测钱包支持后合并。当前交餐/结算间隔180秒；自动结算需新合约固定收款与代发权限设计，未实现、未改变当前规则或迁移资产。donor单次确认、商家交餐一次后自动到账仅为体验建议，不是交付声明。
- 应用部署仍75e207f，最近Git源码/既有交接提交ab019f5；本轮不重跑代码测试、不修改公网/数据库或发送交易。保留此前公网验收范围与待办。

# 2026-11-02 结算展示优化与合并付款评估

- **已上线**：代码 `75e207ff3651bee42beb00dde686383a8ac0e481`，Render `dep-dbk3rfk9v7es73bkd6h0` live，服务 `srv-dbjv7lnf3r2c73d7ri50`。入口 https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html 。CI https://github.com/3956ray/MealForward/actions/runs/41407192957 candidate/legacy-auth均通过；独立商家测试20/20通过、审查通过。
- 公网HTML/configuration/catalog均200，实际catalog.mjs与本地构建逐字节一致，SHA256 `ec1751690d1f60a308699ac68fcb82efbf2d5c9c4dcb2fc5bd9c1eab2b7349bb`。只读DB汇总仍1张SETTLED券。本轮没有新增钱包验收或模拟真实付款。旧服务未部署。回退可选上一live源码293dcb2，仅前端变更无需数据迁移。
- 已知另项待办：settlements准备请求遇明确的插入前4xx时，现有UI可能保留SEND_UNKNOWN占位；后续仅针对无id的新占位及redemption.mjs确认的确定拒绝码清理，禁止扩大到网络/5xx、已有handover或真实未决交易。本轮通过刷新撤销过期审核，降低此入口但不宣称完整修复该遗留问题。

- 用户确认优化：验券与结算按HANDED_OVER待结算、SETTLED已结算分区；已结算无结算入口。厨房名称来自公共catalog，权限/选择值仍使用原storeId。刷新发现已结算会关闭旧审核，不能因刷新清除未知交易记录。
- 改动：`t1-intents/mvp-client/merchant-product.jsx`、`catalog-product.jsx`。回归覆盖打开审核后另一会话完成结算、刷新移入历史并移除旧确认入口。客户端152通过/1既有跳过；独立catalog构建通过。部署与实际公网检查见本节顶部；不将本地测试冒充公网钱包验证。
- 授权/资金方向已核：approve调用资产合约，spender为共享新版Escrow `0x999Edd25dBB7716D63a5360350dbD892b82312bD`，不是商家钱包；fund通过safeTransferFrom把付款者资金转入Escrow，交餐并结算后才给商家。
- 原子合笔候选：EIP-5792，必须查询实际钱包/10143的atomic能力，保持原付款人并验证batchID/status/receipts。不能直接把现有两个请求换成sendCalls：当前fund要求finalized allowance，approval核验块末额度等于审批额，外层交易to/data/nonce及单操作journal也不适配batch。普通helper调用fund会改变msg.sender，禁止这样绕过。
- 只读RPC对实际资产nonces与DOMAIN_SEPARATOR均返回ABI结果，但不足以证明完整permit兼容。EIP-2612路线仍需合约入口设计；一笔链上交易不必然只有一次签名。本轮未启用批量付款、未改合约/密钥/数据库、未发钱包交易。参考：https://docs.metamask.io/metamask-connect/evm/guides/send-transactions/batch-transactions/ 与 https://eips.ethereum.org/EIPS/eip-5792 。
- 仍待明确实现与验收：atomic能力探测、batch专用操作/幂等恢复、付款人/金额/原请求事件证据、拒签/未知结果/失败禁止自动降级重付；不默认无限额授权。原公网退款、过期及跨账户异常矩阵继续待验收。

# 2026-11-02 首次公网真实钱包主链路验收通过

- 用户反馈厨房 `8286ae1e-686b-4d5e-9582-1411882e93b8` 的餐品“111”显示已结算，并提供资助者授权/付款Hash。本轮只读查询云端操作白名单字段与公开RPC，没有登录、签名或发送交易。
- 最终链核验块 `76251070`，hash `0x7826ade3f7307743ede6d5ee2e4f5a526c4632cb33d852c954912469c6b66104`：授权 **3 USDC**、资助 **3份×1 USDC**；其中1份领取→交餐→结算成功，实际代币转账 **1 USDC** 到 `0xC4F8a468f10d5f98DCfF3282516125E97F26433b`。批次剩余2份可领取，claimed/handedOver/refundPending/refunded均0，settled=1。不能将此描述为3份全结算。
- 原交易：授权 `0xcb9ce0a80452c1697ca2d1922ebccdf74069a11507ac2634734c1b90ea50b06a`；资助 `0xd3099d742ceccdcf2f5fd693fd78053368ad9645c1010f3c6f431e7326aef122`；平台Claim `0xff2b199a6d22f00e469a47f1917c9061f86ddae2c0ef3bdc793f57f524dd13bc`；交餐 `0xc23369e5aca48d3b7805be468dcad19272458a410595a4c4ba051582818242e5`；结算 `0x18eb6c9289efc6ce8fece551f22d8b95950ea2d90badf80cfca9282cfaa80b17`。
- 五笔receipt均status1且最终规范链确认；核验准确合约/资产、授权spender与付款者匹配、资助Transfer与Funded金额一致、Claim/HandedOver/Settled同批次同券关联、券最终SETTLED、结算Transfer收款人及金额一致。Claim交易from为固定平台账户，领取Gas由平台支付。交餐到结算实际间隔 **279秒**，满足180秒门槛。摘要证据 `/tmp/mealforward-first-live-cycle.json`（只含公开交易/汇总，无领取秘密）。
- 云端登记/发布/授权/资助/领取/交餐/结算对应操作均CONFIRMED。此证据证明一次真实公网主流程，不覆盖退款、过期、跨账户私密券访问、拒签/断网恢复等全部公网异常验收；这些仍不能以本地测试替代。
- 用户反馈界面仍将“已结算”项展示于“待结算餐食”标题下，且厨房用UUID显示。记为后续展示优化，本轮未擅自改动应用或部署。

# 2026-11-02 新版公网已启动，进入用户钱包验收

- 用户确认已关联 `mealforward-product-v2-secrets` 后，先查无自动新部署，再触发 `dep-dbjvpo6tlv9c73ee14og`。Render现已 **live**，实际源码 `293dcb251a00a3419a901833bc3fb18fd12dfc15`（CI41379703713通过），服务ID `srv-dbjv7lnf3r2c73d7ri50`。正式测试入口：**https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html**。
- 启动日志明确出现 `MealForward product testnet ready`。这意味着真实新DB权限检查、新合约/资产/runtimeHash/两角色及签名账户派生地址门禁均通过；未读取或输出私钥。沿用10143、2h、新escrow0x999Edd25dBB7716D63a5360350dbD892b82312bD。
- 公网HTTP 10项检查通过：页面/configuration/catalog/ledger 200；匿名me/vouchers/claim-intents 401；外域Origin 403；local-wallet与旧mvp路径404。configuration中的新合约、10143与7200秒核对通过；HTML带CSP且无本地钱包脚本。catalog.mjs及3份CSS实际均200。证据 `/tmp/mealforward-public-smoke.json`。
- 当前公开目录无厨房/餐品，链上各资金份数/金额均0；这是独立空环境，不是故障。用户第一步：Chrome MetaMask切换Monad Testnet，钱包登录 → **厨房设置** 登记厨房，之后 **商家餐品管理** 发布餐品，再资助→领取→验券→交餐→180秒后结算。平台手续费由已配置Claim账户支付；真实完整闭环仍待用户钱包验收，不能冒充已完成。
- 本轮浏览器控制再次30秒超时，未完成公网实际页面交互/桌面手机视觉验收，也未替用户登录或点击钱包确认。此前本地浏览器证据与本轮公网HTTP证据须区分。
- 云库复查：后台初始化/轮询使新state revision递增（本轮观察47），不代表新增业务；旧两笔仍rev10/9，指纹408e76f0c970880598786deeb7bfb39c / 517254d2bdad4ef3dffc14ab23806c39保持一致。旧服务/旧合约未改动。
- 后续以用户首次登记/资助等原交易Hash和网页反馈验收，遇UNKNOWN只查原操作，不重放。Render free休眠/重启属于测试环境限制，未承诺全天后台可用。

# 2026-11-02 新测试网合约已部署，独立公网服务准备中

- 用户本人提交部署交易 `0xa2a6f0ae0aa3d1e7fde5f17af4c819d2c8fb371abf2395e0db25a6be17bccf6f`。本机审核工具已核验原nonce19/费用上限、完整tx/receipt/CREATE地址、固定代码/权限及最终规范块。新escrow **`0x999Edd25dBB7716D63a5360350dbD892b82312bD`**，部署块 `76236334`，runtime hash `0x01e6c1d78fa77c28ba77df0ceb07ca8aa560e14831b533153503f7e5ea95a8ff`。领取/验券角色及7200秒与原审核一致。公开manifest：`t1-intents/product-v2/monad-deployment.json`，其中记录此次核验的finalized块证据。
- 新建Render服务 `srv-dbjv7lnf3r2c73d7ri50`，名称 `mealforward-product-v2-laodao`，URL `https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html`；此URL**尚不可验收**，签名配置组未链接、首次启动预期拒绝。独立产品分支，autoDeploy=no，free/singapore，Node24.21.0；不修改旧服务。创建时构建提交为远端143634c；加固代码293dcb2已推送、CI通过并触发新部署；最新状态见下方，不能将首次143634构建说成最新部署。
- Supabase项目 `ketfrukrcuosrqynnsay` 新建私有schema `mf_product_v2`、专用runtime角色，迁移 `20261102021140_product_v2_private_runtime`。新角色独立LOGIN凭证通过SCRAM单独配置，密码不进迁移历史；无管理员/继承/旧schema权限。新session pepper和专用DSN已注入**新服务**，未读旧服务环境值。临时本机安全保存路径 `.local-product-acceptance/product-v2-cloud-credentials.json`（0600/ignored），不得输出或提交；平台钱包私钥仍只在用户的Render组中，本轮未读取。
- 已用新登录账户和验证TLS实际连接云数据库，完整新版 `verifyProductPermissions` PASS，包括非系统schema中的有效PUBLIC表/列/序列权限与可执行SECURITY DEFINER检查。旧两笔记录保持rev10/9、指纹 `408e76f0c970880598786deeb7bfb39c` / `517254d2bdad4ef3dffc14ab23806c39`（迁移前已实查，阶段结束还需复查）。
- cloud entry现在固定本次合约、资产/代码摘要、两个权限、部署起点、2h和平台Claim费用预算：300gwei、单笔上限0.3MON、1,000,000 gas。不能任填自洽manifest切到旧/别的合约。default image digest取仓库hero-meal.jpg实际字节keccak。
- 验证：本轮product-v2测试186通过/3个显式依赖默认跳过；独立权限单测7/7、真实隔离PG的PUBLIC表/列/序列/SECDEF漂移测试通过；server-entry/runtime14/14。独立审查复核固定manifest及权限门禁未见剩余明确代码阻断。云端真实钱包业务验收尚未运行。
- 加固代码 `e724144` 已推送，CI 41379056307 首次失败于部署审核工具的调试元数据hash差异（creation bytecode pin通过）；改为固定canonical ABI/runtime bytes/immutable ranges，忽略sourceMap/AST分组编号。干净forge重编译和19项审核工具测试通过，独审确认实际验证边界未放宽；修复提交 `293dcb251a00a3419a901833bc3fb18fd12dfc15` 已推送；[CI 41379703713](https://github.com/3956ray/MealForward/actions/runs/41379703713) 全部success（candidate/legacy-auth，含真实隔离链集成），不能把首次失败抹去。
- 新服务首次部署 `dep-dbjv7m7f3r2c73d7rkag`：构建成功，启动拒绝（签名组未链接），状态update_failed，未出现live。Render日志首次503后再次读取成功。浏览器工具连续两次超时且重置，尚不能代为打开链接组界面；MCP没有环境组关联功能。应让用户在新服务Environment里链接既有组，不能复制密钥进聊天。
- 阶段结束复查：新DB revision0、登录角色非superuser/非inherit/非bypassrls；完整加强权限门禁以真实新登录身份再次PASS。旧两笔指纹与迁移前完全一致。
- 最新部署 `dep-dbjvm38ae00c73fdmc5g` 已精确使用CI通过的 `293dcb251a00a3419a901833bc3fb18fd12dfc15`，当前update_failed，签名组尚未关联，未出现live。PR48描述已同步实际合约/数据库/CI及公网待验收状态。
- 下一步（唯一待用户操作）：打开 https://dashboard.render.com/web/srv-dbjv7lnf3r2c73d7ri50 → Environment → Link Environment Group → 选择 `mealforward-product-v2-secrets` 并关联。无须再输入私钥。用户回复后先查是否已自动部署；若没有再手动触发最新候选，验证启动signer派生/DB权限及公网匿名/越权/页面检查，最后真实钱包完整验收。不能在尚未live时把新URL称为可测试网站。free Render可能休眠，worker不是全天候保证。

# 2026-11-02 配置组已确认，等待用户部署新合约

- 用户确认两项后台签名配置已保存。Chrome Render 控制台只读核实工作区 LaoDao (`tea-db7q3ou7bikc73bp2bt0`) 存在 `mealforward-product-v2-secrets`，ID `evg-dbjmfkijnfac738emjhg`，列表显示 **2 项变量**。未打开密钥值；变量名、地址派生和签名能力仍需新版服务启动门禁验证，不得把计数核验写成密钥有效性核验。
- Render 服务列表仍只有旧服务；本轮未创建/更改服务、链接配置组、迁移云数据库或广播交易。旧两笔结算数据未操作；本轮未重新查询其指纹，以下指纹属于前次证据。
- 新增本机人工部署审核工具：`t1-intents/product-v2/deployment-review{.mjs,-client.mjs,.html}`。入口 **http://127.0.0.1:49988/**，运行会话以当前49988监听进程为准，Chrome 已打开。原产品本机验收入口56527保持不动。这是部署工具，不是已上线的新产品。
- 固定合约源仍为 `c69a20162d54a600fe13f2e5bb13898ebbc9334e`；编译 creation code hash `0x3fdd567c59002116e5496f483c7263af959eac3658e5a1da925a2bb99bd7eb87`，含用户确认构造参数的 initcode hash `0x6321edd23da748ec2d658d39aa18ede154b38c2deece9de548386dbfcd1c0c82`。ABI/runtime/immutable-reference元数据另有完整digest pin，变更拒绝启动；不更改旧合约。
- 部署钱包 `0xC4F8a468f10d5f98DCfF3282516125E97F26433b`；Claim `0x41DCBFED391b79FAC7B2951dD136c6B7e1384259`；验券 `0x9747D93d9F8C2e1202b4d922a4916fcF634aA2B3`；Monad10143、既有测试资产、7200秒。finalized块 `76126404` 预检 nonce19、当时费用上限 `0.696025764 MON`，非永久报价，点击发送前再次检查。
- 工具服务无密钥、不签名、不发送。用户在Chrome连接MetaMask并亲自确认部署。客户端先记录UNKNOWN，服务端对 `.local-product-acceptance/product-v2-deployment-attempt.json` 用 `wx` 原子创建，并同步文件及父目录后持久化原nonce/dataHash/费用后才允许调用钱包；拒签/断线不自动解锁。换端口或新浏览器仍服从原attempt。**不得删除attempt来重试**；异常只能查原Hash或先取得原nonce已被最终作废的证据再另行审核。
- 已有attempt时，恢复入口不再要求新部署余额/nonce/估价门槛。原交易核验包含原nonce/预算、tx与receipt完整关联、CREATE地址、最终块/规范链重查、固定runtime及构造权限。还没有真实部署Hash/新合约地址。
- 本轮局部测试 **17/17**（含异步reserve期间刷新/连接竞争、切账户、跨浏览器恢复及final receipt否定用例）；实际HTTP对异源Origin及错误Host均403；Chrome显示准确角色/费用，连接前发送按钮禁用。独立审查提出的artifact pin、持久admission、原review关联、异步packet漂移、恢复门槛问题均已修复；独立审查已再次运行17/17通过，文件及目录fsync与并发admission复核完成，本轮范围未见剩余明确阻断。新增工具仅本地验证，不能套用下方应用CI通过结论。
- 部署审核工具本地功能提交 `7a47ced`；本轮未推送，未运行新增工具的GitHub CI。当前审核进程会话 `24992`，末次启动预检finalized块 `76126993`。
- 下一步：用户从审核页部署并提供原交易Hash → 本工具只读核验最终部署 → 写入新manifest，建立专用数据库角色/命名空间和独立Render服务，链接既有secrets组并验证地址派生、权限和预算 → 公网完整验收。新服务未上线前不能把旧公网URL称为新版。若用户未签名，到此等待，不代点钱包确认。

# 2026-10-31 新产品全栈验收候选（前阶段证据）

本节覆盖下方历史阶段的“尚未接通适配器”“退款未实现”“停业规则待定”等描述。本地全栈及真实浏览器验收已完成，源码已提交独立 PR48；**尚未公开部署，不得把旧公网地址说成新版**。

- 用户已确认永久停业时：未交餐券立即作废，原餐款退给资助者，解除对应领取人的间隔；已交餐部分仍可结算。已实现并通过真实浏览器/链测试。长期未使用退款期限仍未定。
- 新版为独立 `/product-v2/index.html`，真实 PostgreSQL + 新合约 + 平台 Claim + HTTP/SIWE + 浏览器界面；本机测试使用 31337 和明确标记的本地测试钱包。公网默认仍是 10143，生产入口不能挂本地钱包桥。
- 流程覆盖：厨房登记、餐品版本/补量/期限、精确授权/资助、原钱包领取与餐券链接、短时凭证/唯一处理权/实际交餐/180秒结算、公告/今日休息、永久停业/原付款人退款及公共账。
- 已修复外部链上资助造成的跨店阻塞：逐店核算，10块分页索引，单店失败独立退避；EOA、辅助合约、构造函数和同笔交易多次 fund 均有实链回归。
- 钱包拒签不能只靠错误码释放。新增显式同原 nonce 的零转账作废：最终链证明原交易不可执行后才解除占用；已交餐责任保留并恢复，旧查询不能复活已取消请求。真实浏览器已验证拒签→作废→新资助，以及保留交餐责任的恢复，无重复扣款/交餐。
- 当前可打开的新版本机入口：`http://127.0.0.1:56527/product-v2/index.html`。独立运行目录 `.local-product-acceptance/run-8f9140bb-ecd1-40ce-b981-33871d317bfa`；3餐、7份待领取、领取账户未使用。运行需保持，停止后按 README 重新 seed；不要回收这个供用户验收的进程。早期49664/51117/55219测试环境已按各自PID正常关闭。
- 最新本地回归：合约71/71；后台183通过、3个显式依赖用例默认跳过；前端151通过、1个真实provider用例默认跳过。已另外执行真实PG+Anvil+HTTP 5/5、真实nonce作废9/9，索引攻击回归和四组浏览器验收通过；跳过项不冒充通过。
- Git分支 `codex/mealforward-product-mvp-20261031`；[独立草稿PR48](https://github.com/3956ray/MealForward/pull/48)。旧PR47/服务分支未更新。最终代码提交 `c69a20162d54a600fe13f2e5bb13898ebbc9334e` 的 [CI 41098323191](https://github.com/3956ray/MealForward/actions/runs/41098323191) 已全部 success（candidate + legacy-auth）；包含真实链适配器、nonce作废和真实钱包provider测试。前两次CI暴露的offline编译及测试资产未构建问题已修复并重跑，不能将失败记录删成首次即通过。普通Git传输网络超时后使用GitHub API上传，逐提交核对tree/SHA相同；无force覆盖旧分支。
- 实施/验收/局限：[2026-10-31 MVP 验收文档](docs/superpowers/2026-10-31-mvp-acceptance.md)。本机启动：[acceptance.README.md](t1-intents/product-v2/acceptance.README.md)。`seed` 可准备一家厨房、三餐、7份已资助餐食。
- 本轮没有云写入、真实测试网合约部署、旧记录迁移或用户钱包操作。开始时只读确认旧 Render live 为 `a7f4c84dfa02aacd458dcd19cca0abddb8671aaa`，PR47 draft/open；原两笔记录仍 SETTLED，rev10/9，fingerprint `408e76f0c970880598786deeb7bfb39c` / `517254d2bdad4ef3dffc14ab23806c39`。
- 2026-11-01 用户选择使用已有账户，并按所问三个角色顺序提供地址：部署 `0xC4F8a468f10d5f98DCfF3282516125E97F26433b`；平台 Claim `0x41DCBFED391b79FAC7B2951dD136c6B7e1384259`；验券签名 `0x9747D93d9F8C2e1202b4d922a4916fcF634aA2B3`。此角色映射依据回复顺序，已向用户说明，不沿用旧 Issuer 的业务角色。
- 公开 RPC 只读核验：10143 finalized 块 `75993081`，hash `0x6337a8d8bd4e45f9d732992f96f1bcccac3dc911d2f090b746362412729fdc2a`，三地址校验和有效且无链上代码；当时 MON 余额依次 `12.48128412649` / `4.75645287341` / `4.88475715247`。未估算部署总费用，不据此保证预算充足；未签名或广播。
- 此时后台签名配置位置尚未提供；该阻碍已由上方2026-11-02配置组确认记录更新。没有读取或索取私钥，尚未执行公网部署。
- 公网实链验收仍需：固定候选提交/CI，新合约与专用平台账户/Gas、专用数据库角色及新服务配置，然后人工测试钱包验收。不能用本机测试替代这项。
- 所有 `.local-product-acceptance/`、测试账户密钥、签名、会话和连接串均不得加入 Git 或交接。运行私钥仅在隔离进程内；重启用新目录，不恢复旧测试身份。

---

# 2026-10-30 完整 MVP 集成开发进行中（当前入口）

用户要求继续开发可打开并完整验收的新版本；以下工作仍进行中，不能据此称已上线或已完成人工钱包验收。

- 只读复核：GitHub PR47 仍 draft/open，远端 head `3d1486a73935c819ee5ff5ce0e95f2bf63f5f7c1`；旧 Render 服务 `srv-dbdgstivcj2c73fnqcc0` 最近 live 仍为 `a7f4c84dfa02aacd458dcd19cca0abddb8671aaa`，原网址不变。
- Supabase `ketfrukrcuosrqynnsay` 原业务 1/2 仍 SETTLED，revision 10/9，fingerprint `408e76f0c970880598786deeb7bfb39c` / `517254d2bdad4ef3dffc14ab23806c39`；本阶段未进行云写入。
- 新增独立公网启动入口 `t1-intents/product-v2/server-entry.mjs`，强制专用数据库角色、TLS、独立平台签名配置和 10143/既有 USDC/2小时测试政策；导入不启动服务，不迁移旧库。
- 新增显式 `local-acceptance` profile：只允许本机 127.0.0.1，31337 本地链；生产默认仍 `monad-testnet`。独立产品 SIWE 验证器绑定 origin 与 chainId，旧 SIWE 模块不放宽。runtime/启动配置目前 10 项测试通过，完整联合验证仍进行中。
- 正在实现：可复用链适配器、真实 PostgreSQL + Anvil + HTTP 持续运行启动器、完整前端本地验收及公网部署准备。`.local-product-acceptance/` 已排除 Git，不能提交该目录或任何密钥/签名/会话/连接串。
- 待用户规则：永久停业时有效未交餐券的处理已提出选择；长期未使用退款期限仍未确定，不能自行设定。新合约尚未部署。

---

# MealForward（留膳）— Agent 一读即接手 · HANDOFF

> **本文件是当前项目唯一的高优先级跨 Agent 接手入口。** 从仓库根目录打开 `HANDOFF.md`，先核对实时 GitHub / Render / Supabase，再继续任何开发。此文件随每次开发、迁移、部署和用户验收更新。历史 `docs/agent-handoff-2026-10-16/` 与原 CP30 合同不得当作 2026-10-23 的实时云状态。
>
> **更新日期：2026-10-30（UTC+8）**。状态在新提交和链上交易后可能变化；引用的是当时已实际查到的资源，不能把未来状态当真。
>
> **当前状态：新产品核心链路已开发为独立本地候选，完成商家登记/发布/补量、精确授权与多份资助、平台付Gas自助领取、原钱包餐券、先锁后交餐、180秒结算及今日休息。尚未上线；生产链适配、联合全栈验收、退款及原Site其余页面仍待完成。已部署的钱包测试版及两笔SETTLED保持原状。**

> 测试入口补充（2026-10-30）：用户询问可测试网址。现有已知公网入口仍为下文旧钱包版 `/mvp/product.html`，新产品尚无已部署测试网址。本轮HTTP探测15秒超时、网页读取工具亦未成功，不能确认当前可达性，也不能据此判断服务已宕机。未部署或启动新服务，未进行钱包操作。

## 2026-10-30 新产品核心链路已开发（当前接手入口）

本节覆盖下方文档阶段“尚未实施”“待确定Claim Gas/链接授权”等进度；历史证据保留。用户已授权开始应用开发，并确认 **平台承担领取手续费、保存链接必须原领取钱包登录**。无需再问这两项。

- 实施与复现：[实际实现、接口、测试及待办](docs/superpowers/2026-10-30-product-foundation-implementation.md)。原设计依据：[原Site流程与三版本对照](docs/superpowers/2026-10-30-product-flow-and-integration.md)。新代码不能替代原Site历史证据，也不能宣称当前公网已具备新流程。
- 当前仓库 `/Users/mili/Documents/Developer/mealforward-phase6-release`；GitHub `3956ray/MealForward`；分支 `codex/mealforward-t1f-phase6-release-review-20261026`；HEAD仍 `1cddea335ea0de2b425af3d4af9e3721ff2604ba`。本批为未提交工作区修改，未推送。保留既有HANDOFF和流程文档改动。PR47本轮起始只读查询仍open/draft，远端head `3d1486a73935c819ee5ff5ce0e95f2bf63f5f7c1`。
- 新合约源 `mvp-contracts/contracts/Product{Catalog,Funding,Escrow}.sol`，旧合约不变。多店铺/餐品版本、多份并行资助、无10份生命周期上限、7200/259200秒政策、平台领取权限、原时段、代次和180秒单次结算已有本地实现。退款未实现，候选合约未部署，不应据此接收真实资金。
- 新后台 `t1-intents/product-v2/`；`runtime.mjs`组合独立SIWE、权限及业务，`host.mjs`提供独立服务工厂，默认关闭且不会自行启动。`/v1/product`使用独立cookie/CSRF/schema；只在旧 `auth/core.mjs`增加完整新命名空间白名单。新host未接到现有线上entrypoint。
- 新前端 `t1-intents/mvp-client/catalog-entry.jsx`及catalog/kitchen/voucher/merchant组件，独立构建 `/product-v2/index.html`。明确审核→仅本次额度授权→确认资助→钱包付款；Claim不要求领取人付Gas或发交易。编辑/审核/进度继续用弹窗，原请求可恢复。商家和领取角色按同一钱包分别使用，不靠固定演示身份。
- 商家流程必须 **检查→取得唯一处理权→实际交餐确认→钱包处理**。AWAITING_HANDOVER是持久业务锁；原session才取得处理句柄，跨设备须原商家钱包明确确认上一设备停止后接管同一操作。锁不自动返池，UNKNOWN不重发/不解锁；最终链EXPIRED证明允许原owner显式取消未发送责任。该链下锁不能阻止公开链expire。结算列表带链时间，179秒拒绝、180秒开放审核。
- 营业设置保存北京时间每日时段及公告；“今日休息”次日自然恢复，不阻断资助或领取。券仍按领取时版本/用餐时段使用。公开目录使用最新版本，并保留旧版本已资助餐的领取可见性；过期未用券回原池，不新增资助。
- 新数据库结构 `schema.sql`仅在一次性本地PG应用。模板角色 `mf_product_v2_runtime`无LOGIN/管理员/DELETE/TRUNCATE/DDL及旧库权限；启动检查实际RLS、表/列授权和成员关系。生产schema/登录/迁移尚未配置。当前单行JSON锁用于正确性验证，未完成生产容量、实体索引及备份恢复验收。
- 平台worker：只处理用户确认的QUEUED请求；签名包和hash先持久化，再一次广播；UNKNOWN只查询。签名包不出API/日志，费用和总预算明确受限。`tickClaims`须由独立明确配置的worker调用。生产链adapter和签名服务尚未实现；测试脚本不是生产服务。

### 本轮验证（本地，非线上钱包验收）

- 合约 **47/47**（39新+8旧，256轮fuzz）。后台/API及旧runtime回归 **101/101**（84新+17旧）。前端 **102/102**。独立构建通过。
- 新建随机loopback PostgreSQL：真实受限角色、权限漂移拒绝（含列授权/RLS/TRUNCATE）、SIWE会话一次性消费、跨连接库存/Claim竞争、回滚、原记录重连及平台outbox通过；链证据为合成。
- 新建随机loopback Anvil 31337：真实领域层登记、发布、补量、精确额度授权、18份资助、平台付Gas领取、原钱包查券、先锁/跨session恢复、交餐/180秒结算、下架后领取、公开expire后显式清责任及同unit下一代领取、金额守恒通过；持久层为内存，不是PG。
- 390px/1440px隔离浏览器通过，零page error；合成API覆盖12份审核、40份草稿、今日休息不阻断领取、领取未知恢复、原钱包链接、短码和退出。最近证据目录 `/var/folders/9y/_gzp7rc975z1g51l_2mszz0m0000gn/T/mealforward-product-browser-s1j7tC`，可由脚本重建。
- 独立审查修复了同钱包nonce竞争、落后库存快照重复分配、policy不匹配、只认角色名称、未验证hash难以纠正、晚回复恢复旧身份、先交餐后锁、跨session死锁及结算DTO缺链时间等问题。最终只读审查未报告剩余明确接线阻断；不是生产合约审计或上线批准。
- 详细命令见实施文档第6节。临时PG/Anvil/浏览器均已关闭；没有触碰旧本地服务。**尚未做HTTP＋真实PG＋链的联合隔离验收、线上新版本验收或新真人钱包签名。**

### 云端实际边界和下一步

本轮起始只读核对：Render service `srv-dbdgstivcj2c73fnqcc0` / workspace `tea-db7q3ou7bikc73bp2bt0`，仍live `a7f4c84dfa02aacd458dcd19cca0abddb8671aaa` / deploy `dep-dbhlh4mc6qcc73fo4nog`。原入口 https://mealforward-t1e-claim-laodao.onrender.com/mvp/product.html 。Monad Testnet 10143及既有测试USDC `0x534b2f3a21130d7a60830c2df862319e593943a3`不变；新escrow部署地址尚未产生。

Supabase `ketfrukrcuosrqynnsay`，原 `mf_mvp_usdc.state` 两笔仍SETTLED，revision10/9，fingerprint `408e76f0c970880598786deeb7bfb39c` / `517254d2bdad4ef3dffc14ab23806c39`。本轮无云写入、正式迁移、发布、第三笔业务或真实钱包操作。已有两笔真人闭环无需重做；旧CP30 PREPARED、环境、数据和原部署合约继续冻结。

下一阶段先完成生产链投影/回执适配、平台签名worker和最少权限正式迁移规格，再做联合隔离验收；补齐图片/入驻审核/公共账/履约汇总和原Site其余页面。长期退款期限、永久停业有效券/锁定券/在途责任仍待定，不能猜为半年或一年。发布前要完成新合约及恢复审查，真实钱包签名仍由用户本人明确点击。

回退：本轮没有改线上环境，不需要线上回滚。新入口独立，停用新host/构建不会影响旧MVP；不得删除旧数据、重放UNKNOWN或整体覆盖已有HANDOFF。后续接手先重新只读核对GitHub/Render/Supabase再推进。

## 2026-10-30 流程与接入评估已落盘（上一阶段历史记录）

- 文档入口：[原 Site 全链路理解与接入方案](docs/superpowers/2026-10-30-product-flow-and-integration.md)。记录三版本边界、页面/弹窗、商家/Donor/领取人完整流程、份额及券状态、已有接口映射、真实接入差距、高星项目复用、验收清单和未决政策。此节覆盖下方旧接手记录中“尚未完成全链路核对”“待判断是否需要新合约”等进度，不删除历史。
- 来源：测试助手与本对话已核对 Sites 保存版本 v8，源码 `e412ae14d6b92453634a0036f9aac986dcc821ac`，本地只读参考 `/tmp/mealforward-three-stores-reference`；后续完整模式 `sites-frontend/dist/app.js`、`live-api.mjs` 及旧后台适配；当前 `t1-intents/mvp*` 与 `mvp-contracts`。本地仓库基线 `1cddea335ea0de2b425af3d4af9e3721ff2604ba`。旧附件主要对应后续完整模式，不应混入当前单份版；公共账在该后续源码已有接口，时间控件仍有版本差异。
- 核心结论：复用原产品交互、后续前端接口经验和当前 Wagmi/Viem 钱包恢复能力；不能将旧 `/v1/*` 直接转发至 `/v1/mvp/*`。现有固定72小时、生命周期10份及小范围位掩码、Issuer权限、下架阻断发券等与新规则不兼容，需要新合约版本和后台规格。不得自动部署新合约、迁移原记录或重用旧nonce。
- 最新规则：内测领取间隔/券有效期均2小时、正式均72小时，按钱包全平台计算；下架仅停止新资助；非营业时间及今日休息仍允许领取，取餐限原券用餐时段；休息过期仍返池；商品改价改内容保留原订单/券承诺。今日休息不能复用旧安全暂停。永久停业需退款，但长期未使用期限、停业时有效券及在途履约责任、发券授权/Gas和长期私密链接授权仍待定，未写成已确认政策。
- 测试证据：原 Site 模型37/37通过、隔离浏览器功能检查23/23组通过（未跑完整视觉矩阵）；后续前端整套首次152通过、1个浏览器测试因预览未启动失败，启动隔离预览后390px/1440px补跑通过。全部是相应源码的本地验证，不是当前线上真实钱包验收。原站匿名访问有ChatGPT登录门槛，未冒充线上全链路实测；详情与复现边界见文档第7节。
- 高星复用：已核实 Wagmi、OpenZeppelin、Playwright、TanStack Query、XState、Superpowers 的官方仓库、约数Stars（均>500）和许可证，逐项记录已用/候选/仅借鉴及引入边界；本轮不安装技能或新增依赖。
- 交付范围：只新增上述文档并更新本HANDOFF，保留已有未提交修改及历史。应用、合约、数据库、运行配置均未改动；无钱包动作、发布、迁移或第三笔业务。本轮未重新核验 Render/Supabase/链上，以下已部署build及两笔SETTLED仍是此前证据。正式开发前先只读核对云端，完成合约/API具体规格，再逐条实施。
- 后续顺序：规格 → 商家上架与资助 → 自助Claim与历史 → 验券结算 → 休息/退款；每步保留原请求/原交易恢复。不要求重复已通过两笔真人闭环。
- 本轮文档检查通过：本地引用路径、核心规则/证据完整性、交接入口及差异格式；应用未变，不为文档重复运行资金或浏览器全套测试。新增文档和HANDOFF保留在工作区，尚未提交或推送。








## 2026-10-30 完整接手与最新业务需求（覆盖旧单份串行目标）

接手核对：本地 HEAD 1cddea3，工作树干净；远端同名分支只读查询为 3d1486a，本地领先一个交接文档提交。已读取本节和父目录、仓库规则；本次尚未重新核验 Render 与 Supabase，以下云端状态仍为此前记录。下一步先只读核验云端，再对照 Sites v8 与现有合约、后台和前端制定差距及实施方案。未操作业务数据或钱包。

接手对话：codex://threads/01a18a34-084d-7d62-a7d4-7320101f0114 ，标题「接手工作」。用户明确批准此对话接手。真实仓库在 `/Users/mili/Documents/Developer/mealforward-phase6-release`，不是当前聊天默认 `/Users/mili/Documents/Monad`。读父目录及仓库 AGENTS；本地交接前HEAD3d1486a73935c819ee5ff5ce0e95f2bf63f5f7c1，工作区干净。以下是需求确认，不是已上线功能。

### 已确认最终流程

1. 复用用户指定 Three Stores 视觉：商家有店铺及商品，批量上架例如10份，可补充到20份；设置可资助有效时间。上架完成必要授权后，Donor每次购买/支持不再需要商家逐笔签报价。不要把代币approve与商家商品授权混为一谈。
2. Donor浏览店铺与商品，自选剩余范围内份数，查看总金额，授权并明确支付。已获资助餐食进入可领取池，多个支持者可参与，不能继续固定每笔1份/上一笔结算才下一笔。Donor有自己的支持历史（时间、商家、商品、数量、金额、付款状态/交易以及适当汇总履约进度），不暴露领取秘密或个人隐私。
3. 任何人可用钱包登录并自助 Claim a Meal，不需要固定Issuer钱包逐笔人工发券。钱包账户不是自然人，用户接受暂按钱包限制。邮箱登录留待以后。不要擅自新增机构审核或实名门槛。
4. 每个钱包全平台领取间隔：内测2小时、正式/YBH72小时；餐券有效期分别同为2小时/72小时，均从领取成功计算，不叠加每日一次。提前核销不能提前恢复领取资格；失败不占资格，重复/并发Claim不能多领。
5. Claim成功直接获得餐券及私密领取链接，保存后到店使用。超时未使用则旧券失效，份数归还原资助池，可被重新领取；旧码不得复活，也不能算新捐赠。资助10份仅领取6份时剩余4份继续存在。
6. 商家扫码/数字码验证，明确交餐，沿用180秒等待后明确结算。扫码有效不等于交餐。商品、交餐与结算历史保留。
7. 修改价格或实质商品内容采用新商品/版本，新捐赠用新条件；不覆盖已支付/已领取承诺。补充数量允许。
8. 下架只停止新捐赠；已资助但未领取的份数仍可Claim（用户已明确确认）；已领券在有效期内继续使用；已交餐仍可结算。

### 尚未定案 / 不可自行假称确认

- 2026-10-30 后续用户明确：商家永久停业，未履约的剩余资助款应退款；长期未使用的资助款也拟在一定期限后退回，但半年或一年尚未确定。退款触发方式、有效券及待结算款的处理仍需设计，不得宣称自动退款已实现或期限已定。
- 商家入驻审核方式、商品上架时间默认值等未细化，先对照原设计找已有规则，不要凭旧CP文档猜测。
- Turnstile、限流等仅建议，未部署。钱包多账号无法保证一人一份；不要宣称已解决真人去重。
- 新业务是否需要新合约必须源码审查后判断；现有MVP合约生命周期10份，不能假定适合长期批量业务，更不能自动迁移已结算记录或重用旧nonce。

### 下一步和证据

2026-10-30 用户补充旧交互讨论，已全文阅读：`/Users/mili/.codex/attachments/d3dabd86-5ef5-450a-bb71-aeb268d37a42/已粘贴的文本.txt`。这是商家与捐赠者的详细页面/弹窗/钱包/恢复流程参考：登录按厨房管理权限分流，注册可恢复原登记；餐品新增编辑与发布审核在弹窗完成；验券检查、锁券、交餐、结算分离；捐赠数量/审核/授权/付款/结果在原弹窗推进，关闭不删除原请求，历史恢复原交易，UNKNOWN不能重新支付；捐赠成功不自动领券。参考声明的“当前代码”尚未与本仓库核验，不得视为当前部署事实。其真实模式路由 `#contributions`、`#mine`、注册/部署流程可能属于不同版本，需溯源；取餐时间“整点/半点”与已读Sites v8全分钟选择有差异；自动放款仅改进方向，本会话已确认仍为180秒后商家明确结算。以演示设计梳理完整交互，最新用户确认覆盖旧规则，当前仓库与部署证据判定实际实现，不让用户重复说明已有设计。此轮仅阅读附件并更新交接，未操作应用、云端、数据库或钱包。

2026-10-30 本对话补充确认：
- 营业/用餐时段原设计已有，不再作为未知需求反复询问。商家设置正常时间，工作台增加“今日休息”小按钮，供临时休息时切换并在店铺展示“休息中”；具体恢复机制尚未细化。食材不足等线下情况由商家自行公告，本轮不新增库存预测或保障流程。
- 打烊或不在用餐时段仍允许领取，页面显示时间供领取人自行决定；餐券只在商家支持的用餐时段使用。休息期间过期仍按原规则失效并返还份数，不延长有效期或补偿。
- 已实际读取原 Sites 本地参考 HEAD e412ae14d6b92453634a0036f9aac986dcc821ac 的 README、dist/model.mjs 及相关测试。原型每个餐品支持一至两段 Service Time（Asia/Shanghai），券保存原版本时段，生成/核验码受该时段限制；Claim 本身不检查用餐时段。原型的 safety pause 会阻止领取，不能直接等同本次“今日休息”；旧原型下架阻止 Claim 的行为也必须被最新确认“已资助仍可领”覆盖。这里只完成了相关逻辑核对，尚未完成全部页面交互审查，未声称线上已实现。

先回查原Sites设计与现有源码，整理差距、需要改动的合约/后台/前端边界及实施计划。原设计网站 https://mealforward-three-stores.ochre-jelly-7528.chatgpt.site/ ，Sites project appgprj_6aca52912fa0819182f9619176eac3e5 v8，源码e412ae14d6b92453634a0036f9aac986dcc821ac；此前下载参考 `/tmp/mealforward-three-stores-reference`，存在与否需核对。旧prototype业务逻辑不等于资金安全实现。

用户授权持续使用Superpowers及agent协作；偏好复用500Stars以上成熟项目、尽量减少真人测试，只补测受影响环节。不要继续宣称原始完整MVP已完成，也不要要求重测已通过两张券。真实钱包签名/交易始终由用户本人操作。

已部署/CI/数据库为下方最新发布记录所述，交接时未重新查询云端，接手者应先只读核验。线上build b749401674bede156e3d，部署a7f4c84dfa02aacd458dcd19cca0abddb8671aaa；两个已结算记录必须保留。此次仅更新交接，不改应用或云端数据。接手者先确认正确目录、最新规则及新需求未实现，再输出差距与实施顺序。


## 2026-10-29 22:31 钱包弹窗优化已上线，等待最小补测

- 入口 https://mealforward-t1e-claim-laodao.onrender.com/mvp/product.html 。点击钱包登录弹出已发现扩展卡片；同一 provider 去重；连接、签名、后台验证分别提示；报价显示当前业务与期限；已经在对应工作台时显示「当前工作台」。复用锁定 Wagmi/Viem，参考 thirdweb/RainbowKit 交互，无新SDK或依赖升级。
- 通过一次显式登录记住 provider 元数据后，可在刷新时被动恢复：启动2.5秒内唯一匹配扩展 + 当前授权账户/10143网络 + 有效后台会话/角色均匹配才恢复。没有自动连接、签名、交易或切链。升级前无记忆需先主动登录一次；不匹配、会话过期或扩展未及时发现均回到手动登录。退出清除记忆，发现新扩展不再错误清除现有身份。
- 源码最终 `1a339cd30950781d6ee688832a36db9e5abf4bcf`；部署 `a7f4c84dfa02aacd458dcd19cca0abddb8671aaa`；build `b749401674bede156e3d`。Render `dep-dbhlh4mc6qcc73fo4nog` 于2026-10-29 22:31:38 UTC+8 live，service srv-dbdgstivcj2c73fnqcc0 / workspace tea-db7q3ou7bikc73bp2bt0，autoDeploy off，writesEnabled=true。GitHub仍3956ray/MealForward同分支、PR47 draft未合并；后续文档commit不改变部署。
- 独立审查通过；修复旧setup/merchant入口未接收延迟发现事件的兼容问题。36客户端+5runtime本地PASS。精确部署SHA CI：[MVP](https://github.com/3956ray/MealForward/actions/runs/40891996525) PASS，[兼容性](https://github.com/3956ray/MealForward/actions/runs/40891996601) PASS。
- 公网只读检查PASS：16资源与生成物完全匹配、10143/既有USDC、权限拒绝、旧Phase8 ISSUED保留。Supabase发布后两笔仍SETTLED，revision10/9和fingerprint408e76f0c970880598786deeb7bfb39c / 517254d2bdad4ef3dffc14ab23806c39均不变。没有第三笔，没有业务或钱包动作。
- 桌面与390px本地弹窗检查通过；Esc关闭焦点回到原按钮。预览环境无扩展，只证明布局/无扩展提示，真实MetaMask发现、登录及恢复仍待本人。完整证据见 [验证记录](docs/superpowers/2026-10-29-wallet-modal-verification.md)。
- 用户只按 [最小补测](docs/superpowers/2026-10-29-wallet-modal-acceptance.md) 测试弹窗选择、拒签重试、同账户刷新恢复、切换账户失效。无需捐赠/发券/交餐/结算或第三张券。没有新开发阻碍，停在真人测试门槛。
- 回退应用至上一部署d5a8a1bd37f8627c3fb008b76e119c41798c0646；不回滚链/数据库，不重发不确定交易。

## 历史源码阶段：钱包选择与被动恢复

- 独审修复：独立 setup/merchant 页面补充 `onDiscovery` 刷新钱包列表，保留 `onChange` 身份失效语义。晚到扩展可见且不会清除已验证 session；新增针对性 DOM 回归。修复后客户端 36/36、运行时 5/5、build `b749401674bede156e3d` PASS，仍仅源码未发布。

- 基线 `441dd23`；本阶段只改 `t1-intents/mvp-client/**` 和构建产物 `public/mvp/**`。新增扩展钱包卡片弹窗、连接/签名/验证进度、无资金/无 Gas 登录说明、重试及焦点圈定/返回/Escape/安全关闭；当前角色顶部显示“当前工作台”，已登录首页显示“进入工作台”。
- EIP-6963 与 injected 按 provider 对象去重，显示已发现名称，不载入钱包元数据图标。发现事件独立于账户/网络身份失效事件，晚到公告不撤销已验证登录。
- 仅持久化钱包 provider id/rdns；不存账户、会话、CSRF 或签名。启动 2.5 秒内寻找唯一匹配 provider，单次 `/me` 与被动 `eth_accounts`/`eth_chainId` 校验 server role/address/10143 后恢复；不自动请求权限、签名、交易或切链。失配/失效/缺扩展需显式登录，退出清除记忆，账户变化撤销身份，异步结果按 revision 失效。
- 报价增加当前业务/清禾厨房/7 测试 USDC/期限说明；有效报价沿用，无交易/UNKNOWN/send-once/180 秒/backend/合约变更，未创建新业务。
- 本地验证：客户端 35/35，运行时 5/5，静态 build PASS。包含合成双扩展重复公告、六种恢复结果、焦点/Escape 与原有登录/交易恢复回归。尚未真实扩展双钱包/刷新登录人工验收，不把合成测试当真人签名。
- 未 push、未发布、未访问云数据库或发起钱包动作。实际部署与两笔 SETTLED 仍以上一节记录为准；父 Agent 完成独立源码/浏览器审查及精确版本发布验证后才交用户最小真人钱包测试。不自动创建第三笔业务。

## 2026-10-29 第二张券完整真人验收通过

- 用户报告整个流程成功，提供结算交易 `0xff0a2d482e8fc8e177a79a9e2f9d3228b28a06faf2eb3edfd5c6b54bb25698ff`。范围为现有产品前端、Monad Testnet、单商家、第二张券；不是主网或多商家验收。
- 独立只读 RPC `eth_getTransactionReceipt`：status=0x1，block=75160315，from=固定Owner，to=现有escrow `0x2ab15b22860323c02c90664fb8c39406a93eab54`。既有USDC `0x534b2f3a21130d7a60830c2df862319e593943a3` 的 Transfer 从escrow至Owner，amount=7000000（6位小数，即7测试USDC）；券事件ID `0x4beace94a037c3551e6b925525d3f273be1ef8e01b08c73bab51e30ed3281de0` 与业务2一致。结算blockTimestamp=1793255184，晚于后台可结算时刻1793254816。
- Supabase `ketfrukrcuosrqynnsay` / `mf_mvp_usdc.state`：业务1 SETTLED/revision10/fingerprint408e76f0c970880598786deeb7bfb39c（与上轮完全一致）；业务2 SETTLED/revision9/fingerprint517254d2bdad4ef3dffc14ab23806c39。两笔独立完成，旧记录保留。
- 浏览器抓取交易页面失败，以上链上证据来自公开Monad RPC，不依赖浏览器页面展示。用户反馈完整产品操作通过；Agent核验最终链上付款及持久状态，没有代签或发起交易。
- 部署仍为 `d5a8a1bd37f8627c3fb008b76e119c41798c0646` / build352203334c9e32785dc0 / Render dep-dbhc9m2fngtc73b8vglg；本次仅文档交接，无代码/配置/数据库/合约修改。原精确版本CI仍适用，不为文档重复运行业务测试。
- 本阶段完成：捐赠→发券→免钱包领取→商家验码交餐→等待→结算付款。无需重复完整验收或自动创建第三笔。剩余轻量UX待办：「进入工作台」在当前页缺少反馈；后续仅针对实际改动补测。PR47保持draft未合并，下一开发范围待用户决定。

## 2026-10-29 Owner 真人登录反馈与第二笔测试起点

- 用户报告 Owner 已登录且看到第一笔已结算；这两步记录为用户本人反馈通过，不重复要求登录验收。用户同时报告点击「进入工作台」无变化。
- 源码核对：从首页登录成功会导航到该身份工作台，顶部入口仍指向同一业务/角色；已经在 Owner 工作台时再次点击是同页导航。未直接观察用户当时的页面 hash，因此不能将全部点击异常归因于此。入口缺少当前页反馈，登记为后续小型 UX 修正；若从首页点击也不能导航则另行排查。
- 本次只读实况：GitHub HEAD `9c77896e179884cb663d2d95c471792ad5c90061`，Render 仍为下节 d5a8a1b / dep-dbhc9m2fngtc73b8vglg live；数据库仅业务1 SETTLED / revision10 / fingerprint408e76f0c970880598786deeb7bfb39c，第二笔不存在。
- 下一步由用户保持 Owner 身份，在当前页面顶部点「业务记录」→「创建下一笔业务」→核对第2笔及7测试USDC→「签名确认测试餐报价」。然后切 Donor 开始授权/捐赠。无需重新初始化、不重做第一笔；本轮 Agent 没有创建业务或签名发送。后续顺序沿用第二张券验收文档。

## 2026-10-29 12:01 钱包优先登录已发布

- 正式入口：https://mealforward-t1e-claim-laodao.onrender.com/mvp/product.html 。首页及顶部提供钱包登录，选择 MetaMask → 本人确认连接/登录签名 → 服务端验证角色 → 对应业务操作。连接不等于登录，登录不等于交易批准。领取页面仍无需钱包。
- 源码最终审查 SHA `78345f223cc594b6e236a5043cec2c45733f785d`；部署 commit `d5a8a1bd37f8627c3fb008b76e119c41798c0646`；build `352203334c9e32785dc0`。GitHub 仓库/分支仍 `3956ray/MealForward` / `codex/mealforward-t1f-phase6-release-review-20261026`，PR47 draft 未合并。后续仅文档提交不改变运行代码。
- Render `dep-dbhc9m2fngtc73b8vglg` 于 2026-10-29 12:01:30 UTC+8 live，service `srv-dbdgstivcj2c73fnqcc0` / workspace `tea-db7q3ou7bikc73bp2bt0`；autoDeploy off，writesEnabled=true，网络 Monad Testnet 10143。
- 复用锁定的 Wagmi/Viem 与既有 SIWE 校验；无依赖升级、后台改动、迁移或新合约。Product 共用钱包和会话，各业务保留独立操作状态。账户/网络变化清除旧身份，旧响应不能恢复身份或覆盖新业务。
- 独立审查修复了共用钱包路径跳过倒计时、延迟退出清除新会话、等待登录时退出按钮仍可点击的问题。退出等待期间不能开始新登录；登录等待期间退出按钮明确禁用。最终独立复审 PASS，27 客户端 + 5 runtime 本地检查 PASS。
- 精确部署 SHA CI：[MVP](https://github.com/3956ray/MealForward/actions/runs/40815158516) PASS（含 fresh PostgreSQL/Anvil 两笔完整业务）；[兼容性](https://github.com/3956ray/MealForward/actions/runs/40815158562) PASS。
- 公网只读/拒绝检查 PASS：16 个资源与本地生成物逐字节一致；正确网络和既有 USDC；未登录/跨域访问拒绝；旧 Phase8 ISSUED 保留。没有钱包动作或业务写入。数据项目 `ketfrukrcuosrqynnsay`，`mf_mvp_usdc.state` 仅业务 1、SETTLED、revision 10、fingerprint `408e76f0c970880598786deeb7bfb39c`，与发布前一致；业务 2 尚未创建。
- 桌面及 390px 本地匿名预览检查通过，钱包入口明确、未登录业务被拦截、无扩展有提示。内置浏览器访问公网超时；不能把本地预览或公网 HTTP 检查当作真人钱包已登录。真实 MetaMask 测试仍待用户本人。
- 下一步：用户打开正式入口，点击顶部「钱包登录」，选择 MetaMask，用 Owner 登录，确认顶部账户/角色及业务 1 已结算；然后按 [第二张券验收](docs/superpowers/2026-10-29-second-voucher-acceptance.md) 进行一次完整流程。不重复初始化、不新部署代币/合约。当前无开发阻碍，停在本人钱包测试门槛。
- 回退：若登录或会话验证异常，暂停测试；恢复上一个已验证 Render 应用 commit `d5d4b233f9c5e5dedf0a977f7bcb73089197528f`。数据库及链上记录不回滚、不重发不确定交易。详细实现/验证见 [钱包登录验证记录](docs/superpowers/2026-10-29-wallet-first-verification.md)。

## 2026-10-29 10:41 正确 Three Stores 前端已发布

- 用户指定原站 https://mealforward-three-stores.ochre-jelly-7528.chatgpt.site/ ，Sites project appgprj_6aca52912fa0819182f9619176eac3e5 v8，源码 e412ae14d6b92453634a0036f9aac986dcc821ac。此前仓库src/App.tsx不是用户意指的原始前端，本次纠正。直接复用原CSS、三张照片、碗标与首页/店铺视觉；原Sites未改动，模拟业务状态未迁入。
- 正式测试入口：https://mealforward-t1e-claim-laodao.onrender.com/mvp/product.html 。私密领取仍/mvp/product-recipient.html。产品与API同源。仅清禾厨房连接固定Owner，另两店未开放。
- 部署commit d5d4b233f9c5e5dedf0a977f7bcb73089197528f（应用d69fc87532fc6cedf75e0f081487b8b8d3837c52）；build f4a26c2e103256e1eb9d。Render dep-dbhb44afngtc73b5lst0，2026-10-29 10:41:12 UTC+8 live；service srv-dbdgstivcj2c73fnqcc0 / workspace tea-db7q3ou7bikc73bp2bt0，autoDeploy off，writesEnabled=true。后续文档commit不改变运行版本。PR47仍draft未合并。
- 本地22客户端+5runtime PASS，构建与生成资源一致；独立审查/修复复审PASS。修复首页滚动重置业务编号、原图映射，补全3JPEG线上精确校验。桌面首页/卡片/商家及390px商家/领取页面浏览器检查通过；本机静态预览无后台，不能当真人登录成功证据。
- 同SHA CI：MVP https://github.com/3956ray/MealForward/actions/runs/40807604982 PASS（含双券PG+Anvil完整流程），兼容 https://github.com/3956ray/MealForward/actions/runs/40807605002 PASS。公网smoke16资源含3JPEG精确字节/类型、网络10143、既有USDC、权限拒绝及旧Phase8 ISSUED均PASS。内置浏览器公网导航工具超时；未声称公网浏览器MetaMask验收通过。
- 发布后只读实库仍只有business1 SETTLED/revision10/data指纹408e76f0c970880598786deeb7bfb39c，6原操作。没有创建business2，没有数据库迁移/配置变化/合约改动/钱包签名或交易。
- 下一步用户仅做一次第二券测试：Owner商家工作台登录→业务记录确认第一笔→创建下一笔并签报价→Donor授权/捐赠7→Issuer发券/私密链接→Owner验码交餐→180秒→结算。每步核对第2笔，正常5笔交易及登录/报价签名。验收第二券SETTLED、商家+7USDC和第一笔保留。详细docs/superpowers/2026-10-29-second-voucher-acceptance.md。无需重新部署代币或合约。
- 回退：该次仅呈现与固定静态资源allowlist变更；有资金/状态异常关闭MVP_WALLET_ACTIONS_ENABLED，保留查询与原hash恢复，不能重置记录/重发UNKNOWN。仍单商家/7USDC/串行/10份上限。


## 2026-10-29 Three Stores 前端修正（源码完成，未发布）

本地产品入口复用 Sites v8（git e412ae14d6b92453634a0036f9aac986dcc821ac）的 CSS、餐食照片、碗标、首页及三厨房卡片视觉；第一家连接既有单商家流程，其余两家未开放。业务控制器及后端未改，领取保持无需钱包。来源图片为 Sites 原始示意图，三张照片已加入公网 smoke 字节及 JPEG 类型核验。构建 f4a26c2e103256e1eb9d；本地客户端 22 项及 runtime 5 项通过，真实钱包验收、CI、部署均未运行。公网仍是下节所述旧部署；需独立视觉和安全复核、CI 后才能发布。无数据库、合约或钱包操作。

## 2026-10-29 02:50 原始产品入口已上线，等待第二张券本人测试

### 入口与版本
- 产品入口：https://mealforward-t1e-claim-laodao.onrender.com/mvp/product.html 。复用原始品牌、首页餐盘、导航及src/styles.css；原src旧模拟入口未替换，真实流程在同源产品入口。
- 私密领取页：/mvp/product-recipient.html（由Issuer生成带业务编号的私密链接）；旧/mvp/setup.html、merchant.html、recipient.html及无scope API固定第1笔，不能用于新业务。
- 应用commit **5c7b21451d75d103a3445de1641c96d73ee9e7c4**（功能c3d1d6e+测试清理修复），client build **6d05e07775e6a859901e**。
- Render **dep-dbh47dflk1mc73evolhg**，2026-10-29 02:50:17 UTC+8 live；service srv-dbdgstivcj2c73fnqcc0、workspace tea-db7q3ou7bikc73bp2bt0，原分支，autoDeploy off。MVP_WALLET_ACTIONS_ENABLED=true，公网核验已生效。
- Draft PR47：https://github.com/3956ray/MealForward/pull/47 ，未合并。本文档后续commit不改变上述实际应用部署。

### 已完成验证
- MVP CI https://github.com/3956ray/MealForward/actions/runs/40748486255 PASS（含合约既有门禁、21客户端、后台/运行时/旧入口20检查及PG+Anvil连续双券和清理）；兼容CI https://github.com/3956ray/MealForward/actions/runs/40748486591 PASS。
- 独立审查和修复闭环完成；原重复/me CSRF竞争已移除。运行时+客户端+链上接口对齐。详细证据docs/superpowers/2026-10-29-second-voucher-verification.md。
- 公网 mvp-live-smoke PASS：13静态资源精确一致、10143/固定USDC、writesEnabled=true、未登录及跨域拒绝、新业务接口未登录401、旧Phase8 ISSUED保留，0钱包动作。
- 本机IAB原始首页和商家入口视觉检查已完成；IAB打开公网及重新绑定均工具超时，因此不声称公网浏览器钱包验收通过。直接公网HTTP完整检查通过，最终真人操作待用户。
- 云迁移20261028184428_mvp_sequential_businesses、schema2，runtime TLS/最少权限及安全advisors PASS。发布后只有第1笔，SETTLED/revision10/data指纹408e76f0c970880598786deeb7bfb39c；原6操作指纹48457edd692dc32b55527297715b430c（排除新增business_id列）保持。没有创建第2笔，没有代签或代发。

### 用户下一步（只需一次）
新入口进入商家工作台，以Owner登录；进入业务记录→创建下一笔业务→第2笔签报价；再切Donor登录第2笔授权及捐赠7USDC，Issuer登录发券并生成私密领取链接，领取人打开后生成码，Owner商家验码、本人发送确认交餐，链上180秒后本人结算。无需新部署，初始支持者余额77.5USDC。每次切角色后核对第2笔及钱包身份。正常5笔交易，另有消息签名。详细步骤docs/superpowers/2026-10-29-second-voucher-acceptance.md。最终以第二券SETTLED、商家余额增加7和第一笔不变为准；尚未验证真实第二笔。

### 回退与范围
单商家、单份7USDC、同一时刻一笔未完成业务，合约生命周期10份上限；到顶拒绝新建。数据写入异常关闭MVP_WALLET_ACTIONS_ENABLED，保留查询与原hash恢复；不得回退旧无business scope写程序、删除记录或另发替代交易。旧合约/Phase8结算限制不变。现有工作树保留继续处理验收反馈。

## 2026-10-29 发布门禁：迁移已完成，等待CI清理修复

应用提交c3d1d6e已推送。云迁移mvp_sequential_businesses实际版本20261028184428已应用，schema2；专用最少权限runtime通过TLS连接和verifyRuntime核验，Supabase安全advisors无lints。第一笔data指纹408e76f0c970880598786deeb7bfb39c/revision10、原6条operation排除新增business_id列后的指纹48457edd692dc32b55527297715b430c完全一致，没有第2笔业务或待发送操作。

Render关写部署dep-dbh43rnlk1mc73evg000已live，公网writesEnabled=false确认。GitHub旧兼容40747874011 PASS；MVP40747874892的合约/前端/后台/双券业务断言均PASS，但测试清理DROP DATABASE WITH FORCE触发Linux Node22闲置连接error，因此整个CI必须记FAIL，不能发布。修复仅测试脚本：先关闭HTTP与连接池、非强制删除临时库，对database-in-use做有限重试，保留业务及清理错误。公网仍旧程序且关写，等待新CI全绿后发布产品入口。

## 2026-10-29 原始前端与第二笔业务开发完成，发布验证进行中

已实现独立businessId、Owner显式创建下一笔、全局单一未完成业务和合约10份上限；旧无编号路由永久对应第1笔。新API /v1/mvp/businesses及/businesses/:id/*，操作/领取凭证隔离。动态读取候选券与捐赠批次绑定，核验累计账目和每一历史已结算券，不移除资金检查。新入口 /mvp/product.html，私密领取入口 /mvp/product-recipient.html；原始src/styles.css逐字复用及原首页/导航/餐盘组件视觉复用，旧接口/模拟登录未迁入。既有钱包单次发送逻辑复用，准备摘要自动滚入视图。

本地当前验证：20项后台/运行时/旧入口检查、21项客户端测试、一次双业务PG+Anvil完整流程PASS；第一笔记录不变，第二笔seq1，跨业务凭证拒绝，并发创建200/409，旧路由不能读取第2笔操作，180秒前拒绝结算。receipt最多20 RPC（第10笔上界44，预算80）。原始首页真实浏览器视觉检查完成，但MetaMask真人测试未开始。独立backend/chain/frontend接口审查通过；审查发现重复/me导致CSRF竞争，已修复并加单一/me测试。client build 6d05e07775e6a859901e。

预发布实库第一笔SETTLED/revision10，data指纹408e76f0c970880598786deeb7bfb39c；原6条operation完整行指纹48457edd692dc32b55527297715b430c；Phase8原operation指纹0fa8942bd38048d9274cfdabefadea85（按row文本排序）。迁移只新增business_id=1及新约束，验证原operation需排除新增列再比较。计划migration mvp_sequential_businesses将schema_version升为2，必须先确认MVP写入关闭。已请求Render关闭MVP_WALLET_ACTIONS_ENABLED并触发dep-dbh43rnlk1mc73evg000，当前仍需确认live。尚未应用云迁移、推送本轮应用或部署产品入口，GitHub CI与公网验证PENDING。不要据本节提前要求用户操作。无新业务创建/签名/广播。后续写入只使用v2程序；出现问题关闭写入，不能把支持新业务的数据交回旧无scope写程序。

## 2026-10-29 完整MVP真人验收通过

用户商家页面显示“测试餐款已结算”。只读实库 mf_mvp_usdc.state=SETTLED，redeem和settle均CONFIRMED，Owner nonce15、16。公开RPC独立检查两笔receipt status=0x1，from固定Owner、to新USDC escrow 0x2ab15b22860323c02c90664fb8c39406a93eab54，区块hash匹配canonical，观察finalized 0x4785e84超过两笔回执区块。

- 交餐tx：`0x5b377bf926302eb095c8b021095201a9617834731b5cdc464839a115ac3abb8b`；block0x47842fa，timestamp1793203626。
- 结算tx：`0xea19dba1abaaca02e0509ce65f356c9605ef9945fe3da6fbc7855b8ae0421b4a`；block0x47846c0，timestamp1793203921。
- 两笔区块时间间隔295秒，满足180秒要求。固定已有USDC 0x534b2f3a21130d7a60830c2df862319e593943a3 的Transfer事件：新escrow→Owner商家，7000000最小单位=7 USDC。独立历史balanceOf读取结算前一块40000000、结算所在块47000000，即40→47 USDC。

本次范围的一笔测试网完整业务验收完成，无需重跑初始化、捐赠、发券。领取/验码根据用户实际页面与已完成交餐流程；交餐为商家声明，不声称独立证明现实用餐。保留此SETTLED记录，不重置或发替代交易。后续产品扩展另定范围；旧合约结算限制继续保留。应用仍6a05bf7、部署dep-dbh0afon74is73dhpdt0，本轮只读核验及交接文档，无签名、广播、迁移或重新部署。

## 2026-10-29 商家交餐已准备，待本人发送

用户已核对取餐码，页面显示确认交餐摘要，Owner nonce15。只读实库确认 redeem=PREPARED、tx_hash=null，无settle。源码 app.jsx 的发送按钮紧接摘要 Nonce 下方，与摘要共用 PREPARED && transaction 条件；应向下滚动寻找“本人打开钱包，发送这笔确认交餐交易”。尚未检查用户实际浏览器，不能认定按钮确实已显示；若滚到底仍无按钮，需要截图定位。不要重新准备或发券。用户本人发送并核验后才开始180秒等待，再结算。本轮无应用变更、无代发、无部署。

## 2026-10-28 真人捐赠与发券完成，进入领取及商家验收

用户准备页显示餐券已签发、Donor余额77.5 USDC。只读查询实库 mf_mvp_usdc.state 为 ISSUED，escrow 为 0x2ab15b22860323c02c90664fb8c39406a93eab54；operations 中 escrow、approve、fund、issue 均 CONFIRMED，无 redeem/settle 记录。本轮依据后台已核验记录及用户页面回报，没有另行独立查询链上回执。

- approve: `0x7a798cf84fbe7fa0a9e547599cfdf45aa025d04ecb416b3830b65a261f63d6b2`
- fund: `0xe2000ec5e9a0125ecac056a4a590be3e708b625e259f8ec965b3f77f6c171cd9`
- issue: `0x8c5101fb19a98f4261fdb25dd7679796d21978821e7477c751a4988eb837e611`

下一步保持 Issuer 登录生成私密领取链接，由另一个浏览器或手机打开并领取；Owner 登录商家工作台后，再生成有效期最多120秒的取餐码，扫码或输入六位码检查。Owner 本人准备并发送确认交餐，核验后等待链上180秒，再准备并发送结算。无需重复捐赠或发券；不记录私密链接或取餐码。完整MVP仍待交餐、结算回执和商家USDC到账验收。本轮仅只读查询与交接更新，应用仍为6a05bf7，不重新部署。

## 2026-10-28 23:44 USDC餐券合约真人部署成功，进入Donor测试

用户回报tx `0x5f92ce86e23abf40b9f34e1be3186b1f9463e1f20ce5d269f873bbda7138e92f`。公开RPC独立核对chain10143、from固定Owner、to=null、nonce14、receipt status0x1；创建合约 **0x2ab15b22860323c02c90664fb8c39406a93eab54**，回执block0x4782f4c，观察finalized0x478311d已超过。浏览器网页抓取不可用，结论来自RPC及后台，不是用户报告单独推断。

实库mf_mvp_usdc只有escrow操作CONFIRMED，tx匹配，state=READY、token固定旧测试USDC0x534b2f3a21130d7a60830c2df862319e593943a3、escrow匹配上述地址。Owner报价signature存在（不读取/记录原始签名），deadline1793203913，即北京时间2026-10-29 00:11:53；当前仍有效。没有approve/fund/issue/redeem/settle操作，尚不能称为全MVP验收成功。

下一步用户在原准备页切换Donor0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952并重新登录，准备并本人发送授权7 USDC，等CONFIRMED，再准备并本人发送捐赠7 USDC。达到FUNDED后Issuer发券；无需重部署或重签已有效报价。Agent本轮仅只读核验与文档更新，无预留/签名/广播。应用仍6a05bf7、部署dep-dbh0afon74is73dhpdt0，不因本文档重新部署。

## 2026-10-28 22:25 USDC修复版已上线，下一步仅需本人测试

### 具体修复与使用入口

- 自动状态更新从全局busy中分离：不插入“正在处理”横条、不禁用所有按钮、不清除错误或已输入哈希；串行后台请求、失败退避、隐藏页面暂停。钱包/会话变化及明确操作会使旧查询响应失效，保留单次attempt与原哈希恢复。
- 固定沿用已有测试USDC `0x534b2f3a21130d7a60830c2df862319e593943a3`（Monad10143、6小数）。界面显示“测试USDC”、Donor余额及不足提示；不再有部署代币操作/路由。每次准备/发送前核对固定代码hash、精度及所需余额，后台余额查询缓存30秒。
- [准备与发券](https://mealforward-t1e-claim-laodao.onrender.com/mvp/setup.html) 和 [商家工作台](https://mealforward-t1e-claim-laodao.onrender.com/mvp/merchant.html) 地址不变。用户关闭旧页或刷新一次、选MetaMask并重新登录Owner；新会话与旧MVP隔离，不能复用旧登录Cookie。无需重开旧双签轮次。

### 版本、独审和验收边界

- 应用commit **6a05bf79506cfab6a59469f3c24164a84a80a3fb**，客户端build **c4faf613472bc740512c**。分支codex/mealforward-t1f-phase6-release-review-20261026、PR47仍draft未合并，之后仅交接文档提交。
- Render服务srv-dbdgstivcj2c73fnqcc0，部署 **dep-dbh0afon74is73dhpdt0**，22:23:47（UTC+8）live，commit精确匹配。仅更新MVP专用DB/pepper和写入开关，旧服务变量未替换。MVP_ENABLED=true、MVP_WALLET_ACTIONS_ENABLED=true，角色地址不变。
- [MVP CI40705015291](https://github.com/3956ray/MealForward/actions/runs/40705015291) **PASS**；[旧流程兼容CI40705015510](https://github.com/3956ray/MealForward/actions/runs/40705015510) **PASS**，全部7组。客户端15项、HTTP8项、runtime5项及已有币PG+Anvil全流程通过；原合约180秒测试保留、Solidity源码未变。
- 独立源码/迁移/权限/轮询复核通过。唯一P2为公开smoke仍检查已删除token路由，已改为escrow鉴权+单独token404并复核通过。
- 真实公网smoke **PASS**：7个资源逐字节一致、USDC地址/精度/币种标识正确、匿名与跨域拒绝、token prepare404、旧Phase8仍ISSUED。Agent钱包动作0。
- 浏览器本地合成Owner场景跨33次setup查询，前后抽样的两个面板位置均为521.09375/524.09375，按钮状态相同、无busy条；这验证录屏所报跳动修复，不是真实钱包签名。线上基本页面已渲染“测试USDC”，后续内嵌浏览器工具读取超时，未据此声称真人登录/完整浏览器验收通过。

### 新旧数据和权限

- Supabase项目ketfrukrcuosrqynnsay；新迁移 **20261028142019_mvp_existing_usdc**（源20261028140155_mvp_existing_usdc.sql）、**20261028142025_mvp_usdc_runtime_login**。新schema **mf_mvp_usdc**、新专用角色 **mf_mvp_usdc_runtime**，非owner、无旧schema权限、RLS、无DELETE/TRUNCATE、审计仅追加。真实TLS运行时加载验证PASS，security advisors无lints。
- 新state TOKEN_READY、token固定已有USDC，发布后operations=0。**新的USDC餐券合约尚未由用户部署**，因此没有新USDC escrow地址；不能拿旧0x59d95…当作USDC escrow。
- 旧mf_mvp的READY/两笔CONFIRMED部署与报价原样保留：state摘要e37fc8a183f0bea3ab2c9af245d2ef27、operations摘要9445b9c26c49001c61282c0471d603d5；Phase8摘要945836426c0db60aff0ddadbd929a32b，发布前后相同。
- 新私密运行时配置仅在`/Users/mili/.mealforward-mvp-usdc-20261028/`（0700/0600）和Render秘密变量；不输出/提交秘密。旧私有配置保留供历史恢复，不串用。新Cookie __Host-mf_mvp_usdc_*、请求头x-mvp-usdc-*、本地恢复key mf-mvp-usdc-recovery-v2与旧值隔离。

### 本人下一步与回退

1. Owner只部署**一份使用已有USDC的新餐券合约**并签该合约报价；无需再部署/领取新代币。先前escrow币种不可改，所以不能复用它来结算USDC，这是保留历史事实的代价。
2. Donor授权/捐赠7 USDC（观察余额84.5，以现场为准）→ Issuer发券并创建私密领取链接 → 领取人出示短期码 → Owner商家检查、确认交餐 → 链上等待180秒 → 结算。新流程共六笔交易，另有登录与报价消息签名。详见docs/superpowers/2026-10-28-mvp-acceptance.md。
3. 本阶段真实新USDC部署/发券/结算 **NOT_RUN**，等待用户测试；Agent未代签/发送。保留原30分钟准备期限、UNKNOWN只恢复原哈希限制；失败只补测受影响步骤，不从头重跑或重置库。
4. 回退优先仅设MVP_WALLET_ACTIONS_ENABLED=false并等待部署/public确认，保留新旧数据及已上链交易；必要时MVP_ENABLED=false隐藏新入口。不得把新数据写入旧mf_mvp或将旧代币escrow改称USDC。旧结算及Phase8恢复规则保持不变。

## 2026-10-28 USDC修正独审完成，公开检查脚本同步

独立复核确认新币种校验、新schema最小权限、静默刷新/动作epoch和原交易恢复逻辑无新增阻塞项；发现公开smoke仍用已移除token准备路由检查401/503，已修正为escrow准备路由并单独断言token404。只改变核验脚本，不增加业务动作。待限定复核和最终CI/部署，旧入口写入仍关闭。

## 2026-10-28 USDC与静默刷新源码完成，独立复核/发布待完成

新固定USDC流程源代码完成，TOKEN_READY从已有token开始、无token创建路由；新mf_mvp_usdc schema/专用角色和独立cookie隔离旧两笔部署。背景轮询不进入全局busy，不清除错误/输入，失败退避、隐藏页暂停，动作epoch与账户上下文阻止旧响应覆盖。

本地HTTP8项、客户端15项（含三项静默轮询/旧响应回归）、全新PG+Anvil完整已有币业务流程PASS；Root13项HTTP/runtime/命名空间检查PASS。构建c4faf613472bc740512c。真实USDC公开链只读证据已核对；新namespace迁移尚未应用，独立审查/CI/新发布PENDING，暂不可让用户按新入口测试。

## 2026-10-28 22:03 用户反馈刷新跳动，改为已有测试USDC（实施中）

用户录屏14.75秒显示8秒后台轮询调用全局busy，插入提示造成布局位移并禁用按钮；将改为静默、保留输入和错误、避免旧查询覆盖前台动作。用户明确取消新测试代币部署，改用原测试USDC。修正计划docs/superpowers/2026-10-28-mvp-usdc-stability-plan.md。

**真实状态更新：用户已完成上一版token及escrow部署，并签报价**。mf_mvp phaseREADY revision4，token0xda4c890b12856dc4c6415c6aac5a7807f5e1f4b5（tx0xceb69f00763c668ba4c703e38523c49c66d874810bcf17b61e4e5a39ccf6b0fd）、escrow0x59d95b10a31abaca3de93c4c70c9218622ed7d6b（tx0x31447fb169e36980249d0330546e1d6a989668291a3ab258ccdc0811d0451848）；两操作CONFIRMED，nonce12/13，无approve/fund。此前“未部署”已成为历史。

写入已暂停MVP_WALLET_ACTIONS_ENABLED=false，Render dep-dbgvvr0ae00c73dh0gn0已live，应用30a7874，公网writesEnabled=false确认。旧记录不删除/重置；旧新合约币种immutable，切USDC需要一份新escrow，不再部署token。使用新mf_mvp_usdc schema及专用角色，旧两笔交易保留。

原测试USDC0x534b2f3a21130d7a60830c2df862319e593943a3，链10143；finalized block0x477e1b7只读验证symbolUSDC、decimals6、runtime codeHash0x96215e6049ed615cdc22fea7701e85458a8e51a2df3e7d45e8f9fa1d521b5a78；Donor余额84.5。未mint/approve/fund/发送任何交易。新迁移CLI生成20261028140155_mvp_existing_usdc.sql，尚未应用；实现/测试/独审/新发布待完成。

旧mf_mvp.state摘要e37fc8a183f0bea3ab2c9af245d2ef27、operations摘要9445b9c26c49001c61282c0471d603d5，Phase8摘要945836426c0db60aff0ddadbd929a32b；后续对照不修改历史事实。

## 2026-10-28 20:59 MVP已发布，停在本人初始化与一次完整验收

### 当前真源与实际发布

- 仓库3956ray/MealForward，分支`codex/mealforward-t1f-phase6-release-review-20261026`；应用源码固定`b054aef65b247b2e60ae52cbd483d6afd7a01c7d`，之后交接提交仅文档。PR47仍draft，未合并：https://github.com/3956ray/MealForward/pull/47 。
- Render服务`srv-dbdgstivcj2c73fnqcc0`，工作区`tea-db7q3ou7bikc73bp2bt0`；部署`dep-dbgv22ec6qcc73cmf74g`，20:57:32（UTC+8）live，commit精确匹配b054aef。自动代码部署off；本次合并新增4个MVP环境键后自动触发了部署，未重复trigger。
- 新配置MVP_ENABLED=true、MVP_WALLET_ACTIONS_ENABLED=true；独立MVP_DB_URL/MVP_CODE_PEPPER通过服务秘密环境配置，旧环境不替换。服务只构造、验证交易，所有签名/发送由本人钱包明确确认。
- 客户端构建`ccc79f153121bd9a9cce`；使用已审自包含bundle，无第三方运行时CDN。源码`mvp-contracts/`、`t1-intents/mvp/`、`t1-intents/mvp-client/`，入口集成`mvp-runtime.mjs`与`t1e-claim-server.mjs`。

### 本次验证结果（不等于真人验收）

- [MVP完整云端CI40691783883](https://github.com/3956ray/MealForward/actions/runs/40691783883) **PASS**：8项合约、2项导出不变性、可重复artifact及客户端构建、后端与runtime检查、12项客户端测试、全新PG17+Anvil31337+HTTP完整业务闭环。
- [兼容CI40691783978](https://github.com/3956ray/MealForward/actions/runs/40691783978) **PASS**，全部7组旧会话、批准、执行及Postgres用例。两次此前发布检查失败及修正保留在后面记录，未冒称PASS。
- 合约、后台、前端、整体独立审查及扫码/构建修正复核PASS，详见`docs/superpowers/2026-10-28-mvp-verification.md`。
- 实际公网`node t1-intents/mvp-live-smoke.mjs` **PASS**：7个资源与本地逐字节一致；状态10143/testOnly/写入口启用；匿名业务访问拒绝；外站Origin拒绝；商家相机权限正确；旧Phase8 operation.stage=ISSUED。Agent钱包动作0。
- 本地桌面及375px视觉检查通过；最后线上内嵌浏览器工具超时，未声称线上真实浏览器/相机/MetaMask验收。HTTP发布核对已独立完成。
- Supabase项目`ketfrukrcuosrqynnsay`，新mf_mvp schema及专用非owner角色mf_mvp_runtime；迁移20261028121458/20261028121519。启动权限验证通过，RLS已启用、security advisors无lints。发布后新operations=0、events=0；旧Phase8 operations=1，摘要仍`945836426c0db60aff0ddadbd929a32b`，历史事实未改变。

### 真实链上边界和下一步

**新代币/新escrow尚未由用户部署，因此没有新真实合约地址。** 旧已发券交易0x231eb45af33fa58e6b8ad2b1932983a1b0e23d5019ba4504db4cf539b2398327保留，不迁移、不重复发券；原合约180秒缺陷没有被原地修补，旧结算继续关闭。新链10143，Owner `0xc4f8a468f10d5f98dcff3282516125e97f26433b`兼商家，Donor `0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952`，Issuer `0x9747d93d9f8c2e1202b4d922a4916fcf634aa2b3`。公网状态已核对以上角色和7e6金额。

入口与一次验收：
1. [准备与发券](https://mealforward-t1e-claim-laodao.onrender.com/mvp/setup.html)：Owner登录，依次部署测试代币、餐券合约，签单份报价；Donor登录，授权并捐赠7个测试代币；Issuer登录，发券并生成私密领取链接。每次先准备，再本人发送，等待服务核验成功后继续。三钱包需测试MON支付gas。
2. 领取人用完整私密链接打开并领取，无钱包；到店生成二维码或六位码。不要把私密链接提交GitHub或聊天。刷新展示码会让旧码失效。
3. [商家工作台](https://mealforward-t1e-claim-laodao.onrender.com/mvp/merchant.html)：Owner登录，扫码或数字码检查，准备并发送确认交餐；链上等待180秒后，准备并发送结算。商家正常两笔交易；初次从部署到结算总计七笔交易，另有登录/报价消息签名。
4. 最终以券状态、交餐回执、结算回执及商家测试代币余额增加7核验；用户还未执行本阶段任何真实动作，整体MVP真人验收 **NOT_RUN**。无需再批准开发，也不重开旧短时双签轮次。详细按钮顺序、异常恢复见`docs/superpowers/2026-10-28-mvp-acceptance.md`。

### 已知限制、实施裁定与回退

- 独立一券7单位代币避免复用旧资金；构造时一次铸给Donor替代faucet，代价是新初始化且不能任意加量。错误金额/角色须明确重新设计新隔离部署，不能后台偷偷改账。
- PREPARED在首次attempt之前允许恢复相同准备内容；atomic attempt后仅恢复原哈希，不自动重发。钱包拒绝/超时而没有哈希可能停留UNKNOWN，需要排查，不默认重跑整个流程。报价/部分准备有效期30分钟，请准备后连续发送；过期PREPARED或外部nonce变化不能自动改写替代交易。
- 物理交餐是商家声明；本次仅单商家Testnet、代币无货币价值。原pause/close/refund语义保留，pause不等于冻结已发生的结算义务。
- 若新入口有缺陷，合并设置`MVP_WALLET_ACTIONS_ENABLED=false`并核对部署及公网writesEnabled=false。这样阻止新准备/attempt/凭证写入，仍可登录、读状态、绑定/核验原交易；不删除mf_mvp记录、不重发、不改历史已上链事实。必要时MVP_ENABLED=false隐藏全部新入口；旧服务仍独立运行。保留新数据库角色/凭据、已产生链上事实供恢复，禁止通过删库“重测”。

## 2026-10-28 MVP云端安装步骤对齐

3cc6608的云端合约8项+导出2项及artifact一致性检查已PASS；MVP工作流40691206117随后在安装依赖失败，因为现有t1-intents没有追踪package-lock，不能用npm ci。已对齐旧流水线/Render的npm install方式（固定package版本、ignore-scripts）；新合约和新客户端仍保留locked npm ci。旧兼容工作流40691206230再次全部PASS。新完整云端闭环仍待复跑，未发布新入口，未请用户重测。

## 2026-10-28 MVP独审通过，云端构建一致性修正

合约、后台、前端独审和整体交叉审查通过；摄像头修复复核通过，Root复跑12项前端测试及可重复构建通过。已推送b853ef6，旧兼容CI40690157690七项全部PASS。新CI40690157805八项合约测试PASS，但artifact导出检查FAIL：编译器AST内部编号随构建输入顺序改变。修正为按不可变字段实际runtime偏移范围生成稳定标识，ABI/字节码/范围完全不变，2项针对性导出测试通过；待云端复跑，不能把该轮标PASS。

真人步骤见docs/superpowers/2026-10-28-mvp-acceptance.md；新实际合约尚未部署，用户测试NOT_RUN。当前Render仍旧edcbc4；新库operations/events均0，旧Phase8摘要保持945836426c0db60aff0ddadbd929a32b。

## 2026-10-28 MVP扫码审查修复完成，发布前复核中

前端独审发现摄像头首次识别/状态刷新期间可能丢弃扫码结果；已改成按会话与钱包上下文保留并单次处理，切换账户则丢弃旧结果。新增首帧、刷新中识别、上下文失效三场景回归，12/12合成测试PASS，构建ccc79f153121bd9a9cce。独审复核和全阶段审查尚在进行，CI/公开部署仍未完成。实际隔离生产数据库配置加载完整MVP运行时通过（writes=false验证），无新业务操作和链上广播。

## 2026-10-28 MVP三页面源码完成，独审与发布核对中

新增准备、领取、商家三个中文入口，前端构建f3928b75050020e64bc9。Root复跑11/11合成浏览器/钱包守卫测试PASS、构建PASS；本地桌面及375px页面视觉检查无横向溢出。领取入口不含钱包发现依赖，长期链接fragment立即清除，展示码过期隐藏。商家扫码/数字码检查后才可明确交餐，后台链时间决定结算按钮。准备内容可在首次attempt之前恢复，attempt之后仅恢复原交易哈希。

静态资源已接入隔离mvp-runtime，路由/权限及旧claim相关19项针对性测试PASS。独立前端/整体审查、GitHub CI和Render发布仍PENDING；真实相机及真实钱包初始化、完整业务验收NOT_RUN。新链合约地址尚不存在，旧发券成功事实不变。

## 2026-10-28 MVP后台独审通过；隔离实库已建，入口仍未发布

后台提交7fe377a独立审查spec/quality PASS。Supabase项目ketfrukrcuosrqynnsay已应用新独立迁移`20261028121458_mvp_business_flow`（源码文件20261028114053_mvp_business_flow.sql）和`20261028121519_mvp_runtime_login`。仅新mf_mvp schema及专用mf_mvp_runtime角色；直接TLS登录通过运行时最小权限核对：当前phase=EMPTY、operations=0，无旧schema访问、无owner/superuser/DELETE/TRUNCATE/audit UPDATE。security advisors无告警。旧Phase8唯一operation摘要前后相同945836426c0db60aff0ddadbd929a32b。

新凭据只在本机私有目录`/Users/mili/.mealforward-mvp-20261028/`，权限0700/0600，不进Git/日志/聊天。Render尚未配置新凭据/开启新入口；实际线上版本保持edcbc4。Root新集成模块mvp-runtime.mjs默认关闭，失效时仅MVP返回503、保留旧服务。前端实施中，CI/公开发布/用户初始化仍未完成。公共链10143只读token部署eth_call模拟通过，无Agent广播、无新真实合约。

## 2026-10-28 MVP合约独审通过、后台本地闭环完成，公开发布未执行

合约提交4ef6ab4独立审查PASS，根agent复跑8/8 Foundry通过。新后台`t1-intents/mvp/`与CLI生成迁移`20261028114053_mvp_business_flow.sql`源码完成，独立后台审查待执行。根agent在全新本地PG17+Anvil31337复跑部署→报价签名→approve/fund/issue→私密链接→过期展示码拒绝→商家redeem→180秒settle通过，包含真实HTTP SIWE/CSRF与凭证流程；13项离线/路由/旧setup针对性测试PASS。均为合成验证，不是用户真实钱包验收。

PREPARED允许恢复同一准备内容；原子attempt之后只允许原哈希恢复，不重复发送。凭证轮询不再改变业务revision；未核验候选哈希可更正，核验绑定后不可替换。报价过期且没有fund操作时，Owner可以显式重新生成；已PREPARED的交易若过期仍禁止重写/重发，须明确恢复设计而非让用户盲试。旧Phase8 operations基线1条、摘要945836426c0db60aff0ddadbd929a32b。新mf_mvp还未在实库创建，安全advisors无告警；新Runtime、UI、部署和最终用户步骤仍在实施。没有新公链交易。

## 2026-10-28 MVP完整业务流程已批准，实施中（尚未部署）

用户确认以跑通单商家Monad Testnet MVP为优先，减少人工重复测试。已选新隔离合约链上180秒结算等待、Owner兼商家/operator/catalog/quote，Donor与Issuer沿用；旧合约和已ISSUED child保持不变，不迁券、不挪旧资金。计划：`docs/superpowers/2026-10-28-mvp-business-flow-plan.md`。新测试代币在用户部署时向Donor铸造7e6（6位小数），无额外faucet；之后捐赠→发券→私密领取链接→扫码→一次确认交餐→180秒后独立结算。

源码`mvp-contracts/`已完成首轮8项本地Foundry测试，包括两条H入账路径179/180秒、重复操作、防重复支付、权限、pause/close/refund/expiry；85个冻结cp30-contracts文件与HEAD逐字节一致。仅本地合成证据，独立审查/后端/前端/CI/公开部署/真人钱包仍未完成。现网仍edcbc4b3a2fd7badf1ce4536557a890eba6ca151，服务srv-dbdgstivcj2c73fnqcc0，旧settlement保持false。没有新公链部署、签名、广播或业务数据变更。继续实现至需要本人初始化新合约及一次完整验收，不重新开启Phase8。

## 2026-10-28 下一阶段建议：Phase9已发券展示与领取/核销设计

用户询问下一阶段流程和目的。本轮核对现有交接及GitHub Issue17仍OPEN：原StoreEscrow settle不强制180秒链上等待。建议先把已ISSUED child的权威回执映射到用户可理解的券状态和领取凭证（保留旧UNKNOWN），完成领取页面/权限/恢复测试；商家扫码、锁券、交餐及结算先设计并用隔离测试验证，不直接打开旧合约settle。链上强制等待若采用须新审合约及明确现有券处置方案，不能前端倒计时冒充链约束。此为阶段规划建议，未声称Phase9设计已批准、已实现或部署；未新增交易/轮次。


## 2026-10-28 Phase8 真人完整钱包流程PASS，child已ISSUED

本人回报交易哈希及“链上发券已核验通过”。独立公网/链只读核对确认：轮次617f877a-0709-4b8f-9323-8a7ff94d0369，Owner=true、Donor=true；child f165d689-6d2b-4e5b-909b-81c3cf4d487c，stage=ISSUED、revision2、nonce0，operationId=0x46cc1cf6f86f1b8b881c40bfac6819e26309d00e869da688fc6b4ed3befd222e。

交易：`0x231eb45af33fa58e6b8ad2b1932983a1b0e23d5019ba4504db4cf539b2398327`，https://testnet.monadvision.com/tx/0x231eb45af33fa58e6b8ad2b1932983a1b0e23d5019ba4504db4cf539b2398327 。chain10143、from固定Issuer0x9747…aA2B3、to固定合约0xcf0c…fe58、nonce0、value0；解码方法issue且operationId匹配，calldataHash0x8eed3d0755b9ce15f7597d02a50b214fcb97c524f502aea24c8498f7886d11fa与后台一致。回执status0x1，block74923731，hash0x5d7ab9cce31a4d04f8ed0217f11bec5c1efbaff09ca3d8fe2ed539e9ae396718，独立区块查询hash一致、2条日志；finalized观察高度74924111已超过回执高度。

因此真人Owner/Donor批准、Issuer登录、prepare、本人Send、哈希绑定和服务回执核验完整流程PASS。public顶层RECOVERY_ONLY表示已消费、禁止再次准备，不是失败；operation.stage=ISSUED为结果。不得重新开轮/预留/重发，不删除旧轮次或将原Claim/旧predecessor的UNKNOWN改写为这笔成功。结算settlementEnabled=false，#17仍未解决；本验收不覆盖商家核销/结算或整个产品上线。

实际应用edcbc4b3a2fd7badf1ce4536557a890eba6ca151、部署dep-dbgsq2ks728c73ca7kp0；CI40671509207成功。此前RPC429已由共享限速修复，登录后状态自动刷新已上线，本人此次完成验收。Agent只进行了只读核验和文档更新，没有代签或广播。原始登录nonce、RequestID及签名不记录。后续开发应从已发券事实继续设计领取/核销闭环，并先处理结算缺陷；不可继续把测试入口当作需要再次Send的待办。


## 2026-10-28 18:28 登录刷新修复已上线，创建真人重测轮次

登录后自动只读刷新提交edcbc4b3a2fd7badf1ce4536557a890eba6ca151，CI40671509207成功，部署dep-dbgsq2ks728c73ca7kp0于18:24:05 live。公网页面200且源码逐字节一致；Render启动探测42次/10795ms PASS。此前8baf8b59轮次双角色true、operation=null，已过期；只证明双签入库和本人报告登录，不证明prepare/send。

本人于18:28:09（1793183289）明确确认Issuer活动无交易、立即开始。operator预检通过创建617f877a-0709-4b8f-9323-8a7ff94d0369，digest0xf30bc11433a4810eac9e71071a9b11982f949e3cf05b95d9c9d3a9c38f413ab9，AWAIT_APPROVALS；prepare/send截止18:31:53（1793183513），批准截止18:33:23（1793183603）。已立即交付轮次及连续操作步骤，要求加载新页面，Issuer登录自动刷新后prepare/单独Send。无Agent签名/预留/发送，真人结果待回报。


## 2026-10-28 18:20 双签真实记录PASS；Issuer登录后按钮关闭反馈

本人回报Issuer已登录但后续按钮无法点击。公网serverTime1793182797（18:19:57）确认轮次8baf8b59-0e64-4c37-9b63-67d5848d7d69，Owner=true、Donor=true、operation=null，PREPARE_WINDOW_CLOSED；prepareBefore1793182786（18:19:46）。因此限流修复后的真人双签入库已通过，未有新prepare/send。用户提供登录消息签发18:18:40，不等于登录完成时刻；不能仅凭现在过期推定最初按钮关闭原因。

源码确认页面登录成功不会自动读轮次，批准响应更新wrapper状态而Issuer控制器可能仍持有旧AWAIT_APPROVALS，需手动刷新才能更新canPrepare。补充Phase8登录完成后的自动只读刷新，不自动prepare或send，不修改登录、签名、时限或后台规则。实际DOM完整流程改为不手动刷新也能在有效窗口内启用prepare，11项相关测试PASS。发布证据另补，真人Issuer prepare/send仍未验收。原始SIWE nonce/RequestID/签名不进入交接。


## 2026-10-28 18:16 上轮无操作，按本人报告重新开轮

本人明确“上一轮没有任何动作，重新启动测试”，接收18:15:45（1793182545）；沿用此前Issuer无交易报告及本次无操作更新。公网确认a49e7722已过期、双方false、operation=null。operator链/库预检通过后创建8baf8b59-0e64-4c37-9b63-67d5848d7d69，digest0x046eaf10d0c83e3a784b291f016fd6aa947dc30f8966ed210c8a886e662ca460，AWAIT_APPROVALS，prepare/send截止18:19:46（1793182786）、批准截止18:21:16（1793182876）。结果立即告知本人，无Agent签名/prepare/send，transactionSent=false，真人结果待回报。


## 2026-10-28 18:06 限流修复后真人重测轮次已创建

本人于18:05:57（1793181957）确认可以开始且Issuer活动无交易。先暖机公网200，旧轮过期且operation=null；随后使用新鲜报告执行operator与限速后的链/库预检，创建a49e7722-34cc-45d0-a704-1f7a2c185ecd，digest0xbfe5d248b5fe0ec6c2e95726f552fa3451a50493d116a11d8f71203e2c32fcd8，AWAIT_APPROVALS。prepare/send截止18:10:25（1793182225），批准截止18:11:55（1793182315），transactionSent=false。已立即告知完整顺序及每次签署等待后台十几秒记录成功再换角色；无Agent签名/prepare/send。本轮真人结果仍待回报，不把创建成功标作双签或发送PASS。


## 2026-10-28 17:23 RPC429限流修复已上线，Render完整只读核验PASS

已确认根因：Render对公共Monad RPC的42次链观察查询未限速，实际启动探测在34次/2738ms时遭HTTP429；签名已通过、record_approval尚未执行，所以双角色未记录。源码2f7cc36b69a4a1fb34dd51fc7ac8cfed8f3912c4加入进程共享250ms间隔、8项有界FIFO、取消移除和BUSY明确错误；不重试签名/交易，不切换RPC、不放宽安全核验。本地279/279、独立复核通过；CI40663410258全部7项成功。本机真实公共链观察42次/12976ms PASS，不能代替Render结果。

Render部署dep-dbgrt8on74is73d961kg于17:22:30 live，commit与上述一致；真实运行日志17:22:34.620Z+8（UTC09:22:34.620）为PHASE8_RPC_BOOT_PROBE ok=true calls42 elapsedMs10720。与此前同环境429失败对照，限速后完整观察已通过；这不是真人批准记录或交易验收PASS。未创建新轮次，未代签/预留/发送，未修改数据库权限或历史记录。

下一步本人准备好后，重新取得新鲜Issuer MetaMask无待处理/已发送交易报告，先确认服务已响应，再建轮并立即给出截止。Owner批准记录成功才继续Donor；双记录后Issuer重新登录、prepare并立即独立Send。若出现错误立即停下回传错误码，不盲目重签或重发。旧3b2a0834轮次已过期，不能刷新续期；真人双签入库与Send仍待验收。回退可禁用Phase8，保留全部记录。


## 2026-10-28 17:15 Render运行时复现RPC HTTP429

只读探测提交12ef519271f7ee06bc4449fd4d80397b52404516，CI40662434415成功，部署dep-dbgrpn49v7es73b8favg于17:15:06 live。真实Render日志17:14:59返回PHASE8_RPC_BOOT_PROBE ok=false、calls34、method eth_call、elapsed2738ms、rpcHttpStatus429。此证据确认Render出口对公共Monad RPC的当前观察查询被限流，不是钱包连接故障或批准表已写而UI未刷新。未运行签名/轮次/批准/交易写入。

开始修复进程共享的RPC请求频率：固定250ms最小发起间隔（最多4次/秒）、FIFO有界8项等待、排队取消和BUSY明确拒绝；保持单次/总预算、全部链核验、固定端点，不自动重试签名或广播，不放宽截止时间。修复完成仍需Render同样42次完整只读探测PASS才安排真人测试。上线及最终测试证据另补。


## 2026-10-28 17:07 重测定位：签名通过后链上观察HTTP失败

用户回报本轮3b2a0834双签仍未记录。公网serverTime1793178418显示AWAIT_APPROVALS、双方false、operation=null。Render真实日志在09:05:24.153Z、09:05:52.336Z、09:06:27.370Z均为PHASE8_REQUEST_FAILED /503 /T1F_PHASE8_RPC_HTTP /observe_chain。服务submit先验证签名再进入此阶段，故这三次请求已越过签名门禁，但RPC HTTP错误使其未到record_approval。不能据此认定每条日志对应哪个角色；HTTP具体码此前未保留，不能断言限流或封禁。

为避免再次让本人签署定位，新增Phase8开启时启动一次的只读RPC探测，读取已有context/round并执行同一42调用观察；最多45秒，不能建轮/记录批准/prepare/send，无公开探测接口。失败不阻断监听或引起重启。只记录固定事件、允许错误码、整数HTTP状态、方法和耗时；不输出上游响应体。源码272项PASS，后续独审/CI/部署证据另补。本轮没有新预留或交易，暂停真人重测。


## 2026-10-28 17:04 已创建诊断重测轮次，等待本人操作

本人于17:03:43（1793178223）确认Issuer MetaMask无待处理/已发送交易且可连续测试。operator新鲜报告及链/库预检通过，创建3b2a0834-eca0-457c-ae84-82730c9bed69，digest0xe4d5a9ebdb1fbf2c2239555b5ecb6198c56a6048c8ea02467bfe1e66ccf4fca1，AWAIT_APPROVALS；prepare/send截止17:07:28（1793178448），批准截止17:08:58（1793178538）。结果已立即通知本人，先Owner签署，有错误停止回传诊断；成功再Donor，双记录后Issuer重新登录/prepare/立即独立Send。未代签、prepare或发送，transactionSent=false，不声称真人已通过。沿用072d3c6诊断部署；前次503根因仍未确认。


## 2026-10-28 重测准备：服务读取成功，等待新鲜钱包活动报告

用户要求再次重启测试。公网status返回HTTP200，serverTime1793177896，仍为旧轮b55789fd-76ac-47c4-bf80-5a1ea5e74b40 / PREPARE_WINDOW_CLOSED，Owner=false、Donor=false、operation=null。未创建计时轮次，未执行钱包操作。已询问Issuer当前MetaMask活动；昨日无交易报告不用于今天新建轮次。收到新鲜确认后执行预检和建轮，保留503根因尚未确认的限制。


## 2026-10-27 16:07 旧轮次按钮禁用核验

用户报告Owner/Donor连接并刷新后签署按钮不可点击。附件与实时公网200状态一致：仍是b55789fd-76ac-47c4-bf80-5a1ea5e74b40，PREPARE_WINDOW_CLOSED，prepareBefore1793085817（15:23:37），serverTime1793088460（16:07:40），双方批准false、operation=null。因此本次禁用符合过期门禁；不是新的钱包连接失败证据，亦不解决前次503。Agent尚未创建新轮次；刷新不会延长旧轮次。下一步等待新鲜Issuer无交易报告及测试就绪，再暖机/核验/建轮。此次仅只读核验及文档记录，无新签名、预留、交易或部署。

## 2026-10-27 15:37 批准故障诊断增强已上线；503原始根因仍待定位

应用提交 `072d3c6b3e6b680882962a84370346a0bfe49b0a`；独立审查完成，本地270/270 PASS，远程CI https://github.com/3956ray/MealForward/actions/runs/40467867486 全部7项成功。新增4项隔离submit组合测试：双角色记录/回读成功、RPC超时未写、PG权限失败未写、回读失败保留已记录批准；签名恢复使用真实合成签名，授权角色映射仅在隔离测试进程mock，不代表真人E2E通过。

Render部署 `dep-dbg58h6c6qcc73ecrok0` 于15:36:27 UTC+8 live，实际提交与上述一致。新页面返回200且逐字节匹配；状态仍PREPARE_WINDOW_CLOSED、Owner=false、Donor=false、operation=null。用全零合成无效签名探测已过期轮次，返回409/T1F_PHASE8_EXPIRED/stage=request，未提交真人签名、未创建批准。没有数据库迁移/权限/环境变化，也没有新轮次或钱包动作。

新增严格脱敏的阶段和错误分类：read_round / verify_signature / observe_chain / recheck_round / record_approval / readback；仅允许明确RPC/数据库错误码进入响应和日志，不记录原始错误文本、签名、请求体或凭据。页面例如PHASE8_RPC_TIMEOUT_AT_OBSERVE_CHAIN；未知仍UNAVAILABLE。独审指出的对象继承属性分类风险已修正。此发布改善诊断，**尚未证明并修复本次503的根因**。不能让用户在旧过期轮次继续签署。下一步需要新鲜本人钱包无交易与可连续操作报告，先暖机检查服务，再创建限定新轮次用于定位；若Owner签署后出现错误，立即提供新错误码，停止后续签署/prepare/Send。只有Owner/Donor均已记录及READY_TO_PREPARE才继续Issuer。保留失败轮次与旧UNKNOWN，禁止自动重试交易。

## 2026-10-27 15:24 Phase8 真人批准提交失败，暂停完整 Send 验收

收到本人15:19:40 UTC+8新鲜报告：Issuer已登录、MetaMask活动无交易、可开始。operator核验后创建轮次 `b55789fd-76ac-47c4-bf80-5a1ea5e74b40`，digest `0xef115f9bc083a5a3ee691db96e211dae8fe134a51ca64645e53350de5dc300fd`；准备发送截止15:23:37，批准截止15:25:07。已立即交付连续Owner→Donor→Issuer→prepare→Send步骤，无Agent签名/交易。

用户回报两钱包已签署但均未记录，附件显示 `PHASE8_HTTP_503`。15:24公网状态及随后真实collector/execution只读get确认双角色批准0、operation=null，旧predecessor保持UNKNOWN/hashNULL，窗口关闭。故不是单纯页面刷新问题，尚无新预留或发送证据。本轮不重开、不代签、不重复提交用户签名。

独立审查确认：生产执行读取/collector写入接线与权限正确；根agent与独审在本机对同一轮次完整只读链观察均42次RPC PASS。这不能证明Render当时RPC正常。Render应用日志显示15:20:22启动、15:20:35服务ready，无失败细节，请求日志未返回记录。实际503根因仍未确定，不能归因钱包、RPC或数据库。此前服务测试只覆盖无效签名，PG直接record与DOM模拟响应未覆盖有效submit组合路径，记录此验收缺口。

正在增加严格脱敏错误类别/submit阶段诊断和隔离成功路径回归；未降低签名、角色、时限或链核验门禁。原始错误消息、SQL、DSN、会话及签名不进入日志/公开响应。诊断修复不等于批准503根因已解决；发布与测试结果另补，真人完整Send仍未通过。

## 2026-10-27 14:33 Phase8 已上线，等待本人完整 Send 测试

本节覆盖下方历史发布状态。用户已批准自主推进至本人测试；Phase8 限定过期未发送恢复路径已实现、独立审查并上线。真实钱包 Send、绑定哈希与链上回执尚未验收，不能称为发券成功。

- 应用提交：`8314157fb8ca19e553a3679680c4258add263927`。CI run https://github.com/3956ray/MealForward/actions/runs/40460811122 全部7项成功；本地源码264/264 PASS、独立PG17迁移及能力/并发/回滚10组PASS、合成DOM完整流程通过。
- Render `srv-dbdgstivcj2c73fnqcc0` / deploy `dep-dbg48d59fdbs73cnrerg` 于14:27:52 UTC+8 live，固定上述应用提交。文档后续提交不部署。入口：https://mealforward-t1e-claim-laodao.onrender.com/t1f-phase8.html 。Owner、Donor、Issuer 均使用这一新页面。
- Supabase 已应用 `20261027061724_t1f_phase8_recovery.sql`（SHA256 `9f67d713bc384c4d84251d2c420701ed547898296de4906edaf9aef5b8ba00ab`）及独立运行角色激活。operator/collector/execution 三种实际登录能力核验通过，security advisors无告警、临时owner成员关系0。旧successor表前后指纹均 `3c687c4f7ab9cdc3b701fe188df09604`，旧记录未改变。
- Phase8 开启，旧 successor/issue wallet 路径关闭，fund/settle关闭。14:33 公网六个静态资源200且逐字节与源码一致；Phase8状态200/NO_ROUND，round=null、operation=null，predecessor仍ISSUE_UNKNOWN/hash=null；匿名prepare401、跨站approval403。尚未创建新轮次、批准或child，未执行Agent钱包操作。
- Chrome创建测试页超时，系统曾报告Mac锁定；未声称真实Chrome视觉或MetaMask验证通过。公共HTTP和合成DOM验证不能替代本人验收。

下一步：本人打开新入口，确认Issuer 0x9747…aA2B3 / Monad Testnet10143，完成页面登录检查，确认MetaMask活动无待处理或已发送交易，并可连续操作约5分钟。必须收到新鲜报告再建轮，不复用13:36或更早报告。operator私有配置 `/Users/mili/.mealforward-phase8-20261027/operator.json`（0600，不提交凭据）；命令 `node t1f-phase8-operator.mjs create-round <配置路径> <实际报告epoch秒> ISSUER_REPORTED_NO_PENDING_OR_SENT_TRANSACTIONS`，在t1-intents执行，报告时效120秒。

建轮前先交付完整步骤，建轮后立即公布轮次与截止：Owner显式批准→Donor显式批准→切回Issuer检查并重新登录→刷新READY_TO_PREPARE→prepare一次→立即单独点击Send once并本人确认MetaMask→保留原交易哈希→绑定/核验回执。prepare/send窗口210秒、批准300秒；不要在prepare后要求暂停聊天，不刷新以免丢失一次性字节。账户切换可能清除登录，不能假定预登录持续有效。超时/拒绝/不确定时不自动续轮或重发；已有哈希只恢复同一交易。若需关闭入口，设置T1F_PHASE8_ENABLED=false并保留全部审计数据。

## 2026-10-27 Phase8 修复源码完成，正在验证发布

用户确认继续修复并要求完整钱包流程包含 Send；沿用自主推进至本人测试的授权。新增独立 Phase8 version2 批准和一笔限定 child：保留旧原 Claim/017 successor/消费/审计不变，明确绑定已过期 predecessor8872119f-8c4c-4f0d-8c3a-10c841f1018f。新的签名不能使用 V1；合约 replay 在 deadline 检查之前，故必须同时核对 finalized/head 两个锚点旧操作不存在、Unit0 generation0可用、固定代码/角色/账务及 latest/pending nonce0。新轮次须有新鲜本人报告，不提前创建。此时尚未应用迁移、创建新轮次或发送交易。

实现文件 `t1-intents/t1f-phase8-{protocol,observe,service,store,http,operator}.mjs`，客户端 `/t1f-phase8.html` 及相关controller/page/crypto；现有 SIWE网关独立 `T1F_PHASE8_ENABLED` 默认false，独立collector/execution登录凭据，Web禁止operator凭据/建轮接口。新迁移由Supabase CLI生成 `20261027061724_t1f_phase8_recovery.sql`，内容SHA256 `9f67d713bc384c4d84251d2c420701ed547898296de4906edaf9aef5b8ba00ab`。迁移不创建LOGIN，角色激活另做受控发布步骤。旧界面已修复截止时间、计时刷新与误导Ready提示。

独立协议/后端/客户端审查完成，发现的状态归属/回执/SQL NULL检查/同块锚点/迟到响应问题已修正。根agent独立PG17运行10组PASS（精确009–018、能力分离、并发唯一、审计失败回滚、原记录不变）；客户端合成DOM完整双批准→登录→prepare→单独Send→哈希→回执通过，非真人钱包。全量分组CI正在发布验证，不提前写远程PASS。裸npm test需要专用PG与合成Quote环境，先前32项环境门禁失败已记录；工作流分开运行这些专用环境。

公网只读观察：finalized74589436 / hash0xd61bffa13c997e19319ee33f374e45da5bb50426ec69393c105c41974bca659b，head74589438 / hash0x36f104c249e77346f87b21452f8d74e3b64b4206550e94997207b9032d904595，timestamp1793081260；两旧操作未观察到、Unit可用gen0、nonce latest/pending0。不是全网无交易证明或新的本人活动报告。实库复查旧successor仍UNKNOWN/hashNULL/revision0，Phase8 schema不存在；security advisors无告警。设计/计划见docs/superpowers。后续固定已审查提交跑CI，再应用迁移与最小权限、部署并核对公网；只有部署门禁通过后才交给本人测试。

## 2026-10-27 13:46 本人确认未点击发送；独立审查确认预留后未发送的恢复缺口

用户明确回复：**“没有点击发送，也没有交易确认窗口”**。这是本人操作报告；结合上一节实库 tx_hash NULL，当前没有交易发送或上链成功证据，不把 NULL 哈希当作全网未广播证明。双签和 prepare 已通过；send / bind / reconcile 尚未完成。轮次与唯一 successor 沿用13:40节，不新建、不重置。13:46:36 UTC+8 的时钟核对已晚于客户端截止13:39:57与候选交易deadline13:44:27；该时间核对不是新的链上状态查询。

独立只读 agent reserved_successor_review 完成源码审查：现有 prepare 消费后不会再次返回交易字节；刷新/账户变化会丢弃内存字节；无原哈希时 reconcile 无法推进。017 的批准消费唯一约束及不可变记录禁止直接重新预留，数据库 BLOCKED 状态也没有可用的客户端/API恢复协议。**当前版本缺少“已预留、本人未发送、窗口已过”的完整恢复路径，不能靠重新双签或开轮解决。**

同时确认界面缺陷：snapshot.canSend 只检查内存payload与recovery，未检查截止时间；send执行时却检查prepareBefore，并先清除payload。因此页面可能过期仍显示Ready/发送按钮可用。此前Agent要求prepare后暂停回传，消耗了仅剩34秒的发送窗口，是测试指引错误，不归因于用户操作或MetaMask。

用户目前无需继续测试。下一步工程应先修正时间/状态提示和边界测试，再设计并独立审查过期未发送操作的恢复协议；保留旧审计记录、核验合约过期与链状态，并明确新授权和唯一性约束。不删除消费记录，不重建旧交易字节，不延长旧签名有效期。本次仅记录新证据与独立审查结论，未声称修复已实现，未改应用源码、部署或线上数据，未执行钱包动作。

## 2026-10-27 13:40 CRITICAL：唯一 successor 已预留，禁止重新开轮或重复发送

本轮 `cb9ca0dc-d466-4a6f-83e1-53b0d50f07c0` 已完成本人双签和prepare。只读实库确认 Owner13:37:41（1793079461）、Donor13:38:10（1793079490），批准消费/唯一预留于 **13:39:23**（1793079563）。successor_id=`8872119f-8c4c-4f0d-8c3a-10c841f1018f`，operation_id=`0xa26a490285c09acf65c4970a05c69574bc1502e6d92e8e1538b7da84ef21443b`，stage=ISSUE_UNKNOWN、nonce0、revision0、tx_hash NULL，原Claim仍ISSUE_UNKNOWN。**双签与真实prepare PASS；交易是否请求/广播尚未由用户确认，NULL哈希不是未广播证明。**

Agent此前让用户prepare后停下回传，却遗漏当前客户端send也要求clock<prepareBefore（13:39:57）。13:39:23预留后仅剩34秒，13:40:50已超过客户端发送截止。候选合约deadline为1793079867（13:44:27），不能把这个更晚时间当成客户端发送许可。用户最后截图仍显示笼统Ready，无法从文本判断按钮状态或钱包是否已收到请求。已明确要求保持页面、不要发送/重新准备/开轮，并询问是否点过Send、出现交易确认或已确认。该回答仍待收集；不得猜测。

按Superpowers systematic-debugging核对源码并派独立只读恢复边界审查。现有一次性交易字节仅内存持有，刷新/账户变化/失败会清除；prepare已消费后不重新返回字节，reconcile仅在已绑定原哈希后执行回执核验。任何后续工作先恢复同一操作事实；不得删除/重置consumption或operation，不擅自扩大有效期、重建交易字节或创建另一操作。本轮只有只读核验与文档更新，没有Agent prepare/send或新部署。后续需修正真人操作指引、时间/状态显示，并审查未发送或不确定预留的恢复方案；目前未宣称这些修复已实现。

## 2026-10-27 13:36 已按新鲜本人报告创建重测轮次，等待本人连续双签与prepare

用户再次明确确认 Issuer MetaMask 无待处理/已发送交易、两个页面准备且已登录、现在开始。实际报告接收时间13:36:05 UTC+8。现有 operator 在120秒内通过链上/原记录门禁并返回 COLLECTING；新轮次 `cb9ca0dc-d466-4a6f-83e1-53b0d50f07c0`，摘要 `0xebcf24ea5e1738f09e0093881e7058b55e660c45a815d597c9b16a7dde72ad58`，批准到期 **13:41:27**（1793079687），prepare 必须早于 **13:39:57**。创建结果已立即在 commentary 连同完整操作顺序交给用户，明确不等待文档、不在双签与prepare之间回传截图。

本人执行 Owner→Donor 双签，再切回 Issuer，Read/check wallet→Refresh status→仅 READY_TO_PREPARE 时明确 prepare一次。请用户在准备后回传结果，暂不发送。当前只确认轮次创建，尚无本轮真人双签/prepare/交易结果，不能标PASS或已发券。未自动签名/预留/广播，不复用旧轮次或放宽90秒门槛。未来读取本节须检查时效；超时停止，不自动续轮。应用/部署沿用a527fef，文档更新不触发部署。

## 2026-10-27 13:33 新轮次双签真人测试与实库核验 PASS；准备窗口已关闭

用户回传新轮次 `97bc0a06-274f-4219-823c-ae376cb6ce3f` 的 Owner/Donor 页面，最终 COLLECTED_NO_RELEASE，以及 Issuer 的 PREPARE_WINDOW_CLOSED。只读实库独立确认同一摘要 `0xea5d60d9352dc786fe261ca37ac66d39ec2efcc0e81a6cd4c936620b4ca660db`：Owner 在13:29:15（1793078955）、Donor 在13:30:48（1793079048）验证记录，均早于批准截止13:31:14。**双签收集 PASS；真人 prepare/send/reconcile 尚未运行，不是发券成功。**

Issuer prepare 截止为13:29:44（比批准到期早90秒），Donor 服务记录晚于该截止64秒，因此没有可以准备的有效双签窗口。13:32:42只读检查时 consumption/release/operation均0，原Claim仍ISSUE_UNKNOWN。未新建轮次、绕过有效期、预留 successor、代签或广播。本轮无应用源码/部署变化。

操作安排问题：Agent 创建轮次后仍同步文档，并要求中途回传，挤占300秒轮次中的210秒准备窗口。下次必须先给完整步骤、预先打开两个页面并确认Issuer登录/钱包活动及本人连续操作准备完毕，才创建新轮次；创建后立即提供轮次和两个截止时间，避免在双签与prepare之间再安排聊天等待。不得把本次双签重测为未通过，也不得为赶时间降低90秒门槛或自动续轮。下一轮仍需新鲜本人活动报告，保留此次历史通过证据。当前请求仅回报测试，已完成结果记录，未擅自启动另一倒计时。

## 2026-10-27 13:26 新鲜报告后创建 Phase7 测试轮次；等待本人双签

用户明确确认“MetaMask 活动也没有交易，现在开始”。实际报告接收观察时间2026-10-27 13:25:51 UTC+8，现有 operator 在120秒时效内完成独立链/原记录预检并返回 COLLECTING。不是 Agent 全网无交易证明。新轮次 `97bc0a06-274f-4219-823c-ae376cb6ce3f`，摘要 `0xea5d60d9352dc786fe261ca37ac66d39ec2efcc0e81a6cd4c936620b4ca660db`，批准截止 **2026-10-27 13:31:14 UTC+8**（1793079074），Issuer prepare 必须早于 **13:29:44**（保留90秒门槛）。超时不自动续轮，不复用旧报告。

已通知本人在 collector 刷新，Owner/Donor 对同一新轮次显式双签，再回 Issuer 刷新状态。本轮只创建批准轮次，未代签、prepare、发送或发券；上线代码不变。上节历史“未收到报告”已由本节新报告覆盖；若读到本节时窗口已过，按过期处理，不能照抄当作当前有效授权。

## 2026-10-27 Phase7 Issuer 真人登录与状态读取通过（用户回报）

用户回传本站 SIWE 登录消息和登录后的受保护状态：Issuer 为固定 0x9747…aA2B3，chain10143、本站 URI 正确；页面 Original Claim=ISSUE_UNKNOWN、Successor=PREPARE_WINDOW_CLOSED，历史 round79e1b5e5-ba34-4387-805b-e2eb7d00300d / digest0x83c97ca5e3cb5ffebc934406773ef4246159a7e1117f059ad470515f8473ba9c，Transaction hash=—。据此记录本人登录与读取验收 PASS（用户提供页面证据，非 Agent 直接操作或观察钱包）。原始登录 nonce、Request ID、签名及会话凭据不录入交接。

PREPARE_WINDOW_CLOSED 是过期历史轮次的预期状态；Prepare before 的20:06:35Z对应北京时间2026-10-27 04:06:35，不是新轮次。此次没有发券成功证据，也不能用该页面代替钱包活动报告。尚未收到新的 Issuer 待处理/已发送交易报告及立即测试准备状态，已向用户询问；收到后才按既有时效门禁进行新轮次链上/数据库预检，不给旧报告换时间。此轮仅记录人工回报与文档，无部署、数据库写入、新轮次或钱包动作；上线版本与上一节验证证据沿用，不声称本轮重验实库或 CI。

## 2026-10-27 10:22 Phase7 已批准激活并上线；等待 Issuer 本人登录与只读验收

用户明确回复“批准”后，本轮完成已审查的线上激活包。**新入口已上线，但尚未进行真人 Issuer 登录、准备或发送，也未发券。** 历史 Owner/Donor 双签测试仍为已通过且过期，不能复用。

- **源码与服务**：固定审核提交 `a527feff5e5ff89a5dd4c83964bd5713e8288829`，沿用 [CI 40404621279](https://github.com/3956ray/MealForward/actions/runs/40404621279) 六作业 SUCCESS / 311 测试＋42 隔离 PG 组；本轮无应用源码变更，不冒称重跑 CI。Collector `srv-dbfflq5g1s2s73fl05fg` / `dep-dbg0h7ec6qcc73dubi7g` 于 10:13:27 live；Claim `srv-dbdgstivcj2c73fnqcc0` / `dep-dbg0k9uc6qcc73dulhm0` 于 10:20:11 live，两者均为该固定提交。Claim 保存分支已改为 `codex/mealforward-t1f-phase6-release-review-20261026`，autoDeploy 仍 off，避免配置更新重部署旧分支。
- **配置与顺序**：先更新 collector，再关闭 successor 与旧 Issue 部署 Claim，后应用017/专用权限，最后启用 successor。Render 环境更新实际会触发保存分支部署；中间产生 ba1a76e（旧 Issue 已关闭）与纯文档22f3400版本，最终已用固定 a527fef 覆盖并核对 live。现 `successorEnabled=true`、`issuerIssueEnabled=false`、fund/settle=false；启动日志数据库连接正常。仅现有 Claim 服务持有专用 execution DSN。
- **数据库**：Supabase `ketfrukrcuosrqynnsay` 已应用逻辑017，文件 SHA256 `9c9f5abf9980e4164d6e526f6824788e150cfb51b668615c4a8ade7875092100`。专用 `mf_t1f_execution_login` 为 LOGIN/NOINHERIT，仅 runtime 成员资格（SET true、INHERIT/ADMIN false）；owner/runtime 为 NOLOGIN。真实 pinned-TLS `verifyExecutionRuntime`、context 读取 PASS；独立 agent 复核 collector 实际连接权限审计与 context/current_round PASS，临时迁移自授已撤销。安全 advisors 无告警。私密连接仅保存在服务配置和本机权限0600的独立运行配置，不写入仓库或日志。
- **状态不变**：独立实库核对原六表指纹仍 `c0dd34d6df6ad76a43f79bc435cd0b4f`；原 Claim=ISSUE_UNKNOWN。consumption/release/operation/event 均0，历史 rounds1/approvals2。未新建轮次、预留 successor、代签或广播。
- **公网与界面**：Collector 六个资源与源码相同，真实 session/state 显示 EXPIRED、Owner/Donor true、NO RELEASE。Claim 五个新资源逐字节相同；四个 successor 路由未登录均401；跨源 POST403、跨源未登录 GET401（先认证，未冒称已测到认证后的403）。真实 Chrome 页面可见 MetaMask provider、登录操作及禁用的 prepare/send；未点击钱包按钮。认证后的 origin/method/CSRF 检查沿用隔离 CI 证据，真人会话尚待本人测试。

**现在需要本人测试（只登录与读取）**：打开 [Phase7 Issuer 页面](https://mealforward-t1e-claim-laodao.onrender.com/t1f-execution.html)，使用 Issuer `0x9747d93d9f8c2e1202b4d922a4916fcf634aa2b3`、Monad Testnet10143。选 MetaMask → Read / check wallet；若未授权再 Explicitly connect wallet → Prepare login message → 核对本站登录消息 → Explicitly sign login → Refresh status。预期 `PREPARE_WINDOW_CLOSED`、原 `ISSUE_UNKNOWN`、operation=null；prepare/send 不可用。本次签名仅用于 SIWE 登录，不是发券交易。请用户回报页面状态及钱包当前是否存在待处理/已发送交易，勿提供原始签名或凭据。

下一步：真人 Issuer 读取通过后，取得新鲜钱包活动报告，按既有 operator 门禁创建新的短时双签轮次；再让 Owner/Donor 批准、Issuer 明确准备与发送一次。现在不提前创建。丢响应/拒绝/刷新后不能重发，只恢复原哈希。回退关闭执行入口/权限并保留记录；旧 CP30 与商家结算 #17 不动。域名分类不再阻塞，不提交 MetaMask 外部复核。继续保留 [Draft PR #47](https://github.com/3956ray/MealForward/pull/47)，未合并。

## 2026-10-27 05:30 Phase7 源码与隔离验收完成，等待线上执行权限激活确认

用户已授权自主开发到本人测试。本轮完成受控恢复执行：017 原子消费批准并只预留一个 successor；独立执行权限及现有 Issuer SIWE 登录接入；一次性 prepare/send、原哈希绑定和链上回执核验；批准消费后的历史展示；刷新后从钱包记录找回原交易哈希。原 Claim 始终 ISSUE_UNKNOWN，不自动广播，不开放商家结算。**这是源码与隔离测试完成，Phase7 尚未上线启用，也未发券。**

- **确切源码**：`a527feff5e5ff89a5dd4c83964bd5713e8288829`，仓库 `3956ray/MealForward`，分支 `codex/mealforward-t1f-phase6-release-review-20261026`，继续使用 [Draft PR #47](https://github.com/3956ray/MealForward/pull/47)。后续纯交接文档提交使用[skip ci]，不冒称文档HEAD另跑应用CI。
- **验收**：[CI 40404621279](https://github.com/3956ray/MealForward/actions/runs/40404621279) 对该源码六个作业全部SUCCESS：311项测试（61钱包客户端、221非PG、16旧core、13旧HTTP）及42组隔离PG17.11检查（18收集、16执行、8真实HTTP+PG）。类型检查、重建逐字节一致通过。三任务独审、整阶段审查及最终修复范围复审全部PASS，无遗留重要发现。修复了函数重载权限漏检、HTTP超时无响应、登录前错误误锁恢复、刷新丢失哈希后无恢复入口、能力日志漏报。
- **浏览器**：最终a527fef本地真实gateway/service＋合成钱包走通“发送→绑定故障→刷新→重新登录→无关哈希拒绝→原哈希恢复→canonical ISSUED”；原UNKNOWN不变，发送始终禁止重试。390px下client/scroll=375/375，无console error/warn。测试服务/标签页已关闭、视口复原。该结果不是用户真实钱包或公网交易验收。
- **线上实况（本轮收尾只读复核）**：Supabase `ketfrukrcuosrqynnsay` PG17.11，轮次1、批准2，successor release/operation/event=0/0/0，尚无017执行schema/角色。原六表指纹 `c0dd34d6df6ad76a43f79bc435cd0b4f` 前后相同（含review/slot，口径不同于旧四表01556b指纹）。Collector `srv-dbfflq5g1s2s73fl05fg` 仍live `6f4710c` / `dep-dbfnnc59el5s73fumd50`；Claim/SIWE `srv-dbdgstivcj2c73fnqcc0` 仍live `c8723c2` / `dep-dbdto63rjlhs738br1sg`。本轮未迁移、授权登录角色、改环境、部署、新建正式轮次、预留真实successor或交易。
- **迁移与复现**：逻辑017路径 `t1-intents/supabase/migrations/20261026201810_t1f_controlled_successor_execution.sql`；SHA256 `9c9f5abf9980e4164d6e526f6824788e150cfb51b668615c4a8ade7875092100`。固定源码的[验证记录](https://github.com/3956ray/MealForward/blob/codex/mealforward-t1f-phase6-release-review-20261026/docs/t1f-phase7-verification.md)与[具体激活包/回退步骤](https://github.com/3956ray/MealForward/blob/codex/mealforward-t1f-phase6-release-review-20261026/docs/t1f-phase7-activation-review.md)是下一步入口。

**下一步需要确认具体的线上权限变化**：按激活包部署消费感知collector与默认关闭的Claim源码，应用已审查017，配置只有执行runtime成员资格的专用登录，再启用 `T1F_SUCCESSOR_EXECUTION_ENABLED` 并关闭旧original Issue入口；完成权限/公网门禁后，请本人先测试Issuer登录与读取，再依据新鲜钱包活动报告创建新轮次，让Owner/Donor批准、Issuer本人明确准备并发送一次。未来入口为 `https://mealforward-t1e-claim-laodao.onrender.com/t1f-execution.html`，目前尚未部署，勿把现有页面当作Phase7验收入口。Superpowers SDD把security-sensitive action列为暂停确认点；新增执行能力属于该点，源码开发的自主授权未被当作真实执行授权。

已通过的 `79e1b5e5-ba34-4387-805b-e2eb7d00300d` 双签收集测试保持PASS，但批准已过期不可复用；不要求重复已完成的历史验收。域名风险不再作为阻塞，不向MetaMask外部提交材料。回退只关闭执行入口/权限，保留全部回执和操作；有预留后仅恢复同一操作，不删除、重置、重新预留或发送。旧CP30与商家结算#17保持原边界。

## 2026-10-27 Phase7 source implementation complete; independent review / exact CI pending

User authorized autonomous next-stage development until human testing. Source candidate0938dfa adds atomic017 consumption, separate execution role/store, existing SIWE-authenticated successor service, default-disabled production source mounting, consumed collector history and explicit one-shot Issuer UI. Original UNKNOWN is preserved; no server broadcast/merchant settlement. Task1 andTask2 full/scoped reviewsPASS; Task3 and whole-phase reviews pending. Exact remoteCI not yet run: do not mark overall acceptancePASS.

Local evidence: Task1 freshPG17.11 16groupsPASS (main independently reran), Task2 actualHTTP+freshPG8groupsPASS; latest214nonPG and61WalletV2 tests/typecheck/deterministicbuildPASS. Main final-source browser synthetic rejection/reload recovery and390px layoutPASS, noerrors; earlier samecontroller success/bind-retry flowPASS. These are synthetic fixtures, not realwallet/publicIssue acceptance.

Read-only hosted check2026-10-27 04:56+08: PG17.11, rounds1/approvals2, successor release/operation/event0/0/0; noPhase7schema orroles. Live collector remains6f4710c; no017application, executioncredentials/flags, freshround, realreservation ortransaction. Passed79e1b5e5formal dualsign remains historical andexpired. Activation package andverification draft: docs/t1f-phase7-activation-review.md, docs/t1f-phase7-verification.md. Next: finish independentreviews/CI and concreteactivation review before realtesting.

## 2026-10-27 Phase7受控恢复执行源码阶段开工

用户批准下一阶段开发到本人测试。设计/计划已形成并经独立可实现性审查：使用016不可变验证回执，新增独立执行权限、一次性消费与预留、Issuer身份后的prepare/bind/reconcile及钱包演练。保留原UNKNOWN、历史批准和NO自动广播。已过期的79e1b5e5轮次不可复用；域名分类不再阻塞。

逻辑017由Supabase CLI生成，路径`t1-intents/supabase/migrations/20261026201810_t1f_controlled_successor_execution.sql`，仅源码未应用。Task1实施中，尚无Phase7通过证据。设计/计划在`docs/superpowers/`下2026-10-27-phase7-controlled-successor文件。

启动只读核对源HEAD8e56805，Render仍6f4710c/dep-dbfnnc59el5s73fumd50 live；实库轮次1、批准2、successor操作0。真实017迁移、执行权限、生产SIWE挂载和钱包交易在完整激活包审查后另行处理。不接触旧CP30或开放商家结算。

## 2026-10-27 04:07 正式Recovery双钱包测试通过：用户回报＋实库2/2核验 · NO RELEASE

用户回传Owner已记录与Donor最终COLLECTED_NO_RELEASE页面，均为构建wallet-v2-517b10f150aa4b8939162ef6939d22369a25c529c2159432c78b8f6a84aafcb2。Agent只读实库独立确认同一轮次`79e1b5e5-ba34-4387-805b-e2eb7d00300d`、同一摘要`0x83c97ca5e3cb5ffebc934406773ef4246159a7e1117f059ad470515f8473ba9c`的两个固定角色均已由服务验证记录：Owner于04:06:26、Donor于04:06:55（UTC+8），均早于04:08:05截止。审计事件共3条（轮次＋两角色）。

本次可记录为正式Recovery收集流程**真人测试PASS、持久记录2/2核验PASS**，不同于此前只读检查或Phase5练习签名。真人钱包动作由用户完成并回报，Agent没有直接观看扩展签名，也未读取/公开原始签名。无需重复此次已通过测试。

收尾只读原Claim/Fund/Consent/Event指纹仍`01556b358764d9c262f96c90f75cafcc`，successor release/operation/event仍0/0/0。原ISSUE_UNKNOWN、015 HUMAN_REVIEW_HOLD和NO RELEASE不变；没有发券或链交易。此次只有只读核验与文档更新，无代码、部署、迁移或数据库写入；应用仍沿用6f4710c及既有CI/部署证据，不称本轮重跑。

轮次在04:08:05后应显示EXPIRED，历史双签记录及本次测试结果仍保留；不能把过期批准用于未来发券。下一工程阶段是审查并设计从收集证明到受控恢复执行的协议：现有collector只持久化指纹，而未挂载的successor ledger要求原始双签且015拒绝reserve。不得绕开这些检查或把2/2当作自动授权发券。未来执行若需要有效批准，应由完整协议重新获得新鲜授权；不要现在为了延长本次通过状态自动新建轮次。域名不再作为项目阻塞条件，用户暂不提交外部复核的决定保持。

## 2026-10-27 04:03 正式批准轮次已创建，等待本人双签 · NO RELEASE

用户刚报告Issuer `0x9747d93d9f8c2e1202b4d922a4916fcf634aa2b3`“没有任何活动”；本轮接收观察时间2026-10-27 04:02:41 UTC+8，按新鲜用户报告记录，不是Agent观察钱包或全网无交易证明。在此前明确授权的测试流程中运行现有operator，其链上与原始记录检查通过并返回COLLECTING。未代操作钱包。

- 轮次：`79e1b5e5-ba34-4387-805b-e2eb7d00300d`。
- 摘要：`0x83c97ca5e3cb5ffebc934406773ef4246159a7e1117f059ad470515f8473ba9c`。
- 截止：**2026-10-27 04:08:05 UTC+8**（epoch1793045285）。过期后不得重用或自动续轮。
- 创建后只读实库：rounds1、approvals0；successor release/operation/event仍0/0/0。正式真人签名尚待测试，不标PASS。
- 本轮核对Render dep-dbfnnc59el5s73fumd50仍live，应用6f4710c，入口与构建ID沿用上节已验证版本；本轮无应用改动或部署。

本人操作：打开 https://mealforward-t1f-approval-laodao.onrender.com/ 并刷新服务状态；选MetaMask，先Owner后Donor，在同一有效轮次分别“检查当前 MetaMask”→“明确签署当前轮次”。目标两角色已记录、COLLECTED_NO_RELEASE。若超时先刷新读回；若过期停止，下一轮仍需要新鲜Issuer报告，不能沿用此次时间。原UNKNOWN与015 HOLD保留，不发券、不广播交易。

## 2026-10-27 正式批准能力已上线，等待本人新鲜Issuer观察与双签测试

用户明确要求“继续开发，域名风险……不需要管”，已覆盖此前域名风险必须先解除的项目门槛。本轮不再扫描或催促域名复核，也未提交此前被拒绝的外部复核；不宣称官方分类已解除。生产bootstrap已启用既有明确签署能力，controller默认仍关闭，账户/网络10143/摘要/有效期/提供方及实际请求前检查全部保留。无后台或迁移变更，无自动签名、创建轮次或发券。

- **源码/独审**：应用`6f4710c86cff1db806f71c4a0cc616dab70ea042`，同一源码分支和[Draft PR47](https://github.com/3956ray/MealForward/pull/47)。新默认bootstrap回归观察RED→GREEN；有效合成轮次加载/检查不自动签名，明确点击仅一次签名/提交，NO_ROUND禁签。独立最终审查无重要发现；生成资产核对仅启用标志/构建ID改变。
- **验证**：[CI40356359749](https://github.com/3956ray/MealForward/actions/runs/40356359749)对该应用提交四作业success：273项测试（60客户端+184非PG+16core+13HTTP）、18组隔离PG检查、typecheck和六资产可重复构建PASS。本轮客户端交互新增证据为JSDOM合成测试；没有宣称真实扩展签名或公网浏览器验收。
- **部署**：Render`srv-dbfflq5g1s2s73fl05fg`，`dep-dbfnnc59el5s73fumd50`，实际应用提交6f4710c，2026-10-27 00:12:21 UTC+8 live。原URL https://mealforward-t1f-approval-laodao.onrender.com/ ，autoDeploy仍off，构建命令、环境和权限未改。旧服务未操作。
- **公网**：`node t1f-wallet-v2-live-smoke.mjs`33项HTTPS检查PASS、NO_ROUND/noRelease=true、六资产与源码一致、真实签名/链交易/持久业务写请求均0。HTML SHA256 `3fc4c0704322e4d70a7c55cb05df156610c70e1ed5e5bad4bb2d402b9fd2cfe6`；bootstrap `16e1ae7fb14f4557da90d898b5e47ab2c97f07311600992c87c18c41135dad77`。构建ID `wallet-v2-517b10f150aa4b8939162ef6939d22369a25c529c2159432c78b8f6a84aafcb2`。
- **部署后实库**：原Claim/Fund/Consent/Event指纹仍`01556b358764d9c262f96c90f75cafcc`；successor release/operation/event=0/0/0，approval_rounds/role_approvals=0/0。原ISSUE_UNKNOWN、015 HUMAN_REVIEW_HOLD、NO RELEASE及商家结算#17限制保持。

**下一步需本人参与**：无需重复已通过的Owner/Donor只读验收。本人在Monad Testnet核对Issuer `0x9747d93d9f8c2e1202b4d922a4916fcf634aa2b3` 当前活动，报告是否有待处理/已发送交易，并表示已准备好测试。只在真实报告≤120秒内调用现有operator；不得给旧报告换时间。工具会重新核对链与原记录，再建立300秒正式轮次；建立结果不确定先读回，不盲重试。此时才让本人按同一摘要先Owner后Donor点击“检查当前 MetaMask”与“明确签署当前轮次”。目标COLLECTED_NO_RELEASE，两角色已记录；这不自动发券。具体步骤及私密配置的不回显调用见`docs/t1f-phase6-approval-runbook.md`。当前正式签名NOT_RUN。

计划`docs/superpowers/plans/2026-10-27-formal-signing-enable.md`。回退仅恢复前一客户端应用75cdd9c或关闭显式签名能力；保留全部业务/批准历史，不重置UNKNOWN。后续交接文档使用[skip ci]，不把文档HEAD当作另跑应用CI。

## 2026-10-27 历史轮次防重放回归完成：CI PASS · NO RELEASE

用户批准继续开发至需要本人测试。独立差距审查确认现有Phase6收集器已实现；本轮补齐先前遗漏的跨轮次nonceDomain、newOpId与签名fingerprint复用回归，仅修改`t1-intents/t1f-approval-phase6.ci.mjs`。每例使用有效新轮次输入、要求准确的23505唯一约束错误，并逐字比较全部轮次/批准/事件快照不变。

全新本机隔离PostgreSQL17.11执行精确009–016迁移，18组检查PASS；旧数据快照不变、successor release/operation/event为0/0/0。另用三个独立临时库分别移除对应唯一约束，新测试均因缺少预期拒绝而失败，证明能捕获防重放约束退化。临时数据库均已停止并清理，未使用云数据库或真实签名。独立只读复查无重要发现。提交`374d2e2e1c7653a11422158256f8ed964f3d66bc`的[CI run40354717215](https://github.com/3956ray/MealForward/actions/runs/40354717215)四作业全部success：272项测试（59客户端+184非PG+16core+13HTTP）和18组隔离PG检查PASS，typecheck与六资产重建diff通过。源码保留既有Draft PR #47。后续纯文档提交使用[skip ci]，不冒称另跑应用CI。

启动时核对源HEAD0ceca5e，推送后确认远端为374d2e2；再次只读核对Render仍为75cdd9c/dep-dbflt5gu01pc73bodam0；实库原业务指纹01556b358764d9c262f96c90f75cafcc，successor三表0/0/0。本轮无应用改动、部署、云迁移或持久业务写入。域名扫描重查连接超时，不能视为风险解除，也不能当作钱包无响应根因。用户暂不提交官方复核的决定保持。

下一实际人类阶段是正式Recovery双钱包签名，不是重复已通过的Owner/Donor读取。其前置仍为域名/签名暂停解除、审查后显式启用签名、本人提供新鲜Issuer活动观察、建立同一有效轮次。当前不具备这些条件，不创建轮次或要求忽略警告。还须明确：successor ledger未挂载且015 HUMAN_REVIEW_HOLD仍拒绝reserve；Phase6仅保存签名指纹，不能直接满足ledger所需原始双签。即使未来批准2/2，也不能自动进入发券；真实恢复需要另行设计审查的执行协议。原UNKNOWN、NO RELEASE及商家结算#17限制保持。

## 2026-10-26 23:37:50 Wallet V2 双钱包只读验收：USER-REPORTED 2/2 PASS · NO RELEASE

用户随后回传Donor完整页面：账户 `0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952`、角色Donor、Monad Testnet10143、观察时间2026/10/26 23:37:50；“已读取当前钱包”“服务已响应”，诊断 `phase=ready/ready/NO_ROUND elapsed=404s code=NONE`。构建ID `wallet-v2-d1beddb91a74549b3cb3a2ce2e31c34a7c6c8d506be970c5d463da7fb0acbd98` 与部署版本相同。elapsed是页面运行耗时，不是错误或本次连接耗时。

结合23:31:22的Owner回报，Wallet V2的两个固定账户/角色/10143网络只读检查记录为 **USER-REPORTED 2/2 PASS**。这是用户提供的真实扩展页面结果，不是Agent直接观察或代操作，也不证明未授权钱包重新连接权限流程。无需重复本轮Owner/Donor读取测试；下文“Donor待测/真实只读NOT_RUN”为历史状态，由本节覆盖。

此处2/2专指钱包只读验收，不是页面批准记录2/2，也不同于Phase5历史练习签名2/2。页面仍NO_ROUND、两角色批准未记录、NO RELEASE，正式Recovery双签NOT_RUN。生产签名开关仍关闭，原UNKNOWN未解决、未发券；商家结算#17限制及用户暂不提交域名官方复核的决定保持。不能依据本次通过自动创建轮次、打开签名或重试发券。

下一阶段的依赖是正式Recovery签名的既有运行门槛：域名风险/签名暂停尚无解除证据，须在该门槛解决后经审查启用生产签名并准备同一有效轮次；当前没有需要用户重复执行的钱包检查。若继续工程工作，可在合成环境推进，不把本次只读验收当作实链授权。

本轮只读确认Render `dep-dbflt5gu01pc73bodam0` 仍live，应用commit `75cdd9ce913b442a67a4674fc5e109d504c08d28`。仅文档更新，无应用/部署/数据库/钱包操作；未重跑CI、公网或实库检查，沿用既有记录并明确区分本次用户证据。

## 2026-10-26 23:31:22 Owner 新版真人只读检查：USER-REPORTED PASS，Donor 待测

用户回传Wallet V2页面全文：当前账户 `0xc4f8a468f10d5f98dcff3282516125e97f26433b`、角色Owner、Monad Testnet10143、观察时间2026/10/26 23:31:22，页面“已读取当前钱包”“服务已响应”。诊断为 `phase=ready/ready/NO_ROUND elapsed=15s code=NONE`，build ID `wallet-v2-d1beddb91a74549b3cb3a2ce2e31c34a7c6c8d506be970c5d463da7fb0acbd98` 与已部署版本一致。

据此将Owner新版真实扩展只读检查记录为 **USER-REPORTED PASS**；这是用户提供的页面证据，不是Agent直接操作或观察扩展的证据，也不证明重新申请连接权限的流程。本轮Donor仍待用户测试，不能把Owner结果推广为双钱包通过。NO_ROUND、Owner/Donor批准未记录、NO RELEASE是当前预期状态，连接/读取不等于正式签名批准。

本轮只读复核Render部署 `dep-dbflt5gu01pc73bodam0` 仍live，应用commit `75cdd9ce913b442a67a4674fc5e109d504c08d28`。仅更新交接/验收文档，没有应用改动、部署、数据库或钱包操作；沿用此前CI/公网/实库证据，不冒称本轮重跑。下文“真人MetaMask全部NOT_RUN”为历史状态，现由本节Owner用户回报覆盖；正式签名、创建轮次、发券及域名复核决定均不变。

下一步：用户在MetaMask切换至已授权Donor `0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952`，回同页点击“检查当前 MetaMask”，回传角色/网络/观察时间和诊断；无需点击正式签名。若未授权或警告，回报提示即可。

## 2026-10-26 Wallet V2 已上线；独立验收完成，等待真人只读钱包测试

用户已确认方案A具体设计并授权自主推进到真人测试。本轮完成全新客户端，使用固定版本 Wagmi Core/viem；旧前端未被复制为实现模板。钱包、服务、轮次、批准记录分开显示；按钮先绑定再异步加载，后台或校验故障不锁钱包检查；提供方显式选择，当前首账户/实际网络核对、观察时间、阶段等待提示及源码构建指纹可见。正式生产签名仍保持关闭，NO RELEASE。

- **源码与审查**：应用提交 `75cdd9ce913b442a67a4674fc5e109d504c08d28`；源码分支 `codex/mealforward-t1f-phase6-release-review-20261026`，既有 [Draft PR #47](https://github.com/3956ray/MealForward/pull/47)。三个任务各自独审及最终全量/修复范围复查已通过，未留未解决发现。已修复提供方竞态、会话取消隔离、迟到API结果覆盖、提交不确定读回时序，以及适配器延迟后仍弹出过期/旧轮次签名框的问题。最终真实controller+adapter合成回归：失效路径0弹窗/0提交，有效路径1/1；不是用户真实签名证据。
- **确切 CI**：[run40336371458](https://github.com/3956ray/MealForward/actions/runs/40336371458) 对上述提交四作业全部success；日志确认272项测试（59客户端+184非PG+16旧core+13旧HTTP）及15组隔离PG17检查PASS。固定依赖、typecheck、六资源重建逐字节diff均PASS。后续交接文档提交使用[skip ci]，不冒称文档HEAD另跑应用CI。
- **实际部署**：Render `srv-dbfflq5g1s2s73fl05fg` / `dep-dbflt5gu01pc73bodam0`，2026-10-26T14:07:56.371206Z live，实际commit为75cdd9c；autoDeploy仍off，运行构建/环境/权限未改。入口 https://mealforward-t1f-approval-laodao.onrender.com/ 已切到Wallet V2；`/wallet-v2.html`同内容；`/t1f-approval.html`及旧资产保留回退。旧RoleProof/Claim服务没有操作。
- **公网**：新脚本 `node t1f-wallet-v2-live-smoke.mjs` 33项真实HTTPS检查 `T1F_WALLET_V2_PUBLIC_NO_ROUND_NEGATIVE_PASS`，六资产与源码一致，NO_ROUND/noRelease=true，realSignatures/onchainTransactions/durableWritesRequested均0。HTML SHA256 `e4b473da3ab0cb07d091804d81f1310680903811b29e3696f406f4510e58b572`，bootstrap `301c93a874ae524c7dc4e20e8c5814c45fab7bef680ec5328da872b2a1bc73a0`。
- **浏览器边界**：本机真实HTTP handler+实际构建bootstrap+合成provider验收Owner/Donor10143、错误链/账户、未授权、挂起API时钱包可用、NO_ROUND禁签；最终390px无横向溢出（client/scroll均375）、观察时间切账户后失效、控制台无error/warn。临时fixture已停止、视口已复原。公网IAB导航超时，未标公网浏览器PASS；真人MetaMask新版验收仍NOT_RUN，不能用上述合成结果替代。
- **实库**：部署后只读原Claim/Fund/Consent/Event指纹仍 `01556b358764d9c262f96c90f75cafcc`，successor release/operation/event=0/0/0；没有新迁移、正式轮次、签名、交易或持久写入。原UNKNOWN及商家结算#17限制不变。
- **识别新版**：页面四区域＋观察时间；安全诊断构建ID为 `wallet-v2-d1beddb91a74549b3cb3a2ce2e31c34a7c6c8d506be970c5d463da7fb0acbd98`。该ID由客户端源码/模板/构建配置/依赖锁计算，不随纯文档提交改变。
- **下一步仅需本人测试**：在同一公开页选择MetaMask提供方，分别在扩展中选择已授权Owner/Donor及Monad10143，点击“检查当前 MetaMask”，回报实际角色/网络/提示和观察时间。NO_ROUND与禁签是预期。若未授权或有风险警告，回报页面状态即可，不要求重复越过警告。详细步骤见源码分支 `docs/wallet-v2-verification.md`。正式签名/创建轮次继续暂停；用户“暂不提交MetaMask官方复核”决定保持，未向第三方发消息。

工程裁定：为满足已批准的可取消请求设计，API read/submit增加可选AbortSignal，原无参数调用保持兼容；若撤回该选择，代价为下游接口/测试返工，无后台变更。Git推送对象成功后本机OAuth缺workflow权限，使用已授权GitHub连接按旧HEAD lease做非强制快进至同一75cdd9c；未重写历史或扩大权限。

## 2026-10-26 Wallet V2设计已确认，授权自主实施到真人测试门槛

用户明确回答“确认设计，自主推进到需要我测试”。此前待设计确认状态已结束；方案A及具体设计均获批准，实施计划、编码、独立审查与必要的同服务部署可自主推进，不再次请求相同计划授权。执行计划：`docs/superpowers/plans/2026-10-26-wallet-client-v2.md`，3任务串行实现/独立审查：adapter+API+validation、bootstrap+controller+UI、static+CI+live验证。工作区继续复用现有Phase6隔离checkout，不触碰旧CP30。

本节为开工记录，尚无新版实现/CI/部署验收。实际运行基线仍8500627，NO RELEASE；不得把开发授权视为正式钱包签名或发券授权，暂不提交MetaMask复核决定保持。

## 2026-10-26 方案A已选定；对话改名，详细设计完成独立检查

用户明确选择A路径继续开发，并要求rename；当前对话已通过应用工具改名为“MealForward · 钱包客户端重建 A”（thread01a1780c-b63f-7542-991f-38ca7f6b05a2）。A范围是全新客户端＋成熟钱包库，保留现有后台接口及数据，不复制旧Phase6前端；下文“范围待选择”已成为历史记录。

已完成具体设计 [Wallet V2 design](https://github.com/3956ray/MealForward/blob/codex/mealforward-t1f-phase6-release-review-20261026/docs/superpowers/specs/2026-10-26-wallet-client-v2-design.md)：无异步依赖的启动控制、Wagmi Core/viem与EIP6963发现、已有授权只读检查、四种独立状态、可见等待与防迟到结果、同源session复用、严格manifest及签名前后核对、提交不确定时先读回、固定资产路径与灰度回退。已从后台协议抽出准确15字段及公开pin。独立fresh builder agent wallet_v2_builder_check只读审查返回“nothing important left”。没有将设计检查当作实现或测试PASS。

依用户指定的Superpowers brainstorming，具体设计文档需本人确认后进入writing-plans与实现。本轮已选定A，尚待详细设计确认；下一步是在原先授权的agent方式下完成实现计划、开发和独立验收，直到需要真人测试。仅文档改动，无依赖安装/产品源码/部署/迁移/实库或钱包操作。运行版本仍8500627/dep-dbfiinuc6qcc739rqdr0（沿用上次核验，本轮未重新验活）；NO RELEASE及暂不提交MetaMask复核决定保持。

## 2026-10-26 全新客户端调研：复现应用启动缺陷，替换范围待选择

用户报告正确MetaMask/Monad Testnet下Network无反应，明确授权新agent，并提出重写Phase6或采用GitHub成熟实现。本轮启动3个独立agent：wallet_v2_diagnosis、wallet_v2_reuse_research、wallet_v2_clean_design。独立设计agent只读HANDOFF/AGENTS及需求，没有读取旧Phase6实现；诊断与设计输入分开。

诊断agent以Node vm执行实际页面模块，隔离模拟签名依赖导入不返回/失败，复现连接按钮disabled且零事件绑定；模拟启动session请求不返回，复现global busy锁住连接按钮。无真实浏览器、钱包、网络或数据库参与。这证明应用存在可造成无反应的路径，不证明用户那一次的准确根因。旧单元测试跳过DOM bootstrap、公网smoke不执行JS，故此前PASS不能覆盖此缺口；已上线的反馈修复也不等于所有无反应问题已解决。连接RPC经过扩展通道，网页HTTP Network空白本身不说明点击是否执行。不要再用MetaMask风险警告解释这个应用症状。

已核对官方GitHub/docs，推荐A：全新TypeScript客户端，复用Wagmi Core/injected EIP6963/viem，保留既有同源后台契约和数据；不复制旧Phase6前端。B为前后端另起实现、旧数据只读保留。已呈交两方案并询问选择，尚未收到回答；按Superpowers brainstorming后续需选定方案、设计文档/独立builder检查及设计确认，再writing-plans与实现/独立验收。调研记录：[wallet replacement discovery](https://github.com/3956ray/MealForward/blob/codex/mealforward-t1f-phase6-release-review-20261026/docs/superpowers/2026-10-26-wallet-replacement-discovery.md)。它不是已批准设计，也不是已交付的新客户端。

本轮仅调查和文档，没有安装依赖、修改产品代码、删旧Phase6、部署、实库写入或钱包操作。正式签名暂停、NO RELEASE、用户暂不提交官方复核均保持；这不阻止新客户端隔离设计/开发。运行版本仍8500627，未冒称本轮已跑新版CI或真人验收。

## 2026-10-26 整体可用性复核：测试网局部可用，业务闭环未完成

用户要求解释全项目进度与卡点，本轮仅作只读复核。Render最新部署确认：Phase6为8500627/dep-dbfiinuc6qcc739rqdr0 live，RoleProof为c1b99b5/dep-dbfbvi4s728c73erotl0 live，Claim为c8723c2/dep-dbdto63rjlhs738br1sg live。再次实际执行Phase6公网31检查PASS，四资产匹配，NO_ROUND/NO RELEASE、零签名/交易/持久写请求。实库FUNDED=1；原Claim仍ISSUE_UNKNOWN/revision2/nonce0/deadline1792765625，hash/receipt为空；恢复release/operation均0。

新鲜只读链检查在Monad10143区块74358457（0x34bced6fa6e63fa4983f223164fd7fc0f8129e307ffd2a5174385aecfb48bfe5）显示原op未观察到、Unit available未issued、Issuer latest/pending nonce均0；不是全网/钱包不存在未知请求的证明，不授权重发。GitHub #17仍OPEN：原settle缺少链上强制180秒等待，商家结算继续关闭。

总体判断：已完成测试网资助、领取同意、身份/练习签名及正式批准收集基础设施；未完成首张餐券可确认发放、正式Recovery双签、从批准到真实恢复发券的上线验收及商家核销结算全链路。Phase5/6属于T1-F异常恢复子流程，不代表整个产品接近交付的百分比。当前公开页是专项测试/审批入口，不能作为可供公众真实经营的完整产品。钱包UI反馈已修复且有一次真实Owner连接成功；Donor及新版反馈的人类验收未完成。域名BLOCK原因仍未确定，用户“暂不提交官方复核”决定保持；本轮未重复请求、未向第三方发消息，也未重新扫描或宣称解除。后续离线开发/隔离测试可继续，与正式钱包操作暂停分开。

## 2026-10-26 用户决定：暂不提交 MetaMask 官方复核

用户明确回答“暂不提交”。复核材料继续保留为未发送草稿，不向MetaMask或其他第三方创建issue、发消息或自动提交，也不再次催促同一授权。此前“尚待回答”已被本决定覆盖。正式签名/新轮次继续暂停，NO RELEASE；没有解除域名风险分类的证据。本轮仅更新交接与草稿状态，没有应用、部署、钱包或数据库操作；应用验证仍属于下文8500627及其CI/公网记录，不宣称新验收。

## 2026-10-26 18:21（UTC+8）Owner 真实连接确认；角色旁反馈修复已上线

用户将问题页置前台后，Agent只读Chrome确认：页面显示“已连接 OWNER”、固定Owner地址及Monad Testnet 10143；MetaMask网站连接栏为Account1、Monad Testnet并有“断开连接”。本次Owner真实连接成功有直接证据；此前所有尝试不能因此概括成功，Donor真实连接本轮未验收。未点击真实连接/钱包/签名按钮。NO_ROUND时正式签名禁用，“尚未记录”指签名批准，不是连接状态。

按superpowers调试/TDD继续修复可见性：Owner/Donor各自按钮旁显示连接结果；成功按钮明确“已连接 · 重新核对”；签名批准加标签，禁用签名旁显示原因。独立审查发现钱包事件后失败会丢失角色，已加回归并仅保留错误所属角色，不恢复连接。4新增测试分别观察RED再转绿，页面测试20项。浏览器使用独立本机合成provider，检查Owner/Donor切换、错误网络、NO_ROUND禁签及390px无横向溢出；不代表真实扩展验收。钱包权限方法、签名检查与后端协议未改。

- **源码/独审/CI**：应用提交 `8500627b890589e57f46362a805bce3f006892e1`，仍为Phase6源码分支与Draft PR #47；独立agent复查无未解决阻断项。[CI #40306451109](https://github.com/3956ray/MealForward/actions/runs/40306451109) 四作业success，日志确认211项测试（182+16+13）和15组隔离PG17检查PASS。页面20项含4项本次回归；最后事件错误回归先观察断言失败再修复。
- **实际部署**：同一服务 `srv-dbfflq5g1s2s73fl05fg`，部署 `dep-dbfiinuc6qcc739rqdr0` 于2026-10-26T10:21:01.024459Z live，实际commit为上述8500627；autoDeploy仍off，无环境/权限/数据库迁移改动。入口仍 https://mealforward-t1f-approval-laodao.onrender.com 。旧RoleProof/Claim服务本轮没有操作。
- **验证边界**：31项真实HTTPS检查 `T1F_PHASE6_PUBLIC_NO_ROUND_NEGATIVE_PASS`，4资产与源码逐字节一致，NO_ROUND/noRelease=true、realSignatures/onchainTransactions/durableWritesRequested均0。HTML SHA256 `98c8d54296117f0f1c07d416bcb56bed9bc404d1c26ce8667e1d04c0e3085bc1`，JS `b45991a36d14dda4b10736aea61817ce8416ba8b42acc06f67725bd9315d6bdc`。本机独立IAB合成钱包UI验证通过；公网IAB只读导航超时，未将其标成浏览器验收，真实新版反馈尚待人工观察。合成fixture已停止，没有操作真人MetaMask。
- **实库收尾**：部署后只读旧Claim/Fund/Consent/Event指纹仍 `01556b358764d9c262f96c90f75cafcc`，successor release/operation/event仍0/0/0。没有创建正式轮次或持久写入。
- **当前门槛**：此前实证MetaMask扫描BLOCK尚无解除证据；本轮补查API超时，不能解释为已解除。复核草稿已更新公开源码/CI证据，仍未发送；用户随后明确选择“暂不提交”，保持草稿未发送。不要请求重复连接、忽略警告或创建正式轮次；待域名复核后安排剩余Donor及新版反馈人工观察。正式Recovery双签NOT_RUN、Phase5历史USER-REPORTED 2/2 PASS保留，NO RELEASE。

本轮后续文档提交使用[skip ci]，不把文档HEAD冒称另跑应用CI。

## 2026-10-26 正确账户仍无可见反应：撤回泛化根因，等待对应页面现场

**用户最新纠正优先于下文16:00结论**：用户明确说明“我是在正确的钱包下点击都没有反应的”，并进一步确认“点击后文字和按钮都没有变化”。此前观察到的Donor→Owner不匹配只证明那一次请求返回了不匹配，不能解释全部尝试，不能将本问题结案为用户选错账户。正确账户下的实际失败原因仍未确定，真人连接及正式签名均不得标记PASS。

本轮重新只读核对部署仍 `dep-dbfgcng473hc73d399g0` / `953fea650834aa475520819f0eec5763df54fc24`，工作区无应用变更。尝试读取已有Phase6标签失败；原生Chrome可读取前台，但当前前台不是对应测试页，且用户在操作浏览器，故停止切换/干预，只请求用户把出问题的Phase6页置前台、保留原状，不需要再次连接或越过警告。

独立只读agent确认一个界面观察缺口：连接完成后按钮文案不变，角色旁“尚未记录”仅指签名批准；真实连接结果在Owner/Donor区块上方的wallet-status，可能在按钮所在视口之外。现有checking文案也不区分等待权限/读账户/读网络。这些是候选诊断方向，不证明当前症状由它们引起。下一步先核对页面版本、按钮disabled状态、当前提示与钱包是否仍有待处理请求；需要代码诊断时先写失败测试，再增加就近结果和分阶段状态，不盲改权限/签名逻辑或把accounts[0]改成任意匹配账户。

MetaMask扫描BLOCK是上一节独立实证，尚未解除，也尚未证明它是正确账户无反应的完整原因。域名复核草稿未发送；本轮纠正不构成向第三方发帖的授权。没有新轮次、钱包操作、签名、部署或实库写入；NO RELEASE保持。本轮仅修正文档，不宣称新的应用测试/公网验收通过。

## 2026-10-26 16:00（UTC+8）真人复测定位账户不匹配；域名扫描BLOCK，暂停正式签名

**覆盖下文继续连接/准备正式轮次的操作建议。** 用户回传新页仍“没有任何连接”，并说明已亲自点击MetaMask风险警告的继续操作。Agent只读观察实际Chrome页面：最初页面为“正在连接OWNER”，MetaMask停在“继续操作，风险自负”的钓鱼/清空钱包警告。随后用户本人继续后，页面明确返回 **账户不匹配**，读取账户为固定Donor `0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952`，而请求角色为Owner。MetaMask网站连接栏显示Account2、Monad Testnet与“断开连接”。因此已观察到网站连接及账户读取返回，不能继续描述为无响应；尚未通过Owner角色核对，也不能把连接认作签名批准。资产列表的Sepolia筛选不代表该网站当前链。

- **风险检测实证**：MetaMask官方 `dapp-scanning.api.cx.metamask.io/v2/scan` 对该完整HTTPS域名返回 `{hostname:"mealforward-t1f-approval-laodao.onrender.com",recommendedAction:"BLOCK"}`。同次读取公开 `MetaMask/eth-phishing-detect/main/src/config.json`，blocklist/allowlist/fuzzylist没有该精确域名、onrender.com父域或含mealforward的条目。仅说明该静态名单未命中，不证明误报，不说明其他检测规则。未修改/关闭MetaMask安全设置，未代点“仍然连接”，未换域名规避检测。
- **源码与公网复核**：独立只读agent核查953fea6连接只请求eth_accounts权限，typed-data签名仍需另一次明确点击、有效COLLECTING轮次、固定角色/链/摘要及前后校验；没有交易方法。当前部署仍 `dep-dbfgcng473hc73d399g0` / `953fea650834aa475520819f0eec5763df54fc24`。本轮再次执行31项真实HTTPS smoke全部PASS，四资产逐字节匹配，NO_ROUND/noRelease=true、零签名/链交易/持久写请求。上述事实可支持厂商复核，不能证明域名误报或整个系统绝对安全。
- **实库只读复查**：旧业务整体指纹仍 `01556b358764d9c262f96c90f75cafcc`；successor release/operation/event仍0/0/0。无运行代码、部署、配置、权限或数据库写入；没有创建正式轮次。应用CI仍属上一节953fea6的207测试+15PG，本轮只有文档更新。
- **已准备但未发送的复核材料**：[MetaMask域名复核草稿](https://github.com/3956ray/MealForward/blob/codex/mealforward-t1f-phase6-release-review-20261026/docs/t1f-phase6-domain-review-request.md)。目标为MetaMask/eth-phishing-detect官方blocklist-removal issue，包含公开域名、官方扫描结果、固定源码及CI证据，不含钱包截图/活动、签名或秘密。精确域名issue搜索0条；提交前应再查重。需用户明确授权以其GitHub身份向第三方公开提交后才能发送，不因项目开发授权擅自联系外部维护者。

**当前门槛**：先处理域名风险分类，正式连接复测/Recovery双签暂缓，不创建300秒轮次、不发券。不能将用户曾自行继续视为今后自动忽略警告的批准。待风险复核后，正确的角色映射仍是Owner=`0xc4f8a468f10d5f98dcff3282516125e97f26433b`、Donor=`0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952`；不能用Donor账户通过Owner按钮。Phase5练习的USER-REPORTED 2/2 PASS保持历史结果，无需重做。正式Recovery真人签名仍NOT_RUN、NO RELEASE。

## 2026-10-26 15:53（UTC+8）Phase6 钱包连接反馈修复上线，等待真人复测

**用户实际验收发现问题**：电脑浏览器MetaMask扩展弹出账户选择，但回到页面没有明显连接结果。该反馈不记为真人连接PASS，也不能由此前HTTP/合成测试推断真人钱包已连通。通过superpowers systematic-debugging、TDD及独立只读agent复核，确认源码缺失连接状态：成功后只设置needsRefresh，页面仍显示固定期望地址和“尚未记录批准”；错误账户/网络也被统一吞为刷新提示。没有证据证明MetaMask授权协议本身失败，故保留与已通过Phase5相同的权限请求流程。

- **修复范围**：`t1-intents/public/t1f-approval.{html,mjs}` 与页面测试。独立显示“当前钱包连接”的实际账户、角色、网络；错误账户/网络、拒绝、待处理请求、未安装/断开均给出安全提示。切换账户/网络/断开立即撤销旧连接确认，只显示当前角色；连接状态与持久批准分开。NO_ROUND时解释签名按钮禁用。独立审查发现通用消息会残留旧成功文字，已改为中性提示，事实只从实时连接区域读取。长地址沿用现有窄屏换行样式。
- **应用提交与CI**：连接修复 `536085437cadaf7a781f6bd53860ed4198fde57b`，窄屏修复 **`953fea650834aa475520819f0eec5763df54fc24`**；最终 [CI #40288180862](https://github.com/3956ray/MealForward/actions/runs/40288180862) 四作业全部success，日志确认 **207项测试（178+16+13）及15组真实隔离PG检查PASS**。页面16项测试含7项新增覆盖；前5项先在旧实现观察到预期失败，再修复转绿。初次本地全量非PG测试遗漏 `GITHUB_ACTIONS=true`，3项旧quote fixture按守卫拒绝；补齐既有CI要求后178项全通过，没有修改旧资金校验。语法与diff检查通过。
- **浏览器证据**：真实Chrome无痕窗口运行仅绑定127.0.0.1的合成钱包fixture，直接使用实际页面模块和HTTP处理器；验证Owner成功、账户变化撤销、Donor成功、错误网络提示、NO_ROUND始终禁签；390px设备预览确认完整地址和提示可换行。fixture没有真实钱包、数据库、RPC或签名，已停止进程。实际用户页面只读截图证明旧页的连接反馈缺口；不能据钱包资产筛选显示Sepolia就断言dapp实际网络。新版真人扩展连接仍待用户复测。
- **实际部署**：同一Phase6服务 `srv-dbfflq5g1s2s73fl05fg`，新部署 **`dep-dbfgcng473hc73d399g0`**，2026-10-26T07:51:47.007579Z进入live，实际运行上述953fea6完整SHA；autoDeploy仍off。入口仍 [Phase6正式恢复批准](https://mealforward-t1f-approval-laodao.onrender.com)。仅更新该服务，无环境/凭据/迁移变化，旧RoleProof和Claim部署仍分别c1b99b5/dep-dbfbvi4s728c73erotl0、c8723c2/dep-dbdto63rjlhs738br1sg。
- **真实公网与实库收尾**：实际执行 `t1f-approval-live-smoke.mjs` 返回 `T1F_PHASE6_PUBLIC_NO_ROUND_NEGATIVE_PASS`，31项HTTPS检查通过，四个静态资源与953fea6源码逐字节匹配，状态NO_ROUND、realSignatures/onchainTransactions/durableWritesRequested均0；实库旧Claim/Fund/Consent/Event指纹仍 `01556b358764d9c262f96c90f75cafcc`，successor release/operation/event仍0/0/0。未创建正式轮次、未签名或发送交易；数据库17条迁移及权限保持上一节实况。NO RELEASE不变。

**本人下一步**：刷新原入口，确认出现“当前钱包连接”；在MetaMask选择Monad Testnet（10143），只选择本页对应的固定Owner或Donor账户并确认连接。返回页面应显示“已连接 OWNER/DONOR”及实际地址；两角色逐个测试，不要求同时连接。若失败，回传该区域的完整提示文字即可，不需原始签名、cookie或开发者工具内容。`NO_ROUND · 0/2 · NO RELEASE`和签名按钮禁用仍属预期，“尚未记录”指尚未签署批准。真实连接通过、取得新鲜Issuer活动观察且用户准备好后，才明确创建300秒轮次；不要用之前的空活动回传伪造新观察时间。正式双签及实际Issue门槛保持不变。

此节为 `[skip ci]` 文档提交；应用验证属于953fea6，不冒称后续文档HEAD另跑CI。

## 2026-10-26 15:11（UTC+8）Phase6 已实际启用；公网通过，等待本人测试

**本节覆盖下文“真实环境等待批准”“源码未部署”“数据库仅001–012”的历史状态。** 用户明确回传“批准 并继续下一阶段开发 直到需要我进行测试”，批准了已提供的分步启用方案。现已完成013–016、专用最小权限账号、独立免费Render服务及实际公网验证。Phase5练习仍为USER-REPORTED 2/2 PASS，无需重做；**正式Recovery签名仍NOT_RUN，当前NO_ROUND，始终NO RELEASE**。

- **真实入口**：[Phase6正式恢复批准页面](https://mealforward-t1f-approval-laodao.onrender.com)。Render LaoDao服务 `srv-dbfflq5g1s2s73fl05fg`，部署 `dep-dbfflqtg1s2s73fl07m0`，2026-10-26 07:03:04 UTC进入live；实际应用提交 **`cb974115c3bf5198499394bf75ad455e47bdc2cc`**。Node22、Singapore、free、autoDeploy=off。源码分支 `codex/mealforward-t1f-phase6-release-review-20261026`，仍为 [Draft PR #47](https://github.com/3956ray/MealForward/pull/47)，未整支合并到旧发布分支。后续文档提交不改变此运行版本。
- **实际迁移**：Supabase `ketfrukrcuosrqynnsay` 顺序执行013=`20261026064525`、014=`20261026064614`、015=`20261026064724`、016=`20261026064745`，另专用角色非秘密迁移=`20261026064853`，合计17条。013审查 `bc78fcf5-a76c-4301-b0c3-5fcd37411d30` 为 `MANUAL_REVIEW_ONLY_NO_NEW_ISSUE`，所有may_*为false；014槽位 `e197f0cb-412e-4412-b8d5-9c15059e21e7` 为 `REVIEW_HOLD`，所有successor/receipt/release字段为空、权限false。015保持HOLD，release/operation/event行数 **0/0/0**；016当前round为空，没有创建正式轮次。
- **启用前新鲜链核验**：2026-10-26T06:44:03.510Z，同一canonical block **74312720** / **`0xb04560b3ddfbfce507f4ad411823d203f5320ad2e6ab5b076bfeb5741c50aa4e`**，固定合约/权限/Funding receipt/账目匹配，Issuer latest/pending nonce均0、unit available且未issued、余额7000000。仅只读检查，关闭issuer simulation。本人此前空活动报告仍只是历史人工观察，非所有mempool为空证明；正式轮次必须重新取得120秒内的观察。
- **真实连接修复**：Supabase session pooler忽略启动options里的role，实际专用连接先复现启动拒绝。`732e719` 改为每次取得连接后显式等待固定SET ROLE及5s/2s限制，再查询；交叉审查发现该等待会跨过取消/到期门槛，`cb97411` 在实际写SQL前再次检查取消及deadline。先复现再修复，新增5项回归；不增加运行权限，不用Promise.race伪装取消写入。
- **专用身份与独立实库审查**：login仅可SET到runtime，无管理/建库/建角色/绕过RLS权限；owner/runtime均NOLOGIN。五个受限函数、私有表/列/序列、固定search_path、不可变触发器及旧业务禁止写入均核对通过，security advisors lints=[]。凭据私密生成并仅配置到批准的Supabase/Render；角色迁移不含密码，凭据未显示或进入Git。私有操作员配置在 `/Users/mili/.mealforward-phase6-20261026/runtime.json`（目录0700、文件0600），必须进程内读取，禁止打印内容或把DSN放入命令参数。实际TLS连接验证session_user=专用login、current_user=runtime、NO_ROUND。
- **验证证据**：[CI #40283157818](https://github.com/3956ray/MealForward/actions/runs/40283157818) 在上述实际应用提交四作业全部completed/success：**200项测试（171+16+13）及15组真实隔离PG17行为检查全部PASS**。实际运行 `t1f-approval-live-smoke.mjs` 返回 `T1F_PHASE6_PUBLIC_NO_ROUND_NEGATIVE_PASS`，**31次真实HTTPS检查PASS**，覆盖health、session/state、同源/跨源/请求体/cookie/禁用路由，以及四个静态资源与部署源码逐字节相符。realSignatures=0、onchainTransactions=0、durableWritesRequested=0。它是实际本地执行的公网检查，不冒充GitHub公网CI或真人钱包验收。
- **浏览器验证边界**：桌面浏览器自动化两次打开超时，未取得新服务实际渲染证据；真实页面显示、MetaMask连接及正式双签仍待本人测试。既有隔离预览不替代公网浏览器PASS。网络/HTTP验证已通过，不能据自动化超时判断用户浏览器必然失败。
- **收尾复查**：旧Claim/Fund/Consent/Event整体指纹仍 `01556b358764d9c262f96c90f75cafcc`，原Claim仍ISSUE_UNKNOWN/revision2/nonce0/deadline1792765625/无hash或receipt。RoleProof仍 `dep-dbfbvi4s728c73erotl0` / `c1b99b5ed66831c364ba51d23653854756c6d1f4`；旧Claim仍 `dep-dbdto63rjlhs738br1sg` / `c8723c2f280e4b72ff067e0be08f5bf1c4a15412`。未发券、未发送链交易、未开放结算。下文已记录的非阻断历史唯一约束测试缺口与未来原子释放门槛仍适用。

**现在交给本人的测试：** 在有MetaMask的浏览器打开新入口，等待免费实例唤醒，确认 `NO_ROUND · 0/2 · NO RELEASE`。可分别连接固定Owner `0xc4f8a468f10d5f98dcff3282516125e97f26433b` 和Donor `0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952` 并刷新状态；正式签名按钮此时应禁用。选择Monad Testnet（10143），重新查看Issuer `0x9747d93d9f8c2e1202b4d922a4916fcf634aa2b3` 的活动/待处理队列，并在已准备好连续完成双方签名时回传页面和钱包现状。若有交易回传公开hash即可。不能以旧报告伪造新时间。

**收到新鲜观察及就绪回传后**：操作员依[runbook](https://github.com/3956ray/MealForward/blob/codex/mealforward-t1f-phase6-release-review-20261026/docs/t1f-phase6-approval-runbook.md)重新只读核验并明确创建一轮300秒正式批准，再提供同轮Owner→Donor签名步骤。不得提前让计时耗尽、自动续轮或自动签名。2/2只代表本轮批准收集完成，仍NO RELEASE；真实Issue是未来独立门槛。本节是 `[skip ci]` 文档更新，不宣称文档HEAD另跑过应用CI。

## 2026-10-26 14:37（UTC+8）Issuer 空活动回传已核对；Supabase 兼容性修复通过

**覆盖下文“等待 Issuer 活动核对”状态。** 用户针对 Issuer `0x9747d93d9f8c2e1202b4d922a4916fcf634aa2b3` / Monad Testnet 的活动与待处理队列检查回传：**“没有任何的内容和活动在这个地址里面。”** 记为 `OWNER_REPORTED_NO_TRANSACTIONS_VISIBLE`（本人回传，非 Agent 直接查看钱包、非全部节点 mempool 为空的证明）。当前回传用于恢复前检查；不得将其时间伪装为后续新观察，创建正式300秒轮次时仍须满足120秒新鲜度。

- **新鲜公网只读核验已实际执行**：2026-10-26 06:22:28 UTC，chain10143，同一 canonical block **74308442** / **`0xed598e8b154df9b2f0102fc7f5165582b06e9c0f24b0ac70db83a8bb86684db2`**。`firstVoucherCandidate({simulateIssuer:false})` 和 `inspectExpiredOriginalIssuer` 同块通过；原合约字节码、固定权限、原Funding receipt、原批次、账目均匹配，7 USDC余额/负债、1 available单位。Issuer latest/pending nonce均0，原op未观察到，unit未issued。状态 `T1F_EXPIRED_NO_ISSUE_OBSERVED_NOT_ABSENCE_PROOF`；零RPC写方法、零签名、零交易。仍不能据此宣称交易从未广播。
- **实库兼容性审查发现并修复两项缺口**：Supabase postgres实际非superuser、PG170011、CREATEROLE且createrole_self_grant为空，原016无法SET到新owner；另有无schemaUSAGE的统计视图PUBLIC SELECT，被原启动检查误判。通过真实临时PG17先复现42501和启动拒绝，再分别修复，不改任何平台全局ACL或旧业务权限。
- 016兼容修复 **`de37543`**：仅迁移事务内借用owner SET能力，提交前撤销自身授予关系；保留PG原生ADMIN-only创建者关系，SET/INHERIT=false。运行角色未扩大。运行检查修复 **`cdafe159228435e3f4ecce766733493f19f88f43`**：只忽略无schema访问权的环境PUBLIC表权限，显式表/列授权、ownership、业务表权限和有效schema访问仍拒绝。013–015字节未动。
- **最新 CI [#40280611850](https://github.com/3956ray/MealForward/actions/runs/40280611850)** 在 **cdafe159228435e3f4ecce766733493f19f88f43** 四作业全部completed/success；日志确认189测试（160+16+13）与 **15组真实隔离PG行为检查全部PASS**。新增组覆盖非superuser迁移、临时权限清理、平台环境授权与直接表/列/schema越权拒绝。只读agent交叉复核新谓词与实库ACL，无该修复范围内的未解决阻断项。旧非阻断测试缺口仍见下节，不扩大此结论到实际部署或正式钱包。
- **CI后实库复查**：Claim仍ISSUE_UNKNOWN/revision2/nonce0/deadline1792765625/无hash或receipt；013审查表和016schema均不存在，迁移仍001–012。本轮没有实库写入。RoleProof仍 dep-dbfbvi4s728c73erotl0 / c1b99b5；此前旧Claim运行c8723c2也未被本轮改动。当前PR仍 [Draft #47](https://github.com/3956ray/MealForward/pull/47)，未合并/部署。
- **可审查的下一步方案**：[Phase6实际启用方案](https://github.com/3956ray/MealForward/blob/codex/mealforward-t1f-phase6-release-review-20261026/docs/t1f-phase6-activation-proposal.md)，包含固定项目/服务范围、SQL SHA256、013审查/014 held slot参数化写入模板、015 HOLD/016顺序、专用账号权限、独立免费Render服务配置、每步断言及回退。不得将测试fixture用于实库。凭据私密注入机制若不可用，停在已完成的HOLD阶段并交由本人直接输入，不能把秘密回传到工具日志或使用旧高权限账号。

**当前门槛：真实环境启用的具体确认。** 钱包空活动这项人工核对已完成；该报告本身不是013–016实库迁移/新凭据/新服务的批准。013源码原有要求 `Never apply to live without a separate migration approval and fresh public-chain/MetaMask revalidation`，runbook同样将实际启用单列。现在源码修复、回归、交叉检查与具体方案已备齐，确认范围应为：按方案分步启用013–016、最小权限专用账号与独立Phase6收集服务，始终NO RELEASE，不发券、不签名/广播、不开放settle。实际公网与真人正式Recovery签名仍NOT_RUN。正式签名轮次只在独立服务公网验证后创建。

本节及方案为 `[skip ci]` 文档更新，最新CI证据属于上列cdafe159，不宣称后续文档HEAD另跑过CI。

## 2026-10-26 Phase6 源码交付候选 — 正式批准收集，始终 NO RELEASE

**Phase5 真人练习：USER-REPORTED 2/2 PASS · NO RELEASE，无需重做。正式 Recovery 真人签名仍 NOT_RUN。** 本节优先于下文“开始开发”记录；本轮完成源码和隔离验证，尚未启用真实 Phase6 服务。

- 新分支 `codex/mealforward-t1f-phase6-release-review-20261026`，基于 PR #46 的 `c3a6bf0beecd30d5ac53479f16dfcb38a68b6c03`；数据库实现 `024c702`，服务实现 `3ec8c1b`，最终审查修复 `6a42dc3`。[Draft PR #47](https://github.com/3956ray/MealForward/pull/47) 已创建；已测试 HEAD **`b666d10dfe523c1093722e52f10566d378efef76`** 的 [CI #40270078908](https://github.com/3956ray/MealForward/actions/runs/40270078908) 四作业全部 completed/success（2026-10-26 12:38 UTC+8），云端同样189测试+13组PG通过。后续仅本交接和计划勾选的 `[skip ci]` 文档提交，不能宣称文档HEAD另跑CI。独立工作区 `/Users/mili/Documents/Developer/mealforward-phase6-release`，保留旧 checkout/CP30。
- 新增 `016_t1f_recovery_approval_collection.sql`、`t1f-approval-{store,protocol,service,server,operator}.mjs`、独立 `public/t1f-approval.*`、测试及四作业 workflow。完整操作步骤见 [Phase6 runbook](https://github.com/3956ray/MealForward/blob/codex/mealforward-t1f-phase6-release-review-20261026/docs/t1f-phase6-approval-runbook.md)，设计/计划在 `docs/superpowers/`。
- `mf_t1f_recovery` 保存不可变轮次及双方验证指纹，不保存原始签名。NOLOGIN 的 owner/runtime 角色仅获必要能力；运行账户须独立最小权限，启动检查实际权限与严格 TLS。013–015 文件字节未改，015 仍 HOLD，旧 Fund/Claim/Consent 不写，不产生 release/successor/交易数据。
- Owner/Donor 使用同一正式 `MealForward T1F Recovery` v1 / `SuccessorIssueRelease` 摘要；仅操作员凭新鲜钱包观察创建300秒轮次，不自动换轮。刷新可以读回已存结果，过期显示 EXPIRED；完成状态 `COLLECTED_NO_RELEASE` 仍不能 Issue。
- superpowers 已完成设计、计划、分工实现、RED→GREEN、独立数据库及全分支审查。最终审查两个 Important（到期后缓存2/2、签名前展示不完整）均先复现再修复；无未解决 Critical/Important。完整签名域及15项内容现展示在签名按钮之前。
- **本地最终验证：189项测试全通过**（非PG160、旧core16、旧HTTP13，按不同固定DSN分开运行，无跳过），另 **真实临时 PostgreSQL17.11 的13组行为检查通过**（精确009–016、角色权限、并发/重放/过期/不可变/零释放）。`npm run check`、新模块语法、YAML与diff检查通过。命令/环境由 `.github/workflows/mealforward-t1f-phase6-approval.yml` 完整固定；无锁文件，沿用仓库CI的无脚本 npm install。
- 真浏览器隔离预览完成桌面/390px手机布局、会话刷新、完整内容换行、模拟2/2自动过期检查。预览使用合成批准，无真实钱包/实库/RPC，不能作为真人正式验收。截图保存在本任务 visualizations 目录；临时服务/PG/标签已关闭。
- 非阻断待补：PG套件未专门覆盖“历史轮次 fingerprint/nonceDomain/newOpId 被新轮复用”的三项独立回归，唯一约束已审查。数据库信任受审服务的密码学验证；旧记录检查是快照，不保证跨提交冻结。因当前严格 NO_RELEASE 可接受，未来释放必须另做原子新鲜校验，不能复用此结论直接发券。
- 推送及CI后再次只读复查（12:39 UTC+8）：Supabase `ketfrukrcuosrqynnsay` 仍001–012，security advisors无告警；RoleProof仍 `dep-dbfbvi4s728c73erotl0` / `c1b99b5ed66831c364ba51d23653854756c6d1f4`，无新部署；旧Claim服务仍 `dep-dbdto63rjlhs738br1sg` / `c8723c2f280e4b72ff067e0be08f5bf1c4a15412`。原 Claim `fbab3b22-965d-44e2-b144-d7307b7aa8ea` 仍 ISSUE_UNKNOWN/revision2/nonce0/deadline1792765625/无hash与receipt。无hash不等于未广播；本轮未作全链恢复证明。

**当前需要用户的人工核对：** 打开 MetaMask 的 Monad Testnet，选择 Issuer `0x9747d93d9f8c2e1202b4d922a4916fcf634aa2b3`，查看活动记录及待处理队列，回传与原 Issue 有关的状态；若有交易，回传公开交易hash即可。不要点击加速、取消、重试或重置账户。仅本人的钱包可显示本地待处理/未广播请求，链上查询或数据库无hash不能替代。此步是恢复前检查，尚非正式签名测试；创建300秒正式轮次前仍须重新取得120秒内的新鲜观察。

**下一实际门槛：**按 runbook 审查并逐步启用013→审查记录→014 held slot→015 HOLD→016、专用最小权限账号和独立服务，不能整分支合并到原Render发布。此前先取得新鲜 Issuer 钱包活动观察并复核链上原操作；缺任一项停止。真实迁移/凭据/服务启用、正式双签与实际Issue是不同门槛。此轮未做任何实库写入、正式签名或链交易。失败时仅停用新collector，保留审计，不删除记录或重发UNKNOWN。

## 2026-10-26 Phase5 真人验收通过，进入 Phase6 隔离开发

用户在本聊天明确回传：**“Owner 和 Donor 都已显示练习签名验证成功，页面是 2/2 PASS · NO RELEASE。”** 因此将 Phase5 Owner、Donor 两项真人 MetaMask EIP-712 练习验收记为 **USER-REPORTED PASS**，覆盖下文 PENDING 状态。证据是用户本人回传的页面结果；服务无持久 Session/签名记录，不冒充服务器永久批准，也不要求提交原始签名。Phase4 原双 EIP191 PASS 保留，无需重做。

用户同时授权继续按 superpowers 开发到下一次确需本人测试，并已允许使用 agent。当前开始 Phase6 的独立恢复批准服务、016+ 最小权限规则与隔离测试设计/实现；具体完成状态以后续本文件新增条目为准，此刻不宣称已交付。本轮新查 RoleProof 仍 Live dep-dbfbvi4s728c73erotl0 @ c1b99b5ed66831c364ba51d23653854756c6d1f4，原 Claim 仍 ISSUE_UNKNOWN/revision2/nonce0/deadline1792765625/无 hash。

此用户反馈只完成练习兼容性验收。继续开发不自动批准真实 Supabase 013–016+ 迁移、新运行凭据、正式 Owner/Donor Recovery Release 签名或 Issuer 链上交易；这些到具体可审查、可执行步骤时再交用户确认。旧 Fund/Claim/Consent/Nonce 保持冻结，不重发旧 UNKNOWN、不开放商家结算。


## 2026-10-26 11:40（UTC+8）Phase5 公网核验完成 — 可开始双钱包真人练习，尚非真人 PASS

**本节取代下文“公网超时待验证”“部署进行中”“不要重签”的旧阶段判断，仅适用于 Phase5 无资金练习。** 本轮用户授权继续按 superpowers 排障及创建 agent；已执行 systematic-debugging、verification-before-completion，并由只读 agent 独立复核练习签名源码和操作步骤。真人 Owner/Donor 的新版 Phase5 验收仍为 **PENDING**，Phase4 两次原 EIP191 PASS 保留，不重做。

**11:42（UTC+8）收尾 CI 补记：** 本轮文档提交后的发布 HEAD `e8d24c537e8044e24f2cf41482e385583ef9e222` 七组 workflow 全部 completed/success，包含新的真实公网 [Phase5 #40265313353](https://github.com/3956ray/MealForward/actions/runs/40265313353)、[Phase4 #40265313412](https://github.com/3956ray/MealForward/actions/runs/40265313412)、[签名回归 #40265313491](https://github.com/3956ray/MealForward/actions/runs/40265313491) 和只读链/PG17 #40265313407。规范交接分支文档提交 `c30cb69e422f7395456e02b144cbfcbd239491f6` 的三组 CI 也全部成功，包含 [公网 #40265311001](https://github.com/3956ray/MealForward/actions/runs/40265311001)。本补记为 `[skip ci]` 的纯文档提交，避免记录结果再触发同样检查；不冒充补记 HEAD 另跑了测试。实际部署仍 c1b99b5 / dep-dbfbvi4s728c73erotl0，真人两次 Phase5 仍待用户执行。

### 当前运行与 CI 的准确区分

- **Render 工作区/服务**：LaoDao `tea-db7q3ou7bikc73bp2bt0`，RoleProof `srv-dbdeuft9fdbs73atbvh0`，URL https://mealforward-t1e-role-proof-laodao.onrender.com 。再次查询确认 Live 部署仍是 `dep-dbfbvi4s728c73erotl0`，实际运行 Commit **`c1b99b5ed66831c364ba51d23653854756c6d1f4`**；未重新部署。服务为 free、Singapore、autoDeploy=off、非暂停、maintenance=false，启动命令仍 `cd t1-intents && npm run start:t1e:proof`。
- **发布源码 HEAD**：文档更新前发布分支 `codex/mealforward-t1e-issuer-original-tx-verifier-20261023` 为 **`9824bf09a87c207c6186bee8c9f2f30a093e2318`**。与运行 Commit c1b99b5 比较仅增加一个 workflow 配置提交，将 `.github/workflows/mealforward-t1f-phase5-live-https.yml` 的 EXPECT 改为 true；应用源码一致。因此当前线上**已启用** Phase5 是本次实际观测结果，不再按旧文档 false 假定。该开关/该配置提交在本轮开始前已存在，本轮没有改开关或发布源码。
- **GitHub 重新查询**：9824bf09 上七个 workflow 全部 completed/success。关键独立公网 [Phase5 #40261154801](https://github.com/3956ray/MealForward/actions/runs/40261154801)、[Phase4 #40261154748](https://github.com/3956ray/MealForward/actions/runs/40261154748)、[Owner/Donor 签名回归 #40261154732](https://github.com/3956ray/MealForward/actions/runs/40261154732)。这些是已有 CI 的实时查询，不冒充本轮新运行。此文件文档提交会使分支 HEAD 变化；该文档提交的 CI 在写入时尚未检查，不能自动继承上述 PASS。部署 Commit 不因文档更新自动变化。
- **独立源码审查**：部署 c1b99b5 的 Phase5 module、frontend、public smoke 与 PR #46 源码一致；完整四字段 EIP712Domain、Practice v0、PracticeControl、10143、固定 escrow 皆存在。PR #46 与发布分支其余内容显著分叉，**不可整支合并到 Render**，更不能附带 013–015 SQL 或 successor runtime。

### 超时调查结论及本次新鲜公网证据

- 原先每次 25 秒无响应的故障本轮未持续复现。当前 DNS 正常、无进程代理变量，IPv4 与默认 HTTPS 请求均成功；Phase4/Phase5 status 200，延迟约 0.8–1.4 秒；额外页面/脚本/health GET 200，约 0.4–3.3 秒。未发现需要修复的持续应用错误，因此未盲目重启或改业务代码。
- Render app 日志显示 03:11:13 UTC（北京时间 11:11:13）新进程启动，03:11:16 输出 `T1E_ROLE_PROOF_ONLY_READY,noFinancialWrites=true,noDatabaseConnected=true`，在上一轮超时之后。结合实际 free 实例与 [Render 官方说明](https://render.com/docs/free#spinning-down-on-idle)：空闲 15 分钟可休眠，首次请求唤醒通常约一分钟，**证据支持冷启动超出原 25 秒探测窗口的解释；缺少当时边缘请求追踪，不能把它写成已证明的唯一网络根因**。
- **本轮实际执行**发布源码 `t1-intents/t1f-phase5-live-smoke.mjs` 的 `attestPhase5Live`（EXPECT=true），返回 **`T1F_PHASE5_TYPED_PRACTICE_PUBLIC_NEGATIVE_PASS`**，enabled=true、requests=23、realWalletSignaturesCollected=0、dbWrites=0、onchainTransactions=0、recoveryApproved=false。本地执行时显式 import 调用入口，避免 macOS /tmp 符号链接与 import.meta.url 判定导致“exit0却未执行”的误报。
- 23 次真实 HTTPS 检查已覆盖 Owner 与 Donor 挑战：固定钱包、`MealForward Phase5 Typed Wallet Practice` / version0 / primary PracticeControl、chain10143、原 escrow `0xcf0c8827c8610eeff1ecbd9719e559d805fafe58`、purpose 为 `PRACTICE ONLY - NO RECOVERY RELEASE, NO ISSUE, NO FUNDS`，以及按顺序 name:string / version:string / chainId:uint256 / verifyingContract:address 四个 Domain 字段。
- 同次检查确认错误钱包、未签名 verify、跨站 Origin、伪造钱包 header、恶意 query 被拒绝；六个 release/issue/claim/settle/fund 路由均405；旧 T1E 和 Phase4 兼容；无 Cookie。只产生两条 120 秒内存挑战，无真人签名、数据库或链上动作。
- 额外公开 GET 的 Git blob 指纹：线上 `/t1f-phase5.mjs` = `19de769c30bcfe5ccc4a5980db4582523abcbd51`，`/t1f-phase5.html` = `fffeea47b4ec69b773996151b7c66d3b080dfe25`，与部署源码逐字节相同；无 Set-Cookie，Cache-Control no-store，CSP frame-ancestors none。浏览器自动化打开超时，故本轮不声称完成真实浏览器或真人 MetaMask 验收。
- **以后公网核验操作**：先对同源 `/health` 做有界只读预热，确认200/noDatabase/noFunds后再跑完整 smoke。休眠时让首页完成加载，约等待1分钟，必要时1–2分钟后手动刷新一次；不要为唤醒反复点签名或发券。现有 smoke 首批并发中只有 health 用120秒，其余40秒，未来可另做小范围测试改进；本轮已预热并实际通过，不因这个观察引入新的发布。
- 可重跑命令：在准确发布源码的 `t1-intents` 目录，`EXPECT_PHASE5_TYPED_PRACTICE=true node t1f-phase5-live-smoke.mjs`；只读预热可用 `curl --connect-timeout 10 --max-time 120 https://mealforward-t1e-role-proof-laodao.onrender.com/health`。不要在当前 enabled 服务错误运行 EXPECT=false 检查。

### 实库冻结再核与本轮变更范围

Supabase `ketfrukrcuosrqynnsay` 本轮只读确认：12 条既有迁移，末条 `20261023105932 mealforward_t1f_issuer_issue_deadline_immutable_v1`；013–015 未安装。FUNDED=1、Claim ISSUE_UNKNOWN=1、CLAIM_PREPARED=1、CONSENT_VERIFIED=1、ISSUE_RESERVED=1。原 Claim revision2、issuer nonce0、deadline1792765625、无 issuer_tx_hash；Security Advisors lints=[]。未重新核链上状态，不能仅据无 hash 断言未广播。

本轮只读排障、临时源码核验和更新 HANDOFF；**无运行配置写入、无新部署、无实库写入/迁移、无资金或链上交易**。旧 Claim/Issuer 服务和 Mac CP30 不动。正式 Recovery Release、第二次 Issue、Lock/Report/Settle 继续禁用，未知原操作不重发。接手授权与练习验收不等于真实恢复批准。

### 用户下一步：同一页面完成 Owner + Donor 两次练习

1. 用有 MetaMask 的浏览器打开 **https://mealforward-t1e-role-proof-laodao.onrender.com/t1f-phase5.html**。首次冷启动按上述等待页面就绪，页首应为 `PHASE5 EIP-712 PRACTICE · 0/2 PASS · NO RELEASE`；保留本页，刷新会清空本页计数。
2. 在 MetaMask 选择 **Monad Testnet，Chain ID 10143**。点击 **“选择 Owner 钱包”**，选择原 Owner `0xc4f8a468f10d5f98dcff3282516125e97f26433b`，该卡应显示“钱包和网络正确”。
3. 点击 Owner 卡 **“本人 EIP-712 练习签名”**。本人核对弹窗域是 **MealForward Phase5 Typed Wallet Practice**、version **0**、类型 **PracticeControl**，purpose 是 **PRACTICE ONLY - NO RECOVERY RELEASE, NO ISSUE, NO FUNDS**，再确认签名。挑战有效120秒；超时只在此练习卡重新发起，不碰 Issue 页面。
4. 同页点击 **“选择 Donor 钱包”**，选原 Donor `0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952`；确认10143和“钱包和网络正确”，点击 Donor 卡 **“本人 EIP-712 练习签名”**，核对相同 Practice 域和用途后本人确认。
5. 成功应分别显示 `PASS · OWNER EIP-712 练习签名验证成功`、`PASS · DONOR EIP-712 练习签名验证成功`，页首变为 **`2/2 PASS · NO RELEASE`**。仅回传这些脱敏结果或错误文字；不要回传原始签名、私钥或 Cookie。
6. 若出现真正 `MealForward T1F Recovery` / `SuccessorIssueRelease`、交易/代币授权请求或资金动作，不签并反馈。Phase5 只是无 gas 的练习签名，2/2 PASS 仍不是恢复批准。收到用户结果后再更新本 HANDOFF 的真人验收状态；目前仍 PENDING。


## 2026-10-26 11:10（UTC+8）Codex 接手核验 — 云连接已确认，Phase5 公网仍待验证

**本段为本次接手的最新只读证据，优先于下文旧部署“进行中”描述。** 用户已授权接手项目、使用 obra/superpowers 工作流程，以及连接 GitHub / Vercel / Render / Supabase。本轮只做接手核验与本文件更新，未改服务配置、未启用 Phase5、未迁移实库、未签名或发送链上交易。已读取 superpowers 的 using-superpowers、Codex 工具适配与 verification-before-completion；未来实现按相应技能执行。

- **GitHub**：连接器确认 3956ray/MealForward 可读写，默认分支 main；本文件所在 PR #45 仍 Open Draft，更新前 HEAD `0bf83bcc007307a45161aaf65fa624e385bd2295`。签名修复 PR #46 仍 Open Draft，HEAD `c3a6bf0beecd30d5ac53479f16dfcb38a68b6c03`，应用修复提交仍为 `fbbc5c3f77b2466f5de66cb295d783eb6e35d652`。这次文档提交会改变 PR #45 HEAD，后续须实时重新查询。只检查了 PR 元数据，没有完成新的全量代码审查或合并。
- **CI 重新核实**：通过 GitHub job API 查到 [40259382619](https://github.com/3956ray/MealForward/actions/runs/40259382619) 的 owner-donor-proof、[40259671961](https://github.com/3956ray/MealForward/actions/runs/40259671961) 的 phase5-public 均 completed/success。这是既有运行结果的重新查询，不是本次重跑，也不表示本次文档 HEAD 或当前公网已通过测试。按 commit 列举 workflow 的连接器仅过滤 pull_request 事件，本次返回空，不能据此断言所有 CI 不存在或失败。
- **Render 实况已前进**：RoleProof `srv-dbdeuft9fdbs73atbvh0` 最新部署 `dep-dbfbvi4s728c73erotl0` 为 **live**，Commit `c1b99b5ed66831c364ba51d23653854756c6d1f4`，deploy_ended 事件为 succeeded（北京时间 10:50:36）。下文 `dep-dbfboglg1s2s73f6mh20` 已成功后被替换，当前为 deactivated；其应用 Commit `6d085568d802725f7281439005d0f20c6ffe32ca` 不可冒充当前部署 HEAD。Claim/Issuer 服务 `srv-dbdgstivcj2c73fnqcc0` 仍 Live `dep-dbdto63rjlhs738br1sg` @ `c8723c2f280e4b72ff067e0be08f5bf1c4a15412`。
- **公网未通过本次核验**：对 RoleProof 的 `/v1/t1f/phase5/status` 与 `/v1/t1f/phase4/status` 两次独立 HTTPS GET 各等待 25 秒，均超时、未收到 HTTP 响应；另一网页读取工具也无法访问。故只能确认 Render 控制面 Live，不能声称当前公网健康、Phase5 flag 当前值或两角色 typed challenge 已验收。没有读取环境变量值；启动日志查询因工作区未选择返回错误，未将其当作有效日志证据。不要仅据 Live 邀请用户重新签名。
- **Supabase 本次只读确认**：`mealforward-t1-staging` / `ketfrukrcuosrqynnsay` 为 ACTIVE_HEALTHY；迁移列表恰为原 12 条，最后 `20261023105932 mealforward_t1f_issuer_issue_deadline_immutable_v1`，013–015 未安装。聚合查询确认 FUNDED=1、Claim ISSUE_UNKNOWN=1、CLAIM_PREPARED=1、CONSENT_VERIFIED=1、ISSUE_RESERVED=1。原 Claim revision=2、Issuer nonce=0、deadline=1792765625、无 issuer_tx_hash；Security Advisors lints=[]。本次没有链上 RPC 复核，因此数据库无 hash 不能解释为链上一定未广播。
- **Vercel**：已能列出同团队的 mealforward、mealforward-experience-sandbox、mealforward-real-testnet-pilot 三项目；本轮未改部署、域名、环境变量，也未审计前端生产健康。
- **本地状态**：发现旧 checkout `/Users/mili/Documents/Developer/mealforward` 停在 `codex/mcpay-local-mvp`，不是上述云试点最新分支。本次没有切换或覆盖它；后续开发须取得最新目标 ref 并按工作区规则隔离，不得直接在旧版本实施本轮修复。

**下一步顺序**：先排查并重新取得公网 Phase4/Phase5 响应，确认 RoleProof 的实际部署源码、Phase5 flag 和无数据库/资金写入边界；完成关闭模式的 HTTPS 门禁后，才能按既有安全发布流程推进练习启用、校验 Owner/Donor 四字段 EIP712Domain 及资金路由拒绝，再邀请两位本人重做 Phase5 练习签名。Phase4 的两次真人 PASS 不重做。真正 Recovery Release、实库新迁移及第二次 Issue 仍未获本轮授权，不重复 Fund/Claim/Consent、不重置旧 UNKNOWN、不开放 Lock/Report/Settle；未来每轮仍须更新本文件。

## 2026-10-26 MetaMask V4 实际双钱包 401 修复进度 — CI PASS，RoleProof 安全灰度中

**本段优先级高于下面旧的「修复尚未提交」事故记录；以下是 2026-10-26 的实时阶段性事实。** 用户明确授权修复，但 Owner／Donor 尚未完成本次 Phase5 真人新验收（两人先前均 401）。Phase4 EIP-191 两项真人 PASS 仍有效，不必重复签。

- **401 根因已由 MetaMask 官方文档与 eth-sig-util 源码证实。** 原 `t1-intents/t1f-phase5-typed-practice.mjs` 返回给 `eth_signTypedData_v4` 的 `types` 只有 `PracticeControl`，缺少 `EIP712Domain`；MetaMask 的 `sanitizeData` 对缺失 Domain Type 填空数组，令其按空 Domain Hash 签名，与后端 ethers `verifyTypedData` 的完整 `name/version/chainId/verifyingContract` Domain Hash 不一致。于是 Owner 和 Donor 都返回 `T1F_PHASE5_SIGNATURE_INVALID · 401`，与钱款/权限无关。MetaMask 官方说明 `types.EIP712Domain` **必须显式声明**；参考 https://github.com/MetaMask/eth-sig-util/blob/main/src/sign-typed-data.ts 与 https://github.com/MetaMask/metamask-docs/blob/main/metamask-connect/multichain/guides/sign-transactions.md。
- **修复已提交而非仅建议：** 独立 [Draft PR #46](https://github.com/3956ray/MealForward/pull/46)，源分支 `codex/mealforward-phase5-metamask-v4-domain-fix-20261026`，通过测试的应用源码提交 `fbbc5c3f77b2466f5de66cb295d783eb6e35d652`；原 [PR #45](https://github.com/3956ray/MealForward/pull/45) 的 015 `HUMAN_REVIEW_HOLD` 数据库禁发门禁不变。修复内容**仅限 Phase5 的 Practice 签名服务与前端**：JSON-RPC V4 typedData 增加四个按标准排序的 `EIP712Domain` 字段；前端核对固定 Testnet escrow 地址、完整 Domain 字段和值后才请求 MetaMask；后端 ethers `verifyTypedData` 仍用不含额外 Domain type 的原 `PracticeControl` 类型。Practice 域 `MealForward Phase5 Typed Wallet Practice` version `0` 与真正 Recovery `MealForward T1F Recovery` version `1` 完全隔离。
- **根因回归已经通过：** [GitHub Actions #40259382619](https://github.com/3956ray/MealForward/actions/runs/40259382619) **PASS**，包括两只合成 EOA MetaMask V4 JSON 域编码与后端 ethers 校验一致、模拟旧空 Domain 签名返回 401、EIP191/Phase4 回归和 HTTP 角色/跨站/过期/防重放负测。发布分支应用 Commit `6d085568d802725f7281439005d0f20c6ffe32ca` 的七组 Actions [#40259671961](https://github.com/3956ray/MealForward/actions/runs/40259671961) 等 **全部 PASS**。其中 Phase5 禁用阶段真实 HTTPS 为 `T1F_PHASE5_DISABLED_PUBLIC_NEGATIVE_PASS`，21 请求，不签名、不写数据库。
- **Render 安全发布进行中，不能声称 LIVE 修复完成：** 独立 LaoDao RoleProof `srv-dbdeuft9fdbs73atbvh0`，`T1F_PHASE5_TYPED_PRACTICE_ENABLED=false` 已实际更新并验证禁用版本 `dep-dbfbioqjnfac738pemn0` Live。修复版专用代码已 cherry-pick 到 Render 分支 `codex/mealforward-t1e-issuer-original-tx-verifier-20261023`，实际应用 Commit `6d085568d802725f7281439005d0f20c6ffe32ca`，部署 `dep-dbfboglg1s2s73f6mh20` 在最后检查时 **`update_in_progress`**，build 已成功但尚未有新的 `server_available` 事件/Live 确认，未开启 Phase5。因此用户此时**不要重新签 Practice**。
- **下一 Agent 必须依序执行：** (1) 只读查看 Render `dep-dbfboglg1s2s73f6mh20` 是否真正 Live、运行原 EIP191 Proof 的状态；(2) Stage 仍 `Phase5=false`，复跑真实 HTTPS 关闭门禁；(3) 在确定部署 Commit 正确后，仅该 RoleProof 服务开启 `T1F_PHASE5_TYPED_PRACTICE_ENABLED=true` 并等待新部署 **Live**；(4) 更新唯一公开 HTTPS Phase5 workflow 的期望 true，真实请求 `/v1/t1f/phase5/challenge` 分别读 Owner 和 Donor 的 `typedData.types.EIP712Domain`，查齐四字段、练习域和原 ESCROW，同时验证资金路由始终拒绝；(5) 复核真实 Supabase/Claim 没变；(6) 最后才邀请用户真人重签**两次练习签名**，无需再做 Phase4 的 EIP191。
- **硬安全红线：** 这只是无数据库、无 Session 的 `RoleProof` 练习 EIP712，不是正式 Recovery Release。真实 Supabase 项目 `ketfrukrcuosrqynnsay` 只有 001–012：013/014/015 没有安装，原 Fund=1、Claim=1 且 `ISSUE_UNKNOWN`、原 Issue Reserve=1；不能重做 Fund/Claim/Consent、重置原 Nonce、发送过期的 `issue()`、开放 Lock/Report/Settle。真实发券恢复仍需要独立安全批准。
- **每次代码/部署/人工验收结束，必须再更新根目录本 HANDOFF.md**，写清准确部署 commit/状态、Source HEAD、CI 和需要用户操作的步骤，不得把本段的部署进行中当成完成状态。

## 2026-10-26 Phase5 真实 MetaMask EIP-712 签名 401 — 当前 BLOCKED，修复尚未提交

**2026-10-26 最新处置：** 代码更新操作连续被工具安全检查拒绝；尝试把独立 Render 服务的 `T1F_PHASE5_TYPED_PRACTICE_ENABLED` 调整为 `false` 也被相同检查拒绝，因此**不能声称入口已经关闭**，当前应视为旧错误版本仍对外开放，用户不得继续签署 Phase5 练习。已在本次聊天提供本地可审查的最小修复脚本（仅练习 JSON-RPC 域与对应验证前校验、回归测试），但尚未推送 GitHub、未跑项目 CI 或部署。下一个 Agent 需在获得允许的写入路径后执行正规 code review→CI→关闭模式部署→开启模式公网验收，绝不能绕过检查或启用真正的 Recovery Release。



**真人结果（不要重复签名直到修复部署）：** 用户分别使用原 Owner 与 Donor 钱包在已上线 `/t1f-phase5.html` 签署 EIP-712 Practice 后，两者均返回 `T1F_PHASE5_SIGNATURE_INVALID · 401`。Phase4 两角色原先的 EIP-191 控制证明仍为 PASS，不需要重复做。错误发生在 Phase5 服务端校验，而不代表真实恢复批准失败；本次无数据库、无链上交易。

**高度可信的共同根因（需自动回归确认）：** 正在运行的 RoleProof 代码 `t1-intents/t1f-phase5-typed-practice.mjs` 在 JSON-RPC `eth_signTypedData_v4` 挑战中只声明 `types.PracticeControl`，**未声明 `types.EIP712Domain`**，但后端 `ethers.verifyTypedData` 使用包含 `name/version/chainId/verifyingContract` 的完整 Domain。MetaMask 的签名工具对未声明 `EIP712Domain` 的消息可能按空 Domain Struct 编码，与后端验签摘要不一致。MetaMask 官方开发规范要求显式 `EIP712Domain` 类型，域字段顺序建议 `name:string,version:string,chainId:uint256,verifyingContract:address`。此推断与两只独立 EOA 同样失败高度吻合；之前的 CI 使用 ethers.signTypedData 而非 MetaMask JSON-RPC V4 严格格式，未覆盖真实钱包。

**修复方案，不可绕过安全边界：**
1. 在 server 生成的 V4 JSON-RPC typedData 中**显式加入** `types.EIP712Domain` 四个标准字段（但后端传给 ethers 的 verifier 类型 `types` 继续只包含 `PracticeControl`，避免 ethers 对冗余 primary type 解释错误）。
2. 前端在调用 `eth_signTypedData_v4` 之前 fail-closed 校验四个 Domain 字段及原 Testnet Escrow 固定地址，绝不更改 Practice Domain / version0 / `PracticeControl` / `PRACTICE ONLY`，不采集原始签名与私钥。
3. 加入能重现 **MetaMask 缺失 Domain 类型导致签名与 ethers verifier 不一致**的回归测试，以及两只临时 EOA V4 JSON 结构签名正例、错误钱包/跨域/replay/超时负例。只有 exact-head CI PASS 后才能**仅**发布到独立无数据库 RoleProof Render `srv-dbdeuft9fdbs73atbvh0`，先 gate=false，再 gate=true 并跑真实 HTTPS 门禁。
4. 本轮 GitHub 代码更新工具**连续被安全审查拦截**；故此时**源码未修复，未部署**。不得把文档记录当成已修复结果、不得改用旧真实 Recovery Release 域进行练习。若之后代码工具恢复可写，先修复 CI 再交给用户复测。

**真实运行边界保留：** Render RoleProof `dep-dbf2125g1s2s73e6r1u0` 仍 Live，源 Commit `7a5ee5e1f9d796e743f6b128e856f86473a2e856`，Phase5 练习独立于真实 Fund/Issue/Settle。Supabase 仅 001–012，013–015 没有运行；原 Claim `ISSUE_UNKNOWN`、唯一 Fund 与 Issue Reserve 不得覆盖。Phase3 015 HOLD SQL 已在 Draft PR #45 修复并隔离测试通过，但没有激活真实第二次 Issue。

## 2026-10-25 当前最新：Phase 5 EIP-712 PRACTICE 已上线，等待 Owner + Donor 本人新测试

**这是全项目当前真人测试 Stop Point。** 用户此前已完成两只钱包的 **Phase 4 EIP-191 控制权 PASS**，不要重新要求那两次签名。本阶段不是恢复授权：在独立无数据库的 RoleProof 服务新增 EIP-712 **练习专用**挑战，原 Claim `ISSUE_UNKNOWN` 依旧冻结，永久禁止拿已过期的原 Issue 参数发交易。

### Phase 5 安全修复 / 开发与源码 CI

- 新开发：[Draft PR #45](https://github.com/3956ray/MealForward/pull/45)，工作分支 `codex/mealforward-t1f-phase5-release-hold-hardening-20261025`，base Phase4 [PR #44](https://github.com/3956ray/MealForward/pull/44)。代码涉及 `t1-intents/supabase/015_t1f_dual_release_successor_issue.sql`、`t1f-successor-issuer-ledger.mjs`、`t1f-successor-phase3.ci.mjs`：为 015 的 `HUMAN_REVIEW_HOLD` 添加明确禁止继任 Issue INSERT 的数据库触发器门禁，JS 源码镜像 fail-closed。015 本身没有放行状态，因此无论任何未来误授予的写权限，都不能仅凭 HOLD 创建第二次 Issue。真正放行必须先另写经过独立审查的 **016+ 迁移/权限规则**；不能直接把 015 当作已经获得正式授权。
- 安全修复 CI：[Actions 40205800527](https://github.com/3956ray/MealForward/actions/runs/40205800527) **PASS**，在 127.0.0.1:5439 的独立 PostgreSQL17 运行 009–015，模拟管理员持有合成双人 fingerprint 后尝试创建继任 Issue 仍被拒绝；`T1F_SOURCE_ONLY_PG17_HOLD_DENIES_SUCCESSOR_INSERT_PASS`，`successorOperationRows=0`、`successorAuditRows=0`，原 Claim/Consent/Fund 不变。该测试表示 **HOLD 安全**，不表示新 Issue 能正常发行。
- 新 `t1-intents/t1f-phase5-typed-practice.mjs` 与 `public/t1f-phase5.html`/`t1f-phase5.mjs`、HTTP/签名测试和外部 HTTPS 门禁：固定原 Owner `0xc4f8a468f10d5f98dcff3282516125e97f26433b` 和 Donor `0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952`，每人单独随机 32 byte nonce、120s 时限与一次性消费，用 ethers `verifyTypedData` 核验真实 EIP-712 签名地址。限制 Origin/ChainID/钱包切换、错误角色、重放、过期和每分钟请求数；没有 Cookie/Session、没有数据库、没有写链 RPC。测试 `T1F_PHASE5_OWNER_TYPED_PRACTICE_PASS` / `T1F_PHASE5_DONOR_TYPED_PRACTICE_PASS` 仅在用户本人签名后出现。
- **务必区别正式 Recovery Release**：Phase5 Domain 为 **`MealForward Phase5 Typed Wallet Practice` / version `0` / primary `PracticeControl`**，与真实 EIP712 Recovery 的 `MealForward T1F Recovery` / version `1` / `SuccessorIssueRelease` 完全不同，练习签名不能用于批准恢复、发券、资金或结算。
- 开发/CI 实证：[Phase5 角色 HTTP 与模拟真实 EIP712 CI 40207373717](https://github.com/3956ray/MealForward/actions/runs/40207373717) **PASS**；[SQL 015 + 完整源码 PG17 回归 40207373725](https://github.com/3956ray/MealForward/actions/runs/40207373725) **PASS**。Phase 4 EIP-191 原功能同步通过。
- 更详细技术、安全界限与用户测试步骤：`docs/CP31-T1F-PHASE5-TYPED-PRACTICE-AND-HOLD-HANDOFF-2026-10-25.md`（PR #45 分支）。本 Handoff 更新后 GitHub 分支 HEAD 会变化，要实时查询 exact SHA/CI；不能把文档更新误认为新的 Render 部署 Commit。

### 真实云发布（只选择安全的无数据库 RoleProof 文件）

- RoleProof 连接器 Render 工作区 LaoDao `tea-db7q3ou7bikc73bp2bt0`，服务 **`srv-dbdeuft9fdbs73atbvh0`**，本次**真实已 Live** Commit `7a5ee5e1f9d796e743f6b128e856f86473a2e856`；目前启用部署 **`dep-dbf2125g1s2s73e6r1u0`**（前一关闭阶段 `dep-dbf204m7bikc73bt2o8g`）。仅 RoleProof 服务 `T1F_PHASE5_TYPED_PRACTICE_ENABLED=true`；原 `T1F_PHASE4_PROOF_ENABLED=true` 仍正常、`T1E_DEPLOYMENT_STAGE=ROLE_PROOF_ONLY`；原服务保持 `noFinancialWrites=true,noDatabaseConnected=true`。**绝没有**在 Render 引入 PR #45 的 015 SQL、新发券 runtime 或数据库 Secret。
- 正式 Phase5 入口：**https://mealforward-t1e-role-proof-laodao.onrender.com/t1f-phase5.html**。Phase4 原入口 `/t1f-phase4.html` 不需重测。新接口仅 `/v1/t1f/phase5/status`、`/challenge`、`/verify`，其他 `/release`、`/issue` 等仍禁用。
- **真实启用阶段公网 CI**：[Actions 40207354606](https://github.com/3956ray/MealForward/actions/runs/40207354606) **PASS**，实际 21 次 HTTPS 请求，`T1F_PHASE5_TYPED_PRACTICE_PUBLIC_NEGATIVE_PASS`，`realWalletSignaturesCollected=0`、`dbWrites=0`、`onchainTransactions=0`、`recoveryApproved=false`；[RoleProof 功能回归 40207354573](https://github.com/3956ray/MealForward/actions/runs/40207354573) PASS、[Issuer/Recipient 兼容 40207354550](https://github.com/3956ray/MealForward/actions/runs/40207354550) PASS。关闭阶段部署后的 [Actions 40207044017 attempt 2](https://github.com/3956ray/MealForward/actions/runs/40207044017/attempts/2) PASS。
- 回滚门槛：若新练习页面有异常，只在 `srv-dbdeuft9fdbs73atbvh0` 把 `T1F_PHASE5_TYPED_PRACTICE_ENABLED=false`，确认 Render 自动部署后 Phase5 URL 不可用而 Phase4 仍可用。原 RoleProof 代码备份分支 `codex/mealforward-roleproof-before-phase5-20261025` @ `49fdcd99af2d39ea726cf8f7c9dd111b53351a88`。不修改 Supabase、旧 CP30 或 Claim 服务。

### 实库安全边界与下一步唯一人工测试

- 实际 Supabase 项目 `ketfrukrcuosrqynnsay` **仍只应用至第 012 条迁移**。013 Review / 014 Slot / 015 Release 全部**未安装**；原 7 Test USDC 仅 1 条 `FUNDED`，1 Claim `ISSUE_UNKNOWN`、1 `ISSUE_RESERVED`，无真实继任 Issue、TxHash 或二次资助。原 Claim `fbab3b22-965d-44e2-b144-d7307b7aa8ea`、原 Issuer Nonce0、已过期的 deadline1792765625 冻结。Supabase Security Advisor 0 lints。
- Claim/Issuer 资金隔离 Render 服务 `srv-dbdgstivcj2c73fnqcc0` **仍旧 Live** `dep-dbdto63rjlhs738br1sg` @ `c8723c2f280e4b72ff067e0be08f5bf1c4a15412`，此次没有碰它；旧 Mac CP30 Journal `PREPARED #3560` 未恢复/未重放。
- **真人新测试**：Owner 本人用原 EOA 在 Monad10143 打开 Phase5 入口，只在 MetaMask 消息域/类型明确 **Practice**、purpose 写着 `PRACTICE ONLY - NO RECOVERY RELEASE, NO ISSUE, NO FUNDS` 时点击“本人 EIP-712 练习签名”，预期 OWNER PASS；随后 Donor 另一个 EOA 独立做一次，预期 DONOR PASS、`2/2`。只发页面的脱敏结果/错误，不提供原始签名、Cookie 或私钥。遇到真实 Recovery Release 域请停止签名并反馈。
- **Phase5 通过仍不放行真实第二次 Issue**：之后仍需要单独审查 016+ 正式审批状态迁移/最小权限角色、完整双 EIP712 Recovery Release 与新 Issuer 交易安全流程。必须额外获得用户对实库 013–015/016+ 迁移、真钱包批准、合约 Testnet Issue 的独立明确许可。严禁重复 Fund/Claim/Consent、重置旧 `ISSUE_UNKNOWN`、广播过期旧 nonce/op/deadline、开放商家 Settle（原合约 180s Cooldown Issue #17 尚未解决）。
- **用户固定要求：每轮开发/部署/验收/回退最后都必须更新根 `HANDOFF.md`，使另一 Agent 不用聊天也可接手**。接手请从这段开始，再看 PR #45、精确 CI、已部署 Commit 和实库快照。

## 2026-10-25 22:48（UTC+8）人类验收更新：Owner + Donor Phase 4 两项 SIWE 控制证明 PASS

**当前最新人工事实**：用户在正式 Phase 4 [Owner／Donor 钱包控制证明](https://mealforward-t1e-role-proof-laodao.onrender.com/t1f-phase4.html) 页面完成了两次真实 EIP-191 SIWE 格式 `personal_sign`，并回传以下**脱敏验收文字**：
- `PASS · OWNER 钱包控制权已验证 0xc4f8a468f10d5f98dcff3282516125e97f26433b`
- `PASS · DONOR 钱包控制权已验证 0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952`

这是**用户实时页面验收的陈述**，不是原始签名、服务器 Session 或数据库中的永久可重放密码学证据。此 Role Proof 服务设计为无 DB、无 Session 的一次性挑战，因此不能在后端用旧 Session 判断 Owner／Donor 今后已经批准恢复。两次 EIP-191 证明**不等于** Phase 3 EIP-712 `SuccessorIssueRelease` 的 Owner + Donor 真实批准，不能自动放行下一次 Issue、开启新数据库角色或 Settlement。

### 本轮核对的可复核真相

- 代码分支：[Draft PR #44](https://github.com/3956ray/MealForward/pull/44)，`codex/mealforward-t1f-phase4-owner-donor-proof-20261025`，验收前 HEAD `91a314a320b6ffb91f8ebd697a24cc7e2d5f481e`；独立 Role Proof 发布分支 `codex/mealforward-t1e-issuer-original-tx-verifier-20261023` 验收前 HEAD `63e776eb4c2b9101626c538147913852bc5ff9f2`。本 `HANDOFF.md` 的提交会令 HEAD 变化，**新 Agent 必须取实时最新 SHA，不能混淆源码 HEAD 与 Render 部署提交**。
- Render LaoDao 工作区 `tea-db7q3ou7bikc73bp2bt0`，Role Proof 服务 `srv-dbdeuft9fdbs73atbvh0`，URL 同上，实际 **Live Deploy `dep-dbf0ti9srm7s73bcm5j0`**，正在运行的代码 Commit **`c382884c0a22413acded671d2e2f292e7bd63aec`**。配置 `T1F_PHASE4_PROOF_ENABLED=true`，原 `ROLE_PROOF_ONLY` 启动日志显示 `noDatabaseConnected=true`、`noFinancialWrites=true`。无 EIP-712 恢复批准路由、无新 Issue、无资金转账或结算。
- 最新 exact-head Phase4 GitHub CI：[匿名公网负测 40202257853](https://github.com/3956ray/MealForward/actions/runs/40202257853) **PASS**、[钱包证明与老角色回归 40202257819](https://github.com/3956ray/MealForward/actions/runs/40202257819) **PASS**；真实公网签名并非在 CI 内完成。旧 T1-E Issuer/Recipient 公网兼容也通过。此时无需再次部署或要求用户重签两次 EIP-191。
- 实库只读复核：Supabase `ketfrukrcuosrqynnsay`，1 条原 `FUNDED` Intent、1 条 Claim、仅 1 条首次 `ISSUE_RESERVED` 审计，**013/014/015 三张恢复表均未安装**。既有 Claim `fbab3b22-965d-44e2-b144-d7307b7aa8ea` 仍应按冻结 `ISSUE_UNKNOWN` 对待；本轮针对完整 Claim 明细的只读工具查询遇到安全检查拒绝，因此不声称该查询已重新成功，之前最后确认细节为 revision2、原 nonce0、过期 deadline1792765625、无 Tx Hash。Supabase advisor 0 lints。没有改写 DB，也没有任何新交易。
- 另一个受资金保护的 Claim 服务 `srv-dbdgstivcj2c73fnqcc0` 仍为 Live `dep-dbdto63rjlhs738br1sg`，应用 Commit `c8723c2f280e4b72ff067e0be08f5bf1c4a15412`；Phase4 真人验收未涉及该服务、原 StoreEscrow、旧 Mac CP30 Journal `PREPARED #3560` 或原受助者 Consent。

### 下一位 Agent 必须继续完成的工程（用户尚未批准真实恢复动作）

1. **安全审阅 PR #41（013 immutable review）、PR #42（014 `REVIEW_HOLD`）、PR #43（015 Owner+Donor EIP712 / 继任链上 Issue）及 PR #44（两钱包 EIP191 证明）。** 检查恢复批准的原角色签名与新 Operation ID/Nonce/Deadline 的原子一致性、公共 RPC 并非全网 pending 证明、签名时效、DB 超级管理员与平台合谋风险。
2. 在**隔离分支和一次性 PG17** 设计真正的 EIP-712 双批准授权服务及最小权限单独 DB 角色、CSRF/origin/nonce/expiry/replay 与断线恢复，不得借用旧 `mf_t1e_claim_runtime`、让 Role Proof 服务器保存资金/DB secrets，或由后端自动广播 `issue()`。
3. 未经下一次用户**对具体 Supabase 013/014/015（及任何后续权限迁移）与真实 Owner/Donor EIP712 签名、Issuer 发券分别确认**，绝不能应用实库迁移、开放恢复写入、产生新交易、重置原 `ISSUE_UNKNOWN`、重做 Fund/Claim/Consent 或开启 Merchant Settle。Phase 4 的两次 PASS 是**钱包控制权门禁通过**，不构成上述授权。
4. 如尚未到真实授权环节，做源代码与 CI／合成 EIP712，完成后**再次更新根 `HANDOFF.md`**。不要再次要求用户重复已经通过的 EIP-191 测试，除非之后新一轮完整安全流程实际需要新的签名挑战。

## 2026-10-25 接续核验：Phase 4 已就绪，等待真人 Owner / Donor SIWE 控制证明

- **最新实际状态：** 不需要新的自动部署或实库写入。Owner／Donor Phase4 控制证明网页 `https://mealforward-t1e-role-proof-laodao.onrender.com/t1f-phase4.html` 已可测试，使用原 Owner `0xc4f8a468f10d5f98dcff3282516125e97f26433b` 与原 Donor／Quote `0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952`，两只不同钱包，Monad Testnet ChainId 10143。**只做两次 SIWE 格式 EIP-191 `personal_sign` 钱包控制证明，不签 EIP-712 Recovery Release，不进行任何链上交易。**
- **GitHub 源码：** [PR #44](https://github.com/3956ray/MealForward/pull/44) 开发分支 `codex/mealforward-t1f-phase4-owner-donor-proof-20261025`，核验前 HEAD `e35aa92f5c06175a226244da28ddf5b9b2d08788`；专用 Role Proof Render 发布分支 `codex/mealforward-t1e-issuer-original-tx-verifier-20261023`，核验前 HEAD `a332bc151ad500dcd3de416f0d2c960379bc6924`。Handoff 更新后 HEAD 会变化；下个 Agent 必须实时查分支 SHA，不要把文档 HEAD 当作部署 Commit。
- **已部署版本：** Render LaoDao `srv-dbdeuft9fdbs73atbvh0`，`dep-dbf0ti9srm7s73bcm5j0` **Live**，实际应用 Commit **`c382884c0a22413acded671d2e2f292e7bd63aec`**，公开 URL 同上。服务分支准确为 `codex/mealforward-t1e-issuer-original-tx-verifier-20261023`，`autoDeploy=no`，运行日志 `T1E_ROLE_PROOF_ONLY_READY`、`noDatabaseConnected=true`、`noFinancialWrites=true`。该服务 Phase4 已开启，但依然**无 Supabase 凭据、无持久登录、无 EIP-712 双人批准、无 Fund/Issue/Settle**。
- **最新与 HEAD 对齐的 CI：** [Phase4 公网 HTTPS #40201811694](https://github.com/3956ray/MealForward/actions/runs/40201811694) **PASS**，服务开启状态实际发出 **21 次 HTTP 请求**，返回 `T1F_PHASE4_OWNER_DONOR_PUBLIC_PROOF_NEGATIVE_PASS`，`nonceReservations=0`、`walletSignaturesCollected=0`、`onchainTransactions=0`、`liveRecoveryReleased=false`；[Phase4 Owner/Donor SIWE 回归 #40201811737](https://github.com/3956ray/MealForward/actions/runs/40201811737) **PASS**，原 Issuer/Recipient 兼容及接入协议另见本文件之前的 CI 链接。这些是合成签名与无 Session 匿名公网门禁，**不能替代真实 Owner/Donor 钱包操作**。
- **数据库只读实况：** Supabase `ketfrukrcuosrqynnsay` 仍只有 001–012 已上线迁移；013/014/015 未部署（相关表 `to_regclass` 均不存在）。原 7 Test USDC 只有一笔 `FUNDED`，唯一 Claim `fbab3b22-965d-44e2-b144-d7307b7aa8ea` 为 `ISSUE_UNKNOWN` revision2，原固定 Issuer Nonce 0、过期截止 `1792765625`、TxHash/Receipt 均 NULL，`ISSUE_RESERVED` 仍只有 1 条。Claim 发行与商家结算服务 `srv-dbdgstivcj2c73fnqcc0` 仍在原 `dep-dbdto63rjlhs738br1sg` Live；Phase4 没有触碰它。
- **唯一未完成的人类验收：** 用户本人先在固定 Owner 钱包点击“本人 SIWE 控制证明”，页面应显示 Owner `PASS`；再切换固定 Donor 钱包单独签同类 EIP-191，页面应显示 Donor `PASS` 和 `2/2`。要求只回传页面脱敏结果、失败代码和账户切换情况。**不要**发送 Cookie、签名、私钥、助记词、口令；如用户不能控制原任一钱包，应立即停住，不能代选别的钱包。
- **后续开发严格停点：** 真人两个 PASS 后才继续审查 EIP-712 恢复签署与独立授权服务。EIP-191 控制证明并非任何继任新 Issue 的授权。真实库 013–015 迁移、新角色凭据、新授权签名及真实 MetaMask `issue()` 必须分别审查并获新明确许可；禁止重置原 `ISSUE_UNKNOWN`、重用过期 nonce/op/deadline、重做 Fund 或开启商家 Lock/Report/Settle。原合约没有链上强制 Recipient Consent 和 180 秒 Settle 门槛，仍是安全阻塞。
- **接手规则：** 任一新的 Agent 接手先查 `HANDOFF.md` 本段，核对真实 Render/Supabase/Actions，再等待真人控制证明反馈；每次开发、部署、人工验收后必须再更新根 `HANDOFF.md`。旧 Mac CP30 Journal `PREPARED #3560` 冻结且与这项云试点分离。


## 2026-10-25（UTC+8）最新：Phase 4 已在独立 Role Proof 云端上线，等待两位真人钱包验收

**这是当前最高优先级的人工测试入口。** 已开发并上线原 Owner 与原 Donor 的**独立 SIWE 格式 EIP-191 钱包控制证明**，不是 Phase3 EIP-712 Recovery Release、不创建 Session/数据库记录、不能发新 Issue 或结算。旧 `recipient_claims.ISSUE_UNKNOWN` 的第一次过期预留仍保持冻结，所有旧 Fund、Nonce、Operation 和 CP30 Journal 均不变。后文 Phase 3「下一步要开发 Phase 4」是历史状态，以本段实时结果为准。

### GitHub 和部署真源

- 主开发分支：`codex/mealforward-t1f-phase4-owner-donor-proof-20261025`，**[Draft PR #44](https://github.com/3956ray/MealForward/pull/44)**，base Phase 3 [PR #43](https://github.com/3956ray/MealForward/pull/43)，继续承接 Phase 2 [#42](https://github.com/3956ray/MealForward/pull/42) / Review [#41](https://github.com/3956ray/MealForward/pull/41)。新增 `t1-intents/t1f-phase4-proof.mjs`（SIWE-format EIP191 challenge/verify）、`t1-intents/public/t1f-phase4.html`/`t1f-phase4.mjs`（Owner+Donor MetaMask 页面）、`t1f-phase4-proof.test.mjs`（HTTP + 钱包假 EOA 正负测）、`t1f-phase4-live-smoke.mjs`（真实 Render 匿名公网负测）、两条独立 Phase4 CI workflow。详细交接文件 `docs/CP31-T1F-PHASE4-OWNER-DONOR-PROOF-HANDOFF-2026-10-25.md` 在 PR #44 分支。
- **实际 Role Proof 专用发布分支**：`codex/mealforward-t1e-issuer-original-tx-verifier-20261023`，[Draft PR #37](https://github.com/3956ray/MealForward/pull/37)。仅选取 Phase4 Proof 服务/前端/测试文件，未将 Phase3 013–015 数据库和交易源码带入这条安全服务。旧代码备份为 `codex/mealforward-t1e-proof-before-phase4-20261025` @ `a35f97d3743d91424fa9b5a202e6ad20c831aaa6`。
- **真实 Render 已开启**：LaoDao workspace `tea-db7q3ou7bikc73bp2bt0`，**Role Proof** 服务 `srv-dbdeuft9fdbs73atbvh0`，URL **`https://mealforward-t1e-role-proof-laodao.onrender.com/t1f-phase4.html`**。部署 `dep-dbf0ti9srm7s73bcm5j0` **LIVE**，实际应用源码 Commit `c382884c0a22413acded671d2e2f292e7bd63aec`，`T1F_PHASE4_PROOF_ENABLED=true`。原先 flag=false 的灰度部署 `dep-dbf0sj0m7kps73fcbs70` 也已经过真实公网验收。Render Role Proof 启动日志明确 `T1E_ROLE_PROOF_ONLY_READY`、`noFinancialWrites:true`、`noDatabaseConnected:true`，且 `T1E_CLAIM_WRITES_ENABLED=false`、`T1E_WALLET_TX_ENABLED=false`、`T1E_SETTLEMENT_ENABLED=false`。
- T1-E 原 Claim/Issuer 云服务 **未变更**：`srv-dbdgstivcj2c73fnqcc0`，`dep-dbdto63rjlhs738br1sg` Live、部署 Commit `c8723c2f280e4b72ff067e0be08f5bf1c4a15412`，原过期 Issue 前端禁止重发逻辑保留。**这是不同 Render 服务，不可混用 URL 或环境变量。**
- **实际 Supabase 再次核验**：项目 `ketfrukrcuosrqynnsay`，只有 001–012 实库迁移；013 `expired_issue_reviews`、014 `issuer_issue_attempts` 和 015 `successor_issue_releases` **不存在**。仍 1 条 `FUNDED` 原资助、1 Claim `fbab3b22-965d-44e2-b144-d7307b7aa8ea` `ISSUE_UNKNOWN` revision2，首次 opId `0x2e709dee8113d2dac73cbea53d016d6629fc3730c6f85325a17c98bc4777445b`、Issuer nonce 0、过期截止 `1792765625`、原 TxHash=NULL、仅 1 `ISSUE_RESERVED`。Supabase Security Advisor 0 lints。**本 Phase4 从未连接/写入 Supabase 或在 Monad 上发交易**。
- **真实 CI 验收**：原 T1-E proof 源码、Phase4 新 SIWE + 账号切换/防重放 HTTP 正负测试 [Actions #40201405346](https://github.com/3956ray/MealForward/actions/runs/40201405346) **PASS**；开启后 [Phase4 真实公网负测 #40201405357](https://github.com/3956ray/MealForward/actions/runs/40201405357) **PASS，共 21 个真实 HTTPS 请求**，证据 `T1F_PHASE4_OWNER_DONOR_PUBLIC_PROOF_NEGATIVE_PASS`，检查无 cookie、无 DB、无 EIP712 Release/Issue/Fund/Settle、严格钱包/跨站/非法参数/错误签名拒绝，0 Claim 写、0 上链操作；此前默认关闭阶段 [#40201073953 attempt 2](https://github.com/3956ray/MealForward/actions/runs/40201073953/attempts/2) **PASS**。真实旧 T1-E RoleProof 兼容 CI 亦通过。文档后续提交不等于已重新部署应用，核验时必须区分 GitHub HEAD 和 Render 实际 Commit。

### 现阶段必须由用户亲自做的测试（这里停止自动开发）

1. 打开 **`https://mealforward-t1e-role-proof-laodao.onrender.com/t1f-phase4.html`**，检查右侧安全阶段和两个独立角色。请使用 MetaMask，Monad Testnet Chain ID **10143**。
2. 首先使用**原 Owner**：`0xc4f8a468f10d5f98dcff3282516125e97f26433b`，若网站显示其他账户则先点击「重新选择钱包」，本人点击「SIWE 控制证明」。MetaMask 弹窗是**非交易 EIP-191 `personal_sign`**，消息必须显示 `WALLET CONTROL PROOF ONLY`、`Not an EIP-712 release`、角色 OWNER、原 RoleProof 域；用户本人核对后再签。期望页面 `PASS`。
3. 然后切换到**原 Donor／Quote**：`0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952`，执行自己的独立控制证明；期待第二个 `PASS` 和汇总 `2/2`。两个角色是不同 EOA，不要拿 Issuer/Recipient 代替，也不要临时改固定地址绕过。
4. 用户只发送两个 PASS/错误的页面文字，不分享任何原始签名、Cookie、私钥、助记词或密码。若任一钱包不可控制，安全停止，报告角色不能验收；此时后续 Phase3 恢复不得放行。
5. **通过两个 EIP-191 证明≠两位用户已经签了 EIP-712 发券恢复批准**。当前没有 013/014/015，未授权新 Issue。不许点击此前过期的原 Issuer `issue()` 发送，不得重复 Fund/Claim/Consent、重新绑定原 nonce、Lock/Report/Settle。用户的人类验收完成后，Agent 继续审核/开发真正双人 EIP712 Release + 独立最小权限 DB 系统，再申请明确的实库迁移与真实钱包授权。

### 回退、下一位 Agent 操作

若 Phase4 真实验证有异常，在独立 RoleProof Render `srv-dbdeuft9fdbs73atbvh0` 仅设置 `T1F_PHASE4_PROOF_ENABLED=false`，Render 自动触发安全部署；复核 `/v1/t1f/phase4/status` 不开放而 `/v1/t1e/status` 仍工作。无需触动任何 Supabase、旧 CP30 或 T1-F Issuer Render；如源码回退参考备份分支 `codex/mealforward-t1e-proof-before-phase4-20261025`。需要进一步开发时先读此文件、`docs/CP31-T1F-PHASE4-OWNER-DONOR-PROOF-HANDOFF-2026-10-25.md` 和 PR #44 真 HEAD，精确审阅日志与测试，不自行签名或后台操作。

**用户永久要求：每一阶段开发、部署、回滚或人工验收结束，都必须再次更新根目录本 `HANDOFF.md`（代码 SHA、运行 Commit、实库、CI、人类已通过/未通过、下一步），不能仅留在聊天里。**

## 2026-10-24 当前最新：T1-F Phase 3 / 015 双人审批、独立发券状态机（仅源码，CI 通过）

> **优先读此节；下文 Phase 2「还没有开发 015」是历史记录，已被本节取代。** Phase 3 的审批和继任 Issue 代码已经建好并通过隔离测试，但**绝对没有启用真实钱包/数据库的第二次发券**。

- **GitHub 最新开发真源**：[Draft PR #43](https://github.com/3956ray/MealForward/pull/43)，分支 `codex/mealforward-t1f-phase3-dual-approved-issue-20261024`，base [Draft PR #42](https://github.com/3956ray/MealForward/pull/42)，上游 PR #41（013 审查）/ PR #40（原始 Issue）。PR #43 代码已测试提交 `b1049b9c56ace358b2f28b6a91bcfe4474d09c67`；后续文档提交会改变 HEAD，**每次接手先重新查询 PR HEAD 与 CI**。未 merge main、未合并到线上 staging。
- **独立 015 SQL 草案**：`t1-intents/supabase/015_t1f_dual_release_successor_issue.sql` 新增 3 张私有表：`successor_issue_releases`（独立 Owner + Donor 两个 EIP712 签名核验结果及哈希指纹，仅留永久记录）、`successor_issue_operations`（每 Claim/Slot/Release 最多一条新操作，事务性 `ISSUE_UNKNOWN → ISSUE_HASH_BOUND → ISSUED` 或终止 `BLOCKED`）、`successor_issue_events`（触发器自动追加，不能删除/覆盖）。015 没有给任何 T1-E、T1-D、T1-C 运行角色新增读写权限；不改变 013/014 的永久 `REVIEW_HOLD`，**更不修改首次 `recipient_claims.ISSUE_UNKNOWN`**。只有未来单独审批并建立独立最小权限运行身份后才能操作。
- **EIP-712 两人授权**：`t1-intents/t1f-successor-dual-approval.mjs` 固定原 Owner `0xc4f8a468f10d5f98dcff3282516125e97f26433b` 与原 Donor/Quote `0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952` 两个不同钱包，与后续原 Issuer `0x9747d93d9f8c2e1202b4d922a4916fcf634aa2b3` 交易钱包隔离。签名共同绑定 chain10143 / 原 StoreEscrow / 原 Claim / Review / Slot / 原 opId/nonce/deadline/dataHash / Voucher / 新 opId/nonce/deadline / 审批 nonce / 观察区块 hash / 短审批时效。只验证真实签名地址，仅存 digest 与签名指纹；**没有获得这两名真人的任何签名**。DB 自己无法验证 EIP712，未来授权服务必须先验签，这属于上线前风险门槛。
- **独立操作源码**：`t1-intents/t1f-successor-issuer-ledger.mjs` 未接公网、无 live DB 权限。未来需先以固定只读 Monad RPC 重新核实原 op 未执行、Issuer latest/pending nonce、Unit 0 Available 与 7 Test USDC Liability，双 EIP712 有效、Slot 行锁、原子插入 Release+Successor Operation，**COMMIT 后只对首次调用返回一次由本人 MetaMask 发送的交易内容**。再次调用仅恢复既有 op/nonce/TxHash、绝不返回可再次广播字节；Hash 绑定与独立 Receipt/Canonical Block/Voucher 验证单独记录，**原 Claim 不会伪装为新 Issued**。源中无后端 signer 或链写 RPC。
- **测试及可复核证据**：[Phase 3 CI PASS #40062881172](https://github.com/3956ray/MealForward/actions/runs/40062881172)，随后包含 Phase 3 合同文档的 [CI PASS #40063033832](https://github.com/3956ray/MealForward/actions/runs/40063033832)。通过双签名合成 EOA 正/负测试（冒充原 Owner/Donor 的假签名会被拒）、非 Issuer 角色拒绝、第二次预留仅恢复、Nonce 竞争、截止/签名/Receipt 篡改、Reorg 拒绝等；一次性 Docker PG17 **127.0.0.1:5439** 精确执行 **009–015** 全套迁移，报告 `T1F_SOURCE_ONLY_PG17_DUAL_RELEASE_SUCCESSOR_015_PASS`，原 Claim/Consent/Fund 不变、Role Release Grants=0、自动审计 3 条、Nonce/Hash/Deadline 不可改。**真实 SQL 015 的正例是模拟 Owner/Donor 已验签指纹，而非真 EOA 已在 DB 完成审批**；真实 Monad 上无新 Issue。
- **特殊测试前提**：CI 需要模拟 012 旧 Issue 截止时间过去；仅在全新且固定 loopback DSN、带多重一次性 GitHub Actions guard 的 PG17 Fixture 中暂时关闭两个 Claim immutability trigger 来模拟经过时间，随后立刻恢复并验证均启用，再执行 013–015。**绝不可把 fixture 的停 Trigger/time travel 指令对真实 Supabase 执行**。部署环境不包含这段 CI 行为。
- **最新实库只读核对（Source-only）**：项目 `ketfrukrcuosrqynnsay` 仍仅有 001–012 真实迁移，013/014/015 三张新表不存在。唯一资助 `FUNDED=1`，单一 Claim `fbab3b22-965d-44e2-b144-d7307b7aa8ea` 仍 `ISSUE_UNKNOWN`、revision 2、原 opId `0x2e709dee8113d2dac73cbea53d016d6629fc3730c6f85325a17c98bc4777445b`、Nonce 0、原截止 `1792765625` 已过期，原 Issuer TxHash NULL；单一 `ISSUE_RESERVED` 审计，Supabase Advisor 0 lints。Owner 报告的 MetaMask 未见交易 + 单节点 RPC 无 Pending 不是全球 mempool 不存在的形式化证明。
- **最新部署原样未动**：Render LaoDao workspace `tea-db7q3ou7bikc73bp2bt0`，T1-E/T1-F service `srv-dbdgstivcj2c73fnqcc0` **Live** @ `dep-dbdto63rjlhs738br1sg`，Commit `c8723c2f280e4b72ff067e0be08f5bf1c4a15412`。只运行过期防误发送版本，**没有 013/014/015，也没有新的继任发券界面/授权 API**。不得误把 GitHub PR #43 源码视为已发布。
- **下一步（未获正式链上/DB 发布许可）**：对 PR #41/#42/#43 进行独立安全审阅，开发专用最小权限的“Owner+Donor 双签 Release 服务”与分阶段钱包 UI，在隔离环境完成公网 SIWE/CSRF/403/429、跨角色、Nonce 并发、断线/重组/拒绝签名/Hash 丢失及回退验收。以后要在真库执行 013/014/015、激活新数据库 Login 或邀请真实 Owner/Donor/Issuer 签名，**必须获得用户对具体迁移与钱包操作的新明确批准**，绝不借“继续开发”自动开通。
- **安全红线**：不修改原旧 Claim/Nonce/Receipt、旧 Mac CP30 `PREPARED #3560` Journal、原 T0 合约；不重复 Fund/Claim/Consent/Issue；原 `issue()` 不链上校验受助者 Consent、180s 结算约束 #17 仍有缺口，商家 Lock/Report/Settle 持续关闭。禁止任何无人值守服务器广播。
- **更详细技术交接**：`docs/CP31-T1F-PHASE3-DUAL-RELEASE-GATE-2026-10-24.md`（在 PR #43 分支），精确项目 PR、服务、迁移/权限、可运行 CI 路径和后续发行 Gate 如本文件。**用户规则：每轮开发结束必须更新此根目录 `HANDOFF.md`**，不能只改历史 docs。

## 2026-10-24 最新工程里程碑：T1-F 第二阶段独立 Issue Attempt · REVIEW_HOLD 已完成

**当前下一位 Agent 的第一任务：继续审查 Source-only PR #42 的 Phase 2 安全合同，为未来 Phase 3/015 制作独立授权与钱包恢复设计。绝不能把已有 014 源码误当作已安装的真实数据库迁移，更不能对过期原 Issue 重新预留或直接广播。**

- **GitHub 真源**：Repository `3956ray/MealForward`；T1-F Phase 2 工作分支 `codex/mealforward-t1f-successor-attempt-hold-20261024`，[Draft PR #42](https://github.com/3956ray/MealForward/pull/42)，基于 Phase 1 [Draft PR #41](https://github.com/3956ray/MealForward/pull/41)，再基于原 T1-F [PR #40](https://github.com/3956ray/MealForward/pull/40)；对应 T1-E 部署基线仍为 [Draft PR #38](https://github.com/3956ray/MealForward/pull/38)。本文件提交后必须重新实时查 PR HEAD，不能假设历史 SHA 最新。
- **第二阶段具体代码**：
  - `t1-intents/supabase/014_t1f_successor_attempt_review_hold.sql` —— 单独、不可变且一条 Claim 最多一个的 `issuer_issue_attempts` 审查槽；FK 原 013 `expired_issue_reviews`，Stage 只允许 `REVIEW_HOLD`，所有继任 opId/nonce/deadline/calldataHash/TxHash/Receipt/Release ID 必须 NULL；全部可发送/改写权限位强制 false，现有 Auth / Claim / Fund 运行角色均无法读写。
  - `t1-intents/t1f-successor-issue-protocol.mjs` —— 经原 Claim + 013 Review + 014 Slot + 独立 Monad 只读证据校验后，只对**假设中的、不同于旧 opId 的新操作**产生 calldata Hash，返回 `T1F_SUCCESSOR_DESIGN_PREVIEW_NO_RELEASE`，不返回可发送交易字节，不修改 DB。
  - `verifySuccessorReceiptReadOnly()`（同文件）—— 源码层已验证的只读 Receipt 适配器，复用旧 T1-F 的严格 Transaction / Canonical Block / Issued / OperationExecuted / Voucher / 7 Test USDC 责任校验；只有未来独立批准、已记录 `ISSUE_HASH_BOUND` 和 `security_release_id` 的继任 Attempt 才能触发。当前 014 数据库**不可能生成这一状态**；旧 `recipient_claims` 永远保留首次 `ISSUE_UNKNOWN`，成功后不能伪造旧 TxHash。
  - `t1-intents/t1f-successor-issue-protocol.test.mjs`、`t1f-successor-attempt-hold.ci.mjs`、`.github/workflows/mealforward-t1f-successor-hold-014.yml` —— 模拟错误 signer/nonce/TxHash/calldata/reorg/重复/过期，PG17 精确 009–014 独立迁移与不可修改触发器。
  - 完整 Phase 2 合同与 Phase 3 门槛：`docs/CP31-T1F-PHASE2-SUCCESSOR-ATTEMPT-GATE-2026-10-24.md`；不要仅从聊天摘要猜测约束。
- **最新 CI 证据（源代码 + 一次性 PG17）**：[Actions 40054537423](https://github.com/3956ray/MealForward/actions/runs/40054537423) **两项 job PASS**：协议 6 项测试 + 历史守卫回归，通过；一次性 PostgreSQL 17.11 在仅 `127.0.0.1:5438` 运行准确 009–014 SQL，状态 `T1F_SUCCESSOR_PHASE2_014_DISPOSABLE_REVIEW_HOLD_PASS`，`originalClaimUnchanged=true`、`originalNoncePreserved=true`、`newOperationIdsCreated=0`、`newIssueAllowed=false`、`successorTransactionFieldsAllNull=true`、`runtimeReviewWritesDenied=true`。Receipt 正例是**合成 RPC**，不能替代真人 MetaMask 交易或真实已发券证据。
- **再次只读 Supabase（真实项目）**：`mealforward-t1-staging` `ketfrukrcuosrqynnsay`，仍只有 **012** 为止的 12 条真实迁移；`mf_t1e.expired_issue_reviews`（013）不存在、`mf_t1e.issuer_issue_attempts`（014）不存在。唯一 Claim `fbab3b22-965d-44e2-b144-d7307b7aa8ea` 仍 `ISSUE_UNKNOWN` revision2、原 Issuer opId `0x2e709dee8113d2dac73cbea53d016d6629fc3730c6f85325a17c98bc4777445b`、nonce 0、已过期 deadline `1792765625`、`issuer_tx_hash=NULL`；1 原 Fund、1 Claim、1 Issue Reserve；Supabase Security Advisor 无 lints。绝不可对该实库直接运行审查草案而声称“Phase 2 已激活”。
- **Render 原服务不变**：LaoDao `tea-db7q3ou7bikc73bp2bt0`，`srv-dbdgstivcj2c73fnqcc0`，最新真实 LIVE 部署 `dep-dbdto63rjlhs738br1sg` @ `c8723c2f280e4b72ff067e0be08f5bf1c4a15412`。这不是新 Phase 2 源码；T1-F 旧的过期发送 UX 拒绝逻辑已在线，但**没有继任发券入口或新 Attempt**。Render `T1E_WALLET_TX_ENABLED=false`、`T1E_SETTLEMENT_ENABLED=false` 边界不变。不得在本轮为 PR #42 改 Render/重启。
- **Owner 与真实链**：用户已经查验原 Issuer `0x9747d93d9f8c2e1202b4d922a4916fcf634aa2b3` 的 MetaMask Monad Testnet Activity，报告无交易；此前原 Issue 第二次点击也是预留，不是发送。此前只读 ChainId10143 / Unit 0 Available / issuer latest+pending Nonce 0 / 原 op 未执行，不能据单节点 pending 断言全网绝无未知 Tx。原 7 Test USDC Fund 仍唯一。原合约不链上强制 Recipient Consent、180 秒 Settlement Cooldown Issue #17 未修，结算绝不可放行。
- **下一阶段 Phase 3/015（尚未取得具体运行批准）**：提出*专门的权限放行*、原始证据保留、仅一个新 Attempt 的严格事务状态机（原子记录新的 opId/nonce/短时 deadline/Hash，并发双击只恢复旧候选）、双 RPC 与独立签名钱包新鲜核验、唯一 Voucher 的独立 Receipt 权威投影、未知交易只查原 Hash、单一人工 MetaMask 交易。完整回退和负测试、第三方代码审查均应就绪后，**单独请求用户批准真实 Supabase 013/014/015 和实际钱包操作**。当前仅有继续开发许可，不是 DB/广播许可。
- **交接强制规则**：本轮收尾必须再次更新根 `HANDOFF.md`，确保所有 Agent 开始先核对本段 PR42/CI 及真实 Render/Supabase。保留旧 CP30 Journal `PREPARED #3560` 冻结；禁止创建第二份 Claim、重新 Fund、覆盖原 Operation/Nonce 或开启商家 Settle。

## 2026-10-24（UTC+8）最新：原 Issuer 钱包无可见交易；T1-F 恢复 Review-only 已完成源码与隔离验收

**本节是新的接手起点，覆盖历史“仍未收到用户 MetaMask 结果”的等待说明，但不能把“没有可见交易”提升为“全部 mempool 被证明为空”。**

- **用户真实反馈：** Monad Testnet 原 Issuer `0x9747d93d9f8c2e1202b4d922a4916fcf634aa2b3` 在 MetaMask Activity **没有任何交易**。此前两次按钮点击都只涉及「一次性预留原始 Issue」，并非两次发送。
- **最新独立真实链上只读验收**：[Actions 40032638604 attempt 2](https://github.com/3956ray/MealForward/actions/runs/40032638604/attempts/2)，2026-10-24 09:53（UTC+8），Monad block `73688844`：原 Issuer `latestNonce=0` / `pendingNonce=0`，原 Operation 尚未执行，原 Unit 0 `Available`、`Issued=false`；结论 `T1F_EXPIRED_NO_ISSUE_OBSERVED_NOT_ABSENCE_PROOF`。**单一 RPC 的 pending 是节点本地视图，不是全球交易未广播的证明**。以太坊 JSON-RPC pending 语义参阅 https://ethereum.github.io/execution-apis/api/methods/eth_getTransactionCount/ 。
- **最近 Supabase 实库只读状态**：`mealforward-t1-staging` `ketfrukrcuosrqynnsay`；仍只有 12 个真实迁移（至 `20261023105932` 的 T1-F 012），1 条原 `FUNDED`，1 条 Claim `fbab3b22-965d-44e2-b144-d7307b7aa8ea`，`ISSUE_UNKNOWN` `revision=2`；原 opId `0x2e709dee8113d2dac73cbea53d016d6629fc3730c6f85325a17c98bc4777445b`、nonce 0、不可变截止时间 `1792765625`（2026-10-23 22:27:05 UTC+8）、数据 Hash `0x089cb2b0a35e81f31a9f9a658cd298ad7c9d3376ea01fac6fb77013451e1f0ed`，`issuer_tx_hash=NULL`，仅 1 条 `ISSUE_RESERVED`、合计 3 条原审计事件。无第二份 Claim/Fund/Issuer Attempt。
- **现有 Render 真部署（本次未改）**：LaoDao `tea-db7q3ou7bikc73bp2bt0`、T1-E/T1-F `srv-dbdgstivcj2c73fnqcc0`，`dep-dbdto63rjlhs738br1sg` LIVE，部署 Commit `c8723c2f280e4b72ff067e0be08f5bf1c4a15412`。旧过期发送 UX 已防误发送。未开启新的恢复/重发 API；Fund/Settle 仍关闭。
- **当前恢复工作分支**：`codex/mealforward-t1f-expired-review-ledger-20261024`，[Draft PR #41](https://github.com/3956ray/MealForward/pull/41)，base 旧 T1-F [PR #40](https://github.com/3956ray/MealForward/pull/40)，不可自动合并 main/staging。源文件 `t1-intents/supabase/013_t1f_expired_issue_review_only.sql`、`t1f-expired-recovery-review.mjs` + `.test.mjs`、`t1f-expired-recovery-review.ci.mjs`、`.github/workflows/mealforward-t1f-recovery-review-pg17.yml`；协议与后续阶段 Gate `docs/CP31-T1F-EXPIRED-ISSUE-RECOVERY-GATE-2026-10-24.md`。
- **最新 CI**：[Actions 40052180388](https://github.com/3956ray/MealForward/actions/runs/40052180388) PASS（源代码 + 11 个 Node.js 测试（4 项 policy + 3 项链只读假 RPC + 4 项钱包 UI）；隔离 PostgreSQL17 009–013 精确迁移、旧 Claim 不变、独立审计只可 Admin/独立审批写、运行角色无法写 Review、新 Issue 永久 NO）。迁移 013 在 CI 的一次性数据库通过，**从未在真实 Supabase 运行**。
- **严格边界**：新表 `mf_t1e.expired_issue_reviews` 只记录原 op、原 nonce、原 deadline、原 calldata hash 和可追溯的只读观察，全部恢复授权位硬锁 `false`。它不能让服务器签名、再发 Issue 或修改原 `ISSUE_UNKNOWN`。源代码纯策略 `T1F_REVIEWABLE_OFFLINE_SECURITY_REVIEW_ONLY` 只允许进入人类审查，绝非线上重试权限。
- **下一步工程与人工 Gate**：先独立审查 PR #41 的 013 迁移与隔离测试，明确 **Phase 2** 另建 append-only `issuer_issue_attempts` 与安全的权威状态投影，不能让原 Claim `ISSUE_UNKNOWN` 与第二条尝试混为一个原 Hash。用户需单独明确批准任何真实 DB 013/未来014、T1-F Wallet release 或真实 Issuer `issue()` 操作。在此之前不得修改真实 Claim、清除旧 nonce、重复预留/Consent/Fund/Settle 或自动交易。
- **重要缺口**：用户报告的 MetaMask 活动为空并非机器可重放的签名证据，网络监测不保证所有节点的 pending/mempool；不可把当前情况描述成“可直接重新发送”。需要继续人工审计并严格记录这层不确定性。


## 2026-10-24（UTC+8）最新：用户确认两次均为预留，过期发送已由新 UI 阻止

**这是当前最高优先级接手真相，覆盖下文 2026-10-23 的历史人工疑问。** 用户明确回复：**“第二次点击的是『一次性预留原始 Issue』”**，而非第二次点击发送。不能据此推断 MetaMask Activity 绝对没有任何先前单独发送，仍须核对本人钱包记录。

### 真实数据与链上结果

- 最新 Supabase 再次只读核验：唯一 Claim `fbab3b22-965d-44e2-b144-d7307b7aa8ea`，`ISSUE_UNKNOWN` / `revision=2`，一条 `ISSUE_RESERVED` 审计，唯一 opId `0x2e709dee8113d2dac73cbea53d016d6629fc3730c6f85325a17c98bc4777445b`、Issuer Nonce `0`、不可变截止时间 `1792765625`（2026-10-23 22:27:05 北京时间）、`issuer_tx_hash=NULL`、`receipt_block=NULL`。原 `FUNDED=1`、`Claims=1`、`Issue Reserves=1`，无第二笔数据库预留或新 Fund。
- 同一原 Issuer 真实链上只读验收：[Actions 40032357397](https://github.com/3956ray/MealForward/actions/runs/40032357397)，2026-10-23T22:15:21Z（2026-10-24 06:15 UTC+8），区块 `73645548`：Issuer `latestNonce=0`、`pendingNonce=0`、原 `getOperation(opId)` 未执行、Unit 0 `Available`、`unitIssued=false`。状态 `T1F_EXPIRED_NO_ISSUE_OBSERVED_NOT_ABSENCE_PROOF`；**公共 RPC 没有观察到原 Tx ≠ 可以证明所有节点 / MetaMask 均没有任何曾广播的 Tx。** 不可据此直接重置已冻结数据。
- Supabase Security Advisor 最新查询 0 lints。没有调用任何链写方法、变更真实 Claim 或触碰原 CP30 Journal。

### 已修复一个实际 UX 安全缺陷并部署

以前的 Issuer 浏览器页面即使临近或超过 Solidity `issue()` 截止时间，仍可能保持「本人 MetaMask 发送唯一 Issue」可点。新代码使用 `issueWindowOpen`（至少剩余 90 秒）、`serverTimeUnix` 服务端时钟和不可变原 opId/nonce/deadline/Hash 比对，**在准备打开 MetaMask 发送弹窗之前**拒绝过期、太接近截止或已变化的原操作，并清除内存中的可发送交易。第二次 Prepare 收到 `created:false` 时显示“恢复原交易”而不是误报新预留成功。真实钱包签名依然只能由用户点击，服务器不能广播。
- 开发真源：Draft PR [#40](https://github.com/3956ray/MealForward/pull/40)，安全代码曾验证的开发提交 `6aa9efc9e13e9c87c0123bc2f12e253e06697447`；后续更新仅增强公网验收和 Handoff，实时查 PR HEAD。
- Staging 应用代码提交 `c8723c2f280e4b72ff067e0be08f5bf1c4a15412`，**真实 Render Live** 服务 `srv-dbdgstivcj2c73fnqcc0`，Deploy `dep-dbdto63rjlhs738br1sg`。之后 staging HEAD `61cc60a6...` 的变化属于测试断言，须实时核对 HEAD，不能把 GitHub HEAD 冒充 Render 已部署 Commit。
- 已通过：最新 staging [T1-F PG17/Wallet/HTTP 安全测试 40032357425](https://github.com/3956ray/MealForward/actions/runs/40032357425) PASS；[T1-E Auth HTTP 40032357474](https://github.com/3956ray/MealForward/actions/runs/40032357474) PASS；[真实公网 HTTPS 40032357818](https://github.com/3956ray/MealForward/actions/runs/40032357818) PASS，22 请求，且新前端确实包含过期 guard 和 serverTimeUnix check；[链上过期预留诊断 40032357397](https://github.com/3956ray/MealForward/actions/runs/40032357397) PASS；[原单份资金只读校验 40032357496](https://github.com/3956ray/MealForward/actions/runs/40032357496) PASS。以上均无钱包广播。
- 新诊断脚本 `t1-intents/t1f-expired-issuer-readonly.mjs` 和对应 `.test.mjs`，仅允许链 ID、Latest/Pending nonce、`getOperation`、原 Unit 与同一固定区块一致性，只输出不可用于自助重发的风险评估。

### 新 Agent 的唯一安全下一步（非自动 Issue）

1. **让原 Issuer 本人查看 MetaMask Activity，确认该钱包在 Monad Testnet 上是否有 Nonce 0 的交易、交易 Hash 或待处理记录**；如有，基于**原 Hash**只读核实 Tx/Receipt 并继续原 `ISSUE_UNKNOWN` 的恢复，不创建新交易。无需提供私钥、Session Cookie 或原始签名。
2. 如果用户明确从未点击任何发送按钮、钱包 Activity 确认无相关 Tx、Nonce 仍是 0、原 Unit 仍 Available，则新 Agent 可**先写受审计的过期预留恢复设计/隔离测试**，包括原事件不可删改、区分首次过期与真正已广播的情况、原操作永久保留、所有新尝试必须另存 append-only 数据、模拟并发/链重组/钱包拒绝；**没有额外明确人工授权不得对真实数据库做任何恢复写入或发第二笔 Issue**。
3. 目前 `ISSUE_UNKNOWN` **仍存在且已过期**；绝不可点击旧页或新版页的「本人 MetaMask 发送唯一 Issue」，不可再次预留、重置 nonce/op/deadline、重复 Fund/Claim/Consent/Settle。刷新页面可取得新版禁发保护，但刷新不会取消 MetaMask 可能已经广播的 Tx，需先看钱包 Activity。
4. **每次开发结束必须继续更新本根目录 HANDOFF.md**，优先读此最新日期段；旧文“用户是否点击第二次发送？”已由用户本轮明确解释为第二次**预留**，不要重复问同一个问题。

## 2026-10-23 22:35+（UTC+8）：用户报告「这是第二次点击了」— 数据库无二次预留

- 用户在首次报告已点击「一次性预留原始 Issue」后，进一步回复「这是第二次点击了」。**已在 2026-10-24 由用户明确：第二次点击的是「一次性预留原始 Issue」，不是该次发送**，不要仅凭语句下结论。
- 随后实际只读查询 Supabase `mf_t1e.recipient_claims`：唯一 Claim `fbab3b22-965d-44e2-b144-d7307b7aa8ea` 仍 `ISSUE_UNKNOWN`、`revision=2`、原唯一 `issuer_op_id=0x2e709dee8113d2dac73cbea53d016d6629fc3730c6f85325a17c98bc4777445b`、nonce `0`、`issuer_issue_deadline=1792765625`、原 `issuer_tx_data_hash=0x089cb2b0a35e81f31a9f9a658cd298ad7c9d3376ea01fac6fb77013451e1f0ed`；仍未持久记录 `issuer_tx_hash` 或 Receipt。
- `mf_t1e.claim_events` 仍仅 **1 条** `ISSUE_RESERVED`（event id 3），另有 `CLAIM_PREPARED` 和 `CONSENT_VERIFIED`，总 3 条；原 `FUNDED=1`，Claim=1，Issuer Hash=0。**没有第二条预留的数据库证据**。
- 已检查实际部署所用 `t1-intents/t1f-issue-ledger.mjs`：当 Claim 不再是 `CONSENT_VERIFIED` 而是 `ISSUE_UNKNOWN`、`ISSUE_HASH_BOUND` 或 `ISSUED` 时，`reserve` 直接返回 `created:false`、`recoveryOnly:true`、`sendAgainPermitted:false`，不生成新的 opId、Nonce、Calldata 或可提交交易。
- **停止规则**：截止时间已经过期（22:27:05 北京时间），即使浏览器仍保有第一次的 pending transaction object，也不可以点击「本人 MetaMask 发送唯一 Issue」。用户如实际已发，先提供来自 MetaMask Activity 的同一原操作公开 Tx Hash，再做只读链上恢复；如未发，只能保留 `ISSUE_UNKNOWN`，另行审计设计和授权恢复路径。严禁自行重置原 Issuer opId、Nonce、签名截止时间或重复 Fund/Issue。
- 本条仅更新 Handoff；**未修改任何 Render、Supabase、旧 CP30 Journal 或 Monad 数据**。

## 2026-10-23 22:28（UTC+8）：原始 Issue 截止时间已过（最新硬停止）

- 原始 Issuer `ISSUE_UNKNOWN` 的不可变 `issuer_issue_deadline=1792765625`，即 **北京时间 2026-10-23 22:27:05**；在 UTC+8 22:27:07 工具核对当前时钟时已经过期，**绝对不能再点击 MetaMask 的「发送唯一 Issue」**。
- 截止之后，真实 Supabase 二次读取仍为 `ISSUE_UNKNOWN`、`revision=2`、原唯一 nonce `0`、`issuer_tx_hash=NULL`、`receipt_block=NULL`、只有三条审计事件（`CLAIM_PREPARED`、`CONSENT_VERIFIED`、`ISSUE_RESERVED`），不存在重复 Claim/Fund 记录。**NULL Hash 不足以证明浏览器/钱包绝对没有广播交易。**
- 截止以后触发的独立真实 Monad Testnet 只读 Actions：[`39961919635` attempt 3](https://github.com/3956ray/MealForward/actions/runs/39961919635/attempts/3) **PASS**；UTC `2026-10-23T14:28:17.971Z`，区块 `73552746`：原 Unit 0 `Available=1`，未见 Issued，7,000,000 USDC 基本单位余额与 Liability 相等，`rpcWriteMethodsCalled=0`。即截至该链上检查尚未观察到成功发券；不排除待打包的原交易，需要核对 MetaMask Activity/Nonce。
- **此刻唯一人工问题：用户是否已经在截止时间之前点过「本人 MetaMask 发送唯一 Issue」？** 若点过，必须从 MetaMask Activity 找回**该**公开 Transaction Hash 并只读调查原链交易；不能重发。如果仅点过预留按钮，则当前应停止，保留 DB 不变，进入人工审计的单笔过期恢复方案设计。
- 严禁重置/改写 `issuer_op_id`、`issuer_issue_deadline`、`issuer_tx_nonce`，也严禁从另一钱包重发/补发、重新 Consent/Claim、重复 Fund/Settle；代码未实现安全恢复过期预留的流程，必须先在隔离 PG17 设计和验证补救方案，经单独人工审核授权后才允许实际修改。此前给用户的“有效期内可一次发送”条件已经失效。
- 这是 **HANDOFF 文档更新，不是生产代码变更或 Render 重部署**。所有正式 T1-F 操作应保持不继续，等用户提供是否发送/原公开 Hash 的证据，切勿猜测钱包状态。

## 2026-10-23 22:24（UTC+8）：真人已点击「一次性预留原始 Issue」— CRITICAL LIVE STATE

**当前高优先级真相：原 Claim 已永久进入 `ISSUE_UNKNOWN`；后续所有“先预留一次”的旧步骤均被此状态覆盖。请先读本节，再看历史发布文档。**

- 用户报告已亲自点击 T1-F Issuer 页「一次性预留原始 Issue」。同一轮实时 Supabase 只读证实数据库 Commit 真正发生：
  - Claim `fbab3b22-965d-44e2-b144-d7307b7aa8ea`
  - `stage=ISSUE_UNKNOWN`, `revision=2`, Voucher `0x170f16ef9ea00697bcfad635e33d521159db5e852b8b5499ddf8db819278b605`, Unit 0 / Generation 1
  - 唯一 `issuer_op_id=0x2e709dee8113d2dac73cbea53d016d6629fc3730c6f85325a17c98bc4777445b`
  - `issuer_tx_nonce=0`
  - **单次 Issuer Issue 的不可变截止时间** `1792765625` Unix 秒，即 **2026-10-23 22:27:05 UTC+8** (`2026-10-23T14:27:05Z`)。
  - 不可变 Calldata Hash `0x089cb2b0a35e81f31a9f9a658cd298ad7c9d3376ea01fac6fb77013451e1f0ed`，`issuer_tx_hash=NULL`，`receipt_block=NULL`，DB 更新时间 2026-10-23T14:19:28.799469Z。
  - 追加唯一 `ISSUE_RESERVED` 审计（event ID 3，时间 2026-10-23T14:19:29.012135Z）；历史 `CLAIM_PREPARED` 与 `CONSENT_VERIFIED` 不变。数据库仍只 1 FUNDED、1 Claim、1 VERIFIED round、3 audit events。
- **重要：数据库 Hash=NULL 只表示没有持久记录 Hash，绝不能推断钱包一定没有广播**；必须检查用户本人 MetaMask Activity 与链上原 Issuer Nonce/Hash。不可自动重复提交。
- **同期真实链上只读证据**：[GitHub Actions `39961919635` attempt 2](https://github.com/3956ray/MealForward/actions/runs/39961919635/attempts/2) 成功；UTC 2026-10-23T14:24:22 输出 Monad Testnet ChainId 10143、`eth_call` 只读原 T0 Runtime、Unit 0 `Available=1`、资金及负债都 7,000,000 base units、`issuedOnchain:false`、`rpcWriteMethodsCalled:0`。这说明该检查时尚未观察到上链 Issue，但**不是**对 MetaMask pending 交易存在与否的证明。
- **当下人工操作边界**：绝对不可再按「一次性预留原始 Issue」、不可创建第二份餐券/Consent、不可自行改掉原 opId/nonce/deadline/hash、不可刷新或关闭仍持有一次性 transaction payload 的浏览器标签页（如果仍在发送决策期间）。
  1. 若用户**仅预留、确认 MetaMask Activity 没有同 Issuer EOA / nonce 0 的 pending 或已发送原 Issue**，且在原交易有效期内、本人钱包与链 10143 正确，原页面尚持有唯一 `reservedTransaction`，可以经用户显式核对后由本人**仅一次** `eth_sendTransaction`；任何同 op 再次预留、拒绝/超时重发都不允许。此操作不能由 Agent 代执行。
  2. 如果已经点击过发送，无论有没有收到 Hash，都只能以 MetaMask Activity / Explorer 找回**原交易**；用户提供公开 Tx Hash 后，后端 `/v1/t1f/issuer/bind` 只绑定实际匹配的 from/to/nonce/calldata/chainId 记录，并 `/reconcile` 只读原 Receipt。
  3. 如果超过 **22:27:05** 仍未有效发送或未知，**禁止继续发送或重新预留**；原截止时间不可更改，重发原 calldata 会过期。保持 `ISSUE_UNKNOWN`，进入独立人工安全恢复设计（先核查是否有原链 Tx / Nonce 使用，再审查原 009–012 immutability 与数据保全），不得直接更新 DB 或再发券。当前来源未授权修改原 DB/回滚/发第二笔。
- 该状态更新**仅更改 `HANDOFF.md` 文档，不推送代码到正在运行的 Render，不触碰原资金、Nonce/DB 或 T0 合约**。
- 上一章的“用户可先预留/尚未预留”属于 22:19 之前历史快照，**现已作废**。所有新 Agent 在读到这个文档时都必须先实时查询这条 Claim，识别更进一步的 `ISSUE_HASH_BOUND` / `ISSUED` 或新增公共 Hash，再定下一步。
- T1-F 原合约 `issue()` 不链上校验 Recipient Consent，180s 强制冷却仍缺失，**商家 Settle 严禁开放**；旧 CP30 PREPARED #3560 永久隔离。

## 2026-10-23 21:28（UTC+8）紧急修复：T1-F 链接附加参数导致 HTTP 403

**最新核验结论：已修复并部署，真实公网验证 PASS；用户仍需自行重新打开页面。**

- **症状**：用户点击 T1-F Issuer 入口，浏览器报 `HTTP ERROR 403`，尚未登录、预留或发送链上交易。Render 免费服务未返回此请求的细粒度 request log，不能断言每次用户浏览器带了什么参数。
- **可复现的源码原因**：原 `t1-intents/t1e-claim-server.mjs` 在静态资源路由检查 `(u.pathname!=='/'&&u.search)`，对 `/t1f-issuer.html?utm_source=chatgpt.com` 无条件返回 403；先前的 GitHub Actions 新公网回归检查在旧线上版本**FAIL**：[`39961238421` attempt 1](https://github.com/3956ray/MealForward/actions/runs/39961238421/attempts/1)。
- **修复范围**：新增纯函数 `safeStaticQuery`，只允许 Issuer **HTML 页面**携带有限 `utm_source / utm_medium / utm_campaign / utm_content / utm_term`、无重复、无危险值、总长度不超过 400；原首页行为不变；JS、API 和任意 `wallet / claimId / next` 等 query 继续被拒绝。绝不通过 URL 指定身份、用户钱包或资金动作。
- **开发与合入**：Draft PR #40 源码提交 `f4a38344a391664fb9e649034c5305cc1ba125ca`；Stage 分支补丁提交 `c30a07d9f641d189cfb3632d57361639328dbda5`。受影响文件：`t1-intents/t1e-claim-server.mjs`、`t1-intents/t1f-issuer-live-smoke.mjs`、`t1-intents/t1f-static-query.test.mjs`、`.github/workflows/mealforward-t1f-first-issue.yml`。同一核心源码通过源分支 T1-F 协议/PG 和 Monad 只读 CI。
- **实际 Render 部署**：`mealforward-t1e-claim-laodao`，服务 `srv-dbdgstivcj2c73fnqcc0`，Deploy `dep-dbdm1di9lscs73c7nc8g`，**Live**，exact deployed commit `c30a07d9f641d189cfb3632d57361639328dbda5`。启动日志 `CLAIM_CONSENT`、`issuerTransactionEnabled:true`、`fundingEnabled:false`、`merchantSettlementEnabled:false`、`databaseConnected:true`。
- **部署后真实 HTTPS 回归**：[`39961238421` attempt 2](https://github.com/3956ray/MealForward/actions/runs/39961238421/attempts/2) **PASS**，`T1F_ISSUER_HTTPS_RELEASE_NEGATIVE_PASS`，22 个真实公网请求；验证原 HTML、`?utm_source=chatgpt.com`、多 UTM 参数都返回 200 且 HTML 内容一致，非允许 query 和 JS query 返回 403，未授权 Issuer 401，资金/结算拒绝，0 Claim 写入/0 链上交易。此前失败的第一次执行只代表**部署前**的旧代码，不是当前 Live 故障。
- **数据库再次实核**：唯一 `fbab3b22-965d-44e2-b144-d7307b7aa8ea` 仍 `CONSENT_VERIFIED` / `revision=1`，原 opId/Nonce/issuerDeadline/TxHash 均 NULL；1 条原 `FUNDED`、1 条 Claim、2 条审计和 1 条 Verified Consent Round，Supabase Advisor 无告警。**本次修复没有发放餐券或改变资金**。
- **下一位 Agent / 当前用户操作**：用户重新打开 `https://mealforward-t1e-claim-laodao.onrender.com/t1f-issuer.html`（也已兼容 `?utm_source=chatgpt.com`），只用原 Issuer `0x9747...aA2B3` 在 Monad 10143 进行 **SIWE 登录 → 核对原 Claim**。请务必停在此步，不点击一次性预留或交易发送。若仍见 403，请记录浏览器地址栏的 URL（删去秘密）、究竟在页面导航还是 API 请求时返回，以及 DevTools Network 的 HTTP status；不要泄露 Cookie/签名。无需再 Fund/Claim/Consent。
- **原安全界限完全不变**：原 StoreEscrow 不链上强制 Recipient EIP-712 授权，商家 Lock/Report/Settle 不开放，原 180 秒 settle 链上门槛问题 #17 未解决；旧 CP30 Journal `PREPARED #3560` 不碰。

## 最新实时发布与人工门槛（2026-10-23 19:25 UTC+8）

| Gate | 已实际确认的结果 |
| --- | --- |
| GitHub T1-F 开发 | [Draft PR #40](https://github.com/3956ray/MealForward/pull/40)，原始实现提交树 `3efd4632`，后续更新了正式公网安全测试；**不得合并 main** |
| T1-E staging 发布真源 | `codex/mealforward-t1e-recipient-claim-http-20261023`，正式源码 Release Commit `065d0ee5d824dbd0283387462fd0927c70f1aa67`；之后又有 Handoff/CI-only 提交。读取仓库真实 HEAD |
| Render 已上线版本（最新见上文） | **LIVE：`dep-dbdm1di9lscs73c7nc8g`**，部署 Commit `c30a07d9f641d189cfb3632d57361639328dbda5`；旧 `dep-dbdk7kcs728c73c8u63g` 是本次 403 修复之前的历史记录 |
| Render 安全模式 | `T1E_DEPLOYMENT_STAGE=CLAIM_CONSENT`，`T1F_ISSUE_WALLET_ENABLED=true`，`T1E_WALLET_TX_ENABLED=false`，`T1E_SETTLEMENT_ENABLED=false`；启动日志 `issuerTransactionEnabled:true`、`fundingEnabled:false`、`merchantSettlementEnabled:false`、`databaseConnected:true` |
| 真实外部 HTTPS 门禁（最新见上文） | **PASS** [39961238421 attempt 2](https://github.com/3956ray/MealForward/actions/runs/39961238421/attempts/2)，22 次部署后真实 HTTPS 请求，包括 Issuer HTML 带 ChatGPT UTM 参数、非法查询参数拒绝及未认证/资金接口负测试；0 Claim 写入/0 链上交易 |
| T1-E 原功能回归 | **PASS** [Actions 39945930678](https://github.com/3956ray/MealForward/actions/runs/39945930678) Consent HTTPS；[39945930713](https://github.com/3956ray/MealForward/actions/runs/39945930713) HTTP + Wallet；[39945930712](https://github.com/3956ray/MealForward/actions/runs/39945930712) PG17；[39945930697](https://github.com/3956ray/MealForward/actions/runs/39945930697) 原单券真实 Monad RPC |
| T1-F 新发券协议/DB CI | **PASS** [Actions 39945232839](https://github.com/3956ray/MealForward/actions/runs/39945232839) 独立 PG17 009–012 + Issuer HTTP/UI；[39945232632](https://github.com/3956ray/MealForward/actions/runs/39945232632) Monad public readonly |
| 最后真实 Supabase 核验 | 1 条 `FUNDED` 原资助；1 条 `CONSENT_VERIFIED` 领取 Claim（`revision=1`）；1 条 `VERIFIED` Consent Round、2 条 Claim Events；原 Issuer `opId/nonce/issueDeadline/txHash/receipt` **全部 NULL**；安全 Advisor 无 lints |
| **真正用户测试** | Recipient SIWE/Consent、Issuer SIWE 已由用户早前完成；**T1-F Issuer 页面登录、页面核对及 MetaMask `issue()` 尚未执行**，下一步必须用户亲自操作 |

> 重要：自动 CI 在代码提交后可能再次运行；“已验证”仅限上述精确运行。Root Handoff 的文档提交若发生在上表测试之后，须重新查 HEAD/CI，不要称文档提交为原应用部署 Commit。

## 0. 接手即读 / 不可犯的错误

1. **不能重复资助（Fund）**：仅一份真正已经付款的 7 Test USDC 暖心盖饭，原 Intent `2b9ae6f1-2bb7-4096-8136-70f30f302eea` 为 `FUNDED`。Approve/Fund 已上链，下面记录 Hash。其他所谓“再次资助”都不是本任务。
2. **不能重复 Claim / Consent**：唯一真实 Recipient Claim `fbab3b22-965d-44e2-b144-d7307b7aa8ea` 为 `CONSENT_VERIFIED`，一次 EIP-712 Consent 已被本人签署并落到隔离 PG，**不要**再发一个 Claim/Nonce 或要求重签。原 Consent 的签名时间窗可能已过；“签署时限”不是后续 Issuer `issue()` 的交易时限，012 迁移已分离。
3. **不能自动 Issue**：先必须由 Issuer 的 T1-E SIWE+CSRF Session 获准，基于最新 Monad 只读 RPC/数据库的一份记录预留唯一 `ISSUE_UNKNOWN` / opId / nonce / calldata hash / 新 issuer deadline，数据库 COMMIT 成功后，**只能用户在 MetaMask 明确点一次发送**。拒绝、超时、Hash 丢失或重启：只能查原始交易，**绝不再广播/重建同一 Unit**。
4. **不得开放商家结算**：原 T0 合约的 Recipient Consent 仅链下验证，原链上 `issue()` 不验证受助者签名；`settle()` 未链上强制 180 秒冷却（Issue #17）。不可将同意 Claim/Issue 解释为“已经出餐”或资金已结算。旧 Mac CP30 Journal `PREPARED #3560` 仍冻结、禁止自动启动/恢复/重建。
5. **保密**：绝不检索、显示、复制或写入完整数据库 DSN、密码、私钥、原始 SIWE/EIP-712 签名、Session Cookie/CSRF、旧 Journal。公共地址、公共 Testnet Hash 可以出现。认证凭据由用户在自己 Render Dashboard / Mac 上持有。

## 1. 产品和角色

留膳（MealForward）：捐赠者预付一顿饭，困难人士领取，商家验券/出餐，合约链上托管最终结算。中文主张“留一膳，待一人，是为善。”，视觉避免渲染贫困。目标 UX：资助者三步支付并回显钱包/Hash，受助者 My Meals 单券，商家核验、动态 QR/短码、Lock、MarkHandover、Report、Settle；历史 CP23 领取链接优先、QR 到店短时显示。本次 T1 测试仅走**一个 Monad Testnet 原始 7 Test USDC Unit**，并非完整业务产品已经可对公众运营。

角色：Donor (Quote/Payer)、Issuer、Recipient、Owner、Operator、Catalog、Merchant Settler、Admin。安全模式同时考虑可信平台与恶意平台，最小权限与独立密钥、EIP-712 Consent、数据库/链上账对照、慢结算和紧急暂停是基础，但现实交餐不能靠区块链自动证明，平台/商家合谋仍是未解决威胁。

## 2. GitHub 分支、CI 和最新代码

仓库：**https://github.com/3956ray/MealForward** （公开；不存秘密）。

- 目前**开发真源**：`codex/mealforward-t1f-original-issue-recovery-20261023`，**Draft PR [#40](https://github.com/3956ray/MealForward/pull/40)**。在开始任何写入前先实时查看 GitHub 的**最新 HEAD**，不要用本文静态 Commit 值覆盖其他 Agent 的最新提交。
- T1-F 基线 `codex/mealforward-t1e-recipient-claim-http-20261023`，源 HEAD 在本轮接管时为 `f786d08521f092bea5c8cff355c316dcd5591c79`，Draft PR #38；T1-F 源码承接此分支。禁止与旧 CP30 不同 Git 历史的分支 blind merge。
- 原 T1-F 原型（独立分支）`codex/mealforward-t1f-issuer-control-and-issuance-20261023` `de1f346d`，只作为代码来源；曾将 Recipient 的 Consent 截止时间错当后续 onchain Issue 截止时间，现已有明确区分，不能重新拷入旧版本。
- T1-F 最近测试通过（源代码、钱包 UI、独立 PostgreSQL17 009–012、无钱包广播）：[Actions 39943102604](https://github.com/3956ray/MealForward/actions/runs/39943102604)；原 Monad RPC eth_call 真实只读第一券预检：[39943102454](https://github.com/3956ray/MealForward/actions/runs/39943102454)。上述运行针对旧提交 `77fe0e95`。**本文件/新功能更新后，必须重新确认 exact-head CI，不得沿用旧 PASS。**
- 历史首次真实支付独立回执：[PR #35](https://github.com/3956ray/MealForward/pull/35)，上链 Approve `0x0b5ef56afe4e8ffcba6349b7893929231213a130896a7810d5f428723b4a218d` 和 Fund `0x6d241844fc0edda40af1c30eceab11ac0b95057337218de21e0c4026954ce219`，两者成功；7,000,000 个 6 位小数 USDC 基本单位，原合约 escrow liability 相等。参考 [PR #35](https://github.com/3956ray/MealForward/pull/35)。

### 主要源码路径

| 路径 | 用途 |
| --- | --- |
| `t1-intents/core.mjs` | Chain 10143、原 StoreEscrow、Test USDC、Meal/Terms/Quote 常量 pin |
| `t1-intents/testnet-readonly-rpc.mjs` | 两个固定 Monad Testnet 只读 RPC，白名单包括 eth_call/receipt/nonce，不得加广播 |
| `t1-intents/t1e-first-issue-readiness.mjs` | 原资金、单 Unit Available / 候选 Voucher、issuer eth_call 只读证明 |
| `t1-intents/t1e-claim-store.mjs` | 隔离持久 Recipient Claim + Verified Consent / Nonce rounds |
| `t1-intents/t1f-issue-operation.mjs` | 只构造原 `issue()` calldata、验证原 Hash/Receipt/Canonical Block/Bucket/账，不签名不发送 |
| `t1-intents/t1f-issue-ledger.mjs` | 原唯一 Issue `reserve()`、`bind()`、`reconcile()` 及事务 CAS、事件审计 |
| `t1-intents/t1f-issuer-http.mjs` | Issuer-only status/prepare/bind/reconcile HTTP 入口 |
| `t1-intents/t1e-claim-http.mjs` / `t1e-claim-server.mjs` / `t1e-claim-entrypoint.mjs` | 同源 Session/CSRF、身份角色、环境开关和云端启动的唯一集成点 |
| `t1-intents/public/t1f-issuer.html`、`t1f-issuer.mjs` | 真实用户自己登录/预留/点击发送/同 Hash 对账的 MetaMask UI |
| `t1-intents/supabase/012_t1f_separate_immutable_issuer_deadline.sql` | 单条追加迁移：独立不可修改 Issue 截止时间，不触碰原 Consent |
| `t1-intents/t1f-issue-ledger.ci.mjs` / `t1f-issuer-http.test.mjs` / `t1f-issuer-page.test.mjs` | 独立 PG17 和 HTTP/钱包界面负测试 |
| `t1-intents/t1f-issuer-live-smoke.mjs` | 实际公网服务两种阶段的无 Session、无链上写入负测试 |

## 3. 公网云端与真实数据库映射（经用户授权 LaoDao）

Render 连接器工作空间 **LaoDao**：`tea-db7q3ou7bikc73bp2bt0`（已获用户明确授权）。

| 独立 Render 服务 | ID | 原则 |
| --- | --- | --- |
| T1-E Claim/未来 T1-F 原始 Issue | `srv-dbdgstivcj2c73fnqcc0` | `https://mealforward-t1e-claim-laodao.onrender.com/`；仅此处允许按受控 Gate 更新源码、模式 |
| T1-E Role Proof | `srv-dbdeuft9fdbs73atbvh0` | 仅 EIP-191 角色身份证明 |
| T1-D 资助服务 | `srv-dbd0nl67bikc73a5grh0` | 原第一笔 Fund 已成功，不重复 |
| T1-C Read-only | `srv-dbclmetg1s2s73dnl5h0` | 完全独立、只读 |

**当前 Render T1-E LIVE** 是 `CLAIM_CONSENT` 且 T1-F 独立 Issuer-only 功能已经开启，具体部署、Gate 和数据库状态以上方「最新实时发布与人工门槛」为准；原环境已有 **私有的** T1E 双角色 DB 连接，Agent 不得提取或跨服务复制。

**T1-F 开关 `T1F_ISSUE_WALLET_ENABLED` 默认 `false`**：当 `false` 时不能暴露 Issuer 页面和接口；当 `true` 时必须仍满足 `T1E_DEPLOYMENT_STAGE=CLAIM_CONSENT`、`T1E_CLAIM_WRITES_ENABLED=true`、`T1E_WALLET_TX_ENABLED=false`、`T1E_SETTLEMENT_ENABLED=false`。后两项永远不允许变 true。Render autoDeploy OFF，每次推分支还须显式 trigger deploy。部署之前备份旧 Git commit、保留旧部署可回退。**切换前先证实最新提交、CI、安全网关和实库都合格。**

Supabase 隔离 Staging 项目 **`mealforward-t1-staging` / `ketfrukrcuosrqynnsay`**（ap-southeast-2，PG17）。已应用 001–012 共 **12 条迁移**，最新 `20261023105932 mealforward_t1f_issuer_issue_deadline_immutable_v1`。仅 `mf_t1e_auth_runtime`、`mf_t1e_claim_runtime` 可接 T1-E 独立服务，LOGIN=true、非 superuser、非 BYPASSRLS：Auth 与 Claim 不跨域，Claim 无旧 `mf_t1c` 财务权限；资金/资助角色无新 Claim 权限。Admin secret 禁入服务。

**此文件建立时数据库状态（必须在发券前重新查询）**：

- `mf_t1c.intents`：1 条 `FUNDED` 原订单、已确认 Approve+Fund 两次钱包交易。
- `mf_t1e.recipient_claims`：1 条 Claim，`claim_id=fbab3b22-965d-44e2-b144-d7307b7aa8ea`、`stage=CONSENT_VERIFIED`、`revision=1`，Voucher `0x170f16ef9ea00697bcfad635e33d521159db5e852b8b5499ddf8db819278b605`，Unit 0 / Generation 1；`consent_digest` 和 signature fingerprint 均已保存；`issuer_op_id/issuer_tx_nonce/issuer_issue_deadline/issuer_tx_hash/receipt_block` **全部 NULL**。
- `mf_t1e.consent_rounds`：第一次签署状态 `VERIFIED`；`mf_t1e.claim_events`：`CLAIM_PREPARED` + `CONSENT_VERIFIED` 两条审计。不可更改原记录。
- Auth：真实用户已完成 Recipient 与 Issuer 两种独立 SIWE 登录，证据是各角色独立 DB Session 和用户页面回传；不要把 EIP-191 当作已经上链。
- Supabase Security Advisors：已查无 lints；这不等于正式第三方安全审计。

### 固定 Testnet 公开标识（不是私钥）

- Monad Testnet Chain ID **10143**，链上 StoreEscrow **`0xcf0c8827c8610eeff1ecbd9719e559d805fafe58`**，6 位小数 Test USDC `0x534b2f3a21130d7a60830c2df862319e593943a3`。
- 原 Issuer（自己持有签名权）：`0x9747d93d9f8c2e1202b4d922a4916fcf634aa2b3`；原 Recipient（独立 Testnet 钱包）：`0x2539fefe77a5ce4d09d2225c2e8a7517b22b9135`。
- 原 Quote/Donor：`0xcc5c1ce846c0302ab27a4811cf2e0e6fc7282952`；原 Owner/Operator/Catalog 等均不同于 Issuer 和 Recipient。原 7 USDC voucherId 如上，不能换币、合约或重计价。
- 任何真实链上操作都必须检查原 StoreEscrow Runtime SHA / Issuer authority / Unit 0 Available / 资金责任、白名单 RPC；不可凭页面余额发交易。

## 4. 唯一 Claim → Issue 状态机及失败恢复

`FUNDED (A)` → 受助者持久申请 `PREPARED` → EIP-712 本人领取授权 `CONSENT_VERIFIED`（**现已完成**）→ Issuer `ISSUE_UNKNOWN`（先记录 **独立 Issuer 交易截止时间**、唯一 Operation ID/Nonce/数据 Hash、从此不能重发）→ `ISSUE_HASH_BOUND`（只能将原链哈希独立比对后绑定）→ `ISSUED`（在 RPC Receipt、唯一 Issued Event、OperationExecuted、原 voucher、Bucket A→R 和链上余额/liability 核查后）→ **再另行设计领取凭证/商家核销**，现绝不操作 Settle。

事务/异常：
- 首次 `POST /v1/t1f/issuer/prepare` 校验 Issuer SIWE/Session CSRF、链上 `eth_getTransactionCount('pending')` 与原链只读证明后，`reserve()` 在同一 SQL 事务内更新唯一 Claim 与追加 `ISSUE_RESERVED` event，COMMIT 后**仅一次**返回 tx。
- 再次 Prepare 时看到 `ISSUE_UNKNOWN`，只返回 recovery-only，不生成第二笔、不返回可重新广播 calldata。
- MetaMask 仅用户显式点击 “本人 MetaMask 发送唯一 Issue” 调用 `eth_sendTransaction`。弹出后清除前端唯一发送载荷；页面退出或钱包拒绝，也只能在 MetaMask Activity 找回原 Hash 与 Nonce，绝不可“重试发券”。HTTP Bind/Reconciling 是读原交易，不创建新链 tx。
- `POST /v1/t1f/issuer/bind` 核对链 ID、from、to、nonce、value=0、calldata hash（不接受仅凭用户填的 Hash）。`reconcile` 用只读 RPC 查 Receipt/canonical block/events/accounting，成功才 CAS 更新 `ISSUED`，失败返回 UNKNOWN/PENDING/REVERTED 无重发。需要数据库交易与事件双重持久化和严格原数据一致。
- 若任何服务接入失败，不得凭感觉撤销已预留 Nonce。对其他后台账户或相同合约重新发券是高风险操作。

## 5. 现在停止自动工作：由用户本人开始 T1-F Issuer 页面验收

**交给新 Agent 时的下一步已收敛到用户必须参与的真人 Gate。** 已完成原 T1-F 代码开发、PG17 exact-script CI、Supabase 012 迁移、T1-E 兼容验证、旧版备份、灰度关闭模式、正式 Issuer 开启和 17 次外部 HTTPS 安全测试。**任何 Agent 都不应自行准备/广播 `issue()`。**

1. **先仅测试登录与读取：** 用户打开 `https://mealforward-t1e-claim-laodao.onrender.com/t1f-issuer.html`，连接原 Issuer 钱包 `0x9747...aa2b3` 且 Monad 10143，点「本人 SIWE 登录」签 EIP-191 登录证明，点击「核对原 Claim」。预期 `CONSENT_VERIFIED`、唯一 Claim ID / Voucher ID、尚无原 Issue Nonce/Hash，且仍不开 Fund/Settle。把页面脱敏输出回传，不发私钥/签名/Cookie。
2. **请先在这一步停下**，不要轻率点击「一次性预留原始 Issue」或「本人 MetaMask 发送唯一 Issue」；必须在 Agent 核对真人只读结果与最新数据库、Pending Nonce、链上原 Unit still Available、钱包 Gas 余额足够之后，才开始不可逆的一次性预留。**预留即固定唯一 Nonce/Operation，MetaMask 拒绝或超时也不能再建第二次。**
3. 之后由用户本人点击一次预留与单次 MetaMask `issue()`；Agent 仅核对公链原交易 Hash + Receipt/Canonical Block/Issued/OperationExecuted + Bucket A→R + USDC escrow 责任；成功才标 `ISSUED`。若钱包没有返回 Hash，先去活动记录恢复，**不可再发**。
4. 领取者是否符合资格、商家物理交餐、二维码 Lock/Report 和资金 Settle 属于后续完全不同的工程阶段；原 StoreEscrow 180 秒链上冷却 Issue #17 未修，严禁以 Issued 代表已出餐/结算。
5. **每次用户验收或新代码、配置、部署结束后立刻更新根目录 `HANDOFF.md`，同步真实记录/阻塞/可恢复的唯一下一步**；不允许只在聊天里交接。

### 快速安全回退（仅在尚未预留 Issue 时）

如新 Issuer 入口有安全异常，首先在独立 T1-E Render 设置 `T1F_ISSUE_WALLET_ENABLED=false`（仅变更公开开关；**绝不读取或覆盖私有 DSN**），确认自动触发部署且公网状态返回 disabled；仍保留 Claim/Consent/原 Fund 不变。如须恢复旧前端分支，备份为 `codex/mealforward-t1e-prerelease-t1f-20261023` `f786d08521f092bea5c8cff355c316dcd5591c79`，旧部署参考 `dep-dbdj1sqvcj2c73fuq1pg` `d5e0adf5`。对已 `ISSUE_UNKNOWN`/已发 Tx 的情况禁止删除 DB/重跑迁移/重建操作，必须先恢复原事务。

## 6. GitHub CI / 环境安全和调试

- `t1-intents` 依赖 Node 22，`pg@8.16.3`、`ethers@6.15.0`、`viem@2.57.1`；`npm install --ignore-scripts --no-audit --no-fund` 避免 lifecycle hooks。
- 源码单测：在 `t1-intents/` 执行 `node --test t1f-issue-operation.test.mjs t1f-issuer-http.test.mjs t1f-issuer-page.test.mjs`；PG17 集成测试由 `.github/workflows/mealforward-t1f-first-issue.yml` 使用一次性 Docker PostgreSQL:17.11 和**假**凭据，绝不可指向实库。真实 Monad RPC 只读 pre-Issue：`.github/workflows/mealforward-t1f-monad-preissue-readonly.yml`。
- Render 发布前后只读 HTTP 安全检查：`t1-intents/t1f-issuer-live-smoke.mjs`，用环境变量 `T1F_EXPECT_ENABLED=false|true` 显式要求期望模式。**没有 Cookie 或私钥**，只发匿名请求以及必须拒绝的 POST。
- 若 CI 编码/fixture PASS，但真人 MetaMask 未签名、未收到 Hash，**不可写“已链上发券”**。若自有 HTTP 证据超时，仅报告未确认。
- 用精确 HEAD/Release Commit 对齐 Render 部署；`autoDeploy` 关闭，仅在审批后手动 `trigger_deploy`。持续检查 Render 失败事件和日志中的脱敏错误类别，不打印敏感环境。
- 本次还需验证已上线服务的回退手册（恢复到 `d5e0adf5` + `T1F_ISSUE_WALLET_ENABLED=false` 时，保留现有真实 Claim，绝不重放迁移或退回数据库）。

## 7. 强制每轮交接更新规范（永久）

**用户明确要求：每次开发结束后，必须更新根目录这一个 `HANDOFF.md`**，这样任何 Agent 只读 Markdown 即可立即接手开发；见根 `AGENTS.md`。更新时依次完成：最新代码/PR/分支与 SHA、实际部署 commit 和状态、Supabase 迁移/权限/数据只读真相、链上的实际 vs 推测、CI/人工验收精确链接、已知 bug/保留风险、下一步最小执行计划、需要用户亲自做的操作。未验证标明 `PENDING` 或 `NOT_RUN`，禁止拿合成 fixture 充当真人结果。每次开发和部署后再检查并提交 Handoff，向用户说明 GitHub 文件的可打开链接。

优先级：**用户最新明确授权与安全边界 > 当前真源代码 + 真实运行时只读证据 > 本文件最新提交 > 过去交接与聊天摘要**。新的 Agent 不得用旧 `main` 或 `codex/mealforward-integrated-mvp` 猜测 T1-F 当前交易记录。
### 文档版本落点与历史兼容（2026-10-23）

- 旧 `docs/CP31-T1F-ISSUER-ISSUE-READINESS-2026-10-23.md` 现已加注“上线前历史 HOLD”，因此新 Agent 不应据旧句子误判当前 T1-F Issue 页面未上线；应先核对本文件的“最新实时发布与人工门槛”及真实 Render。
- 最新应用实测部署来源 **`f0cb951742c52f03e0a734c2424ffb715a52108f`**；之后 staging 分支的工作主要是**只改变 Handoff / Actions 期望模式，不改变链上逻辑**。如再次触发部署，应精确比对 Git tree、启动日志和只读状态。
- 人工测试前，仅停在 **Issuer SIWE 登录 + 核对原 Claim**；切勿由 Agent 或无人值守自动访问 Issuer Prepare，也不要让用户无意识地触发永久 `ISSUE_UNKNOWN`。
- 每个新的交付阶段仍要更新**根目录此文件**作为该阶段最后的文档动作；只改历史文件不算完成交接。
