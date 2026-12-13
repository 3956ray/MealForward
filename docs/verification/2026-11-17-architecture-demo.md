# MealForward 架构与演示核验（2026-11-17）

用户所称 MIRROR 在本次搜索的当前代码/规格中未找到独立命名；本文按 MealForward 理解。

本轮重新执行 verify-v4，真实 HTTP + PG17 + Anvil31337 完整场景 PASS；证据 runs/2026-11-17T13-02-49-013Z-007086f9。cleanup.json 确认自有服务停止、scratch移除、证据保留。本次未重编译、未跑全套测试或浏览器；使用当前已有构建，doctor核对所服务bundle与磁盘hash。此前11月17日浏览器只证明导航语言路径。公网状态未重查。

结论：本地V4后端/链路可运行，可作分层技术演示；尚不能认证完整角色UI演示或生产就绪。正式演示前必须彩排商家、资助者和领取者全流程。impact提示原因未确认；真实钱包、移动端及V4独立安全审计未完成。

架构：React目录前端和钱包 → Node HTTP/SIWE/API → PostgreSQL会话/业务锁/队列/交易恢复；后台worker经chain-adapter与RPC调用链上Escrow。ProductCatalog、ProductFunding为抽象继承基础，V4是完整托管生命周期合约，不是三个独立部署的微服务。钱包负责用户交易，平台身份代付Claim/自动结算/退款Gas。链上存款与转账权威，数据库负责执行协调和私密凭证；后端不是任意支配托管款的钱包。

状态：Available→Claimed→HandedOver→Settled。有效期/代次防旧券复用；短时展示permit，商家先检查/取得唯一处理权再实际交餐；合约只能核验授权及状态，不能证明线下真实吃饭。交餐180秒后允许结算，worker发交易，固定商家收款。180天退款逐批按资助区块时间计算；有效券保留到期；永久停业另走即时撤销未交餐券规则；退款固定原payer。自动执行依赖worker/RPC/Gas，非合约定时自运行。

演示启动（仓库根）：先在mvp-contracts执行forge build；npm run build:catalog --prefix t1-intents/mvp-client；node .agents/skills/verify-mealforward/scripts/run.mjs preview-v4。等PREVIEW_READY，检查doctor，只打开打印的随机URL。预置一厨房三餐品七份资助，选择本地测试身份再登录。顺序：公开浏览→支持者资助并查支持记录→领取者领券/出示码→商家验券/取得处理权/交餐→等待至少180秒及确认后展示结算。资金UI仍须预演。180天规则用verify-v4独立脚本演示时间推进，不能称真实等180天或普通UI可快进。结束Ctrl+C，核查cleanup，保存证据。不得连接真实资金或清空旧数据。

历史问题（HANDOFF历史记录，不是本轮重新复现）：UNKNOWN/拒签无法证明未广播→持久化原请求与交易，只查原hash，显式最终nonce作废证据才解除；平台nonce竞争→共享PG根锁和outbox、跨目标pending协调；外部fund漏索引和跨店阻塞→逐店核算、10块分页、独立退避；两步approve/fund→能力与实现pin验证的原子批处理，不支持则明确两步；自动结算→V3固定收款人允许第三方触发；长期未用款→独立V4逐份退款，不改旧版本资金；部署artifact元数据差异→核验canonical ABI/runtime/immutable范围，不放松实际代码门禁；V4 stack-too-deep→拆分辅助函数。测试证据不代替独立安全审计。
