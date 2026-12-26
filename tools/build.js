// Puts the verdicts together: data for the page, checks of the theorems, and the open combinations
const T = require('../theorems.js'), { PROPS, BIT, closure, consistent, THEOREMS } = T, fs = require('fs'), { KINDS, E } = require('./kinds.js');
const map = new Map(); for (const f of ['p0.jsonl', 'p1.jsonl', 'u.jsonl', 'v.jsonl', 'q0.jsonl', 'q1.jsonl', 'x.jsonl', 'w.jsonl']) if (fs.existsSync(__dirname + '/' + f)) for (const l of fs.readFileSync(__dirname + '/' + f, 'utf8').split('\n').filter(Boolean)) { const d = JSON.parse(l); map.set(d.k + '/' + d.i, d.v); }
// y.jsonl: failures that small.js found in small members; z.jsonl: engine 1.4.0 on the congruence permutable algebras. Both only fill in what is still undecided, and may not contradict it
let clash = 0; for (const f of ['z.jsonl', 'y.jsonl']) for (const l of fs.readFileSync(__dirname + '/' + f, 'utf8').split('\n').filter(Boolean)) { const d = JSON.parse(l), v = map.get(d.k + '/' + d.i); for (const p in d.v) if (v[p] == null) v[p] = d.v[p]; else if (typeof d.v[p] === 'boolean' && v[p] !== d.v[p]) { clash++; console.log('CLASH', f, d.k, d.i, p); } }
if (clash) throw new Error('the verdicts disagree');
// Verdicts proved in PROOFS.md where the engine reaches its limit: surjective epimorphisms for the algebras built for a question, and the whole profiles of two of them
for (const i of [0, 1, 2, 4]) { const v = map.get('built/' + i); v.es = true; if (v.ap !== null) v.sap = v.ap; }
{ const v = { cd: true, cm: true, cp: false, np: true, ar: false, mj: false, sd: true, ty: true, ab: false, cl: false, mn: false, dr: false, dv: false, fh: true, es: true, si: true, pr: false, sc: null };
  const all = (x) => ({ cep: x, edpc: x, ap: x, sap: x, ti: x }); map.set('built/3', { ...v, ...all(true), ss: false, sm: false }); map.set('built/6', { ...v, ...all(false), ss: true, sm: true }); }
// Section 8 of PROOFS.md
for (const [i, w] of [[7, { ap: true, es: true, sap: true, ti: false, cep: false, ss: false, cl: false }], [8, { fh: true, ss: false, cep: false }], [9, { mn: true, ss: false, cep: false, ap: false }], [10, { mn: true, fh: true, ss: false, cep: false, cl: false }], [11, { dr: false }]]) { const v = map.get('built/' + i); for (const p in w) { if (v[p] != null && v[p] !== w[p]) throw new Error('built/' + i + ' ' + p); v[p] = w[p]; } }
const rg = (n) => [...Array(n).keys()];
const isSL = (A) => { const o = A.ops[0], N = A.n, t = o.t; return A.ops.length === 1 && o.ar === 2 && rg(N).every((x) => t[x * N + x] === x && rg(N).every((u) => t[x * N + u] === t[u * N + x] && rg(N).every((z) => t[t[x * N + u] * N + z] === t[x * N + t[u * N + z]]))); };
const dig = (i, n, k) => { const t = Array(k); for (let j = k - 1; j >= 0; j--) { t[j] = i % n; i = (i - t[j]) / n; } return t; };
const isPj = (A) => A.ops.every((o) => o.ar > 0 && rg(o.ar).some((k) => o.t.every((v, i) => v === dig(i, A.n, o.ar)[k])));
// the number of arguments on which an operation depends
const depends = (o, n) => rg(o.ar).filter((k) => { const w = n ** (o.ar - 1 - k); return o.t.some((v, x) => v !== o.t[x - (((x / w) | 0) % n) * w]); }).length;
const isRU = (A) => { const s = A.ops.map((o) => o.name).join(); return s === '+,neg,0,·,1'; };
const isAG = (A) => A.ops.map((o) => o.name).join() === '·,i,e' && A.ops[0].t.every((v, i) => v === A.ops[0].t[(i % A.n) * A.n + ((i / A.n) | 0)]);
const isPt = (A) => { const N = A.n; if (A.ops.every((o) => o.ar > 0 && rg(N).every((x) => o.t[rg(o.ar).reduce((s) => s * N + x, 0)] === x))) return true;
  const S = new Set([rg(N).join()]), L = [rg(N)]; let ch = true; while (ch) { ch = false; for (const o of A.ops) { if (o.ar === 0) { const c = Array(N).fill(o.t[0]); if (!S.has(c.join())) { S.add(c.join()); L.push(c); ch = true; } } else if (o.ar === 1) for (const f of L.slice()) { const g = f.map((v) => o.t[v]); if (!S.has(g.join())) { S.add(g.join()); L.push(g); ch = true; } } else for (const f of L.slice()) for (const h of L.slice()) { const g = f.map((v, i) => o.t[v * N + h[i]]); if (!S.has(g.join())) { S.add(g.join()); L.push(g); ch = true; if (L.length > 600) return false; } } } }
  return L.some((f) => f.every((v) => v === f[0]) && A.ops.every((o) => o.t[rg(o.ar).reduce((s) => s * N + f[0], 0)] === f[0])); };
const PK = PROPS.map((p) => p[0]), VB = PK.reduce((s, k) => s | BIT[k], 0);
const pat = new Map(), kinds = [], rows = []; let bad = 0, fill = 0, unk = 0;
const X = ['si', 'pr', 'sc'];
for (const [k, [title, desc, gen]] of Object.entries(KINDS)) { const L = gen(), q = kinds.length; let c = 0;
  L.forEach((A, i) => { const v = map.get(k + '/' + i); if (!v || v.err) throw new Error('missing ' + k + i); let y = 0, n = 0; for (const p of PK) { if (v[p] === true) y |= BIT[p]; else if (v[p] === false) n |= BIT[p]; }
    if (A.ops.every((o) => depends(o, A.n) < 2)) y |= BIT.un; if (isSL(A)) y |= BIT.sl; if (isPj(A)) y |= BIT.pj; if (isRU(A)) y |= BIT.ru; if (k === 'group' && isAG(A)) y |= BIT.ag; if (v.sm) y |= BIT.sm; if (v.sm && v.ab && isPt(A)) y |= BIT.pt; for (const h of ['un', 'sl', 'pj', 'ru', 'ag', 'sm']) if (!(y & BIT[h])) n |= BIT[h];
    const cl = closure(y, n); if (cl.bad >= 0) { bad++; if (bad < 10) console.log('CONFLICT', k, i, THEOREMS[cl.bad].slice(0, 3)); }
    for (const p of PK) if (v[p] == null) ((cl.y | cl.n) & BIT[p]) ? fill++ : unk++;
    const x = X.map((p) => (v[p] === true ? 'y' : v[p] === false ? 'n' : '-')).join(''), key = y + ' ' + n + ' ' + x; if (!pat.has(key)) pat.set(key, pat.size);
    rows.push([q, A, pat.get(key), cl.y, cl.n, i, k]); c++; });
  kinds.push({ k, title, desc, count: c }); }
console.log('algebras', rows.length, 'conflicts', bad, 'filled by theorems', fill, 'undecided', unk, 'of', rows.length * PK.length, 'patterns', pat.size);
module.exports = { rows, kinds, pat, PK, VB, T, E };
