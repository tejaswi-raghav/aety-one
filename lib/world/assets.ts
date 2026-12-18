import fs from 'node:fs';
import path from 'node:path';

/** True when the file exists under /public. Evaluated at build time, so adding a file and redeploying is all a drop-in needs. */
export const has = (src?: string) => !!src && fs.existsSync(path.join(process.cwd(), 'public', src.replace(/^\//, '')));
export const firstOf = (...srcs: (string | undefined)[]) => srcs.find((s) => has(s));
