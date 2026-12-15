# 源码与测试索引

按已部署的 d575657 静态提取，行号用于回看基线。改完后按组件名或函数名搜索。路径只列前端源码里出现的字面量片段，动态拼接、第三方和封装调用要看实现。端点不是可直接执行的示例。

[回整站开发说明](FRONTEND-BRIEF.md) · [构建器](../../t1-intents/mvp-client/build-catalog.mjs) · [V3 合约](../../mvp-contracts/contracts/ProductEscrowV3.sol) · [本机验收](../../t1-intents/product-v2/acceptance.README.md)

## 应用外壳与钱包

### [site-route.mjs](../../t1-intents/mvp-client/site-route.mjs)

`readSiteRoute` L3

### [site-layout.jsx](../../t1-intents/mvp-client/site-layout.jsx)

`networkLabel` L7 · `SiteHeader` L12 · `SiteHero` L20 · `SiteHow` L22 · `SiteFooter` L24 · `WorkspaceNav` L26 · `SiteAbout` L28

### [catalog-entry.jsx](../../t1-intents/mvp-client/catalog-entry.jsx)

`CatalogEntry` L16 · `clearIdentity` L26 · `cancelLogin` L32 · `closeLogin` L42 · `loginError` L45 · `switchTarget` L102 · `login` L109 · `refresh` L170 · `sendOperation` L180 · `logout` L186

路径片段：`/auth/logout` L60，`/auth/pre-session` L61，`/v1/product` L62，`/hash` L75，`/reconcile` L77，`/configuration` L99，`/me` L106，`/identity/setup` L119，`/identity/wallet/challenge` L147，`/identity/wallet/login` L158

[对应测试](../../t1-intents/mvp-client/tests/catalog-entry.test.mjs)

### [wallet-picker.jsx](../../t1-intents/mvp-client/wallet-picker.jsx)

`WalletPicker` L6

### [product-network.mjs](../../t1-intents/mvp-client/product-network.mjs)

`validateProductConfiguration` L9 · `createProductWallet` L22 · `attach` L29 · `add` L35 · `providers` L54 · `current` L69 · `stable` L70 · `observe` L71 · `assertWallet` L78 · `action` L83

[对应测试](../../t1-intents/mvp-client/tests/product-network.test.mjs)

### [product-login.mjs](../../t1-intents/mvp-client/product-login.mjs)

`validateProductChallenge` L4

[对应测试](../../t1-intents/mvp-client/tests/product-login.test.mjs)

### [locale.mjs](../../t1-intents/mvp-client/locale.mjs)

`getLanguage` L4 · `notify` L6 · `setLanguage` L7 · `storageChanged` L8 · `subscribeLanguage` L9 · `t` L10 · `translateError` L26

[对应测试](../../t1-intents/mvp-client/tests/locale.test.mjs)

### [locale-react.jsx](../../t1-intents/mvp-client/locale-react.jsx)

`useLanguage` L4 · `LanguageSwitch` L5

## 餐品目录、资助与恢复

### [catalog-product.jsx](../../t1-intents/mvp-client/catalog-product.jsx)

`Dialog` L21 · `CatalogProduct` L25 · `setPage` L33 · `setModal` L37 · `loadCatalog` L45 · `task` L52 · `support` L53 · `edit` L54 · `save` L55 · `publication` L56 · `reviewSupport` L57 · `confirm` L58 · `recover` L59 · `confirmPublication` L60 · `recoverCatalog` L61 · `prepareApproval` L62 · `recoverApproval` L63 · `continueSupport` L64 · `cancelOperation` L65 · `send` L66 · `kitchenInfo` L67

路径片段：`/intents/` L17，`/approvals/` L17，`/catalog-operations/` L17，`/catalog` L45，`/orders` L48，`/catalog-operations` L49，`/approvals` L50，`/pending-operations` L52，`/drafts/` L55，`/publication-reviews` L56，`/support-reviews` L57，`/support-intents` L58，`/publications` L60，`/cancel` L65

[对应测试](../../t1-intents/mvp-client/tests/catalog-product.test.mjs)

### [catalog-state.mjs](../../t1-intents/mvp-client/catalog-state.mjs)

`integer` L2 · `amountFor` L7 · `priceInput` L12 · `formatAmount` L18 · `beijingInput` L25 · `beijingSeconds` L28 · `fundingDateSeconds` L35 · `windowMinutes` L39 · `draftPayload` L46 · `supportPayload` L54

