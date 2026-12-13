# F02 — Merchant publication and donor funding

## Sub-features
Single-kitchen registration; draft vs published version; quantity/deadline/time forms; support review; exact approval and funding; original-operation recovery.

## How to get to it (user POV)
Log in as merchant → 我的 → 商家工作台 → 餐品管理 (`#merchant/meals`). Save draft, return to list, review/publish. Log in as donor → 厨房 (`#stores`) → meal → choose quantity → review amount/terms → confirm funding → 我的支持 (`#mine/orders`).

## Driving it with local HTTP and Codex CUA
`run.mjs verify` starts empty, performs real SIWE, registers a kitchen, saves 12 portions at 7 test-USDC each, publishes, sets today-rest, approves exactly 21 and funds three portions. Each operation goes through attempt admission, original tx hash binding and CONFIRMED polling. Expected: public version exists and funding confirmed, not merely approval. Evidence in result.json and action/provenance report.
For UI use a separate preview and local bridge merchant/donor; observe fixed-colon numeric time fields, date-only deadline and post-save return to list. Login one account twice should resume its kitchen rather than create another. These form/duplicate checks are not covered by the HTTP happy path.

## Gotchas
Today-rest does not block new claims. Stopping new funding must leave already funded portions claimable. Unsupported wallets must explain two confirmations in advance; this local runner uses that compatible two-transaction path. Atomic batch, refusal, expired PREPARED cancellation, WALLET_OPERATION_PENDING and UNKNOWN recovery need distinct evidence. Never retry unknown funding or use a zero-value cancellation merely to clear a test. Terms/content changes must create a new version; runner's check label does not prove all immutability branches.

## Inventory regression

In preview-v4 check the local network (31337) in both header and footer. Publish three portions of a new meal. Before funding, verify the offer shows three with claim disabled. Fund two, check that the catalog shows one remaining for funding without reloading, then repeat after visiting support history and switching to the recipient in the same tab. Check the claim button is enabled. Remaining funding capacity and claimable portions have different meanings. Never infer payment from the catalog alone.
