# Sources and requirement authority

Read on 2026-11-11. This is an adaptation, not a copied Cursor plugin installation.

- [Pstack README](https://github.com/cursor/plugins/tree/main/pstack): read via raw GitHub when HTML access failed.
- [Create verification skill](https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md): read complete raw document. Adopted repo investigation, launch/doctor/drive/evidence/cleanup, initial 3–5 feature map and an actual proof run.
- [Maintain verification skill](https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md): read complete raw document. Adopted comparison of source and live behavior, clean/changed/blocked reporting and retained evidence. Not adopted: automatic PR/merge, Cursor-specific control configuration or delegation requirements.
- [Referenced talk](https://www.youtube.com/watch?v=I_oMJk6barY): direct page access throttled; retrieved English ASR transcript via Firecrawl, 1,384 segments, and read relevant opening ~24 minutes on verification, Feature Maps and skill maintenance. ASR may mistranscribe words; no claim to have watched the whole video. Main lesson applied: exercise the actual user surface and teach navigation context; observe harness failures and improve reproducibility. No transcript copied into this repository.

## Local evidence and confirmed product rules

- Root `AGENTS.md` and `HANDOFF.md`: frozen historical systems, secrets and accurate evidence-tier rules.
- `docs/superpowers/2026-10-30-product-flow-and-integration.md`: initial flow and three-implementation distinction. Later user decisions override old rules.
- User's confirmed instructions in this task history: Claim gas paid by platform; saved voucher requires original wallet; one kitchen per account; fixed-colon numeric time input; funding deadline date only; saving draft returns to management; permanent closure immediately invalidates unused coupons, refunds original donor and releases cooldown; V3 automatic settlement after >=180 chain seconds, fixed merchant beneficiary; today's rest separate from closure; simplified Chinese/English control.
- `t1-intents/product-v2/acceptance.README.md`, `acceptance-stack.mjs`, `mvp-client/package.json`, `site-route.mjs`, UI files and tests: execution mechanics, **not independent requirements**.

## Open decisions and scope boundaries

On 2026-11-11 the user confirmed the long-unused meal refund period as half a year. This supersedes earlier undecided-period notes. The user subsequently finalized the duration as exactly 180 days (15,552,000 seconds), not six calendar months. The user then confirmed the start event: each individual funding transaction’s on-chain confirmation time. Each funding has its own deadline, confirmation time + 15,552,000 seconds; do not use frontend submission time or a kitchen-wide date. User subsequently confirmed platform-paid automatic submission and preservation of valid vouchers until their original expiry; refund only if still unused then. Already handed-over portions settle normally. Current closure refund checks do not require these choices. Missing browser access is a harness blocker, not ambiguous product behavior. Local manual settlement is a compatibility check, not a reinterpretation of the confirmed V3 automatic-settlement requirement.
