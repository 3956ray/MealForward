# F01 — Menu, navigation and language

## Public entry and menu

Start [preview-v4](../SKILL.md) and wait for PREVIEW_READY. Use the printed URL. Check 31337 and the test-asset notice at the top and footer. Remain signed out. The brand opens `#home` with 今天的菜单 and the participation guide. 厨房与餐品 opens `#stores`. The footer's 如何参与 opens `#how`, 关于留膳 opens `#about`, 开设厨房 opens `#register`, and 商家工作台 opens `#merchant/overview`. Private routes may ask for login. No browsing action should connect or sign.

1. Find a seeded meal by kitchen and by meal name. Try a non-match and 清除筛选. Toggle 全部餐品, 可领取 and 可资助. Check the pressed filter, result count and actions. Use 查看详情 for the original terms and amounts. Compare the local time zone displayed on the menu with the UTC+8 details. See [F03](claim.md) for a funded meal that cannot be claimed yet.
2. Open the kitchen-name link to `#store/<id>`, verify only that kitchen's dishes, then use 返回厨房列表, browser back and forward. Refresh via 刷新目录. On loading or failure, stale cards must not invite a new action. A retry should read the menu without a signature.
3. Inspect 善意足迹 (`#impact`). Compare funded, delivered and settled counts against the seed plus recorded events. A settlement cannot count as a second delivery. Check time ranges, the manual refresh and the visible-page one-minute refresh separately. Never accept stale or incomplete coverage as fresh final ledger evidence.

## Width, accessibility and language

- At 1440 CSS px inspect the desktop header with 厨房与餐品, 我的餐券 and 善意足迹. Once signed in, 我的 is the masked account menu with 我的支持, merchant workspace when applicable, and 退出登录.
- At 390 and 768 px inspect the bottom bar with 厨房, 餐券, 我的支持 and 善意足迹 (工作台 for a kitchen owner). Check that only one primary navigation is visible around the 930 px breakpoint. Verify the last action, keyboard focus and modal close controls remain reachable without overlap or horizontal overflow. Record any floating local test bridge obstruction separately. Check 跳到菜单, tab order, Escape and focus return.
- Choose Español, English and 中文 with the language select. Inspect translated navigation, search and empty states, one wallet error, one amount and a pickup date. Preserve the route, filter and merchant-entered text. Reload and verify persistence when storage is available. In a clean browser the preferred language follows a supported browser language with Chinese fallback. The storage key is `mf-language`. Do not inject it for acceptance.
- Record language, time zone and viewport for each observation, including any clipped labels or untranslated copy. A narrow desktop viewport does not establish mobile wallet support.

## Historical business version

Only when multiple targets are offered, expand 查看历史订单与餐券 and choose 业务版本. Expect the target query to change, old private details and codes to disappear immediately, and the original wallet to be rechecked without another signature or payment. Verify the selected history belongs to that target. A version closed to new funding must retain eligible prior claims and history. Return to the current version before new funding.

Check a synthetic saved voucher link with its target, and a legacy link without a target where the fixture includes compatibility history. Only the original wallet may open the appropriate voucher. Never persist either URL. If the local preview has a single target, mark this browser check unavailable and report `tests/catalog-entry.test.mjs` fixture coverage separately.