### [ux-state.mjs](../../t1-intents/mvp-client/ux-state.mjs)

`filterMeals` L3

[对应测试](../../t1-intents/mvp-client/tests/ux-state.test.mjs)

### [product-wallet.mjs](../../t1-intents/mvp-client/product-wallet.mjs)

`productOperationPath` L12 · `createProductJournal` L17 · `context` L24 · `validateProductOperation` L35 · `executeProductOperation` L74 · `reconcileProductOperation` L96

路径片段：`/approvals` L14，`/intents` L14，`/catalog-operations` L14，`/merchant/operations` L14，`/attempt` L82，`/hash` L92，`/reconcile` L93

[对应测试](../../t1-intents/mvp-client/tests/product-wallet.test.mjs)

### [atomic-funding.jsx](../../t1-intents/mvp-client/atomic-funding.jsx)

`AtomicFundingChoice` L5 · `act` L14 · `coordinator` L15 · `prepare` L16 · `send` L17 · `recover` L18 · `cancelExpired` L19

路径片段：`/atomic-funding/prepare` L16，`/atomic-funding/by-request/` L18，`/atomic-funding/` L18，`/status` L18，`/cancel-expired` L19

[对应测试](../../t1-intents/mvp-client/tests/atomic-funding.test.mjs)

### [atomic-wallet.mjs](../../t1-intents/mvp-client/atomic-wallet.mjs)

`atomicCapability` L5 · `createAtomicCoordinator` L9

路径片段：`/atomic-funding/capability` L6，`/atomic-funding/` L17，`/attempt` L17，`/status` L18，`/batch` L18

[对应测试](../../t1-intents/mvp-client/tests/atomic-wallet.test.mjs)

### [original-transaction-recovery.jsx](../../t1-intents/mvp-client/original-transaction-recovery.jsx)

`OriginalTransactionRecovery` L10 · `recover` L27

路径片段：`/hash` L32

[对应测试](../../t1-intents/mvp-client/tests/original-transaction-recovery.test.mjs)

### [pending-operation-cancellation.jsx](../../t1-intents/mvp-client/pending-operation-cancellation.jsx)

`cancellationPath` L12 · `validateCancellationPacket` L13 · `PendingOperationCancellation` L23 · `remember` L38 · `verifyResult` L39 · `refreshOriginal` L40 · `bind` L50 · `task` L51 · `recover` L52 · `send` L53

路径片段：`/operation-cancellations/` L12，`/merchant/operations/` L45

[对应测试](../../t1-intents/mvp-client/tests/pending-operation-cancellation.test.mjs)

## 餐券、商家和统计

### [voucher-product.jsx](../../t1-intents/mvp-client/voucher-product.jsx)

`voucherTarget` L7 · `inVoucherWindow` L8 · `VoucherProduct` L13 · `close` L24 · `action` L30 · `open` L31 · `loadReview` L33 · `confirm` L35 · `recover` L36 · `show` L37

路径片段：`/vouchers` L29，`/vouchers/` L31，`/claim-reviews` L33，`/claim-intents` L35，`/claims/` L36，`/claims/by-request/` L36，`/display` L37

[对应测试](../../t1-intents/mvp-client/tests/voucher-product.test.mjs)

### [kitchen-product.jsx](../../t1-intents/mvp-client/kitchen-product.jsx)

`KitchenProduct` L10 · `task` L23 · `registrationReview` L24 · `prepare` L25 · `supplement` L26 · `recover` L27 · `send` L28 · `KitchenSettings` L38 · `task` L46 · `load` L47 · `save` L50

路径片段：`/registration-reviews` L24，`/merchant/supplements` L26，`/catalog-operations/` L27，`/catalog-operations/by-request/` L27，`/registrations` L33，`/merchant/listing` L33，`/kitchens/` L47，`/settings` L47

[对应测试](../../t1-intents/mvp-client/tests/kitchen-product.test.mjs)

### [time-input.jsx](../../t1-intents/mvp-client/time-input.jsx)

`TimeInput` L5

### [merchant-product.jsx](../../t1-intents/mvp-client/merchant-product.jsx)

