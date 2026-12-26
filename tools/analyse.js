const T = require('../theorems.js'), { PROPS, BIT, closure, consistent } = T, fs = require('fs'), { KINDS } = require('./kinds.js');
const rows = ['p0.jsonl', 'p1.jsonl'].flatMap((f) => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l) } catch { return null } }).filter(Boolean));
const cache = {}, get = (k, i) => (cache[k] ??= KINDS[k][2]())[i];
let bad = 0, derived = 0; const V = [];
for (const d of rows) { if (d.v.err) { console.log('ERR', d.k, d.i, d.v.err); continue; } const A = get(d.k, d.i); let y = 0, n = 0;
  for (const [k] of PROPS) { if (d.v[k] === true) y |= BIT[k]; else if (d.v[k] === false) n |= BIT[k]; }
  if (A.ops.every((o) => o.ar < 2)) y |= BIT.un; else n |= BIT.un;
  const o = A.ops[0], N = A.n, t = o.t, R = [...Array(N).keys()], sl = A.ops.length === 1 && o.ar === 2 && R.every((x) => t[x * N + x] === x && R.every((u) => t[x * N + u] === t[u * N + x] && R.every((z) => t[t[x * N + u] * N + z] === t[x * N + t[u * N + z]]))); if (sl) y |= BIT.sl; else n |= BIT.sl;
  const c = closure(y, n); if (c.bad >= 0) { bad++; if (bad < 20) console.log('CONFLICT', d.k, d.i, T.THEOREMS[c.bad].slice(0, 3).join(' | ')); }
  for (const [k] of PROPS) if (d.v[k] == null && (c.y | c.n) & BIT[k]) derived++;
  V.push([d, c.y, c.n, A.n]); }
console.log('rows', rows.length, 'conflicts', bad, 'values derived', derived);
let th = 0, ex = 0; const gaps = [];
for (const [p] of PROPS) { let s = p.padEnd(5); for (const [q] of PROPS) { if (p === q) { s += '   ·'; continue; } if (!consistent(BIT[p], BIT[q])) { th++; s += '   →'; continue; } const h = V.filter(([, y, n]) => y & BIT[p] && n & BIT[q]); if (h.length) { ex++; s += String(Math.min(...h.map((x) => x[3]))).padStart(4); } else { gaps.push([p, q]); s += '   ?'; } } console.log(s); }
console.log('     ' + PROPS.map((p) => p[0].padStart(4)).join('')); console.log('theorem', th, 'example', ex, 'gaps', gaps.length, gaps.map((g) => g.join('⇒')).join(' '));
