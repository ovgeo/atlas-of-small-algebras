// A second pass with a higher limit over the groupoids whose congruence distributivity was undecided
const { KINDS, E } = require('./kinds.js'), fs = require('fs'); const [, , part, parts, out] = process.argv, cap = 100000;
const L = KINDS.groupoid[2](), done = new Set(fs.existsSync(out) ? fs.readFileSync(out, 'utf8').trim().split('\n').map((l) => JSON.parse(l).i) : []), D = ['p0.jsonl', 'p1.jsonl'].flatMap((f) => fs.readFileSync(f, 'utf8').trim().split('\n').map(JSON.parse)).filter((d) => d.k === 'groupoid' && d.v.cd == null).map((d) => d.i).sort((a, b) => a - b);
const { decide } = require('./classify.js'), path = E.RUN.path; let forced = null; E.RUN.path = (A, p) => (p.id === 'cd' && forced ? forced : path(A, p));
let c = 0, s = 0, slow = 0; const T = Date.now();
D.forEach((i, j) => { if (j % parts != part || done.has(i)) return; const A = { name: 'A', ...L[i] }; forced = null; const t = Date.now(), r = path(A, { id: 'cd', cap }); const t1 = Date.now(); c++; if (r.v != null) { forced = r; const v = decide(A); s++; fs.appendFileSync(out, JSON.stringify({ k: 'groupoid', i, v }) + '\n'); } slow = Math.max(slow, Date.now() - t); if (c % 10 === 0) console.log(c, s, t1 - t, Date.now() - t1, slow, Date.now() - T); });
console.log('end', c, s, Date.now() - T);
