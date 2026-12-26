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
process.exitCode = bad ? 1 : 0;
