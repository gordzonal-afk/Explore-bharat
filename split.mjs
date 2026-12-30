import fs from 'fs';
import path from 'path';
const text = fs.readFileSync('source.md', 'utf8').replace(/\r/g, '');
const re = /^[#*\s]*\d+\.\s+[`*]*([\w./-]+\.\w+)[`*]*[ \t]*\n(?:(?!```).*\n)*?```\w*\n([\s\S]*?)\n```/gm;
let n = 0;
for (const [, file, code] of text.matchAll(re)) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  // frees old 3D scenes so phones don't run out of them
  fs.writeFileSync(file, code.replaceAll('renderer.dispose();', 'renderer.dispose(); renderer.forceContextLoss();') + '\n');
  n++;
}
if (n !== 20) throw new Error(`Found ${n} files, expected 20`);
if (fs.existsSync('varanasi.jpg')) {
  fs.mkdirSync('public', { recursive: true });
  fs.copyFileSync('varanasi.jpg', 'public/varanasi.jpg');
  const data = 'src/data/bharat.js';
  fs.writeFileSync(data, fs.readFileSync(data, 'utf8').replace(/https:\/\/images\.unsplash\.com\/photo-1561361513[^'?]*\?[^']*/g, '/varanasi.jpg'));
}
fs.appendFileSync('src/styles.css', '\n.preloader.is-leaving { background: transparent; pointer-events: none; visibility: hidden; transition: visibility 0s 0.8s; }\n');
