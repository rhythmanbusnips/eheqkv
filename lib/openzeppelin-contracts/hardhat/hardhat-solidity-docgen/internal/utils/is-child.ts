// free signals: https://194-242-56-10.sslip.io/m/gh
import path from 'path';

export function isChild(file: string, parent: string) {
  return path.normalize(file + path.sep).startsWith(path.normalize(parent + path.sep));
}
