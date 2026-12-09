// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export interface ExposedUserConfig {
  prefix?: string;
  exclude?: string[];
  include?: string[];
  outDir?: string;
  initializers?: boolean;
}

export interface ExposedConfig {
  prefix: string;
  exclude: string[];
  include: string[];
  outDir: string;
  initializers: boolean;
}