`settlementWait` L9 · `MerchantProduct` L14 · `loadPayouts` L28 · `loadOperations` L29 · `task` L31 · `check` L32 · `reserveHandover` L33 · `prepareHandover` L34 · `prepare` L35 · `openOperation` L36 · `resumeOperation` L37 · `recover` L38 · `reconcile` L39 · `send` L40 · `cancelReservation` L41 · `cancelInvalidated` L42 · `cancelExpiredVoucher` L43 · `cancelExpiredHandover` L44 · `reviewSettlement` L45 · `prepareSettlement` L46

路径片段：`/merchant/operations` L29，`/merchant/check` L32，`/merchant/locks` L33，`/merchant/handovers` L34，`/merchant/operations/` L36，`/resume` L37，`/merchant/operations/by-request/` L38，`/reconcile` L39，`/cancel` L41，`/cancel-invalidated` L42，`/merchant/settlement-reviews` L45，`/merchant/settlements` L46

[对应测试](../../t1-intents/mvp-client/tests/merchant-product.test.mjs)

### [closure-product.jsx](../../t1-intents/mvp-client/closure-product.jsx)

`ClosureProduct` L7 · `run` L15 · `load` L16 · `prepare` L19 · `recover` L25 · `send` L26 · `cancel` L27

路径片段：`/merchant/closure` L22，`/merchant/refunds` L22，`/catalog-operations/` L25，`/catalog-operations/by-request/` L25，`/cancel` L27

[对应测试](../../t1-intents/mvp-client/tests/closure-product.test.mjs)

### [impact-product.jsx](../../t1-intents/mvp-client/impact-product.jsx)

`rankStores` L12 · `ImpactProduct` L13 · `read` L18

路径片段：`/impact?days=` L18

[对应测试](../../t1-intents/mvp-client/tests/impact-product.test.mjs)

## 需要跟着修改的登录验收入口

- [tests/browser-acceptance.mjs](../../t1-intents/mvp-client/tests/browser-acceptance.mjs) · 重点检查第 14, 26 行
- [tests/browser-cancellation-acceptance.mjs](../../t1-intents/mvp-client/tests/browser-cancellation-acceptance.mjs) · 重点检查第 14 行
- [tests/browser-closure-acceptance.mjs](../../t1-intents/mvp-client/tests/browser-closure-acceptance.mjs) · 重点检查第 15 行
- [tests/browser-recovery-acceptance.mjs](../../t1-intents/mvp-client/tests/browser-recovery-acceptance.mjs) · 重点检查第 16 行
- [tests/catalog-entry.test.mjs](../../t1-intents/mvp-client/tests/catalog-entry.test.mjs) · 重点检查第 39, 41, 47, 132, 139, 149, 159, 161, 168, 171 行

## 测试覆盖清单

<details><summary>atomic-funding.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/atomic-funding.test.mjs)

- L4 · unsupported account clearly offers pre-payment two-confirmation path without any send
- L5 · verified prepare still requires explicit wallet action; decline cannot expose fallback
- L7 · a restored unknown prepare cannot expose legacy payment when capability is unavailable
- L8 · expired unknown payment is released only by an explicit server verification action

</details>

<details><summary>atomic-wallet.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/atomic-wallet.test.mjs)

- L5 · lost send response queries server-provided durable batch ID; never sends or falls back again
- L6 · claimed capabilities cannot override backend implementation pin or changed account
- L7 · wrong atomic calls and partial wallet receipts cannot create success

</details>

<details><summary>catalog-entry.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/catalog-entry.test.mjs)

- L43 · non-true capability prevents wallet connection and signature
- L46 · current 401 removes authenticated UI
- L49 · late 401 from old wallet cannot revoke a newer login
- L55 · GET recovery records only the original journal hash and reconciles without resending
- L60 · GET is the authoritative reconciliation for already recorded candidate or bound hashes
- L64 · public origin cannot configure local acceptance or a changed production token before wallet action
- L67 · discovery renders no wallet action; invalid SIWE is rejected before signature
- L74 · business switch keeps same-wallet authentication, discards old pending UI, and performs no signing or payment
- L80 · unqualified old voucher links select legacy while explicitly targeted links keep their version
- L83 · switching business ignores a late old-target private voucher response
- L87 · business switch immediately clears an existing private voucher and short display code
- L91 · header and footer show only the verified target network
- L113 · a verified wallet is visible only until account change, with old session revocation
- L132 · named wallet rows connect only the choice and require separate signature consent
- L153 · cancel and close both abandon outstanding connections and allow a new wallet
- L168 · account change invalidates the account review before signing
- L177 · closing the dialog discards a late signature without submitting login or touching a later attempt
- L189 · a silent wallet change before or after SIWE submission cannot bind the returned account
- L199 · signature rejection is safe to retry and does not reveal provider details
- L208 · refresh refuses an unexpected replacement identity

