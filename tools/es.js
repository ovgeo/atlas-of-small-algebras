// Checks by exhaustion that V(𝔐) has surjective epimorphisms, for the algebras built for a question that have a majority term. It shares no code with the engine. PROOFS.md has the proofs.
// The subdirectly irreducible members of V(𝔐) embed in 𝔐. With a majority term it is then enough that no subalgebra C of 𝔐×𝔐 has a proper epic subalgebra (Campercholi 2018; Carai, Kurtzhals and Moraschini, Theorem 4.3).
// The program goes through all pairs D < C with nothing between them and looks for two homomorphisms from C to 𝔐 that agree on D and differ on C. It uses only maps that are homomorphisms for a clear reason:
// a projection followed by a homomorphism between subalgebras of 𝔐, and a pair of homomorphisms onto 𝟐 followed by an embedding of 𝟐×𝟐. So "none is epic" does not depend on having found them all.   node es.js 0 1 2 4
const { KINDS } = require('./kinds.js'), rg = (n) => [...Array(n).keys()], L = KINDS.built[2]();
// operations that depend on some arguments only through a key: [name, how many arguments give the key, key, how many remain, value]; the key null means that the last argument is returned
const at = (x) => x > 0 && x < 5, bl = (x) => (x === 0 ? 0 : x === 9 ? 3 : x < 5 ? 1 : 2), lo = (x) => 4 * bl(x) - 3, mid = (x) => bl(x) === 1 || bl(x) === 2;
const KEYED = {
  0: [['s', 2, (x, y) => (x !== y ? 1 : null), 2, (k, z, w) => (z < 2 && w < 2 ? z : w)]],
  1: [['s', 2, (x, y) => (x !== y && x < 3 && y < 3 ? 1 : null), 2, (k, z) => z], ['t', 2, (x, y) => (x !== y && x < 3 && y < 3 ? 3 - x - y : null), 1, (k) => k]],
  2: [['t', 3, (x, y, z) => (at(x) && at(y) && at(z) && x !== y && y !== z && x !== z ? 10 - x - y - z : null), 1, (k) => k]],
  4: [['s', 2, (x, y) => (x !== y ? 1 : null), 2, (k, z, w) => (bl(z) === bl(w) ? z : w)], ['p', 2, (x, y) => (x !== y && bl(x) === bl(y) ? 1 : null), 1, (k, z) => (mid(z) ? lo(z) : z)], ['q', 2, (x, y) => (x !== y && bl(x) === bl(y) ? 1 : null), 1, (k, z) => (mid(z) ? lo(z) + 3 : z)]],
};
const TWO = { 0: [0, 4], 1: [0, 5], 2: [0, 5], 4: [0, 9] }; // a two-element subalgebra
const each = (n, k, f) => { const a = []; const go = () => { if (a.length === k) return f(a); for (let i = 0; i < n; i++) { a.push(i); go(); a.pop(); } }; go(); };
function run(ix) {
  const A = L[ix], n = A.n, N = n * n, KY = KEYED[ix], P = (x) => (x / n) | 0, Q = (x) => x % n, idx = (a) => a.reduce((s, x) => s * n + x, 0), val = (o, a) => o.t[idx(a)];
  for (const [name, r, key, m, g] of KY) { const o = A.ops.find((x) => x.name === name); each(n, r + m, (a) => { const k = key(...a.slice(0, r)), z = a.slice(r); if (val(o, a) !== (k === null ? z[m - 1] : g(k, ...z))) throw new Error('the short form of ' + name + ' is wrong'); }); }
  const plain = A.ops.filter((o) => !KY.some((k) => k[0] === o.name));
  function close(seed) { const has = new Uint8Array(N), S = [], keys = KY.map(() => new Map()), put = (v) => { if (!has[v]) { has[v] = 1; S.push(v); } }; seed.forEach(put); for (const o of plain) if (!o.ar) put(o.t[0] * n + o.t[0]);
    let done = 0; while (true) { // plain operations to a fixed point, then the others
      while (done < S.length) { const x = S[done], K = ++done; for (const o of plain) { if (o.ar === 1) put(o.t[P(x)] * n + o.t[Q(x)]); else if (o.ar === 2) for (let i = 0; i < K; i++) { const y = S[i]; put(o.t[P(x) * n + P(y)] * n + o.t[Q(x) * n + Q(y)]); put(o.t[P(y) * n + P(x)] * n + o.t[Q(y) * n + Q(x)]); }
          else if (o.ar === 3) for (let i = 0; i < K; i++) for (let j = 0; j < K; j++) for (const [a, b, c] of [[x, S[i], S[j]], [S[i], x, S[j]], [S[i], S[j], x]]) put(o.t[(P(a) * n + P(b)) * n + P(c)] * n + o.t[(Q(a) * n + Q(b)) * n + Q(c)]); } }
      if (S.length === N) break; const before = S.length, T = S.slice();
      KY.forEach(([, r, key, m, g], q) => { const M = keys[q], a = []; const rec = () => { if (a.length === r) { const k = key(...a.map(P)), l = key(...a.map(Q)); if (k !== null || l !== null) M.set(k + ',' + l, [k, l]); return; } for (const x of T) { a.push(x); rec(); a.pop(); } }; rec();
        for (const [k, l] of M.values()) for (const w of T) if (m === 1) put((k === null ? P(w) : g(k, P(w))) * n + (l === null ? Q(w) : g(l, Q(w)))); else for (const z of T) put((k === null ? P(w) : g(k, P(z), P(w))) * n + (l === null ? Q(w) : g(l, Q(z), Q(w)))); });
      if (S.length === before) break; }
    return S.sort((a, b) => a - b); }
  // all homomorphisms from a subalgebra B of 𝔐 to 𝔐, by trying the maps on it and testing every operation
  const mh = new Map(), homs = (B) => { const k = B.join(); if (!mh.has(k)) { const out = [], h = Array(n).fill(-1), test = (done) => A.ops.every((o) => { let ok = true; const a = []; const rec = () => { if (!ok) return; if (a.length === o.ar) { const v = val(o, a), w = h[v]; if (w >= 0 && w !== val(o, a.map((x) => h[x]))) ok = false; return; } for (const x of done) { a.push(x); rec(); a.pop(); } }; rec(); return ok; });
      const go = (i) => { if (i === B.length) { out.push(h.slice()); return; } for (const v of rg(n)) { h[B[i]] = v; if (test(B.slice(0, i + 1))) go(i + 1); } h[B[i]] = -1; }; go(0); mh.set(k, out); } return mh.get(k); };
  const [t0, t1] = TWO[ix], T = [t0, t1], emb = []; each(n, 4, (e) => { if (new Set(e).size === 4 && A.ops.every((o) => { let ok = true; if (o.ar < 4 || ix !== 2) each(4, o.ar, (a) => { const u = val(o, a.map((x) => T[x >> 1])), v = val(o, a.map((x) => T[x & 1])); if (e[(u === t1 ? 2 : 0) + (v === t1 ? 1 : 0)] !== val(o, a.map((x) => e[x]))) ok = false; }); else each(4, 4, (a) => { const u = val(o, a.map((x) => T[x >> 1])), v = val(o, a.map((x) => T[x & 1])); if (e[(u === t1 ? 2 : 0) + (v === t1 ? 1 : 0)] !== val(o, a.map((x) => e[x]))) ok = false; }); return ok; })) emb.push(e.slice()); });
  const all = (C) => { const H = [], two = []; for (const pr of [P, Q]) for (const h of homs([...new Set(C.map(pr))].sort((a, b) => a - b))) { const f = C.map((x) => h[pr(x)]); H.push(f); if (f.every((v) => v === t0 || v === t1)) two.push(f.map((v) => +(v === t1))); } for (const f of two) for (const g of two) for (const e of emb) H.push(f.map((v, i) => e[2 * v + g[i]])); return H; };
  const seen = new Map(), todo = [], T0 = Date.now(), add = (C) => { const k = C.join(); if (!seen.has(k)) { seen.set(k, C); todo.push(C); } }; const c0 = close([]); if (c0.length) add(c0); else for (const x of rg(N)) add(close([x]));
  let pairs = 0, epic = 0; const memo = new Map();
  while (todo.length) { const D = todo.pop(), up = new Map(), inD = new Set(D); for (const x of rg(N)) if (!inD.has(x)) { const C = close([...D, x]); up.set(C.join(), C); add(C); }
    const U = [...up.values()].map((C) => [C, new Set(C)]); for (const [C, cs] of U) { if (U.some(([B]) => B.length < C.length && B.every((x) => cs.has(x)))) continue; pairs++; const k = C.join(); if (!memo.has(k)) memo.set(k, all(C));
      const pos = D.map((x) => C.indexOf(x)), m = new Map(); if (!memo.get(k).some((h) => { const r = pos.map((i) => h[i]).join(), w = h.join(); if (!m.has(r)) { m.set(r, w); return false; } return m.get(r) !== w; })) { epic++; if (epic < 4) console.log('EPIC', D.join(), '<', k); } } }
  console.log(`${A.name}: ${seen.size} subalgebras of the square, ${pairs} covering pairs, ${epic} epic, ${Date.now() - T0} ms`); return epic;
}
let bad = 0; for (const i of (process.argv.length > 2 ? process.argv.slice(2) : [0, 1, 2, 4])) bad += run(+i); process.exitCode = bad ? 1 : 0;
