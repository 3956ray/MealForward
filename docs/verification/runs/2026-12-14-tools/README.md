# V4 专业工具核对 · 2026-12-14

基线 [c5df53a](https://github.com/3956ray/MealForward/commit/c5df53a0374fd701408e48fc7f30becbdcfe8940) · [首轮合约报告](../../2026-12-14-contracts.md) · [Pstack](../../../../.agents/skills/verify-mealforward/features/contracts.md)

**实际合约**　[Slither](https://github.com/crytic/slither) 0.11.6 通过 Python API 和 Solc 0.8.28 解析隔离副本中的 ProductCatalog、ProductFunding 和 ProductEscrowV4，三份项目源码共 818 行。编译共含 20 个定义，包含库和依赖。核对结果见 [layout.json](layout.json) 和 [检查脚本](check_layout.py)。

| 核对项 | 结果 |
|---|---|
| 继承关系及版本 | V4 包含 ProductFunding、ProductCatalog，版本返回 4 |
| 规则常量 | 结算等待 180 秒、长期未用 15,552,000 秒、展示许可 120 秒、单次最多 50 份、UTC 偏移 480 分钟 |
| 账务返回结构 | 全局与店铺共用 15 个字段，批次 10 个字段。字段名称和类型符合检查表，字段值的正确性另行验证 |
| 编译一致性 | 创建代码与运行时模板 SHA-256 均与仓库 V4 基准相同 |

第一次用 Slither 行数统计器的默认配置编译时，未启用优化的运行时代码为 33,993 字节，编译器提示超过 24,576 字节。按仓库使用 Cancun 和 200 次优化后为 **22,547 字节**，比该提示阈值小 2,029 字节。两次构建配置不同。模板比对无法确认任何部署地址。

**独立规则模型**　[Halmos](https://github.com/a16z/halmos) 0.2.0 与 Z3 4.12.6 在 Foundry 1.9.0 下运行 [Policy.t.sol](Policy.t.sol)。[5 项通过，0 项失败，0 条阻塞路径](halmos.json)。测试覆盖 180 秒与 180 天的换算及边界、不同资助时间对应的到期顺序、终态与交餐及有效券的互斥分类、先退后付和先付后退对另一批次余额的影响、两店合并负债与其中一店停业的待退金额。另在临时副本中仅将 WAIT 从 180 改为 181，保持预期值不变，时钟检查[按预期失败](negative-control.json)。

模型使用 uint64 输入，计算先扩展至 uint256。各状态的金额由外部输入，假定分类和初始金额正确。无代币调用、真实存储或 worker。模型可检查公式内部一致性，无法证明实际合约的每条状态转换都满足公式。Slither 仅用于结构、常量和编译一致性检查，未运行漏洞检测器。未运行 Echidna、Medusa、Mythril 或 Certora。首轮剩余 lint、V4 停业集成和独立安全审计仍待完成。

## 复核

从仓库根目录运行 `python3 docs/verification/runs/2026-12-14-tools/verify.py`。这项只读核对会验证归档哈希、三个源文件、两项 V4 编译基准、模型的时间常量、五个测试名和对照失败。归档不提供第三方签名。

重新执行时使用隔离的 Python 3.12 环境和上面的工具版本。使用本地 Solc 0.8.28 的绝对路径设置 FOUNDRY_SOLC。项目锁定的 OpenZeppelin Contracts 5.6.1 必须已在 mvp-contracts/node_modules 内。以下命令将新结果留在临时目录，不覆盖归档。

```sh
set -eu
export FOUNDRY_OFFLINE=true
proof=$(mktemp -d)
archive="$PWD/docs/verification/runs/2026-12-14-tools"
(cd mvp-contracts && python3 "$archive/check_layout.py") > "$proof/layout.json"
diff -u "$archive/layout.json" "$proof/layout.json"
mkdir -p "$proof/model/src" "$proof/model/test"
cp mvp-contracts/foundry.toml "$proof/model/"
cp "$archive/Policy.t.sol" "$proof/model/test/"
(cd "$proof/model" && halmos --contract Policy --solver-timeout-assertion 15000 --solver-threads 2 --json-output "$proof/halmos.json")
```

每项应有正常返回路径、零阻塞和零反例。运行耗时可能不同。复验对照时仅在该临时目录另建模型副本修改 WAIT，并用 `--function check_timing` 筛选。保留成功及失败证据并注明版本。