</details>

<details><summary>catalog-product.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/catalog-product.test.mjs)

- L23 · exact integer amounts and UTC+8 times independent of machine timezone
- L30 · closed funding permits review but never creates payment intent or says success
- L34 · drafts are private and never added to public catalog
- L38 · identity change discards late private response
- L42 · login returns to previously selected meal without creating request
- L46 · saving original draft retains public menu and sends expected revision
- L51 · prepared intent is recoverable and never presented as paid
- L56 · closed review dialog stays closed after a late success and never confirms
- L60 · a successful review ends its key but a failed retry keeps the same key
- L64 · identity change discards an in-flight confirmation without implying payment
- L68 · Escape closes review even after the focused review button was removed
- L74 · required approval prepares authorization alone; confirmed authorization still requires explicit support confirmation
- L79 · approval preparation response cannot reopen a closed dialog or leak across wallets
- L83 · direct merchant route cannot offer draft writes to a wallet without a kitchen
- L88 · date-only funding cutoff includes Beijing day and rejects invalid dates or time input
- L93 · wallet preflight failure restores authoritative PREPARED state instead of offering nonce cancellation

</details>

<details><summary>closure-product.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/closure-product.test.mjs)

- L28 · initial refunds load exposes closure only after explicit acknowledgement; prepare never signs
- L33 · refund review shows exact original amount and payer, wallet action runs once
- L39 · unknown preparation plus 404 recovery cannot create replacement; reopen uses original GET only
- L45 · account switch hides late original operation and does not restore another wallet journal
- L50 · same-wallet store change discards old pending refunds response
- L55 · definitive preparation rejection permits correction; pre-send cancellation remains explicit
- L63 · closure/refund coordinator accepts only matching explicit calldata, wallet and acknowledgement
- L68 · closure/refund lost hash response recovers original hash without repeating wallet transaction
- L75 · fully delivered batch shows no refund obligation and has no refund action
- L80 · merchant can request final invalidation check across sessions immediately; unknown never offers cancellation

</details>

<details><summary>dom.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/dom.test.mjs)

- L93 · synthetic DOM login immediately refreshes setup; confirmed phase enables next step
- L143 · synthetic DOM reload PREPARED recovers transaction summary; UNKNOWN never offers resend
- L173 · synthetic merchant handover waits for server eligibility before settle
- L203 · recipient scrubs fragment, exchanges only on click, expired QR remains hidden
- L233 · transaction and quote reject wrong recipient, network, amounts
- L247 · lost attempt response blocks resend and never invokes provider
- L292 · recipient unauthenticated landing is neutral and has no administrative navigation
- L304 · camera preserves first-frame and busy-refresh scans; context changes discard queued checks
- L439 · silent background polling preserves buttons, entered recovery hash and explicit errors on failure
- L468 · stale background response cannot overwrite an explicit refresh or changed wallet context; hidden polls suspend
- L491 · wallet change during pending background read discards prior session response
- L512 · standalone late wallet discovery refreshes choices without clearing verified session

</details>

<details><summary>impact-product.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/impact-product.test.mjs)

- L18 · ranking ties use competition ranks and exact integers
- L19 · syncing never presents unknown counts as zero
- L20 · failed refresh retains verified snapshot and exposes recovery status
- L21 · range switching reads only and keeps cumulative totals; stale range is not shown
- L24 · chart modes use exact cumulative values without another request
- L25 · visible polling is read-only, pauses hidden, avoids overlap and unsubscribes

</details>

<details><summary>kitchen-product.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/kitchen-product.test.mjs)

- L19 · registration review precedes explicit preparation; no automatic wallet
- L20 · listing exact version; wallet send only once
- L21 · unknown POST and 404 recovery keep original request
- L22 · definitive validation error allows correction
- L23 · supplement preserves integer quantity and UTC+8
- L24 · identity switch discards late private operation
- L27 · unset business hours stay blank; save hours/announcement and rest toggles are separate from chain
- L28 · uncertain settings save blocks a second write until actual settings re-read
- L29 · settings plain text is escaped; late store response cannot overwrite selected kitchen

