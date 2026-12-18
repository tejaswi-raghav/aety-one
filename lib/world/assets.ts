import fs from 'node:fs';
import path from 'node:path';
import approval from './approval.json';

const SHOWN = new Set(['approved', 'integrated']);
/**
 * True when the file exists under /public AND may be shown. Files listed in lib/world/approval.json need the status approved or integrated
 * in production; in development any existing file shows so it can be reviewed. Files outside the manifest (the original six portraits, clips) are unaffected.
 * Evaluated at build time.
 */
export const has = (src?: string) => {
  if (!src) return false;
  const rel = src.replace(/^\//, '');
  if (!fs.existsSync(path.join(process.cwd(), 'public', rel))) return false;
  const rec = (approval as Record<string, { status: string }>)[`public/${rel}`];
  return !rec || SHOWN.has(rec.status) || process.env.NODE_ENV !== 'production';
};
export const firstOf = (...srcs: (string | undefined)[]) => srcs.find((s) => has(s));
