// Puts the verdicts together: data for the page, checks of the theorems, and the open combinations
const T = require('../theorems.js'), { PROPS, BIT, closure, consistent, THEOREMS } = T, fs = require('fs'), { KINDS, E } = require('./kinds.js');
const map = new Map(); for (const f of ['p0.jsonl', 'p1.jsonl', 'u.jsonl', 'v.jsonl', 'q0.jsonl', 'q1.jsonl']) if (fs.existsSync(f)) for (const l of fs.readFileSync(f, 'utf8').split('\n').filter(Boolean)) { const d = JSON.parse(l); map.set(d.k + '/' + d.i, d.v); }
const rg = (n) => [...Array(n).keys()];
const isSL = (A) => { const o = A.ops[0], N = A.n, t = o.t; return A.ops.length === 1 && o.ar === 2 && rg(N).every((x) => t[x * N + x] === x && rg(N).every((u) => t[x * N + u] === t[u * N + x] && rg(N).every((z) => t[t[x * N + u] * N + z] === t[x * N + t[u * N + z]]))); };
const dig = (i, n, k) => { const t = Array(k); for (let j = k - 1; j >= 0; j--) { t[j] = i % n; i = (i - t[j]) / n; } return t; };
const isPj = (A) => A.ops.every((o) => o.ar > 0 && rg(o.ar).some((k) => o.t.every((v, i) => v === dig(i, A.n, o.ar)[k])));
const isRU = (A) => { const s = A.ops.map((o) => o.name).join(); return s === '+,neg,0,·,1'; };
const isPt = (A) => { const N = A.n; if (A.ops.every((o) => o.ar > 0 && rg(N).every((x) => o.t[rg(o.ar).reduce((s) => s * N + x, 0)] === x))) return true;
  const S = new Set([rg(N).join()]), L = [rg(N)]; let ch = true; while (ch) { ch = false; for (const o of A.ops) { if (o.ar === 0) { const c = Array(N).fill(o.t[0]); if (!S.has(c.join())) { S.add(c.join()); L.push(c); ch = true; } } else if (o.ar === 1) for (const f of L.slice()) { const g = f.map((v) => o.t[v]); if (!S.has(g.join())) { S.add(g.join()); L.push(g); ch = true; } } else for (const f of L.slice()) for (const h of L.slice()) { const g = f.map((v, i) => o.t[v * N + h[i]]); if (!S.has(g.join())) { S.add(g.join()); L.push(g); ch = true; if (L.length > 600) return false; } } } }
  return L.some((f) => f.every((v) => v === f[0]) && A.ops.every((o) => o.t[rg(o.ar).reduce((s) => s * N + f[0], 0)] === f[0])); };
const PK = PROPS.map((p) => p[0]), VB = PK.reduce((s, k) => s | BIT[k], 0);
const pat = new Map(), kinds = [], rows = []; let bad = 0, fill = 0, unk = 0;
const X = ['si', 'pr', 'sc'];
for (const [k, [title, desc, gen]] of Object.entries(KINDS)) { const L = gen(), q = kinds.length; let c = 0;
  L.forEach((A, i) => { const v = map.get(k + '/' + i); if (!v || v.err) throw new Error('missing ' + k + i); let y = 0, n = 0; for (const p of PK) { if (v[p] === true) y |= BIT[p]; else if (v[p] === false) n |= BIT[p]; }
    if (A.ops.every((o) => o.ar < 2)) y |= BIT.un; if (isSL(A)) y |= BIT.sl; if (isPj(A)) y |= BIT.pj; if (isRU(A)) y |= BIT.ru; if (v.sm) y |= BIT.sm; if (v.sm && v.ab && isPt(A)) y |= BIT.pt; for (const h of ['un', 'sl', 'pj', 'ru', 'sm']) if (!(y & BIT[h])) n |= BIT[h];
    const cl = closure(y, n); if (cl.bad >= 0) { bad++; if (bad < 10) console.log('CONFLICT', k, i, THEOREMS[cl.bad].slice(0, 3)); }
    for (const p of PK) if (v[p] == null) ((cl.y | cl.n) & BIT[p]) ? fill++ : unk++;
    const x = X.map((p) => (v[p] === true ? 'y' : v[p] === false ? 'n' : '-')).join(''), key = y + ' ' + n + ' ' + x; if (!pat.has(key)) pat.set(key, pat.size);
    rows.push([q, A, pat.get(key), cl.y, cl.n, i, k]); c++; });
  kinds.push({ k, title, desc, count: c }); }
console.log('algebras', rows.length, 'conflicts', bad, 'filled by theorems', fill, 'undecided', unk, 'of', rows.length * PK.length, 'patterns', pat.size);
module.exports = { rows, kinds, pat, PK, VB, T, E };
if (require.main === module) {
  const P = new Map(); for (const r of rows) { const k = r[3] + ' ' + r[4]; (P.get(k) || P.set(k, []).get(k)).push(r); } const C = [...P.values()].map((l) => [l[0][3], l[0][4], l.length, Math.min(...l.map((r) => r[1].n))]);
  const has = (y, n) => C.some((c) => (c[0] & y) === y && (c[1] & n) === n), may = (y, n) => C.reduce((s, c) => s + (!(c[1] & y) && !(c[0] & n) ? c[2] : 0), 0);
  const g2 = []; let th = 0, ex = 0; for (const p of PK) for (const q of PK) if (p !== q) { if (!consistent(BIT[p], BIT[q])) th++; else if (has(BIT[p], BIT[q])) ex++; else g2.push([[p], [q]]); }
  console.log('pairs', th, ex, g2.length, g2.map(([a, b]) => a + '⇒' + b + '(' + may(BIT[a[0]], BIT[b[0]]) + ')').join(' '));
  // all combinations of up to 4 literals with no example and no excluding theorem, minimal under inclusion
  const lits = [...PK.map((k) => [BIT[k], 0, k]), ...PK.map((k) => [0, BIT[k], '−' + k])], G = [];
  const sub = (y, n) => G.some((g) => (g.y & y) === g.y && (g.n & n) === g.n);
  for (let size = 1; size <= 4; size++) { const N = []; const go = (i, y, n, l) => { if (l.length === size) { if (!has(y, n) && !sub(y, n) && consistent(y, n)) N.push({ y, n, l, may: may(y, n) }); return; } for (let j = i; j < lits.length; j++) { const [a, b, k] = lits[j]; if (a & n || b & y) continue; go(j + 1, y | a, n | b, [...l, k]); } }; go(0, 0, 0, []); G.push(...N); console.log('size', size, N.length); }
  // keep one combination for each closed set of consequences
  const key = (g) => { const c = closure(g.y, g.n); return (c.y & VB) + ' ' + (c.n & VB); }, seen = new Map(); for (const g of G) { const k = key(g); if (!seen.has(k)) seen.set(k, g); }
  const U = [...seen.values()].map((g) => ({ ...g, c: closure(g.y, g.n) })), top = U.filter((g) => !U.some((h) => h !== g && (h.c.y & g.c.y) === h.c.y && (h.c.n & g.c.n) === h.c.n));
  console.log('distinct', U.length, 'most general', top.length); for (const g of top) console.log(g.l.join(' '), '| candidates', g.may, g.c.y & BIT.cd ? 'CD' : g.c.n & BIT.cd ? 'notCD' : '');
}
