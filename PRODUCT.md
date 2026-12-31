# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Who uses MealForward

A neighbor prepays for a meal, another person picks it up and the kitchen gets paid. The product succeeds when the diner can actually eat and the kitchen receives the amount agreed at funding. A signature, an issued voucher or a page visit alone cannot demonstrate success.

The intended first audience is a neighborhood in South America where diners, kitchens and supporters already use wallets. Comfort with stablecoins, the right local asset and reliable internet at the counter are hypotheses to validate with a partner kitchen. The current pilot uses test assets. No public stablecoin or production chain has been selected.

## What each person needs

1. A diner can browse without identifying themselves. Show local pickup hours, next claim time, availability, kitchen name and the cost to the supporter. No income proof. When no time overlaps a two-hour ticket, leave inventory and eligibility untouched. A ticket expiring precisely at opening is unusable. After login, show the chosen meal for confirmation. The platform pays claim gas. At the counter the diner requests a short-lived code. Only the original wallet may recover the ticket.
2. A supporter chooses quantity, reviews amount, token, original terms and kitchen, and confirms the necessary wallet operations. An allowance alone is never a purchase. Only confirmed funding enters the available pool. Read the existing transaction when its result is uncertain. A browser retry must never repay the same request.
3. The kitchen owner manages dishes and hours, scans or enters the short code, reserves the voucher and confirms physical handover. Keep the last step deliberate. Escrow allows settlement to the fixed owner no earlier than 180 chain seconds later. Show the result of the original payment. Never represent a countdown as proof of receipt.

## Commitments

- Existing funding batches retain their version, unit price and UTC+8 windows. The local conversion is for readability. The kitchen editor keeps the original clock and previews local time. Indexing gaps disable affected actions. Server checks and the V4 inclusion guard remain authoritative.
- V4 uses 180 days from each funding transaction for unused-portion refunds. Protect current tickets through expiry and already delivered portions through settlement. Permanent closure has a separate refund path. Keep V2 and V3 historical orders recoverable.
- Offer MetaMask and Phantom through detected EVM providers. No default wallet or automatic account request on page load. Selecting a wallet starts connection and a scoped SIWE message. Keep the wallet's own consent, signature verification, identity-change guards and an accessible cancellation path. Do not change wallets silently.
- Match browser Spanish to es-419, English to en-US and Chinese to zh-CN. Respect the saved language. Preserve merchant-entered text and exact base-unit calculations. Portuguese localization remains open.
- The verified network banner and TEST notation must remain visible. Current public V3 and the isolated V4 build have different capabilities. [Phantom's official network list](https://docs.phantom.com/ethereum-monad-testnet-base-and-polygon/getting-started) deprecates Monad. A new public chain requires an explicit asset, authorities, runtime configuration, wallet acceptance and deployment approval.

## Delivery checks

Use the [design specification](DESIGN.md), [feature map](.agents/skills/verify-mealforward/features/README.md), [contract checks](docs/verification/2027-01-01-contracts/README.md) and [handoff](HANDOFF.md). Verify original-request recovery, contrasting local time zones and no account leakage. A future pilot needs a real service window, an owner present at the counter, a connected wallet, a healthy settlement worker and a way to reconcile each delivered meal. Record successful pickups, unsuccessful attempts and reasons, time to first usable code, balance changes and outstanding liabilities. Never retain personal circumstances or pickup codes.
