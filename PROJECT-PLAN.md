# Project Plan

## Phase 0: Inputs Lock

1. Confirm network for contract addresses.
2. Load ABI JSON files and inventory callable/view functions.
3. Map each required field to exact function or event source.
4. Collect one or more real validation snapshots.

Exit criteria:
- Complete source map for all required fields.
- Confirmed unit for every field.

## Phase 1: Scaffold

1. Create project structure.
2. Add config model for contracts, network, and constants.
3. Add shared domain types and normalization layer.
4. Add CLI entrypoint with `--mode onchain|provided`.

Exit criteria:
- CLI can load config and print validated empty template output.

## Phase 2: Data Adapters

1. Implement `onchain` adapter (scanner + direct view calls as needed).
2. Implement `provided` adapter (JSON/CSV input parser).
3. Normalize both sources into a single internal snapshot format.

Exit criteria:
- Same normalized snapshot shape from both modes.

## Phase 3: Calculation Engine

1. Implement formula modules:
   - liquidation collateral
   - burn rate (block/day)
   - runway
   - operator/network fees
   - 6m/1y projection
2. Add migration-aware branching logic.
3. Add formula version metadata and assumptions container.

Exit criteria:
- Reproducible outputs from known snapshots.

## Phase 4: Validation and Tests

1. Unit tests for formulas and conversions.
2. Regression tests with known snapshots.
3. Cross-check outputs against on-chain/manual references.

Exit criteria:
- Core tests pass and snapshot checks match expected values.

## Phase 5: Reporting and UX

1. JSON output finalized.
2. Optional CSV export.
3. Human-readable summary output for CLI.

Exit criteria:
- Ready for iterative scenario play and repeated runs.
