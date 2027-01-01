# ProductEscrowV4 deployment review

Run from the repository root with the project's Node/ethers dependencies installed and the pinned Foundry build available in `mvp-contracts/out`.

```sh
node t1-intents/product-v4/deployment-readiness.mjs
node --test t1-intents/product-v4/deployment-readiness.test.mjs
node t1-intents/product-v4/deployment-readiness.mjs --target /path/to/public-target.json
```

Both CLI forms are offline. They do not read credentials or select an RPC endpoint. The first prints `ARTIFACT_ONLY` after checking the full ABI, constructor order and creation/runtime bytecode against the repository pins. The last also produces an `OFFLINE_ONLY` summary for one explicit target, including its normalized configuration digest, a hash of the constructor-bound init code and shortened addresses. A nonzero exit means the check failed. Tests use local fixtures and a simulated provider.

## Public target JSON

Only the following keys are accepted. Supply independently reviewed public data. Never provide a wallet export, private key, service configuration, RPC URL or credentials.

| Key | Requirement |
| --- | --- |
| `profile`, `chainId` | `local-acceptance` and 31337, `monad-testnet` and 10143, or `base-sepolia` and 84532. Chain ID is a JSON number. |
| `policySeconds` | JSON number 7200. |
| `deployer`, `asset`, `claimAuthority`, `redemptionAuthority` | Four distinct, nonzero EVM addresses. The last three map to the constructor's token, issuer and verifier. |
| `assetCodeHash` | 0x-prefixed 32-byte Keccak-256 hash of the intended token's deployed code. |
| `maxFeePerGas`, `maxDeploymentFee` | Positive integer strings in wei per gas and total wei, respectively. |
| `l1FeeReserve` | Required only for Base Sepolia. Positive integer string in wei below the total ceiling. Obtain a fresh estimate before any public deployment decision. |

For Monad the four identities and asset hash must also match the reviewed values in [monad-deployment.json](../product-v2/monad-deployment.json). The upper bounds are 300000000000 wei per gas and 2000000000000000000 wei total. This does not carry over any deployed escrow, routing or approval. Base Sepolia pins the Circle test USDC address. No signer or fee reserve defaults are provided. Run `node product-v4/base-fork.mjs` from t1-intents to verify proxy and implementation pins and exercise a disposable local deployment. Confirm the token, authority ownership, intended chain, and fee policy independently. Checking a proxy's bytecode alone does not verify its implementation or upgrade permissions.

## Optional read-only RPC checks

A separate caller can explicitly pass a trusted read-only provider implementing `send(method, params)`. The CLI has no network mode.

```js
import {reviewV4} from './t1-intents/product-v4/deployment-readiness.mjs';

const result = await reviewV4({target: publicTarget, provider: readOnlyProvider});
```

The provider receives the public deployment simulation, including the full constructor data. The review checks the chain twice, verifies the finalized block remains canonical, checks token code and six decimals at both finalized and latest heights, compares latest and pending deployer nonces twice, estimates gas, checks the gas price, and checks the pending balance. The budget includes a 20% gas buffer rounded up at the configured price ceiling plus any Base reserve. An endpoint that cannot supply the required evidence fails the review.

A `READ_ONLY_CHECKS_PASSED` result records only that observation. Gas prices, L1 costs, nonces and balances can change. The tool cannot reserve a nonce or guarantee a deployment cost. Every result keeps `approved: false` and `requiresHumanReview: true`. There is no signing, broadcasting, contract registration, UI retargeting or change to the running product. Review full public inputs and test evidence before a separate deployment decision.
