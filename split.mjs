import fs from 'fs';
import path from 'path';
const text = fs.readFileSync('source.md', 'utf8').replace(/\r/g, '');
const re = /^[#*\s]*\d+\.\s+[`*]*([\w./-]+\.\w+)[`*]*\s*\n\s*```\w*\n([\s\S]*?)\n```/gm;
let n = 0;
for (const [, file, code] of text.matchAll(re)) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, code + '\n');
  n++;
}
if (n < 23) throw new Error(`Only found ${n} of 23 files`);
