import { HardhatUserConfig } from 'hardhat/config';
import '@nomicfoundation/hardhat-toolbox';

const config: HardhatUserConfig = {
  solidity: '0.8.28',
  networks: {
    hardhat: {},
    localhost: {
      url: process.env.BLOCKCHAIN_RPC_URL ?? 'http://127.0.0.1:8545',
    },
  },
};

export default config;

