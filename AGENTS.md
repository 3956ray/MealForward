# Agent 接手与交接强制规则（2026-10-23 起，用户明确要求）

**任何 Agent 开始开发前必须先阅读仓库根目录的 [HANDOFF.md](HANDOFF.md)**，再按其中「当前真源、实际部署、实库状态、安全红线、下一步」验证，而不是直接沿用旧聊天或旧 CP30 文档。以下要求覆盖旧 AGENTS.md 中「当前版本」字样，但不撤销旧数据冻结/资金安全条款：

1. **每次开发阶段结束，都必须更新根目录 `HANDOFF.md`，然后才允许向用户汇报交付完成**。完成包括提交代码、改动配置/迁移、部署/回滚及人工验收阶段；若本轮仅做只读检查，也更新证据与待办状态（必要时提交文档）。禁止因“已有交接文档”而跳过。
2. 文档必须让陌生 Agent **不用依赖聊天即可接手**：准确 GitHub 仓库/分支/HEAD 与 PR、代码路径/命令、最新部署 Commit/服务 ID/URL/模式、数据库 Project/迁移/最少权限/实际记录和状态、链与合约固定目标、CI PASS/FAIL 与可打开的验收链接、用户已完成/未完成的人类签名、BLOCKERS、安全风险、下一步可执行步骤及回退预案。
3. 将「已通过 CI」「真实公网已测试」「用户真实钱包验证」「仅源码已完成」「待人工测试」严格分开。推送或部署之后重新查询实际 HEAD、部署状态及实库；若 CI 尚未结束必须标记 pending，不得写 PASS。旧交接若冲突，以当前只读实况为优先。
4. **绝不**向 Markdown、GitHub、日志或聊天粘贴密码、DSN、JWT、Session/CSRF、私钥、原始签名、Journal 或真实受助者隐私。只能记录服务名、非敏感角色名、公链交易 Hash 和脱敏运行结果。
5. 当前 T1-C/T1-D/T1-E/T1-F 是隔离的 Monad Testnet 云试点，不得把本机旧 CP30 PREPARED #3560 自动恢复、覆盖、合并或重建。旧 T0 StoreEscrow 不升级；UNKNOWN 仅恢复原 Nonce/Hash，**不可重发**；链上 `issue()` 不验证 Recipient Consent，`settle()` 仍有 180 秒强制窗口问题 (#17)，**禁止打开商家结算**。
6. 准备使用真实 MetaMask 前必须完成源代码、权限、实库、部署和外部公网门禁；实际签名/交易由用户本人明确点击确认，Agent 不得假称已广播或已完成。

## 目前维护范围

- 在 [main](https://github.com/3956ray/MealForward/tree/main) 基础上开发。参照 [README](README.md) 区分现网 V3、V4 本地候选、旧版本兼容测试和设计任务。
- 使用 [Pstack 验证技能](.agents/skills/verify-mealforward/SKILL.md) 和 [功能地图](.agents/skills/verify-mealforward/features/README.md)。用隔离的测试数据。浏览器、HTTP、CI 与本人真实钱包结果分开记录。
- 旧 CP 和试点的 [完整冻结规则](https://github.com/3956ray/MealForward/blob/3aecdb492adee069285707019d0621d521ec7c71/AGENTS.md) 继续适用于相关数据与历史版本。只读查阅历史时使用归档标签。不得启动旧进程、修改冻结记录或恢复旧账本。
- 不得将测试工作流用作部署脚本。发布、迁移、链操作和恢复已有订单均以用户明确授权的范围为准。
