# F06 — One wallet choice and verified login

## Entry

Use [preview-v4](../SKILL.md) after PREVIEW_READY. Confirm the loopback origin and 31337. Select a synthetic identity in 选择本地测试身份. Start signed out. Test the header 钱包登录 entry and [F02](funding.md) or [F03](claim.md) meal entry separately.

## Connection and SIWE

1. Open the picker. Expect MetaMask and Phantom rows with their own names and logos. Missing wallets show 未检测到 and are disabled. No generic Browser wallet, automatic connection or signature on page load, discovery or picker open. The local bridge adds 本地测试钱包（非MetaMask）. Use only that row for browser approvals here.
2. Select the row **once**. Confirm the connection in the local prompt. The app should check the selected provider, account, verified target network and login challenge, then request the SIWE signature directly in the same wallet. No intermediate site button is required. The local bridge simulates both prompts with browser confirmation dialogs. A connected account alone has no private access.
3. For this synthetic login verify the expected loopback origin, test account, 31337 and sign-in purpose. Approve only the login message. There should be no payment, token approval or gas request. After server verification, compare the masked 我的 account with the synthetic role in memory. A merchant with a kitchen sees 商家工作台. A meal-initiated login resumes that selection for review, without submitting a claim or payment.
4. Sign out via 我的 → 退出登录. Check private content disappears. While signed in, switch the local identity directly with a voucher, draft or order visible. Verify old content, code, QR and link field disappear and a fresh sign-in is required. Follow [F03](claim.md) for wrong-wallet checks. Public help text that mentions a code cannot establish access.

## Cancellation and provider isolation

- Close the picker with 关闭 and Escape. Reject connection and signature individually, check for a retryable message and no session. Retry after cancellation. A cancelled meal choice must not reopen during an unrelated login.
- During a pending request use 取消 or 关闭 where the browser permits. Reject any still-open wallet prompt separately. A native modal can block page interactions. Use delayed test providers for the pending-state controls, stale replies, account or network changes, duplicate clicks and cancellation after signing. Distinguish those tests from observed browser actions.
- Test code 4001 (declined), -32002 (request pending), invalid or expired challenge, wrong chain and unsupported Phantom network. No silent fallback to another provider, leaked raw error or repeated signature. If the required network is unavailable, stop before SIWE. Never change the configured chain to make login pass.

From the repository root, after building the pinned artifacts, run the focused suite with the isolated local provider enabled.

```sh
(cd t1-intents/mvp-client && MF_TEST_LOCAL_PROVIDER=1 node --test tests/catalog-entry.test.mjs tests/product-login.test.mjs tests/product-network.test.mjs)
```

Real MetaMask and Phantom checks require a separate authorized, user-operated session. A synthetic bridge or provider fixture cannot establish real extension compatibility. Never export signing requests, payloads, accounts, credentials or private routes.
