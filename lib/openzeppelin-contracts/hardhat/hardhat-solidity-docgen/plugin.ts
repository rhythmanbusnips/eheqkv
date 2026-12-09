// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { HardhatPlugin } from 'hardhat/types/plugins';
import { task } from 'hardhat/config';

export type * from './type-extensions.ts';

const hardhatSolidityDocgenPlugin: HardhatPlugin = {
  id: 'hardhat-solidity-docgen',
  hookHandlers: {
    config: () => import('./hook-handlers/config.ts'),
  },
  tasks: [
    task('docgen', 'Generates Solidity documentation')
      .setAction(() => import('./tasks/docgen.ts'))
      .build(),
  ],
};

export default hardhatSolidityDocgenPlugin;
