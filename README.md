# Across Constants

[![npm](https://img.shields.io/npm/v/@across-protocol/json-constants)](https://www.npmjs.com/package/@across-protocol/json-constants)

Shared library exporting network, token, and address definitions used across the Across Protocol ecosystem.

This package now has two public surfaces:

- The root package, `@across-protocol/json-constants`, which preserves the existing TypeScript legacy API.
- A canonical language-agnostic contract consisting of:
  - `data/constants.v1.json`
  - `schema/constants.v1.schema.json`
  - `@across-protocol/json-constants/canonical`

## Installation

```bash
# npm
npm install @across-protocol/json-constants

# yarn
yarn add @across-protocol/json-constants
```

## Usage

Legacy TypeScript surface:

```ts
import { TOKEN_SYMBOLS_MAP } from "@across-protocol/json-constants"

const usdc = TOKEN_SYMBOLS_MAP.USDC
console.log(usdc.decimals)
console.log(usdc.addresses[1])
```

Canonical TypeScript surface:

```ts
import { CONSTANTS_V1 } from "@across-protocol/json-constants/canonical"

const mainnet = CONSTANTS_V1.networks.find((network) => network.chainId === 1)
console.log(mainnet?.name)
```

## Package Layout

| Surface                                     | Description                                        |
| ------------------------------------------- | -------------------------------------------------- |
| `@across-protocol/json-constants`           | Backward-compatible legacy TypeScript exports      |
| `@across-protocol/json-constants/canonical` | Canonical TypeScript wrapper around canonical JSON |
| `data/constants.v1.json`                    | Canonical source of truth                          |
| `schema/constants.v1.schema.json`           | Canonical JSON Schema                              |

The canonical JSON is the source of truth. The legacy root TypeScript exports are generated from it during `yarn build`.

## Development

```bash
# Build generated sources and package outputs
yarn build

# Lint
yarn lint

# Check canonical data against the published upstream legacy package
yarn verify:legacy-equivalence
```

## Updating Constants

Most updates only require editing `data/constants.v1.json`.

Edit `schema/constants.v1.schema.json` only when the shape changes, for example:

- adding a new field
- changing a field type
- adding a new enum value
- making a required field optional, or the reverse

Typical update flow:

1. Edit `data/constants.v1.json`.
2. If the data shape changed, update `schema/constants.v1.schema.json`.
3. Run `yarn build`.
4. Run `yarn verify:legacy-equivalence`.

Do not edit generated files in `src/generated/`, `src/networks.ts`, or `src/tokens.ts` by hand.

## Validation And Generation

- Canonical JSON is validated with `ajv`.
- Canonical TypeScript types are generated from JSON Schema with `json-schema-to-typescript`.
- The canonical TypeScript runtime module is generated from `data/constants.v1.json`.
- Legacy TypeScript exports are generated from canonical JSON by `scripts/generate-legacy.mjs`.
- `TESTNET_CHAIN_IDs` intentionally preserves the legacy behavior of including both `testnet` and `testnet_sepolia` chains.

## Publishing

Published to npm automatically via GitHub Actions on [GitHub release](https://github.com/across-protocol/json-constants/releases). Pre-release versions are supported for beta/canary tags.

## License

AGPL-3.0-only
