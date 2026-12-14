# 2026-12-14 · V4 审计交付与 Pstack 复验

复验代码为 [138ddfe](https://github.com/3956ray/MealForward/commit/138ddfeb2c01d5d5a8ec8b33bd6a8e868b361a8d)。本地与远端起点均为 c5df53a，补丁冲突与空白检查通过，30 个交付文件逐字节匹配审计副本和 ZIP。保留主仓库前两轮本地 Pstack 与审计记录。未改合约实现、产品运行逻辑、数据库或依赖。后续提交只涉及该分支的自动预览限制、交接及证据。

## 复验结果

| 范围 | 本次观察 |
|---|---|
| [Foundry 测试](runs/2026-12-14-v4-sync/tests.json) | 134/134，其中直接 V4 14 项。四组各 256 个样本，64 轮 × 32 步不变量，业务调用 2,048 次，无回退或丢弃。Forge 提示部分可选 target/exclude 探测方法返回 revert，实际执行的 handler 与次数已核对 |
| [时钟](runs/2026-12-14-v4-sync/timing.txt)与[构建摘要](runs/2026-12-14-v4-sync/escrow.sha256) | 交餐后第 179 秒拒绝，第 180 秒成功，6 项摘要与基准一致 |
| [公式](runs/2026-12-14-v4-sync/proof.json)与[结构](runs/2026-12-14-v4-sync/layout.json) | Slither 与 Z3 在有效账务前提下验证五条合约读取路径，独立 Halmos 模型另有五项通过。预期负债加 1 和等待时间改为 181 秒分别触发失败 |
| [静态指标与提示分类](2026-12-14-v4-ledger.md) | CK 表和 Forge Lint 101 项的位置及分类与归档一致，三份目标源码有 36 项提示 |
| [V4 长期未用](runs/2026-12-14T04-44-42-334Z-392a19dc/result.json) | 180 天到期先保护有效券，再验证过期退款及平台自动结算 |
| [兼容版停业](runs/2026-12-14T04-45-25-791Z-e9d70791/result.json) | 取消未用券、原退款请求重查、跨店领取及手动结算 |
| [V4 永久停业](runs/2026-12-14T04-46-27-361Z-f2d01b45/result.json) | 第一家店退款 14、延迟结算 7。原用户在第二家店领取，剩余负债 5，合计 26 TEST |
| [完整测试与清理摘要](runs/2026-12-14-v4-sync/summary.json) | 前端 198、后端 332、合约 134，合计 664，通过且无跳过。随机样本未重复计入总数。三轮 HTTP、PG17、Anvil 31337 均停止，独立目录清理后重新校验了 9 份证据 |

依照 [Pstack 合约步骤](../../.agents/skills/verify-mealforward/features/contracts.md) 重建、复跑场景及检查器。检查器还拒绝了仅 255 次随机样本、一次不变量回退以及混用停业场景的临时副本。历史归档使用 --recorded 与 --ledger 分别核查。新结果绑定上述复验提交，在该提交的干净副本完成构建后，可将后续提交的证据目录复制到相同位置进行比对。新复验使用自己的运行 ID。

```sh
MF_TEST_LOCAL_PROVIDER=1 npm test --prefix t1-intents/mvp-client
MEALFORWARD_RUN_LOCAL_ACCEPTANCE=1 MEALFORWARD_RUN_LOCAL_SEED=1 MEALFORWARD_RUN_LOCAL_NONCE=1 node --test --test-concurrency=1 t1-intents/product-v2/*.test.mjs t1-intents/mvp-runtime.test.mjs t1-intents/mvp/http.test.mjs
```

**边界**　此次复跑为合约、HTTP 与本地链集成验证。没有重做浏览器流程、外部钱包或公网交易。永久停业页面仍待验收。静态度量与条件公式验证不能证明完整合约安全。未做独立安全审计，仍需复核事件顺序及目标链最坏执行成本。保留 [前次浏览器证据](2026-12-14-wallet-regression.md)。
