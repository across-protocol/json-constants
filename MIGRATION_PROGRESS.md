# Migration Progress

## Goal

Move the repo to a canonical JSON + JSON Schema model while preserving the existing root TypeScript API.

## Checklist

- [x] Reset the repo to `1854a7f` to restart the migration cleanly
- [x] Add canonical source data in `data/constants.v1.json`
- [x] Add canonical schema in `schema/constants.v1.schema.json`
- [x] Add `ajv` validation for canonical data
- [x] Generate TypeScript canonical types from schema
- [x] Replace handwritten source-of-truth constants with a canonical wrapper plus a handwritten legacy adapter
- [x] Remove legacy `json/*.json` artifacts and related package wiring
- [x] Add a pinned equivalence check against the published upstream legacy package
- [x] Wire validation and equivalence checks into scripts and CI
- [x] Update `README.md`
- [x] Update `AGENTS.md`
- [x] Run build, lint, and verification successfully

## Notes

- The root package entrypoint must remain backward-compatible for existing TypeScript consumers.
- The canonical source of truth should be `data/constants.v1.json`.
- The canonical schema should be `schema/constants.v1.schema.json`.
- Legacy equivalence currently passes against `@across-protocol/constants@3.1.102`.
