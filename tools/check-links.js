// Every href and src in every page, resolved the way GitHub Pages would.
// Flags: missing targets, root-relative paths (a project site is served from
// a subdirectory, so "/x" leaves the site), and case mismatches, because the
// Pages host is case-sensitive and Windows is not.
const fs = require('fs'), path = require('path');
const ROOT = process.cwd();
const pages = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p); else if (/\.html$/.test(e.name)) pages.push(p);
  }
})(ROOT);

const onDisk = new Set();
(function walk2(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === '.git') continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk2(p);
    else onDisk.add(path.relative(ROOT, p).split(path.sep).join('/'));
  }
})(ROOT);

let bad = 0, checked = 0;
for (const page of pages) {
  const rel = path.relative(ROOT, page).split(path.sep).join('/');
  const html = fs.readFileSync(page, 'utf8');
  const ids = new Set((html.match(/\sid="([^"]+)"/g) || []).map((m) => m.slice(5, -1)));
  const refs = [];
  let m, re = /(?:href|src)="([^"]+)"/g;
  while ((m = re.exec(html))) refs.push(m[1]);
  for (const ref of refs) {
    checked++;
    if (/^(https?:|mailto:|data:)/.test(ref)) continue;
    if (ref.startsWith('#')) {
      if (!ids.has(ref.slice(1))) { console.log('MISSING ANCHOR  ' + rel + '  ' + ref); bad++; }
      continue;
    }
    if (ref.startsWith('/')) { console.log('ROOT-RELATIVE   ' + rel + '  ' + ref); bad++; continue; }
    const [file, hash] = ref.split('#');
    const target = path.posix.normalize(path.posix.join(path.posix.dirname(rel), file));
    if (!onDisk.has(target)) {
      const ci = [...onDisk].find((f) => f.toLowerCase() === target.toLowerCase());
      console.log((ci ? 'CASE MISMATCH   ' : 'MISSING FILE    ') + rel + '  ' + ref + (ci ? '  -> ' + ci : ''));
      bad++;
      continue;
    }
    if (hash) {
      const ids2 = new Set((fs.readFileSync(path.join(ROOT, target), 'utf8').match(/\sid="([^"]+)"/g) || []).map((m) => m.slice(5, -1)));
      if (!ids2.has(hash)) { console.log('MISSING ANCHOR  ' + rel + '  ' + ref); bad++; }
    }
  }
}
console.log(pages.length + ' pages, ' + checked + ' references, ' + bad + ' problems');
process.exit(bad ? 1 : 0);
