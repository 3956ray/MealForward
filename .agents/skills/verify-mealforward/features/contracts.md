# Contract evidence for F02–F05

[V4 ledger results](../../../../docs/verification/2026-12-14-v4-ledger.md) · Check the current archive with `node .agents/skills/verify-mealforward/scripts/check-contracts.mjs --ledger`. Expect 134 passes, 5 archived accounting proofs, 6 digests and 3 distinct cleaned-up HTTP runs. Both archive modes use Git to read the pre-window V4 source, tests and digest pin at c5df53a. The earlier --recorded mode also reads the original harness there. Fresh runs require the current pin and four additional claim-window cases. Keep this historical commit available.

Use this path for money and timing assertions. [Recorded run and scope](../../../../docs/verification/2026-12-14-contracts.md) · [Refund policy](../../../../docs/superpowers/2026-11-11-unused-funding-refund.md).

| Feature | Local assertion | Evidence boundary |
|---|---|---|
| F02 | Exact approval, then three funded portions at 7 TEST each | Verify the funding operation separately from token approval. |
| F03 | Recipient native balance unchanged on claim, original session reads voucher | A positive lookup does not cover other sessions or real wallet custody. |
| F04 | Merchant receives 7 TEST. Foundry rejects at +179 and accepts at +180 chain seconds. | Worker checks prove eventual settlement. Use the V4 test trace for exact timing. |
| F05 | Per funding block plus 15,552,000 s. First 7 TEST returns to payer while a valid voucher remains usable. At its expiry the refund total reaches 14 and liability reaches zero. | Permanent closure is a separate case. V4 covers closure after partial refund in Foundry. The V4 closure route verifies automatic refund, eligibility release and delayed settlement across two kitchens. Compatibility covers manual settlement and repeat requests. |

## Current safety checks

Run `python3 -I mvp-contracts/scripts/verify-v4.py` for rapid V4 feedback. For the full environment, fuzz inputs, six-portion state model, temporary liquidity, abnormal transfers, pinned outputs and selected Slither checks, see [the reproducible report](../../../../docs/verification/2027-01-01-contracts/README.md). Fresh Pstack evidence now checks the additional safety cases, lifecycle call count and served UI build against the recorded bundle and local CSS. Historical modes keep their original scope. Use [the offline preflight](../../../../t1-intents/product-v4/README.md) for artifact identity. A passing preflight does not deploy.

## Reproduce on a clean checkout

Use the [local prerequisites](../SKILL.md), including installed locked dependencies for mvp-contracts. Start in the repository root. Never connect a public wallet or reuse an earlier run directory. Stop on a nonzero exit.

```sh
set -eu
proof=$(mktemp -d)
forge build --root mvp-contracts --force
node mvp-contracts/scripts/escrow-digests.mjs > "$proof/escrow.sha256"
diff -u mvp-contracts/escrow-digests.sha256 "$proof/escrow.sha256"
forge test --root mvp-contracts --fuzz-seed 0x1214 --json > "$proof/forge.json"
npm run build:catalog --prefix t1-intents/mvp-client
skill=.agents/skills/verify-mealforward/scripts
node "$skill/run.mjs" verify-v4
node "$skill/run.mjs" verify
node "$skill/run.mjs" verify-closure-v4
```

Set V4_ID, COMPAT_ID and CLOSURE_ID in that order to the final directory names printed by the respective COMPLETE results. Keep the same shell and checkout. Omit the last two IDs for the long-unused V4 path only. Record both omitted scenarios as untested.

```sh
node "$skill/check-contracts.mjs" "$proof/forge.json" "$V4_ID" "$COMPAT_ID" "$CLOSURE_ID"
```

The V4 ledger suite requires four fuzz cases with at least 256 runs each, two fixed cases and 64 invariant runs with at least 2,048 calls, zero discards and zero reverts. The handler only generates valid synthetic funding and maturity operations. Foundry settings for the invariant are local to that test.

For fresh source-based arithmetic checks use Python 3.12 with Slither 0.11.6, z3-solver 4.12.6.0 and FOUNDRY_SOLC pointing at the local 0.8.28 binary. Run from the same root as above.

```sh
(cd mvp-contracts && python3 ../"$skill/check-v4-math.py") > "$proof/proof.json"
(cd mvp-contracts && slither contracts/ProductEscrowV4.sol --compile-force-framework solc --solc "$FOUNDRY_SOLC" --solc-remaps '@openzeppelin/contracts/=node_modules/@openzeppelin/contracts/' --solc-args '--optimize --optimize-runs 200 --evm-version cancun' --print ck --disable-color)
```

Expect five feasible domains with unsatisfiable disagreement checks. This covers read projections conditional on valid counters. Keep the independent Halmos specification separate. Fresh proof execution is a separate command from the HTTP checker.

The checker requires every named December baseline test and every supplied test to succeed. It checks the build against the six repository pins, both version labels when supplied, current HEAD, runner source, V4 source, bundle, doctor, result and post-cleanup hashes. Keep build, tests and runs together. Forge JSON alone has no commit attestation. Review any deliberate changes to test names or build pins separately.

For the time boundary, inspect only the clock, rejection and settlement fields locally. Do not retain the full trace.

```sh
forge test --root mvp-contracts --match-test '^testValidVoucherSurvivesDeadlineAndCanBeDelivered' -vvvv | grep -E 'VM::warp|SettlementTooEarly|emit Settled'
```

For the existing December record only, run `node .agents/skills/verify-mealforward/scripts/check-contracts.mjs --recorded`. This reads the archive and compares selected source files and build pins to this checkout. It does not start services, rebuild or prove authenticity. If source has changed, keep the historical record and run fresh checks. Preserve sanitized evidence and identify any failed stage before reporting coverage.

## Slither and Halmos evidence

From the repo root run `python3 docs/verification/runs/2026-12-14-tools/verify.py` to check the [December 14 tool archive](../../../../docs/verification/runs/2026-12-14-tools/README.md). Follow its separate rerun instructions for fresh results. Slither reads three Solidity sources and compares V4 policy constants, record layouts and build pins. Halmos checks an independent ledger model with synthetic inputs. Maintain the expected-failure clock control separately. Report these checks separately from fresh contract regressions, detector coverage, worker tests and public deployments.

Base Sepolia rehearsal from repository root: `node t1-intents/product-v4/base-fork.mjs`. Require assetChecks PASS, verified true, 7000000 allowance units and zero public transactions. This checks a local Anvil fork. Keep live token read checks separate from 31337 settlement tests and from real extension verification.
