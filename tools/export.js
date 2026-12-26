// Writes the files that the page loads: algebras.csv, patterns.json, atlas.js
const { rows, kinds, pat, PK, VB, T } = require('./build.js'), { BIT, closure, consistent, factors } = T, fs = require('fs'), O = __dirname + '/../';
const FIX = { chain3: 2, latunary: 0, bao4: 5, modal: 5, mono: 5 }; // operations that follow from the kind and the size
const NAMED = (k) => k === 'example' || k === 'built';
const csv = ['kind,n,tables,pattern,name,ops'];
for (const [q, A, p, , , i, k] of rows) { const f = FIX[k] || 0, s = A.ops.map((o) => o.name + '/' + o.ar).join(' '); if (!NAMED(k)) kinds[q].ops = s;
  csv.push([k, A.n, A.ops.slice(f).map((o) => o.t.map((v) => v.toString(36)).join('')).join('|'), p, NAMED(k) ? '"' + A.name.replace(/"/g, '""') + '"' : '', NAMED(k) ? s : ''].join(',')); }
fs.writeFileSync(O + 'algebras.csv', csv.join('\n') + '\n');
fs.writeFileSync(O + 'patterns.json', '[\n' + [...pat.keys()].map((k) => { const [y, n, x] = k.split(' '); return JSON.stringify([+y, +n, x]); }).join(',\n') + '\n]\n');
const gaps = require('./gaps.js'), CL = rows.map((r) => [r[3], r[4]]);
const info = (y, n, l) => { // premises: the positive part; tested: algebras with all premises where some conclusion is known to hold
  let test = 0, may = 0, small = 0; const pos = y; for (const [a, b] of CL) { if (a & n && (a & pos) === pos) test++; else if (!(b & pos) && !(a & n)) may++; } return { l, test, may }; };
const cd = gaps(BIT.cd, 0, 4).map((g) => info(g.y | BIT.cd, g.n, g.l)).sort((a, b) => a.l.length - b.l.length || a.may - b.may);
const U = [...new Map(CL.map((c) => [c.join(), c])).values()], has = (y, n) => !!factors(U, y, n), pairs = [];
for (const p of PK) for (const q of PK) if (p !== q && consistent(BIT[p], BIT[q]) && !has(BIT[p], BIT[q])) pairs.push(info(BIT[p], BIT[q], [p, '−' + q]));
fs.writeFileSync(O + 'atlas.js', '// Written by tools/export.js\nconst KINDS = ' + JSON.stringify(kinds, null, 1) + ';\nconst GAPS = ' + JSON.stringify({ cd, pairs }).replace(/\{"l"/g, '\n{"l"') + ';\n');
console.log('cd'); cd.forEach((g) => console.log(' ', g.l.join(' '), 'tested', g.test, 'may', g.may)); console.log('pairs'); pairs.forEach((g) => console.log(' ', g.l.join(' '), 'tested', g.test, 'may', g.may));
