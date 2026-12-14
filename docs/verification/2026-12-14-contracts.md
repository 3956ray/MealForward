# MealForward 智能合约审计与 Pstack 回归 · 2026-12-14

[最新一轮 V4 专项验证](2026-12-14-v4-ledger.md)已补充随机测试、账务不变量、读取公式证明、静态提示分类和永久停业 HTTP 验收。下文保留首轮历史范围。

**结论**　V4 本地资金流程与本次核对的产品规则一致。已完成源码控制核对、构建复现、已有测试回归和两轮本地集成验证。独立安全审计仍未完成，本报告不能作为公网部署或迁移资金的批准。

基线为 [3956ray/MealForward 的 c5df53a](https://github.com/3956ray/MealForward/commit/c5df53a0374fd701408e48fc7f30becbdcfe8940)，分支 `codex/mealforward-v4-pstack-20261213`。审计对象为 `mvp-contracts/contracts/` 下的 ProductEscrowV4、ProductFunding、ProductCatalog。旧 ProductEscrow 与 V3 仅作构建和兼容性对照。未触碰 CP30、T0、现网 V3、云数据库、真实钱包或资金。

[第二轮工具验证](runs/2026-12-14-tools/README.md)补充了 Slither 源码结构与编译核对，以及 Halmos 独立规则模型验证。

## 资金去向

V4 用合成身份完成 HTTP 登录、发布、授权和资助，单价 7 TEST，共 3 份。仅在 Anvil 31337 推进区块时间。金额来自[验收断言](../../t1-intents/product-v2/acceptance-stack.mjs#L115)和[本轮 PASS](runs/2026-12-14T01-27-22-125Z-10b2557d/result.json)，未保存原始签名或完整调用轨迹。

| 份额 | 到期前状态 | 实际核对结果 |
|---|---|---|
| 第一份 | 已交餐 | 自动结算后商家余额为 7 TEST |
| 第二份 | 未领取 | 资助满 180 天时原付款人余额增加 7 TEST |
| 第三份 | 仍有有效餐券 | 第一次退款时仍为 ISSUED，券过期后原付款人累计增加 14 TEST |

合计 21 TEST = 14 退款 + 7 结算，最终链上 liability 为 0。订单显示首笔退款 1 份及正确到期时间，目录不再提供该批领取。领取者原生币余额在领取前后相同。此处的 180 天是每笔资助所在区块时间加 15,552,000 秒。平台承担提交工作，实际到账时间取决于交易确认。

## 规则、实现与证据

| 检查 | 源码依据 | 本轮证据与限制 |
|---|---|---|
| F02 目录和资助 | [目录版本、库存与请求记录](../../mvp-contracts/contracts/ProductCatalog.sol#L73)，[资助](../../mvp-contracts/contracts/ProductFunding.sol#L66)核对条款、数量、金额和双方余额变化 | ProductFunding 17 项通过。V4 集成先授权再资助，不覆盖钱包原子批处理。 |
| F03 领券 | [claim](../../mvp-contracts/contracts/ProductEscrowV4.sol#L367)核对发券角色、冷却、代次和批次到期，私券访问由服务层处理 | 本地原会话取券成功，策略为 7200 秒。未验证正式时长、跨版本身份和真实用户授权。 |
| F04 交餐及付款 | [redeem](../../mvp-contracts/contracts/ProductEscrowV4.sol#L451)核对用餐时段和签名许可，[settle](../../mvp-contracts/contracts/ProductEscrowV4.sol#L483)检查门槛，向批次所属店主转账 | Foundry 交餐时刻 1743562800，第 179 秒返回 SettlementTooEarly，第 180 秒触发 Settled，金额 7,000,000 最小单位。HTTP 另验自动结算。签名和商家声明无法证明线下实物已交付。 |
| F05 长期未用 | [逐份资格](../../mvp-contracts/contracts/ProductEscrowV4.sol#L250)和[原路退回](../../mvp-contracts/contracts/ProductEscrowV4.sol#L301) | [V4 回归](../../mvp-contracts/test/ProductEscrowV4.t.sol#L133)覆盖两批独立时钟、到期前 1 秒与到期时刻、有效券交餐或过期、退款重放、转账失败回滚、分页输入及守恒。 |
| F05 永久停业 | [closeStore](../../mvp-contracts/contracts/ProductEscrowV4.sol#L227)与长期未用分开核算 | V4 单测覆盖部分退款后停业、撤券、冷却释放及剩余退款。[兼容版集成](runs/2026-12-14T01-28-11-941Z-26375d65/result.json)另验永久停业、原请求重复读取、跨店再领及商家手动结算。V4 停业端到端和浏览器流程仍待验证。 |

## 复现与证据质量

- [操作步骤](../../.agents/skills/verify-mealforward/features/contracts.md) · [按名称记录的结果和源码摘要](runs/2026-12-14-contracts/evidence.json) · [六项编译摘要](runs/2026-12-14-contracts/escrow.sha256)。在固定提交的独立副本上使用本地依赖、Foundry 1.9.0、Solc 0.8.28、OpenZeppelin Contracts 5.6.1 和 Node 24.21.0。三版创建字节码及运行时代码模板均与仓库基准一致。部署会填入不可变量，本比较不能确认任何已部署地址。
- Forge 共 127 通过、0 失败、0 跳过。V4 7、V3 49、兼容版 37、Funding 17、门店账务 5、停业 4、早期 MVP 8。仅 7 项直接实例化 V4，其他版本的随机测试不能计入 V4。构建输出共 101 条 lint 提示，含历史代码和测试。已核对上述时间轨迹，未逐项定性其余提示，数量不代表漏洞数。
- [V4 环境](runs/2026-12-14T01-27-22-125Z-10b2557d/doctor.json)与[清理](runs/2026-12-14T01-27-22-125Z-10b2557d/cleanup.json) · [兼容版环境](runs/2026-12-14T01-28-11-941Z-26375d65/doctor.json)与[清理](runs/2026-12-14T01-28-11-941Z-26375d65/cleanup.json)。两轮均为独立 PostgreSQL 17、Anvil 31337、真实本地 HTTP。页面与目录均返回 200，前端摘要一致，worker READY。结束后 HTTP/RPC 关闭、数据库停止、临时实例移除，每轮 3 份证据的摘要复核一致。
- GitHub 上 c5df53a 仅更改 HANDOFF，查询该提交未见 push 触发的产品 Actions。上一个[成功的产品工作流](https://github.com/3956ray/MealForward/actions/runs/49140198879)对应 3d860aa。当前提交的 [Vercel experience-sandbox](https://vercel.com/mangsengs-projects/mealforward-experience-sandbox/2pqpaz6rT8pHiTGtLwzc6s94x6vN) 状态为 failure，原因未查。未取得同一提交的 Actions 原始摘要。
- 验证器对两轮记录、单独 V4 和离线归档均通过。副本中去掉单测、改为跳过或失败、把兼容版当作 V4 均被拒绝。归档只支持一致性检查。

## 审计边界与下一步

按 [OWASP SCSVS](https://scs.owasp.org/SCSVS/) 的架构、代码、业务逻辑和授权类别组织控制核对，参考 [OWASP 项目](https://github.com/OWASP/owasp-scs)、[Foundry](https://github.com/foundry-rs/foundry) 和 [OpenZeppelin Contracts](https://github.com/OpenZeppelin/openzeppelin-contracts)。未做全标准认证、独立漏洞审计或形式化证明。规则以[项目退款决策](../superpowers/2026-11-11-unused-funding-refund.md)为准。

1. 优先补齐 V4 原生的多批次、跨店账务守恒回归，分别核对全局、门店、批次和最终余额，避免沿用旧版覆盖数字。
2. 使用一次性 V4 厨房单独核对永久停业、冷却释放、已交餐保留、退款订单和最终余额。再单独验证真实钱包与浏览器。未重新核实任何公网部署。
3. 发布前由独立审计方复核资金规则、角色管理、剩余 lint 项和目标部署配置。保留当前版本隔离及原交易恢复流程。未知交易只核对原请求与哈希。
