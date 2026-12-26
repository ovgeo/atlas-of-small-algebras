// Generates the algebras of the atlas, one list per kind, up to isomorphism.
// folder of the Finite algebra workbench, by default next to this repository
const W = require('path').resolve(process.env.WORKBENCH || __dirname + '/../../finite-algebra-workbench') + '/';
const E = require(W + 'engine.js')(), Q = require(W + 'eq.js')();
E.setFinder(Q); E.setCore(require(W + 'core.js')());
const R = (n) => Array.from({ length: n }, (_, i) => i);
const perms = (n) => { const r = []; const go = (p) => p.length === n ? r.push(p) : R(n).forEach((i) => p.includes(i) || go([...p, i])); go([]); return r; };
const PM = R(8).map((n) => (n <= 6 ? perms(n) : null));
// image of the operations under the permutation p
const img = (ops, n, p) => ops.map((o) => {
  const t = Array(o.t.length);
  for (let i = 0; i < t.length; i++) { let j = 0, r = i, w = 1; for (let k = 0; k < o.ar; k++) { j += p[r % n] * w; w *= n; r = (r / n) | 0; } t[j] = p[o.t[i]]; }
  return t.join('');
}).join('|');
const canon = (A) => { let b = null; for (const p of PM[A.n]) { const s = img(A.ops, A.n, p); if (b === null || s < b) b = s; } return b; };
const least = (A) => { const c = canon(A).split('|'); return { ...A, ops: A.ops.map((o, i) => ({ ...o, t: [...c[i]].map(Number) })) }; };
const dedupe = (L) => { const s = new Set(), r = []; for (const A of L) { const c = canon(A); if (!s.has(c)) { s.add(c); r.push(least(A)); } } return r; };
// any size: buckets by an invariant, then an isomorphism test
const dedupeIso = (L) => { const m = new Map(), r = []; for (const A of L) { const k = inv(A), l = m.get(k) || []; if (l.some((B) => E.iso(A, B))) continue; l.push(A); m.set(k, l); r.push(A); } return r; };
const inv = (A) => { const n = A.n; let c = Array(n).fill('');
  for (let r = 0; r < 3; r++) { const d = R(n).map((x) => A.ops.map((o) => o.ar === 0 ? (o.t[0] === x ? 'c' : '') : o.ar === 1 ? c[o.t[x]] + (o.t[x] === x) : R(n).map((y) => c[y] + '.' + c[o.t[x * n + y]] + (o.t[x * n + y] === x) + (o.t[x * n + y] === y)).sort().join()).join('/')); const u = [...new Set(d)].sort(); c = d.map((s) => String(u.indexOf(s))); if (r === 2) return u.join('!').length + '#' + d.slice().sort().join('!'); } };
