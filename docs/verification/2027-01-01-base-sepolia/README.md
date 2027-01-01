# Base Sepolia V4 演练 · 2027-01-01

产品基线 9db768e。后续提交补充回执断言、计时测试与证据。未向公共链发送交易，未切换服务、数据库或历史订单。

## 84532 读链和本机分叉

使用 [Base 网络参数](https://docs.base.org/get-started/connect-to-base) 和 [Circle 测试 USDC 地址](https://developers.circle.com/stablecoins/usdc-contract-addresses)。[两轮记录](fork.json) 中每组第一项是公共 RPC 的只读数据，第二项是本地 Anvil。运行前按[合约预检](../../../t1-intents/product-v4/README.md)构建产物，从仓库根目录运行 `node t1-intents/product-v4/base-fork.mjs`。需要能读取最终确认区块状态的 RPC。程序自行关闭分叉。

- 两个高度分别检查代币代理、实现地址与代码、符号和精度。升级后需重新独立核对。临时地址只在分叉上部署 V4，部署消耗 4,983,797 gas。该数字没有包含公开网络的 L1 数据费估算。
- 第二轮核对授权事件、交易字段和 allowance，7 USDC 通过，增加一个最小单位的错误申报被拒。没有测试 USDC 实际划转。分叉加速出块，不代表公共网络的确认速度。
- 两次 latest 与 finalized 的区块时间差为 1422 和 1217 秒，不能据此推断每笔交易耗时。页面保持挂载时前 16 次查询后每 30 秒查原回执，最多追加 90 次。计时测试覆盖确认即停和超时。最终性要求未降低。领取可用时间可能缩水，交餐后 180 秒是合约最早可结算时间。正式试点前须验证剩余取餐时间、后台队列和实际等待体验。
- MetaMask 和 Phantom 的 EIP-1193 模拟登录经过 SIWE 签名及界面测试。未验证真实插件、移动端跳转或真实商户交付。

## 31337 和合约回归

服务端 368 项、前端 231 项通过。当前三组 Pstack 为 HTTP + PostgreSQL 17 + Anvil 三角色合成账户集成。浏览器上一轮结果见[独立记录](../2027-01-01-redesign/README.md)。[合约报告](contracts.json) 含 146 项测试、模糊测试、状态不变量和选定 Slither 检查。临时余额测试覆盖短期余额不会增加可支付额度。未作独立审计，仍有 Forge lint 警告。

## 公开试点的前置条件

需独立部署、发券、验券账户和测试 ETH，复核费率上限及 L1 费用预留，隔离数据库与域名，配置签名服务、常驻结算进程和历史目标路由。现网入口仍沿用原配置。公开部署后需对照实际代码与权限，实测两款扩展及小额测试币资助、领取、核销、结算、退款。

[三轮断言和清理摘要](pstack.json) · [合约及证据核验](checks.json) · [产品基线 CI](https://github.com/3956ray/MealForward/actions/runs/53115636413) · [新增测试 CI](https://github.com/3956ray/MealForward/actions/runs/53115921873)。原始 doctor 含本机路径，留在本机。重新运行时使用新生成的三个 ID。

```sh
set -e
d=$(mktemp -d)
MF_TEST_LOCAL_PROVIDER=1 npm test --prefix t1-intents/mvp-client
npm run build:catalog --prefix t1-intents/mvp-client
MEALFORWARD_RUN_LOCAL_ACCEPTANCE=1 MEALFORWARD_RUN_LOCAL_SEED=1 MEALFORWARD_RUN_LOCAL_NONCE=1 npm test --prefix t1-intents
forge test --root mvp-contracts --chain-id 84532 --fuzz-seed 0x84532 --json > "$d/base.json"
skill=.agents/skills/verify-mealforward/scripts
for mode in verify-v4 verify verify-closure-v4; do
  node "$skill/run.mjs" "$mode" > "$d/$mode.log"
  tail -1 "$d/$mode.log"
done
# Replace each ID below by the corresponding evidence directory name
node "$skill/check-contracts.mjs" "$d/base.json" V4_ID COMPAT_ID CLOSURE_ID
```
