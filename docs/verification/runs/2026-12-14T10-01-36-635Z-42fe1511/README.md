# F06 · 2026-12-14 钱包选择与取消

源码 bb8d117，范围为支持者登录。本次没有使用真实钱包签名、付款或广播交易。没有复验其他角色、停业或退款。

## 操作与观察

1. 运行 `node .agents/skills/verify-mealforward/scripts/run.mjs preview-v4`。PREVIEW_READY 后核对 doctor、provenance 与 seed。UI 与目录均返回 200，V4、本地链 31337、worker READY，页面脚本摘要一致。
2. 在 Chrome 选择支持者，再点击钱包登录。[选择器](mealforward-wallet-picker.jpg) 显示独立的 MetaMask、Phantom 和本地测试钱包。没有重复的浏览器钱包入口。
3. 仅同意本地测试钱包连接。[账户核对](mealforward-wallet-review.jpg) 显示脱敏地址，未弹出签名确认。点取消，弹窗消失且仍未登录。
4. 重连并选择更换钱包，回到钱包列表。点击关闭后、再次打开并按 Esc 后，均回到未登录状态。
5. 再次连接，主动点击签名登录并拒绝本地签名。页面回到可重试的列表并提示已取消。重新连接，点击签名登录并确认本地签名，出现退出登录。退出后恢复钱包登录按钮。
6. 关闭临时页，停止 preview。cleanup.json 确认 HTTP、RPC、PG 停止，临时目录已移除，证据保留。另用本机静态构建核对[英文选择器](mealforward-wallet-en.jpg)，两个扩展按品牌显示，Close 生效。该静态页面没有后端，仅检查排版，未点击真实扩展。已关闭静态服务。

## 复验

`npm run build:catalog --prefix t1-intents/mvp-client` 构建通过。`MF_TEST_LOCAL_PROVIDER=1 npm test --prefix t1-intents/mvp-client` 本地 202 项通过。连接与签名等待时取消、过期结果和切换账户由组件测试覆盖。外部扩展自己的窗口仍需在扩展里拒绝。进入本目录运行 `shasum -a 256 -c SHA256SUMS` 复核保留文件。