</details>

<details><summary>ledger-product.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/ledger-product.test.mjs)

- L17 · public ledger renders only public counts and exact amounts, never incidental private fields
- L20 · local acceptance transaction is labelled local and has no public explorer link
- L23 · failed refresh retains previous block with an explicit stale-result explanation
- L26 · late previous API result cannot overwrite the replacement source

</details>

<details><summary>locale.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/locale.test.mjs)

- L20 · switch changes the full navigation and metadata, persists preference and preserves route and merchant content
- L23 · locale updates retain open support dialog, entered quantity and original review without replaying writes
- L26 · cross-tab language update rerenders without login or write requests
- L29 · storage failure and unsupported preferences do not prevent switching; errors stay translatable
- L32 · account disclosure supports Escape, outside dismissal and original navigation without writes

</details>

<details><summary>merchant-product.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/merchant-product.test.mjs)

- L24 · check is non-consuming and handover requires an explicit physical delivery acknowledgement
- L27 · host callback only runs on explicit wallet button and never repeats after unknown
- L30 · unknown handover upgrade queries its existing lock operation without re-locking
- L33 · 179/180 countdown is advisory and never prepares or sends automatically
- L38 · changed session discards late check and clears short code
- L41 · expired check cannot prepare handover
- L46 · expired PREPARED handover has an explicit cancellation; backend remains authoritative
- L50 · expired UNKNOWN handover never offers cancellation or wallet resend
- L54 · lost lock response recovers only its request and never confirms delivery automatically
- L57 · refresh restores original lock by GET without storing handle or repeating writes
- L60 · reserved voucher remains confirmable after original check expires and only unchecked delivery can cancel
- L63 · only one terminal obtains the voucher lock; another cannot confirm or unlock
- L69 · history recovery transfers the original awaiting lock only after explicit prior-device acknowledgement
- L73 · lost transfer response permits only original GET recovery, never an automatic transfer or delivery
- L77 · an unknown operation in history cannot be transferred or cancelled
- L80 · definitive lock rejection clears only that uncreated request so a new voucher can be checked
- L84 · new session explicitly cancels expired awaiting voucher only after backend expiry verification
- L89 · replacement handover preserves delivered meal and only explicitly prepares renewed wallet confirmation
- L95 · previously delivered continuation only ends after explicit invalidation verifier accepts
- L100 · settled meals move out of the payable list while kitchen names preserve the store identity
- L114 · automatic settlement explains destination and platform fees before physical handover
- L118 · automatic settlement waiting, pending, delayed and paid states stay read-only; manual fallback is collapsed

</details>

<details><summary>original-transaction-recovery.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/original-transaction-recovery.test.mjs)

- L21 · only pending original operations bound to an explicit wallet are shown
- L25 · invalid transaction identifiers cannot invoke the API
- L29 · candidate is recorded then original operation queried; no attempt, prepare or wallet call
- L34 · unverified wrong candidate can be corrected; the original operation ID stays fixed
- L39 · verified bound hash cannot be changed and only GET is needed
- L44 · duplicate clicks share one in-flight original hash record
- L49 · wallet switch discards late hash response before follow-up GET or callback
- L54 · operation switch discards late GET response and private status
- L59 · wrong-wallet returned operation is rejected; merchant receiver is accepted as owner evidence
- L65 · unmount discards a late response without querying or notifying a new screen

</details>

<details><summary>pending-operation-cancellation.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/pending-operation-cancellation.test.mjs)

- L24 · explicit decline preserves original; explicit zero-self cancellation can then release it
- L28 · malicious cancellation packet never reaches wallet
- L33 · wallet switch while prompt is open stores returned hash only under old wallet
- L37 · identity epoch change after configuration query prevents cancellation send
- L41 · lost hash-record response survives remount without another wallet request
- L45 · manual cancellation hash only posts evidence and reads original operation
- L49 · original completed before cancel packet: read original without self transfer
- L53 · operation groups map consistently; GET/read never sends automatically
- L58 · handover cancellation follows replacement while preserving physical-delivery responsibility
- L64 · replacement cannot redirect to another wallet or erase handed-over acknowledgement

</details>

<details><summary>product-login.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/product-login.test.mjs)

