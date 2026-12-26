// Checks the finite facts that PROOFS.md uses about the two built algebras whose variety is too large for the engine. No engine verdict on the variety is used.
const { KINDS, E } = require('./kinds.js'), L = KINDS.built[2](), rg = (n) => [...Array(n).keys()];
let bad = 0; const say = (t, ok) => { if (!ok) bad++; console.log(ok ? 'ok ' : 'NO ', t); };
for (const [i, Z] of [[3, 2], [6, 3]]) { const A = L[i], n = A.n, f = Object.fromEntries(A.ops.map((o) => [o.name, (...a) => o.t[a.reduce((s, x) => s * n + x, 0)]])), im = f['→'], s = f.s, all = rg(n);
  console.log(A.name); say('m is a near-unanimity term', all.every((x) => all.every((y) => f.m(y, x, x, x) === x && f.m(x, y, x, x) === x && f.m(x, x, y, x) === x && f.m(x, x, x, y) === x)));
  const e = (x, z) => s(x, z, z, x), p = [(x, y, z) => s(y, z, z, x), (x, y, z) => im(im(z, y), e(x, z)), (x, y, z) => im(im(x, y), z)]; // p₀(x,z,z) = x, pᵢ(x,x,z) = pᵢ₊₁(x,z,z), p₂(x,x,z) = z
  say('Hagemann–Mitschke terms', all.every((x) => all.every((z) => p[0](x, z, z) === x && p[0](x, x, z) === p[1](x, z, z) && p[1](x, x, z) === p[2](x, z, z) && p[2](x, x, z) === z)));
  const S = E.subs(A).filter((u) => u.length), R = rg(n).filter((x) => x >= Z); say('the subalgebras are R, R with one copy of the empty set, and the whole', S.length === Z + 2 && S.every((u) => R.every((x) => u.includes(x)) && [0, 1, Z].includes(u.length - R.length)));
  say('congruences: ' + E.cons(A).length, Z === 3 ? E.cons(A).length === 2 : E.cons(A).length === 9); const si = E.siMembers(A).map((D) => D.n); say('subdirectly irreducible members have sizes ' + si, si.join() === '2,2,2,' + n);
  say('m gives the empty set on three nonempty subsets that cover each point once, so 2³ has a proper subalgebra R whose projections to two coordinates are onto', [1, 2, 4].every((x) => R.includes(x + Z - 1))); }
// Section 8 of PROOFS.md: the minimal groupoid with constants has no amalgam for B and C over their common subalgebra {0, 1, 2, x}
{ const M = require('./small.js'), A = L[9], F = M.subpow(A, 9, [rg(9).map((i) => (i / 3) | 0), rg(9).map((i) => i % 3)], 500), T = M.translations(F), at = (x, y) => F.ops[0].t[x * F.n + y], c = (i) => F.el.findIndex((v) => v.every((z) => z === i)), x = 0, y = 1, [o, e, w] = [0, 1, 2].map(c);
  const common = [[at(x, x), o], [at(x, w), o], [at(w, x), o], [at(e, x), e]];
  const B = M.quot(F, M.cg(F.n, T, [...common, [at(x, at(e, y)), y], [at(w, at(e, y)), y], [at(x, y), o], [at(y, x), o], [at(y, y), o], [at(y, w), o], [at(w, y), o]])), C = M.quot(F, M.cg(F.n, T, [...common, [at(x, y), x], [at(y, x), y], [at(e, y), e], [at(w, y), o], [at(y, w), o], [at(y, y), o]]));
  // in both quotients the elements keep the order of first appearance: 0 is x and 1 is y
  console.log(A.name); say('(uv)w = (uw)v', rg(3).every((u) => rg(3).every((v) => rg(3).every((z) => { const t = (a, b) => A.ops[0].t[3 * a + b]; return t(t(u, v), z) === t(t(u, z), v); }))));
  const S = (Q) => { const cs = Q.ops.slice(1).map((p) => p.t[0]), s = [...cs, 0]; return [new Set(s).size, s.map((a) => s.map((b) => s.indexOf(Q.ops[0].t[a * Q.n + b])).join('')).join()].join(' '); };
  say('B has ' + B.n + ' elements and C has ' + C.n, B.n === 6 && C.n === 5); say('0, 1, 2, x form the same four-element subalgebra in both: ' + S(B), S(B) === S(C) && S(B)[0] === '4' && !S(B).includes('-'));
  const m = (Q, a, b) => Q.ops[0].t[a * Q.n + b], k = (Q, i) => Q.ops[1 + i].t[0], f = m(B, k(B, 1), 1); say('in B: xf = 2f = y ≠ 0 for f = 1y', m(B, 0, f) === 1 && m(B, k(B, 2), f) === 1 && k(B, 0) !== 1); say('in C: xy = x and 2y = 0', m(C, 0, 1) === 0 && m(C, k(C, 2), 1) === k(C, 0)); }
process.exitCode = bad ? 1 : 0;
