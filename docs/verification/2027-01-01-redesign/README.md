# MealForward · 2027-01-01 本地验收

验证提交 `d78ddc29bde6b20607ab8a32008d36507e1b0d7b`，基于 P0 分支 `dfc085b`。在 macOS、Node 24.21.0、PostgreSQL 17、Anvil 31337、Chrome 及合成钱包上运行。日期以北京时间记录，运行目录以 UTC 命名。测试资产无货币价值。

## 可以复核的结果

| 路径 | 实际结果 | 证据 |
| --- | --- | --- |
| 访客、支持者、领取者、商家 | 选择钱包后直接进入确认，关闭无副作用。发布、精确额度、付款、按时段领取、验券、交餐、结算有记录 | [两次浏览器操作](browser.md) |
| 链上对账 | 最终轮的新增付款 7、领取者 Gas 0、商家收入 7，托管先从 63 到 70，再回到 63。原批次按已资助版本匹配，领取与新付款可分属不同批次 | [独立回读](ledger.json) · [检查脚本](check-browser-ledger.mjs) |
| Pstack HTTP | V4 到 180 天的部分退款、有效券保留、过期退款、自动结算。V4 永久停业后可在第二家厨房领取，26 资助 = 7 已结算 + 14 已退 + 5 仍托管。兼容合约的停业场景单跑 | [三套 HTTP 用例与浏览器实例](pstack.json) |
| 前后端 | 前端 228、服务与兼容性 365，均无失败和跳过。独立 Anvil 适配器通过。两份生产依赖审计均报告 0 个已知问题 | [运行方式](../../../README.md) |
| 合约 | Foundry 146，6 个产物摘要一致。完整模式包含临时流动性、资金守恒、16,384 组模糊输入、6,144 次状态序列调用、Slither 指定检查与 Z3 账务公式验证 | [报告及限制](../2027-01-01-contracts/README.md) |

## 复跑

按 [Pstack](../../../.agents/skills/verify-mealforward/SKILL.md) 安装依赖，先构建界面再启动。初次开发中有一次构建与服务包哈希不一致，被预检拒绝并清理。固定提交后的三套 HTTP 及第二轮浏览器均使用同一构建。

```sh
npm run build:catalog --prefix t1-intents/mvp-client
node .agents/skills/verify-mealforward/scripts/run.mjs preview-v4
```

等到 PREVIEW_READY 后，使用本轮打印的回环地址。身份选择器位于页面底部。按第二轮步骤操作，在首次自动结算后、停止实例前，另开终端从项目根目录运行以下命令。该脚本仅适用于一轮种子加一份 7 TEST 的案例。

```sh
node docs/verification/2027-01-01-redesign/check-browser-ledger.mjs <运行目录名>
```

然后 Ctrl+C，等待 COMPLETE 并复核清理。原始记录只留在本地。正式资产、真实扩展、真实交餐、公开网络部署、生产值守和独立安全审计均未覆盖。本轮没有为新版本改变原合约逻辑。已有 Forge lint 99 条警告仍需复核。
