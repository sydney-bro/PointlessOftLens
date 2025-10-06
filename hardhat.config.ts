import type { HardhatUserConfig } from "hardhat/config";

import "@nomicfoundation/hardhat-chai-matchers";
import "@matterlabs/hardhat-zksync";

import dotenv from "dotenv";
dotenv.config();

const config: HardhatUserConfig = {
  defaultNetwork: "lensMainnet",
  networks: {
    lensMainnet: {
      url: "https://rpc.lens.xyz",
      chainId: 232,
      zksync: true,
      ethNetwork: "mainnet",
      verifyURL: "https://verify.lens.xyz/contract_verification"
    },
    hardhat: {
      zksync: true,
    },
  },
  zksolc: {
    version: "1.5.15",
    settings: {
      codegen: 'yul',
      // find all available options in the official documentation
      // https://docs.zksync.io/build/tooling/hardhat/hardhat-zksync-solc#configuration
    },
  },
  solidity: {
    version: "0.8.30",
  },
};

export default config;
