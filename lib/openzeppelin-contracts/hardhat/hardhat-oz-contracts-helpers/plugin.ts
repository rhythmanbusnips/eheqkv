// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { HardhatPlugin } from 'hardhat/types/plugins';

export type * from './type-extensions.ts';

const hardhatOzContractsHelpers: HardhatPlugin = {
  id: 'hardhat-oz-contracts-helpers',
  hookHandlers: {
    hre: () => import('./hook-handlers/hre.ts'),
    network: () => import('./hook-handlers/network.ts'),
    test: () => import('./hook-handlers/test.ts'),
  },
  dependencies: () => [import('@nomicfoundation/hardhat-ethers')],
};

export default hardhatOzContractsHelpers;
