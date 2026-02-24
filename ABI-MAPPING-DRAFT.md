# ABI Mapping Draft (`ssv-network-old.json`)

## Parsed Contract Capabilities

Available relevant read functions in current ABI:

- `getBalance(address owner, uint64[] operatorIds, Cluster cluster) -> uint256`
- `getBurnRate(address owner, uint64[] operatorIds, Cluster cluster) -> uint256`
- `getNetworkFee() -> uint256`
- `getMinimumLiquidationCollateral() -> uint256`
- `getOperatorFee(uint64 operatorId) -> uint256`
- `getOperatorEarnings(uint64 operatorId) -> uint256`
- `getNetworkEarnings() -> uint256`
- `isLiquidatable(address owner, uint64[] operatorIds, Cluster cluster) -> bool`

## What This ABI Can Cover

Directly supported with current ABI:

- `clusterBalance` (via `getBalance`)
- `burnRate` (via `getBurnRate`)
- `networkFees` (via `getNetworkFee`)
- `minimumLiquidationCollateral` (via `getMinimumLiquidationCollateral`)
- `operatorFee` (via `getOperatorFee`)
- `operatorFeeBalance` (approx. via `getOperatorEarnings`)

## Critical Gaps vs Requested Fields

Not found in this ABI:

- `effectiveBalance`
- `ethFee`
- `ethBalance`
- `ssvBalance`
- `totalOperatorEthManaged`
- ETH migration mode fields/functions (`migrateClusterToETH`, `getBalanceSSV`, etc.)

## Conclusion

`ssv-network-old.json` appears to be pre-v2 and is insufficient for the dual-mode ETH+SSV balance script scope.

## Confirmed Runtime Target

- `network`: `Hoodi`
- `owner`: `0xbBbd6371b6530eD95986174Fa238792606584848`
- `operatorIds`: `[7,12,27,63,85,90,99]`
- `operatorId`: `7`
- `userAddress`: `0xbBbd6371b6530eD95986174Fa238792606584848`

To complete the full project mapping, we still need:

1. ABI that matches your current contracts for:
   - proxy `0xc07B3E9671f884FDa67E1e7D43d952E0e1369fd8`
   - views `0x3234e84b7d1eE1AF8b586E26814d4e268336D142`
