# Requirements

## Functional Requirements

1. Support two run modes:
   - `onchain`: fetch from contracts/scanner.
   - `provided`: read source data from input payload/file.
2. Use one shared calculation engine for both modes.
3. Produce outputs for:
   - liquidation collateral
   - burn rates (block/day)
   - runway days
   - operator fees
   - network fees
   - 6-month and 1-year projections
4. Return real balances for each request snapshot.
5. Provide machine-readable result output (JSON required, CSV optional).

## Data Requirements

Required normalized inputs:

- `effectiveBalance`
- `ethFee`
- `ethBalance`
- `ssvBalance`
- `totalOperatorEthManaged`
- `clusterBalance`
- `operatorFeeBalance`
- `userBalance`
- `migrated`
- `blockNumber`
- `timestamp`
- `chainId`

## Non-Functional Requirements

1. Deterministic calculations for identical input snapshots.
2. Unit-safe conversion policy and validation guardrails.
3. Formula versioning (`formulaVersion`) in results.
4. Input validation with explicit errors for missing/invalid fields.
5. Clear source metadata:
   - `sourceMode`
   - `chainId`
   - `blockNumber`
   - `timestamp`
   - `formulaVersion`

## Risks To Control

1. Unit mismatch (`wei`/`gwei`/`eth`) across sources.
2. Migration branch errors (ETH cluster vs SSV cluster).
3. Hardcoded constants drifting from on-chain values.
4. Incomplete field propagation for downstream formulas.