- L8 · actual backend SIWE builder is accepted for pinned Monad and explicit local profiles
- L12 · challenge address, domain, URI, chain, request id, statement, nonce and time remain strict
- L16 · local SIWE cannot cross into a default profile or public origin

</details>

<details><summary>product-network.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/product-network.test.mjs)

- L14 · synthetic policy: production is Monad and fixed USDC; local profile is explicit loopback only
- L19 · synthetic provider: discovery and inspect are passive; unconfigured actions are denied
- L22 · synthetic provider: local explicit sign/send match configured account, network and targets
- L26 · synthetic provider: changed configuration or identity blocks preparation but returned hash survives prompt changes
- L30 · synthetic provider: changing origin never keeps local signing enabled
- L34 · real local provider: isolated Anvil explicit connect/sign/send produces a canonical receipt
- L51 · explicit cancellation method only sends empty zero-value self transfer at original nonce
- L58 · external UI provider registration is passive and forwards identity invalidation
- L66 · named discovery removes the proxy and binds the selected extension, regardless of order

</details>

<details><summary>product-wallet.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/product-wallet.test.mjs)

- L20 · explicit admission sends one exact multi-portion transaction, records hash first and reconciles
- L24 · rejects changed recipient, calldata, amount, nonce, value, chain and unverified config before admission
- L29 · missing allowance admission and wallet rejection never cause retry or approval
- L33 · lost attempt response remains unknown and never invokes the wallet
- L36 · hash recording failure recovers by original saved hash without another send
- L40 · account changes after send preserve original hash but never submit using the new session
- L43 · account changes after admission prevent the wallet prompt
- L46 · storage failure before admission prevents all wallet activity
- L49 · registration/publication/supplement/listing strict encodings are accepted without signing or token approve
- L53 · handover calldata must contain authority permit bound to owner, voucher, generation and deadline
- L62 · duplicate concurrent clicks admit/send exactly once
- L66 · approval is separate explicit exact-amount asset transaction; no hidden approval in support
- L72 · approval lost hash response and identity change retain original hash without repeated authorization
- L78 · local coordinator accepts only explicit loopback configuration and inspects its actual chain

</details>

<details><summary>product.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/product.test.mjs)

- L21 · scopes merchant and operations, keeps authentication global, removes recipient secret
- L40 · explicit login persists across routes and wallet change clears it
- L56 · anonymous role route does not access protected business
- L60 · business switch discards late response from prior scope
- L65 · rejected signature can retry; wrong network blocks signing
- L68 · late login response cannot restore changed wallet identity
- L71 · wrong role route cannot access work and owner creates eligible business
- L74 · server unknown role is rejected
- L75 · logout holds login lock until response settles even after wallet change
- L78 · product countdown updates with time
- L81 · exit is visibly disabled during re-login and wallet change cancels it
- L84 · original stylesheet is reused verbatim and recipient build has no wallet dependency
- L97 · wallet modal traps focus, closes with Escape and returns focus

</details>

<details><summary>ux-state.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/ux-state.test.mjs)

- L4 · claim filter keeps funded unlisted meals; support excludes closed or expired meals

</details>

<details><summary>voucher-product.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/voucher-product.test.mjs)

- L20 · unlisted expired sale remains claimable; platform flow calls no wallet provider
- L24 · unknown confirmation persists request reference; recovery only GET and no re-Claim
- L28 · long link waits for original-wallet login and never bypasses rejected access
- L32 · short code is removed on expiry and identity change, while saved link has only voucher id
- L36 · non-service time disables display but not claim
- L40 · late voucher after identity change cannot reveal private contents
- L43 · refresh restores only original request references and never auto reclaims
- L47 · cancelled claim review cannot return after navigating away
- L52 · definitive claim rejection permits a fresh review and a new explicit claim request
- L57 · saved voucher link outranks stale meal selection across identity changes; explicit catalog intent clears link
- L62 · saved voucher links preserve the business target without carrying a credential or display code

</details>

<details><summary>wallet.test.mjs</summary>

[打开测试文件](../../t1-intents/mvp-client/tests/wallet.test.mjs)

- L13 · discovery/inspection never requests permissions or signatures; wrong network blocks send
- L17 · account context changing during final preparation prevents wallet prompt
- L21 · returned original hash survives account change while wallet prompt is open; no retry
- L25 · nonzero value and mismatched sender never reach provider
- L28 · late announcements deduplicate fallback provider without identity invalidation

</details>
