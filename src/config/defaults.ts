import { OnchainRunConfig, Scope } from "../domain/types";

export const DEFAULT_SCOPE: Scope = {
  ownerAddress: "0xbBbd6371b6530eD95986174Fa238792606584848",
  operatorIds: [7, 12, 27, 63, 85, 90, 99],
  operatorId: 7,
  userAddress: "0xbBbd6371b6530eD95986174Fa238792606584848",
};

export const DEFAULT_ONCHAIN_CONFIG: OnchainRunConfig = {
  network: "hoodi",
  nodeUrl: process.env.RPC_URL || "",
  ownerAddress: DEFAULT_SCOPE.ownerAddress,
  operatorIds: DEFAULT_SCOPE.operatorIds,
  operatorId: DEFAULT_SCOPE.operatorId,
  userAddress: DEFAULT_SCOPE.userAddress,
  viewsAddress: "0x3234e84b7d1eE1AF8b586E26814d4e268336D142",
  tokenAddress: "0x746c33ccc28b1363c35c09badaf41b2ffa7e6d56",
};

export const FORMULA_VERSION = "v0.1.0-draft";
export const DEFAULT_BLOCKS_PER_DAY = 7200n;
