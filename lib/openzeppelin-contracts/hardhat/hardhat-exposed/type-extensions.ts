// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import 'hardhat/types/config';

import type { ExposedUserConfig, ExposedConfig } from './internal/types.ts';

declare module 'hardhat/types/config' {
  export interface HardhatUserConfig {
    exposed?: ExposedUserConfig;
  }

  export interface HardhatConfig {
    exposed: ExposedConfig;
  }
}
