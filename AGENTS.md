# AGENTS.md - constants

This repository contains `@across-protocol/json-constants` — a shared library exporting network, token, and address definitions used across the Across Protocol ecosystem.

## How to use docs in this repo

1. This file (`AGENTS.md`) for navigation and conventions.
2. `data/constants.v1.json` is the canonical source of truth.
3. `schema/constants.v1.schema.json` defines the canonical JSON contract.
4. `src/index.ts` re-exports the backward-compatible legacy TypeScript surface.
5. `src/canonical.ts` exposes the canonical TypeScript wrapper.

## Documentation maintenance

Update this `AGENTS.md` when the source-of-truth files, generation flow, or publish process changes.

## Quick index

- Canonical source data: `data/constants.v1.json`
- Canonical schema: `schema/constants.v1.schema.json`
- Legacy package entry point: `src/index.ts`
- Canonical TS wrapper: `src/canonical.ts`
- Generated canonical TS types: `src/generated/canonical-types.ts`
- Generated canonical TS runtime module: `src/generated/constants.v1.ts`
- Generated legacy networks: `src/networks.ts`
- Generated legacy tokens: `src/tokens.ts`
- Validation script: `scripts/validate-canonical.mjs`
- Canonical runtime generator: `scripts/generate-canonical-module.mjs`
- Legacy generator: `scripts/generate-legacy.mjs`
- Upstream equivalence check: `scripts/verify-legacy-equivalence.mjs`
- Build output: `dist/`
- CI workflow: `.github/workflows/ci.yml`
- Publish workflow: `.github/workflows/publish.yml`

## Source files

| File                                    | Purpose                                      | Key exports / outputs                                     |
| --------------------------------------- | -------------------------------------------- | --------------------------------------------------------- |
| `data/constants.v1.json`                | Canonical source of truth                    | Chains, networks, tokens, token equivalence mappings      |
| `schema/constants.v1.schema.json`       | Canonical JSON Schema                        | Structural contract for canonical data                    |
| `src/index.ts`                          | Barrel re-export                             | Re-exports legacy `networks` and `tokens`                 |
| `src/canonical.ts`                      | Canonical TypeScript wrapper                 | `CONSTANTS_V1` and canonical TS type exports              |
| `src/generated/canonical-types.ts`      | Generated canonical TS types                 | Schema-derived canonical interfaces and unions            |
| `src/generated/constants.v1.ts`         | Generated canonical TS runtime module        | Runtime value backing `src/canonical.ts`                  |
| `src/networks.ts`                       | Generated legacy chain/network definitions   | Legacy chain IDs, enum, network maps                      |
| `src/tokens.ts`                         | Generated legacy token definitions           | Legacy token metadata map and token equivalence remapping |
| `scripts/validate-canonical.mjs`        | Canonical validation                         | AJV schema validation plus semantic invariants            |
| `scripts/generate-canonical-module.mjs` | Canonical JSON -> TS runtime generator       | Regenerates `src/generated/constants.v1.ts`               |
| `scripts/generate-legacy.mjs`           | Canonical -> legacy TS generator             | Regenerates `src/networks.ts` and `src/tokens.ts`         |
| `scripts/verify-legacy-equivalence.mjs` | Local vs upstream legacy compatibility check | Verifies built root exports match pinned upstream package |

## Directory tree

```text
json-constants/
├── data/
│   └── constants.v1.json
├── schema/
│   └── constants.v1.schema.json
├── src/
│   ├── canonical.ts
│   ├── generated/
│   │   ├── constants.v1.ts
│   │   └── canonical-types.ts
│   ├── index.ts
│   ├── networks.ts
│   └── tokens.ts
├── scripts/
│   ├── generate-canonical-module.mjs
│   ├── generate-legacy.mjs
│   ├── validate-canonical.mjs
│   └── verify-legacy-equivalence.mjs
├── dist/
│   ├── cjs/
│   ├── esm/
│   └── types/
├── package.json
├── tsconfig.json
├── .eslintrc.cjs
├── .prettierrc
└── .github/workflows/
    ├── ci.yml
    └── publish.yml
```

## Build and test

```bash
# Build generated sources and package outputs
yarn build

# Lint
yarn lint

# Compare built legacy exports to the pinned upstream package
yarn verify:legacy-equivalence
```

There are no application tests. The important verification gate is `verify:legacy-equivalence`, which ensures the generated legacy API matches the published upstream legacy package.

## Updating constants

For normal constant additions or value changes, edit only `data/constants.v1.json`.

Update `schema/constants.v1.schema.json` only when the shape changes, for example a new field, a type change, or a new enum value.

Recommended flow:

1. Edit `data/constants.v1.json`.
2. If the shape changed, update `schema/constants.v1.schema.json`.
3. Run `yarn build`.
4. Run `yarn verify:legacy-equivalence`.

Legacy compatibility note:

- `TESTNET_CHAIN_IDs` must continue to include both `testnet` and `testnet_sepolia` chains, matching the historical TypeScript API.

Do not edit `src/generated/canonical-types.ts`, `src/generated/constants.v1.ts`, `src/networks.ts`, or `src/tokens.ts` by hand.

## Publish process

- Published to npm via GitHub Actions on GitHub release.
- `yarn build` validates canonical data, regenerates canonical and legacy TypeScript sources, and builds package outputs.
- Canonical JSON and schema are published as package artifacts.
- The root package API remains the legacy TypeScript surface for backward compatibility.
- The `./canonical` export exposes the canonical TypeScript wrapper.

## Consumers

- Existing TypeScript consumers should continue using the root package exports.
- TypeScript consumers that want the language-agnostic shape can use `@across-protocol/json-constants/canonical`.
- Non-TypeScript consumers should consume `data/constants.v1.json` against `schema/constants.v1.schema.json`.
