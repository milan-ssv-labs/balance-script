export const ContractVersion = {
  MAINNET: 'prod:v4.mainnet',
  HOODI: 'prod:v4.hoodi',
  HOODI_STAGE: 'stage:v4.hoodi',
  HOODI_CUSTOM: 'custom:v4.hoodi',
  LOCAL_TESTNET: 'local:v4.testnet',
  FUSAKA_STAGE: 'stage:v4.fusaka',
} as const;

type ContractSettings = {
  contractAddress: string;
  abi: unknown[];
  genesisBlock: number;
};

const getContractSettings = (networkAndEnv: string) => {
  const selected = ContractVersion[networkAndEnv.toUpperCase() as keyof typeof ContractVersion];
  if (!selected) {
    throw new Error(`Unsupported network preset: ${networkAndEnv}`);
  }

  const [contractEnv, contractNetwork] = selected.split(':');

  let jsonCoreData: ContractSettings;
  try {
    // Handle custom network with different file naming
    const fileName = networkAndEnv.toUpperCase() === 'HOODI_CUSTOM'
      ? `${contractEnv}.${contractNetwork}.json`
      : `${contractEnv}.${contractNetwork}.abi.json`;

    // eslint-disable-next-line @typescript-eslint/no-var-requires
    jsonCoreData = require(`./abis/${fileName}`);
  } catch (err) {
    console.error(`Failed to load JSON data from ${contractEnv}.${contractNetwork}.abi.json`, err);
    throw err;
  }

  // Check if required properties exist in jsonData
  if (
    !jsonCoreData.contractAddress ||
    !jsonCoreData.abi ||
    (!jsonCoreData.genesisBlock && jsonCoreData.genesisBlock !== 0)
  ) {
    throw new Error(
      `Missing core data in JSON for ${contractEnv}.${contractNetwork}`,
    );
  }

  return { contractAddress: jsonCoreData.contractAddress, abi: jsonCoreData.abi, genesisBlock: jsonCoreData.genesisBlock };
};

export { getContractSettings };
