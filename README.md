# 留膳 · MealForward

一家厨房发布餐品，支持者预付餐费，领取者到店出示餐券。商家核验并交餐后，平台按合约规则结算。

[打开公开站点](https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html#stores) · [当前交接](HANDOFF.md) · [功能地图](.agents/skills/verify-mealforward/features/README.md) · [整理验收](docs/verification/2026-12-15-main.md) · [GitHub Actions](https://github.com/3956ray/MealForward/actions/workflows/mealforward-product-v2.yml)

| 版本 | 用途 |
| --- | --- |
| GitHub `main` | V4 开发基线。保留 V2 历史订单与 V3 兼容逻辑。V4 的长期退款和永久停业流程用隔离环境验证。 |
| [Render 发布分支](https://github.com/3956ray/MealForward/tree/codex/mealforward-product-mvp-20261031) | 公开站点使用 V3 和 Monad Testnet 10143。测试资产无货币价值。合并到 main 不会发布此站。 |
| [菜单与登录重设计](DESIGN.md) | 独立分支 `codex/mealforward-redesign-20270101` 支持中、英、西语。选择钱包后在扩展中确认。新 UI 和 [V4 部署预检](t1-intents/product-v4/README.md) 尚未公开发布。 |

## 本地运行

使用 Node.js 22、npm、Foundry 1.9.0、Solc 0.8.28 和 PostgreSQL 17。命令从仓库根目录执行。首次构建如需下载编译器，可仅在构建命令前设置 `FOUNDRY_OFFLINE=false`。

```sh
npm ci --prefix mvp-contracts --ignore-scripts
npm ci --prefix t1-intents --ignore-scripts
npm ci --prefix t1-intents/mvp-client --ignore-scripts
forge build --root mvp-contracts --force
node mvp-contracts/scripts/escrow-digests.mjs | diff -u mvp-contracts/escrow-digests.sha256 -
npm run build --prefix t1-intents
node .agents/skills/verify-mealforward/scripts/run.mjs preview-v4
```

等待 `PREVIEW_READY`，打开本次输出的回环地址。使用本地测试钱包切换商家、支持者、领取者。按 Ctrl+C 后等待 `COMPLETE`，检查 `cleanup.json`。默认 PostgreSQL 路径为 `/opt/homebrew/opt/postgresql@17/bin`。详见[本机准备](t1-intents/product-v2/acceptance.README.md)和 [Pstack](.agents/skills/verify-mealforward/SKILL.md)。无需线上密钥、钱包或数据库。

## 快速复核

```sh
python3 -I mvp-contracts/scripts/verify-v4.py
node t1-intents/product-v4/deployment-readiness.mjs
npm run build:catalog --prefix t1-intents/mvp-client
```

[全量验证环境与边界](docs/verification/2027-01-01-contracts/README.md) · [三角色浏览器证据](docs/verification/2027-01-01-redesign/README.md)。部署预检默认仅比对编译产物，不读取私钥或广播交易。

## 测试

```sh
forge test --root mvp-contracts -vv
npm test --prefix t1-intents
MF_TEST_LOCAL_PROVIDER=1 npm test --prefix t1-intents/mvp-client
node .agents/skills/verify-mealforward/scripts/run.mjs verify-v4
node .agents/skills/verify-mealforward/scripts/run.mjs verify-closure-v4
node .agents/skills/verify-mealforward/scripts/run.mjs verify
```

服务端测试前设置 `MEALFORWARD_RUN_LOCAL_ACCEPTANCE=1 MEALFORWARD_RUN_LOCAL_SEED=1 MEALFORWARD_RUN_LOCAL_NONCE=1` 可一并跑隔离全栈、种子数据与 nonce 用例。两个 npm 测试入口会先生成相应的静态文件。CI 在单独的临时 PostgreSQL 实例中运行旧登录、账本和报价用例。浏览器验收、HTTP 验收、本人真实钱包签名分别记录。

旧版可选浏览器脚本通过 `PLAYWRIGHT_MODULE` 指定外部 Playwright 模块，默认解析 `playwright`。项目包不包含该浏览器依赖。Agent 浏览器操作以 [Pstack 验收规则](.agents/skills/verify-mealforward/SKILL.md) 为准。

## 代码导航

| 目录 | 内容 |
| --- | --- |
| [mvp-client](t1-intents/mvp-client/) | React 入口 `catalog-entry.jsx`，构建器 `build-catalog.mjs`，本地图片 `assets/`。参见[产品约束](PRODUCT.md)和[V3 源码索引](docs/juice-1/SOURCE-MAP.md)。 |
| [product-v2](t1-intents/product-v2/) · [product-v3](t1-intents/product-v3/) | HTTP、SIWE、链适配、工作进程、本地 V4 验收、已发布 V3 入口和历史目标。目录名称沿用之前的版本。 |
| [mvp-contracts](mvp-contracts/) | Solidity 源码、Foundry 测试、部署与构建指纹。 |
| [兼容服务](t1-intents/mvp/) · [数据库版本](t1-intents/supabase/) | 已有订单、身份验证与历史迁移所需。不要在实库重放。 |
| [验收记录](docs/verification/) · [产品演进](docs/product-evolution/mealforward-evolution.md) | 各次验收的日期、版本与适用范围。 |

旧演示站、CP30、早期试点工具及旧工作流可从 [V4 整理前快照](https://github.com/3956ray/MealForward/tree/archive/v4-before-cleanup-20261215) 查阅。[原 main](https://github.com/3956ray/MealForward/tree/archive/main-before-cleanup-20261215) 也已保留。根目录和 pilot 下的 vercel.json 用于阻止关联的历史项目随 main 自动部署。
