# F01 — Public navigation and language

## Sub-features
Public browsing, personal-menu discovery, Chinese/English switch, refresh persistence. Requirement: whole-project language toggle; selection must not sign or submit business operations. User supplied language icon remains recognizable.

## How to get to it (user POV)
Open printed preview URL; use top “厨房 / 如何参与 / 善意足迹”. Open language icon and choose English / 中文. Open “我的” for meal vouchers/support; unsigned users may be prompted to log in for private pages.

## Driving it with Codex CUA
Start `run.mjs preview`, check doctor, create a browser tab for its URL. Capture initial header; switch English; observe translated header/content and unchanged route. Navigate Kitchens then Impact, use browser back, reload; observe selected language persists. Switch back Chinese, capture route and visible labels. Log every actual action and observed result. No wallet connection is required.

## Gotchas
Current language stored as `mf-language`; browser storage must be changed via UI, not injected to manufacture a pass. Don't infer all project strings are translated from header-only evidence. Private-page auth, form preservation, keyboard focus, 390/768/1440 layouts require separate runs. Locale context and source DOM are not a substitute for a rendered browser check.
