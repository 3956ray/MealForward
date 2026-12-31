---
name: verify-mealforward
description: Verify MealForward user journeys with an isolated local PostgreSQL/Anvil stack, browser observations, durable evidence and owned-resource cleanup. Use for acceptance, reproducing product bugs, checking a UI change or maintaining the Feature Map; distinguish local HTTP, browser, real-wallet and production results.
---

# Verify MealForward / 留膳

Read root `AGENTS.md` and the latest `HANDOFF.md` first. This skill belongs to the current `t1-intents` product, not frozen CP30 or the old Site demo. Resolve every command from this checkout root; never assume the desktop cwd is the app repository.

Read [current handoff snapshot](references/current-status.md) for dated coverage and remaining work. Updating handoff documentation alone is not a full Pstack live maintenance pass; report it as documentation synchronization and preserve evidence dates.

The redesigned menu, wallet and receipt steps below are acceptance instructions. Record a fresh result on the exact build you exercise. Older screenshots and scripts may still expect a home hero, a second sign-in button or a manual refresh before every voucher appears.

## Choose the verification contract

1. Open [Feature Map](features/README.md). Pick a feature and state its acceptance expectation and evidence level **before** driving it.
2. Authority: explicit user decisions → current product specification → implementation. Code reveals how to operate, not what is correct. For ambiguous expected behavior ask the user; mark that assertion blocked while verifying independent behavior. Do not rewrite expected results to make a regression pass.
3. Local synthetic accounts and new disposable data are the default. Production writes, real wallet signatures, deployments, merges and migrations are not granted by this skill. Keep unknown transactions bound to their original request/hash; never retry a payment to make a test pass.
4. Use [environment notes](references/environment.md) for tooling and [source notes](references/sources.md) for rules and reference limitations.

## Contract verification

For F02–F05 money or time assertions, use the [contract recipe](features/contracts.md). Run the complete Foundry suite and verify-v4. Run verify-closure-v4 for the permanent-closure worker and second-kitchen claim. Add verify for the separate compatibility closure path. Use --ledger for the latest offline check. The [evidence checker](scripts/check-contracts.mjs) checks named cases, pins and runner cleanup. Keep archived consistency, fresh regression and independent security review separate.

## Launch and doctor

Prerequisites: installed locked dependencies in `mvp-contracts`, `t1-intents` and `t1-intents/mvp-client`, Node, Foundry (`anvil`, `forge`), PostgreSQL **17**. Inspect package locks before installing; missing dependencies are blockers, not permission to use live credentials.

Use Foundry v1.9.0 and Solc 0.8.28 as in product CI. The project disables automatic remappings. Run with no remapping overrides and compare all six SHA256 lines with the same commit in Actions. See the [December baseline](../../../docs/verification/2026-12-13-repo-baseline.md). The digest file retains the legacy build pins from 3944e42 and updates V4 for the 2026-12-29 two-hour claim window. A mismatch needs investigation. Review intentional bytecode changes before updating this regression baseline. Keep the original deployment pins separate. From repository root:

```sh
forge build --root mvp-contracts --force
node mvp-contracts/scripts/escrow-digests.mjs | diff -u mvp-contracts/escrow-digests.sha256 -
npm run build:catalog --prefix t1-intents/mvp-client
node .agents/skills/verify-mealforward/scripts/run.mjs verify
```

`verify` creates a fresh database, loopback server, Anvil 31337 and synthetic wallets, drives real SIWE/HTTP/chain operations, saves redacted evidence, then stops and removes only its own scratch directory. It uses **ProductEscrow compatibility contract, not ProductEscrowV3**. It cannot prove V3 automatic settlement.

For the integrated V4 refund/automatic-settlement path use:

```sh
node .agents/skills/verify-mealforward/scripts/run.mjs verify-v4
```

This explicitly deploys **ProductEscrowV4 on fresh local Anvil**, runs the real PG-backed worker and HTTP scenario through 180-day partial refund, valid-voucher protection, expiry refund, automatic settlement and support-history proof. No public-chain deployment. `preview-v4` seeds the same isolated V4 stack for visible user operations. Default `verify`/`preview` retain legacy compatibility coverage.

For the redesigned three-role browser flow, start a separate V4 preview from the repository root.

```sh
node .agents/skills/verify-mealforward/scripts/run.mjs preview-v4
```

Wait for `PREVIEW_READY` after seeding. Open only the printed loopback URL on its random port. The preview stays running with one kitchen, three meals and seven funded portions. Check `seed.json` for baseline amounts and create a distinctly named meal for the three roles. In 选择本地测试身份 select 商家, 支持者 or 领取者. The synthetic row is 本地测试钱包（非MetaMask）. Use `preview` only when explicitly checking the compatibility contract.

Check `doctor.json` for UI and catalog HTTP 200, chain 31337, contractVersion 4 for V4 or 2 for compatibility, READY, no worker error and served bundle SHA-256 matching this build. Check the visible network label too. For layout acceptance compare the served catalog CSS with its build hash in `provenance.json` separately. Record the checkout HEAD and any uncommitted frontend changes. After editing, rebuild and start a fresh instance. A doctor failure blocks business assertions.

## Drive and observe