const models = (ax, n, order) => { const p = Q.parse(ax, null); p.goals = []; const L = []; const r = Q.find1(p, n, { ms: 3e5, all: (M) => { L.push({ n, ops: order.map((s) => { const o = M.ops.find((q) => q.name === s); return { name: s, ar: o.ar, t: Array.from(o.t) }; }) }); } }); if (!r.done) throw new Error('incomplete'); return L; };
const digits = (i, n, k) => { const t = Array(k); for (let j = k - 1; j >= 0; j--) { t[j] = i % n; i = (i - t[j]) / n; } return t; };
const LAT = 'x∧y=y∧x\nx∨y=y∨x\n(x∧y)∧z=x∧(y∧z)\n(x∨y)∨z=x∨(y∨z)\nx∧(x∨y)=x\nx∨(x∧y)=x';
const digitsAll = (n, k) => R(n ** k).map((i) => digits(i, n, k));
let LATS = null;
const lattices = () => LATS || (LATS = [2, 3, 4, 5, 6, 7].map((n) => { const L = models(LAT, n, ['∨', '∧']); return n < 7 ? dedupe(L) : dedupeIso(L); }));
const top = (A) => R(A.n).find((x) => R(A.n).every((y) => A.ops[0].t[x * A.n + y] === x)), bot = (A) => R(A.n).find((x) => R(A.n).every((y) => A.ops[0].t[x * A.n + y] === y));
// commutative integral bounded residuated lattices on a given lattice
function flew(L) {
  const n = L.n, J = L.ops[0].t, M = L.ops[1].t, T = top(L), B = bot(L), le = (x, y) => M[x * n + y] === x;
  const mid = R(n).filter((x) => x !== T && x !== B), pr = []; mid.forEach((a, i) => mid.slice(i).forEach((b) => pr.push([a, b])));
  const p = Array(n * n).fill(-1); for (const x of R(n)) { p[x * n + T] = p[T * n + x] = x; p[x * n + B] = p[B * n + x] = B; }
  const out = [], ok = () => { for (const x of R(n)) for (const y of R(n)) { const xy = p[x * n + y]; if (xy < 0) continue; for (const z of R(n)) { const yz = p[y * n + z]; if (yz >= 0 && p[xy * n + z] >= 0 && p[x * n + yz] >= 0 && p[xy * n + z] !== p[x * n + yz]) return false; const xz = p[x * n + z], xj = p[x * n + J[y * n + z]]; if (xz >= 0 && xj >= 0 && J[xy * n + xz] !== xj) return false; } } return true; };
  const go = (k) => { if (!ok()) return; if (k === pr.length) { const t = p.slice(); const imp = Array(n * n); for (const x of R(n)) for (const y of R(n)) imp[x * n + y] = R(n).filter((z) => le(t[x * n + z], y)).reduce((a, b) => J[a * n + b]); out.push({ n, ops: [...L.ops, { name: '·', ar: 2, t }, { name: '→', ar: 2, t: imp }, { name: '0', ar: 0, t: [B] }, { name: '1', ar: 0, t: [T] }] }); return; }
    const [a, b] = pr[k]; for (const v of R(n)) if (le(v, M[a * n + b])) { p[a * n + b] = p[b * n + a] = v; go(k + 1); } p[a * n + b] = p[b * n + a] = -1; };
  go(0); return dedupe(out);
}
// Boolean algebra of subsets of k points, with one unary operation
const boolean = (k, f, name) => { const n = 1 << k, m = n - 1; const b = (g) => R(n * n).map((i) => g((i / n) | 0, i % n)); return { n, ops: [{ name: '∨', ar: 2, t: b((x, y) => x | y) }, { name: '∧', ar: 2, t: b((x, y) => x & y) }, { name: '¬', ar: 1, t: R(n).map((x) => m ^ x) }, { name: '0', ar: 0, t: [0] }, { name: '1', ar: 0, t: [m] }, { name, ar: 1, t: f }] }; };
const mask = (x, p) => p.reduce((s, q, i) => s | (((x >> i) & 1) << q), 0);
const boolDedupe = (k, F) => { const P = perms(k).map((p) => R(1 << k).map((x) => mask(x, p))), s = new Set(), r = []; for (const f of F) { let b = null; for (const p of P) { const g = Array(f.length); f.forEach((y, x) => (g[p[x]] = p[y])); const c = g.map((v) => v.toString(16)).join(''); if (b === null || c < b) b = c; } if (!s.has(b)) { s.add(b); r.push([...b].map((c) => parseInt(c, 16))); } } return r; };
const dia = (k, i) => { const r = R(k).map((x) => (i >> (k * x)) & ((1 << k) - 1)); return R(1 << k).map((X) => r.reduce((s, m, x) => s | ((m & X ? 1 : 0) << x), 0)); };
const upsets = (k) => R(2 ** (1 << k)).filter((F) => R(1 << k).every((X) => !((F >> X) & 1) || R(k).every((i) => (F >> (X | (1 << i))) & 1)));
const monotone = (k) => { const U = upsets(k), out = []; const go = (l) => { if (l.length === k) { out.push(R(1 << k).map((X) => l.reduce((s, F, i) => s | (((F >> X) & 1) << i), 0))); return; } for (const F of U) go([...l, F]); }; go([]); return out; };
const normal = (f) => f[0] === 0 && f.every((v, x) => R(f.length).every((y) => f[x | y] === (v | f[y])));
const bin = (n, name = '·') => (i) => ({ n, ops: [{ name, ar: 2, t: digits(i, n, n * n) }] });
const chainOps = (n) => [{ name: '∨', ar: 2, t: R(n * n).map((i) => Math.max((i / n) | 0, i % n)) }, { name: '∧', ar: 2, t: R(n * n).map((i) => Math.min((i / n) | 0, i % n)) }];
const cell = (A, x, y) => A.ops[0].t[x * A.n + y];
// algebras made to answer a question of the atlas
const op = (name, n, ar, f) => ({ name, ar, t: digitsAll(n, ar).map((a) => f(...a)) });
// The subsets of a k-element set, with the empty set doubled to 0 and 1; the nonempty subset with mask m is m + 1. Where a Boolean operation gives the empty set, it returns the first argument that is 0 or 1.
// s(x,y,z,w) = z if x ≠ y and z, w lie in one block of the smallest congruence, and w otherwise. The proofs are in PROOFS.md.
const doubled = (k) => { const n = (1 << k) + 1, F = (1 << k) - 1, m = (x) => (x < 2 ? 0 : x - 1), up = (v, a) => (v ? v + 1 : a.find((x) => x < 2));
  const nu = (...a) => { const e = a.find((x) => a.filter((y) => y === x).length >= k); return e !== undefined ? e : up(R(k).reduce((s, i) => s | ((a.filter((x) => (m(x) >> i) & 1).length > 1) << i), 0), a); };
  return [op('→', n, 2, (x, y) => up((F ^ m(x)) | m(y), [y, x])), op('m', n, k + 1, nu), op('s', n, 4, (x, y, z, w) => (x !== y && z < 2 && w < 2 ? z : w))]; };
