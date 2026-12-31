# MealForward · Menu and workspace

The first screen should answer three questions. What can I pick up, where and when? Use the same hierarchy in Latin American Spanish, Chinese and English. The website should never require a guest to explain their circumstances.

## Type and color

- Set body, numbers and controls in self-hosted DM Sans. Use Fraunces for the short page title. Use system Chinese fallbacks and preserve natural character spacing. Prices and times use tabular figures.
- Use warm paper `#fffefa` with ink `#24241f`. Reserve tomato `#bb391f` for the primary action, navigation state and bowl mark. Green `#266144` appears with text and a dot for available portions. All decisions must also be legible without color.
- One active stylesheet, [catalog.css](t1-intents/mvp-client/catalog.css). Leave the isolated legacy client styles out of this document. The fonts, images, icon components and licenses ship with the build.

## Layout

- Align the wordmark, title, tabs and first photograph. Three columns over 1050px, two down to 681px and one below that. A single match gets a wider layout. The bottom navigation takes over at 930px. Respect device safe areas, focus outlines, reduced motion and zoom.
- Each article shows an illustrative photo, kitchen, dish, unit price, hours, inventory and actions. Align actions across each row. Details disclose the kitchen notice, original pickup commitment, support deadline and capacity. Display user-entered names verbatim.
- A centered dialog on desktop becomes a bottom sheet on phones. Give each provider its own illustrated row. Close and Escape remain available during asynchronous work. A wallet's own native popup stays under the wallet's control.
- Make transaction status visible and keep advanced recovery in a disclosure. The owner workflow retains a separate workspace for publishing, operating hours, verification, payments and exceptional cases. Show receipt state before the operation history.
- Show only aggregates on the public impact page. Keep private vouchers, codes, save links and wallet activity out of screenshots, logs and analytics.

## Review

Check narrow Spanish labels, large quantities, long dish names, no inventory, pending indexing, an upcoming pickup across midnight, wallet rejection, dismissal while connecting, a late transaction and an expired voucher. Use [Pstack](.agents/skills/verify-mealforward/SKILL.md) to verify the menu and the account, funding, pickup and handover routes on the same isolated deployment.