- For browser behavior use the available Codex `mcp__cua_repl` tool. Read its returned API documentation; use observed accessible controls, not invented selectors. Do not use Cursor CDP configuration or bypass browser-tool restrictions with shell Playwright.
- Follow the feature's user journey. Observe UI after each action; where funds matter also require finalized chain/transfer evidence. A screenshot alone is not proof of payment.
- The HTTP runner is a complementary full-stack probe. Its assertions are in `t1-intents/product-v2/acceptance-stack.mjs:runAcceptanceScenario`; label them HTTP/PG/Anvil, never browser/MetaMask.
- Local UI wallet confirmations are permitted only against this fresh 31337 instance. Real MetaMask and Phantom confirmations stay user-operated. Never attach a personal wallet to the acceptance bridge. Record a missing extension, unsupported chain or inaccessible native prompt as a separate limitation.

### Browser sequence

1. Start signed out. Use [F01](features/navigation.md) to inspect the menu, language preference and route history. Record viewport, locale, device time zone and whether this is an actual device or resized desktop. Include 390, 768 and 1440 CSS px where available. Check pointer and keyboard behavior separately.
2. Exercise [F06](features/wallet-login.md) before handling any funds. Choosing one wallet starts its connection and checked SIWE request. Confirm in the local wallet only. Do not look for an intermediate 签名登录 button. Test cancellation and verify a new attempt works.
3. As merchant publish a meal. As supporter review and fund it via [F02](features/funding.md). On a separate funded meal outside the two-hour window, verify [F03](features/claim.md) blocks the action on the menu **before login**. Then claim an eligible meal as recipient, check ownership and perform [F04](features/fulfillment.md) as merchant. Run [F05](features/closure.md) on a disposable kitchen with known balances.
4. Observe automatic status refresh before manually querying the original request. [useReceipt](../../../t1-intents/mvp-client/use-receipt.jsx) schedules up to 16 attempts per active watch, with delays from 1.5 to 5.5 seconds. A terminal state or 401/403 stops that watch. Claims use the original ID or request ID. Non-atomic catalog, allowance and support dialogs watch SEND_UNKNOWN or HASH_BOUND while idle. These checks must never open a wallet prompt or resubmit a transaction. The API may attach an already recorded hash and reconcile the same operation. Record such recovery separately from plain GETs. Closing a view, changing account or switching versions must prevent late results from populating a different view.
5. If multiple versions are configured, check the historical selector in [F01](features/navigation.md). A single-target preview cannot establish cross-version browser behavior. Report tests with fixtures separately.

## Evidence and cleanup

Evidence directory: `docs/verification/runs/<UTC-time>-<random-id>/`, outside disposable `.local-product-acceptance/<same-id>/`.

Save: provenance/HEAD/build hashes, doctor, action log with observed results, sanitized result, screenshots where available, and cleanup report. For browser screenshots use the browser tool's documented export; if unavailable save its observed accessibility state and clearly mark screenshot unavailable. Never fabricate a screenshot path.

Keep the browser log to time, role alias, public route, action, expected vs observed state and amount deltas. Never retain a private URL or fragment, voucher identifier, QR or short code (including the merchant input), full wallet addresses from private views, signing payload, original API bodies, cookies, keys or clipboard contents. Check screenshots, address bars, accessibility text and failure traces **before** export. When masking is unavailable use a redacted observation instead. The runner's local synthetic addresses do not authorize sharing personal data.

`verify` cleans itself. In `preview`, stop its foreground process with **Ctrl+C/SIGINT**, then wait for COMPLETE. Do not kill all Node/Anvil/Postgres instances or close the user's unrelated tabs. Close only a tab you created for this run. The helper checks STOPPED, HTTP/RPC unavailable, PG stopped; removes only its new non-symlink scratch directory; rereads retained evidence and compares hashes. Inspect `cleanup.json` (`evidenceSurvived: true`). If cleanup cannot be proved, preserve the run, report `cleanup-blocked.json`, and investigate only owned resources.

Apply that cleanup to `preview-v4` too. Before stopping, record SHA-256 for the browser action log, redacted captures and seed summary. Reopen and compare them after cleanup. The helper's hash check covers provenance, doctor and successful HTTP results only. A preview COMPLETE indicates cleanup, independent of browser acceptance.

## Maintain and report

After a changed route, wallet provider, contract target, environment failure or stale instruction: compare relevant source and a fresh running instance; update only skill/map/harness where documentation truly drifted. Outcome per feature: **clean**, **changed**, or **blocked** with concrete reason; a failing product stays failing. Do not automatically repair product code, create a PR, merge or deploy under maintenance.

Record verified assertions and untested branches separately. Update root HANDOFF with evidence location and next steps, retaining historical records. Never copy old CI/live success into a new run. A new agent should reproduce one complete feature from this skill without chat history.

## Browser harness observations (2026-11-17)

CUA connection now works. Wait for PREVIEW_READY before feature assertions (doctor READY precedes seeding). Native AX and DOM roles may differ for the personal details menu: on a no-match, refresh AX and use the observed control; never repeatedly guess selectors. Retain screenshots and action logs outside scratch and hash them after cleanup as well as the runner JSON. See [current verification results](references/current-status.md) for newer runs.
