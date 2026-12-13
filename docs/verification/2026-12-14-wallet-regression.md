# 2026-12-14 · 钱包登录、验券和善意足迹

本次验收限定于 [25a46fe](https://github.com/3956ray/MealForward/commit/25a46fe2f4605401530b009ef66d4ee4834ce14d) 的 V4 本地环境。下列目录使用 UTC 命名。浏览器使用 Chrome 与本地合成钱包，测试资产无货币价值。扫码组件只把六位数字填入输入框，商家仍须点击检查并确认实际交付。

## 1. 构建与实例

从仓库根目录执行 [验证技能](../../.agents/skills/verify-mealforward/SKILL.md) 的构建、摘要比对与 verify-v4、preview-v4 命令。浏览器只打开本次 preview-v4 输出的网址。核对 [启动记录](runs/2026-12-13T17-08-34-393Z-0efc6b3b/provenance.json)、[实例](runs/2026-12-13T17-08-34-393Z-0efc6b3b/doctor.json) 和 [预置数据](runs/2026-12-13T17-08-34-393Z-0efc6b3b/seed.json)。隔离 PG17、Anvil 31337、V4，目录和页面返回 200，浏览器包摘要与构建相符。另一个实例的 [HTTP 回归](runs/2026-12-13T17-08-52-964Z-d9cdc4f6/result.json) 覆盖 SIWE、注册发布、精确授权、领取、模拟 180 天部分退款、有效券保护、过期退款及自动结算。该实例的时间推进只用于 HTTP 场景。

## 2. 浏览器操作与实测

- F06 商家拒签后保持未登录，提示可重试。重试成功后「我的」显示与实例相符的脱敏账户。商家在管理页切换至支持者、支持者在订单页切换至领取者，两次均退出原账户且隐藏原记录。
- F02 商家发布冬日蘑菇饭，全天可用，每份 6 TEST 共 3 份。支持者单独授权及资助 2 份，支持记录显示 12 TEST。领取者看到可资助余量 1 份。
- F03 领取成功，原钱包可见有效期，生成六位短码和二维码。切换商家后要求原钱包登录。操作记录的一处 oldActions 为 true，宽泛匹配命中公开说明“到店时再生成短时取餐码”。复核使用实际按钮、输入框、二维码和短码状态。未保存原链接、码或签名。
- F04 商家可见相机入口，本轮手输短码，检查同一餐品并取得处理权。勾选模拟交付前按钮禁用。确认后查询原操作，显示交餐已确认、6 TEST 待结算，随即关页。
- F06 同一已使用餐券，退出和未签名状态均只提示登录。支持者签名后得到 VOUCHER_NOT_FOUND，无餐券详情。原领取者签名后显示已使用，生成按钮存在但禁用。再切换至商家，链接输入框、按钮、二维码和短码均消失。当前非持券提示仍含通用错误码，未透露持有人。
- [操作记录](runs/2026-12-13T17-08-34-393Z-0efc6b3b/actions.json) · [拒签](runs/2026-12-13T17-08-34-393Z-0efc6b3b/01-rejection.jpg) · [账户](runs/2026-12-13T17-08-34-393Z-0efc6b3b/02-wallet.jpg) · [发布](runs/2026-12-13T17-08-34-393Z-0efc6b3b/03-published.jpg) · [切换](runs/2026-12-13T17-08-34-393Z-0efc6b3b/04-switched.jpg) · [资助](runs/2026-12-13T17-08-34-393Z-0efc6b3b/05-funded.jpg) · [验券入口](runs/2026-12-13T17-08-34-393Z-0efc6b3b/06-scanner.jpg) · [待结算](runs/2026-12-13T17-08-34-393Z-0efc6b3b/07-pending.jpg) · [统计页](runs/2026-12-13T17-08-34-393Z-0efc6b3b/08-impact.jpg) · [结算结果](runs/2026-12-13T17-08-34-393Z-0efc6b3b/09-settled.jpg)

## 3. 核账与清理

用本次 doctor 的回环 RPC 读取回执、区块、事件、余额和 accounting。支持者授权及划入托管各 12 TEST，平台提交领取，商家提交交餐，平台提交结算。按同批次、同券和同收款人核对，交餐交易没有代币转账。合约可结算时间为交餐后 180 秒。[第 57 秒](runs/2026-12-13T17-08-34-393Z-0efc6b3b/waiting.json) 商家增量 0，托管余额与负债同为 75 TEST。[第 184 秒](runs/2026-12-13T17-08-34-393Z-0efc6b3b/settled.json) 平台结算，商家增量 6，托管余额与负债同为 69 TEST。重开浏览器并刷新原处理及结算，交餐确认、已结算 6 TEST 一致。善意足迹显示预置 7 加新增 2 等于 9，8 份可领，1 份已送出且已结算，无重复计数。

仅退出本轮标签页，对 preview-v4 发送 SIGINT。两轮 [浏览器环境](runs/2026-12-13T17-08-34-393Z-0efc6b3b/cleanup.json) 与 [HTTP 环境](runs/2026-12-13T17-08-52-964Z-d9cdc4f6/cleanup.json) 的 HTTP、RPC、PG 和独立目录均已清理。[浏览器清理前摘要](runs/2026-12-13T17-08-34-393Z-0efc6b3b/before-cleanup.json) 的 16 个文件及 HTTP 的 3 个文件清理后逐个重算一致。截图经过本机文字和条码筛查。

## 验收后回归

```sh
MF_TEST_LOCAL_PROVIDER=1 npm test --prefix t1-intents/mvp-client
MEALFORWARD_RUN_LOCAL_ACCEPTANCE=1 MEALFORWARD_RUN_LOCAL_SEED=1 MEALFORWARD_RUN_LOCAL_NONCE=1 node --test --test-concurrency=1 t1-intents/product-v2/*.test.mjs t1-intents/mvp-runtime.test.mjs t1-intents/mvp/http.test.mjs
forge test --root mvp-contracts -vv
node mvp-contracts/scripts/escrow-digests.mjs | diff -u mvp-contracts/escrow-digests.sha256 -
```

前端 198/198，服务端含兼容测试 332/332，合约 127/127。默认服务端跳过的三项在上述全开关复跑中均通过。独立测试共 657 项，六项构建摘要一致。扫码组件使用合成图像和真实 jsQR，覆盖前导零、无关二维码、拒绝权限及关闭后才授权。无实体相机、外部钱包或公网交易验收。F05 永久停业浏览器路径、移动端、多标签并发仍需独立验证。

本次仅修复现有签名登录的账户绑定与会话隔离，保留原身份模型。服务端在浏览器携带会话校验头时，私有读取也核对其与 Cookie 的匹配。兼容旧客户端的无校验头读取仍要求有效 Cookie。未修改合约、结算规则或部署。代码、测试和证据保存在 [独立分支](https://github.com/3956ray/MealForward/tree/codex/mealforward-v4-pstack-20261213)。