// The same with three copies 0, 1, 2 of the empty set, so that the subset with mask m is m + 2. Now s and t make the algebra simple: t(x,y,w) is the third copy when x, y are two different ones, and w otherwise.
const tripled = (k) => { const n = (1 << k) + 2, F = (1 << k) - 1, m = (x) => (x < 3 ? 0 : x - 2), up = (v, a) => (v ? v + 2 : a.find((x) => x < 3)), zz = (x, y) => x !== y && x < 3 && y < 3;
  const nu = (...a) => { const e = a.find((x) => a.filter((y) => y === x).length >= k); return e !== undefined ? e : up(R(k).reduce((s, i) => s | ((a.filter((x) => (m(x) >> i) & 1).length > 1) << i), 0), a); };
  return [op('→', n, 2, (x, y) => up((F ^ m(x)) | m(y), [y, x])), op('m', n, k + 1, nu), op('t', n, 3, (x, y, w) => (zz(x, y) ? 3 - x - y : w)), op('s', n, 4, (x, y, z, w) => (zz(x, y) ? z : w))]; };
const BUILT = [
  () => ({ name: 'Four-element implication algebra with 0 doubled', n: 5, ops: doubled(2) }),
  () => ({ name: 'Four-element implication algebra with 0 tripled', n: 6, ops: tripled(2) }),
  () => { const J = (x, y) => (x === y || !y ? x : !x ? y : 5), M = (x, y) => (x === y || y === 5 ? x : x === 5 ? y : 0), at = (x) => x > 0 && x < 5; // atoms 1 to 4, top 5
    return { name: 'Lattice M₄ with a fourth-atom operation', n: 6, ops: [op('∨', 6, 2, J), op('∧', 6, 2, M), op('0', 6, 0, () => 0), op('1', 6, 0, () => 5), op('t', 6, 4, (x, y, z, w) => (at(x) && at(y) && at(z) && x !== y && y !== z && x !== z ? 10 - x - y - z : w))] }; },
  () => ({ name: 'Eight-element implication algebra with 0 doubled and constants', n: 9, ops: [...doubled(3), ...R(7).map((i) => op('c' + (i + 1), 9, 0, () => i + 2))] }),
  () => { // 2² with each atom replaced by a copy of 2²: 0, the blocks 1+j and 5+j for j in 0..3 (bottom, two atoms, top), and 9
    const bl = (x) => (x === 0 ? 0 : x === 9 ? 3 : x < 5 ? 1 : 2), J = (x, y) => (bl(x) === bl(y) ? (x % 9 ? 4 * bl(x) - 3 + ((x - 4 * bl(x) + 3) | (y - 4 * bl(x) + 3)) : x) : !x ? y : !y ? x : 9), M = (x, y) => (bl(x) === bl(y) ? (x % 9 ? 4 * bl(x) - 3 + ((x - 4 * bl(x) + 3) & (y - 4 * bl(x) + 3)) : x) : x === 9 ? y : y === 9 ? x : 0);
    const mid = (x) => bl(x) === 1 || bl(x) === 2, lo = (x) => 4 * bl(x) - 3;
    return { name: 'Four-element lattice with both atoms doubled twice', n: 10, ops: [op('∨', 10, 2, J), op('∧', 10, 2, M), op('0', 10, 0, () => 0), op('1', 10, 0, () => 9), op('c', 10, 1, (x) => (mid(x) && (x - lo(x) === 1 || x - lo(x) === 2) ? 2 * lo(x) + 3 - x : x)),
      op('p', 10, 3, (x, y, z) => (x !== y && bl(x) === bl(y) && mid(z) ? lo(z) : z)), op('q', 10, 3, (x, y, z) => (x !== y && bl(x) === bl(y) && mid(z) ? lo(z) + 3 : z)), op('s', 10, 4, (x, y, z, w) => (x !== y && bl(z) === bl(w) ? z : w))] }; },
  () => { const le = (x, y) => x === y || x === 0 || y === 4 || (y === 3 && x < 3), M = (x, y) => (le(x, y) ? x : le(y, x) ? y : 0), J = (x, y) => (le(x, y) ? y : le(y, x) ? x : 3), r = (x) => (x === 4 ? 3 : x); // 2² with a new top 4
    const imp = (x, y) => R(5).filter((z) => le(M(x, z), y)).reduce((p, q) => J(p, q));
    return { name: 'Four-element Boolean lattice with a new top', n: 5, ops: [op('∨', 5, 2, J), op('∧', 5, 2, M), op('0', 5, 0, () => 0), op('g', 5, 3, (x, y, z) => (z === 4 ? imp(x, y) : r(imp(r(x), r(y)))))] }; },
  () => ({ name: 'Eight-element implication algebra with 0 tripled and constants', n: 10, ops: [...tripled(3), ...R(7).map((i) => op('c' + (i + 1), 10, 0, () => i + 3))] }),
  // the pair (a, b) is 2a + b: two sorts of elements, and one commutative operation from the first sort to the second
  () => ({ name: 'Two sorts with a free commutative operation', n: 4, ops: [op('d', 4, 2, (x, y) => (x & 2) | (y & 1)), op('g', 4, 2, (x, y) => (x & 2) | ((x & y) >> 1))] }),
  () => ({ name: 'Four-element algebra with zero and one', n: 4, ops: [op('+', 4, 2, (x, y) => (!y ? x : !x ? y : 1)), op('·', 4, 2, (x, y) => (y === 1 ? x : 0)), op('0', 4, 0, () => 0), op('1', 4, 0, () => 1)] }),
  () => ({ name: 'Minimal groupoid with constants', n: 3, ops: [op('·', 3, 2, (x, y) => (y === 1 ? x : y === 2 && x === 1 ? 1 : 0)), ...R(3).map((i) => op('c' + i, 3, 0, () => i))] }),
  () => ({ name: 'Minimal algebra with zero and one', n: 3, ops: [op('+', 3, 2, (x, y) => (x && y ? 2 : x + y)), op('·', 3, 2, (x, y) => (y === 1 ? x : y)), ...R(3).map((i) => op('c' + i, 3, 0, () => i))] }),
  () => ({ name: 'Group 2³ with two unary operations', n: 8, ops: [op('+', 8, 2, (x, y) => x ^ y), op('u', 8, 1, (x) => (x & 1) << 1), op('v', 8, 1, (x) => (x & 1) << 2)] }),
];
const KINDS = {
  groupoid: ['Groupoids', 'one binary operation, 2 and 3 elements', () => [...dedupe(R(16).map(bin(2))), ...dedupe(R(19683).map(bin(3)))]],
  semigroup: ['Semigroups', 'associative, 4 elements', () => dedupe(models('(x·y)·z=x·(y·z)', 4, ['·']))],
  cig: ['Commutative idempotent groupoids', '4 elements', () => dedupe(models('x·y=y·x\nx·x=x', 4, ['·']))],
  quasigroup: ['Quasigroups', '4 elements', () => { const L = [], n = 4, t = []; const go = () => { if (t.length === 16) { L.push({ n, ops: [{ name: '·', ar: 2, t: t.slice() }] }); return; } const i = t.length, r = i >> 2, c = i & 3; for (let v = 0; v < 4; v++) { let ok = true; for (let k = r * 4; k < i; k++) if (t[k] === v) ok = false; for (let k = c; k < i; k += 4) if (t[k] === v) ok = false; if (ok) { t.push(v); go(); t.pop(); } } }; go(); return dedupe(L); }],
  unary: ['Unary algebras', 'one operation up to 5 elements, two up to 3', () => [...[2, 3, 4, 5].flatMap((n) => dedupe(R(n ** n).map((i) => ({ n, ops: [{ name: 'f', ar: 1, t: digits(i, n, n) }] })))), ...[2, 3].flatMap((n) => dedupe(R(n ** (2 * n)).map((i) => { const d = digits(i, n, 2 * n); return { n, ops: [{ name: 'f', ar: 1, t: d.slice(0, n) }, { name: 'g', ar: 1, t: d.slice(n) }] }; })))]],
  group: ['Groups', 'with inverse and unit, up to 8 elements', () => [2, 3, 4, 5, 6, 7, 8].flatMap((n) => dedupeIso(models('e·x=x\nx⁻¹·x=e\n(x·y)·z=x·(y·z)'.replace('x⁻¹·', 'i(x)·'), n, ['·', 'i', 'e'])))],
  ring: ['Rings', 'not necessarily with unit, up to 4 elements', () => [2, 3, 4].flatMap((n) => dedupe(models('x+y=y+x\n(x+y)+z=x+(y+z)\n0+x=x\nneg(x)+x=0\n(x*y)*z=x*(y*z)\nx*(y+z)=(x*y)+(x*z)\n(x+y)*z=(x*z)+(y*z)', n, ['+', 'neg', '0', '·'])))],
  uring: ['Rings with unit', 'the unit is an operation, up to 8 elements', () => [2, 3, 4, 5, 6, 7, 8].flatMap((n) => dedupeIso(models('x+y=y+x\n(x+y)+z=x+(y+z)\n0+x=x\nneg(x)+x=0\n(x·y)·z=x·(y·z)\nx·(y+z)=(x·y)+(x·z)\n(x+y)·z=(x·z)+(y·z)\n1·x=x\nx·1=x', n, ['+', 'neg', '0', '·', '1'])))],
  lattice: ['Lattices', 'up to 7 elements', () => lattices().flat()],
  latunary: ['Lattices with a unary operation', 'up to 4 elements', () => lattices().slice(0, 3).flat().flatMap((L) => dedupe(R(L.n ** L.n).map((i) => ({ n: L.n, ops: [...L.ops, { name: 'f', ar: 1, t: digits(i, L.n, L.n) }] }))))],
  chain3: ['Three-valued chain with an implication', '3-element chain with any binary operation', () => R(19683).map((i) => ({ n: 3, ops: [...chainOps(3), { name: '→', ar: 2, t: digits(i, 3, 9) }] }))],
  flew: ['Residuated lattices', 'commutative, integral and bounded (FLew-algebras), up to 6 elements', () => lattices().slice(0, 5).flat().flatMap(flew)],
  baker: ['Lattice reducts x∧(y∨z)', 'one ternary operation, from the lattices with up to 6 elements', () => dedupe(lattices().slice(0, 5).flat().map((L) => { const n = L.n, J = L.ops[0].t, M = L.ops[1].t; return { n, ops: [{ name: 'b', ar: 3, t: digitsAll(n, 3).map(([x, y, z]) => M[x * n + J[y * n + z]]) }] }; }))],
  imp: ['Implication reducts', '→ and 1 of the residuated lattices with up to 6 elements', () => dedupe(lattices().slice(0, 5).flat().flatMap(flew).map((A) => ({ n: A.n, ops: [A.ops[3], A.ops[5]] })))],
  bao4: ['Boolean algebras with any unary operation', '2 and 4 elements', () => [...boolDedupe(1, R(4).map((i) => digits(i, 2, 2))).map((f) => boolean(1, f, 'f')), ...boolDedupe(2, R(256).map((i) => digits(i, 4, 4))).map((f) => boolean(2, f, 'f'))]],
  modal: ['Modal algebras', 'complex algebras of frames with 3 and 4 points', () => [3, 4].flatMap((k) => boolDedupe(k, R(2 ** (k * k)).map((i) => dia(k, i))).map((f) => boolean(k, f, '◇')))],
  mono: ['Monotone Boolean algebras', 'a monotone operation that is not normal additive, 8 elements', () => boolDedupe(3, monotone(3)).filter((f) => !normal(f)).map((f) => boolean(3, f, 'f'))],
  example: ['Workbench examples', 'the named algebras with up to 16 elements', () => Object.values(E.EXL).flat().map((x) => ({ ...x[3](), name: x[0], known: x[0] })).filter((A) => A.n > 1 && A.n <= 16)],
  built: ['Built for a question', 'made to refute an implication', () => BUILT.map((f) => f())],
};
module.exports = { KINDS, E, Q, R };
if (require.main === module) for (const [k, [t, d, f]] of Object.entries(KINDS)) { const s = Date.now(), L = f(), c = {}; L.forEach((A) => (c[A.n] = (c[A.n] || 0) + 1)); console.log(k, L.length, JSON.stringify(c), Date.now() - s + 'ms'); }
