# Data Contract

## Internal Snapshot Schema (Draft)

```json
{
  "sourceMode": "onchain | provided",
  "chainId": 1,
  "blockNumber": 0,
  "timestamp": 0,
  "migrated": false,
  "balances": {
    "effectiveBalanceWei": "0",
    "ethFeeWei": "0",
    "ethBalanceWei": "0",
    "ssvBalanceWei": "0",
    "totalOperatorEthManagedWei": "0",
    "clusterBalanceWei": "0",
    "operatorFeeBalanceWei": "0",
    "userBalanceWei": "0"
  },
  "scope": {
    "ownerAddress": "0x",
    "operatorIds": [0],
    "operatorId": 0,
    "userAddress": "0x"
  },
  "assumptions": {
    "blocksPerDay": 7200,
    "projectionModel": "constant | scenario"
  }
}
```

## Output Schema (Draft)

```json
{
  "meta": {
    "sourceMode": "onchain",
    "chainId": 1,
    "blockNumber": 0,
    "timestamp": 0,
    "formulaVersion": "v0.1.0"
  },
  "results": {
    "liquidationCollateralWei": "0",
    "burnRateWeiPerBlock": "0",
    "burnRateWeiPerDay": "0",
    "runwayDays": "0",
    "operatorFeesWei": "0",
    "networkFeesWei": "0",
    "projection6m": {},
    "projection1y": {}
  }
}
```

## Open Mapping Items

1. Field-level source mapping from ABI functions/events is still pending.
2. Formula definitions are pending final contract-spec confirmation.
3. Unit naming for `effectiveBalance` and fee fields will be finalized after ABI review.
