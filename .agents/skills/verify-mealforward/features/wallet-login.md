# F06 — Wallet login and session binding

**Entry and prerequisites.** Use the fresh preview-v4 URL only after PREVIEW_READY and doctor verification. Select a local test identity, then 钱包登录 → 本地测试钱包（非MetaMask）. No live wallet or camera is needed.

**Actions and outcomes.** Cancel a sign-in and verify no private UI. Reconnect, approve only the local SIWE message and inspect 我的. Compare the masked wallet to the matching doctor account without storing the address in the action log. A connection alone grants no role. A merchant should see its workspace. Change the synthetic account directly with private UI open. Expect the old identity and records to disappear before the new user signs. Re-authenticate as donor and recipient and check ownership on the same voucher link. Sign out and verify anonymous state. Include the F02–F04 flow and check public 善意足迹 statistics independently against the chain.

**Cautions.** Never export signatures, sessions, voucher URLs, QR images or codes. The merchant camera only fills the field. Manual entry and explicit checking remain required steps when a camera is unavailable. Keep physical camera and external extension results separate from synthetic tests. Do not retry an ambiguous transaction.

**Observation detail.** After a switch, inspect the actual button for generating a code, the voucher-link field, the QR image and the six-digit value. Public help also mentions generating a code, so a substring match alone cannot establish access. After settlement, compare the public aggregate to the initial seed plus this run’s recorded events.
