export type SourceMode = "onchain" | "provided";

export type Scope = {
  ownerAddress: string;
  operatorIds: number[];
  operatorId: number;
  userAddress: string;
};

export type BalanceSnapshot = {
  sourceMode: SourceMode;
  network: string;
  chainId: number;
  blockNumber: number;
  timestamp: number;
  migrated: boolean | null;
  balances: {
    effectiveBalanceWei: bigint | null;
    ethFeeWei: bigint | null;
    ethBalanceWei: bigint | null;
    ssvBalanceWei: bigint | null;
    totalOperatorEthManagedWei: bigint | null;
    clusterBalanceWei: bigint | null;
    operatorFeeBalanceWei: bigint | null;
    userBalanceWei: bigint | null;
  };
  scope: Scope;
  diagnostics: string[];
};

export type Projection = {
  periodDays: number;
  estimatedBurnWei: bigint | null;
};

export type CalculationResult = {
  meta: {
    sourceMode: SourceMode;
    network: string;
    chainId: number;
    blockNumber: number;
    timestamp: number;
    formulaVersion: string;
  };
  results: {
    liquidationCollateralWei: bigint | null;
    burnRateWeiPerBlock: bigint | null;
    burnRateWeiPerDay: bigint | null;
    runwayDays: number | null;
    operatorFeesWei: bigint | null;
    networkFeesWei: bigint | null;
    projection6m: Projection;
    projection1y: Projection;
  };
  diagnostics: string[];
};

export type OnchainRunConfig = {
  network: string;
  nodeUrl: string;
  ownerAddress: string;
  operatorIds: number[];
  operatorId: number;
  userAddress: string;
  viewsAddress: string;
  tokenAddress: string;
};
