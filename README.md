# Balance Script

## Goal

Build a scriptable project that computes balance-driven SSV metrics from two sources:

1. `onchain` mode: data fetched from smart contracts (via existing scanner integration).
2. `provided` mode: user-provided snapshot data (same formulas, different source).

The project must always return deterministic outputs for a given snapshot and include metadata about source, chain, and block.

## Current Known Contracts

- `proxy`: `0xc07B3E9671f884FDa67E1e7D43d952E0e1369fd8`
- `views`: `0x3234e84b7d1eE1AF8b586E26814d4e268336D142`
- `token`: `0x746c33ccc28b1363c35c09badaf41b2ffa7e6d56`

## Scanner-Compatible Combined ABI

- Path: `src/adapters/onchain/scanner/abis/custom.v4.hoodi.json`
- Includes:
  - `contractAddress` (proxy)
  - `viewsAddress`
  - `tokenAddress`
  - `genesisBlock` (`1065`, from existing Hoodi scanner preset)
  - `abi` (from `ssv-network-old.json`)

## Runtime Inputs (Per Request)

These are dynamic inputs for each script run, not fixed project constants:

- `network`
- `owner`
- `operatorIds`
- `operatorId`
- `userAddress`

Current sample input (for validation only):

- `network`: `Hoodi`
- `owner`: `0xbBbd6371b6530eD95986174Fa238792606584848`
- `operatorIds`: `[7,12,27,63,85,90,99]`
- `operatorId`: `7`
- `userAddress`: `0xbBbd6371b6530eD95986174Fa238792606584848`

## Target Outputs

- Core metrics:
  - liquidation collateral
  - burn rate per block
  - burn rate per day
  - runway days
  - operator fees
  - network fees
- Time projections:
  - 6-month projection
  - 1-year projection
- Scenario support:
  - rerun the same formulas with different input snapshots and assumptions

## Project Status

Planning and spec phase. No formula implementation yet.

## TODO (Alignment Checklist)

- [ ] Add a field-level unit conversion matrix:
  - source field name
  - source unit (`wei`/`gwei`/`eth`/`packed`)
  - internal canonical unit
  - boundary conversion helper used
- [ ] Add migration-state decision table:
  - pre-migration path
  - migration-event path
  - post-migration path
  - default behavior when `migrated` is missing
- [ ] Add vUnit/effectiveBalance formula spec:
  - `validators = (effectiveBalance + 31n) / 32n`
  - explicit no-floor-division rule
  - examples and edge cases
- [ ] Add event/function coverage checklist with status:
  - required field -> source function/event mapping
  - `covered | partial | missing` status per field
  - notes for `ssv-network-old.json` gaps vs required v2 data
- [ ] Add constants policy section:
  - no hardcoded fees/migration blocks in formula code
  - constants loaded on-chain or from one versioned config
- [ ] Add validation and regression test checklist:
  - unit-conversion test cases
  - migration edge-case test cases
  - sample on-chain cross-check cases

## Next Inputs Needed

- Current v2-compatible ABI JSON file path(s) in this workspace.
- Exact function mapping per required field.
