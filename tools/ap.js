// The amalgamation property in a finitely generated congruence distributive variety V whose subdirectly irreducible members (SIs) need not be closed under subalgebras.
// Criterion, for V with the CEP. Let M run over the SIs that embed in no larger one, A over the nontrivial subalgebras of M, and let 0 = θ₁∧…∧θₖ be the irredundant decomposition of the
// zero congruence of A into meet-irreducibles. V has the AP iff for all embeddings eᵢ : A/θᵢ → Sᵢ into such maximal SIs, some homomorphism S₁×…×Sₖ → M agrees with the inclusion A ⊆ M along e = (e₁,…,eₖ).
//   Only if: amalgamate A → M and A → ∏Sᵢ, and map the amalgam to an SI so that the monolith of M is not collapsed. M embeds there, so it is onto, because M is maximal.
//   If: let A₀ ≤ B, C and b ≠ b′ in B. Take a homomorphism of B onto an SI that separates them, inside a maximal M. By the CEP its kernel on A₀ extends to C, so let A = A₀/kernel ≤ M and A ≤ C′.
//       Each θᵢ extends to a congruence of C′ maximal with restriction θᵢ. It is completely meet-irreducible, so it gives eᵢ : A/θᵢ → Sᵢ and a map C → C′ → ∏Sᵢ → M that agrees with B → M on A₀.
const rg = (n) => [...Array(n).keys()];
const prod = (L) => { const n = L.reduce((s, D) => s * D.n, 1), split = (x) => { const r = Array(L.length); for (let i = L.length - 1; i >= 0; i--) { r[i] = x % L[i].n; x = (x - r[i]) / L[i].n; } return r; }, S = rg(n).map(split), join = (r) => r.reduce((s, x, i) => s * L[i].n + x, 0);
  return { n, join, L, S, ars: L[0].ops.map((o) => o.ar) }; };
// extends the partial map [x, y] pairs to a homomorphism P → M, or returns null
function extend(P, M, pairs) {
  const go = (h, list, fresh) => { // close the graph under the operations, each new element against all old ones
    while (fresh.length) { const x = fresh.pop(); list.push(x);
      for (let k = 0; k < P.ars.length; k++) { const ar = P.ars[k]; if (!ar) continue; const tM = M.ops[k].t, T = P.L.map((D) => D.ops[k].t), c = T.length, at = rg(ar + 1).map(() => new Int32Array(c + 1)), len = list.length; // at[i]: the table positions after i arguments, in each factor and in M
        const rec = (i, used) => { const p = at[i]; if (i === ar) { if (!used) return true; let u = 0; for (let f = 0; f < c; f++) u = u * P.L[f].n + T[f][p[f]]; const v = tM[p[c]]; if (h[u] < 0) { h[u] = v; fresh.push(u); return true; } return h[u] === v; }
          const q = at[i + 1]; for (let j = 0; j < len; j++) { const z = list[j]; if (i === ar - 1 && !used && z !== x) continue; const d = P.S[z]; for (let f = 0; f < c; f++) q[f] = p[f] * P.L[f].n + d[f]; q[c] = p[c] * M.n + h[z]; if (!rec(i + 1, used || z === x)) return false; } return true; };
        if (!rec(0, false)) return null; } }
    const x = h.indexOf(-1); if (x < 0) return h;
    for (const y of rg(M.n)) { const g = h.slice(); g[x] = y; const r = go(g, list.slice(), [x]); if (r) return r; } return null; };
  const h = Array(P.n).fill(-1), fr = []; const put = (x, y) => { if (h[x] < 0) { h[x] = y; fr.push(x); return true; } return h[x] === y; };
  for (const [x, y] of pairs) if (!put(x, y)) return null;
  for (let k = 0; k < P.ars.length; k++) if (!P.ars[k] && !put(P.join(P.L.map((D) => D.ops[k].t[0])), M.ops[k].t[0])) return null;
  return go(h, [], fr);
}
const meet = (a, b) => { const m = new Map(); return a.map((x, i) => { const k = x + ',' + b[i]; if (!m.has(k)) m.set(k, i); return m.get(k); }); };
const norm = (p) => p.map((x) => p.indexOf(x)), zero = (p) => new Set(p).size === p.length;
// {v: true|false, bad}: E is the engine, si the list of the subdirectly irreducible members, which must have the CEP
function decideAP(E, si) {
  const max = si.filter((S) => !si.some((T) => T.n > S.n && E.homs(S, T, { inj: true }).length)); let tested = 0;
  for (const M of max) for (const s of E.subs(M)) { if (s.length < 2) continue; const A = s.length === M.n ? M : E.subAlg(M, s), el = s.length === M.n ? rg(M.n) : s;
    const C = E.cons(A).map(norm), le = (a, b) => a.every((x, i) => b[i] === b[x]), irr = C.filter((c) => { const up = C.filter((d) => d !== c && le(c, d)); return up.length && up.reduce(meet).join() !== c.join(); });
    const th = irr.filter((c) => !irr.some((d) => d !== c && le(d, c))); // minimal irreducibles: the irredundant decomposition in a distributive lattice
    if (!zero(th.reduce(meet))) throw new Error('decomposition');
    const ch = th.map((t) => { const Q = E.quot(A, t), r = [...new Set(t)]; return max.flatMap((S) => E.homs(Q, S, { inj: true }).map((e) => ({ S, e: t.map((x) => e[r.indexOf(x)]) }))); });
    const pick = (i, l) => { if (i < ch.length) { for (const c of ch[i]) { const b = pick(i + 1, [...l, c]); if (b) return b; } return null; }
      tested++; const P = prod(l.map((c) => c.S)); return extend(P, M, rg(A.n).map((x) => [P.join(l.map((c) => c.e[x])), el[x]])) ? null : { M, s: el, S: l }; };
    const b = pick(0, []); if (b) return { v: false, bad: b, tested }; }
  return { v: true, tested };
}
module.exports = { decideAP };
if (require.main === module) { // the algebras with the CEP whose subdirectly irreducibles are not closed under subalgebras
  const fs = require('fs'), { KINDS, E } = require('./kinds.js'), out = [], L = {}, seen = new Map();
  for (const f of ['p0.jsonl', 'p1.jsonl', 'u.jsonl', 'v.jsonl', 'q0.jsonl', 'q1.jsonl', 'x.jsonl']) for (const l of fs.readFileSync(__dirname + '/' + f, 'utf8').split('\n').filter(Boolean)) { const d = JSON.parse(l); seen.set(d.k + '/' + d.i, d); }
  let agree = 0, off = 0, chk = 0;
  for (const d of seen.values()) { const v = d.v; if (v.err || !v.cd || !v.cep) continue; const open = v.ap == null; if (!open && (v.ap === true ? (d.i % 97) : (d.i % 7))) continue;
    const A = (L[d.k] ??= KINDS[d.k][2]())[d.i], r = decideAP(E, E.siMembers({ name: 'A', ...A }));
    if (!open) { chk++; r.v === v.ap ? agree++ : (off++, console.log('DISAGREES', d.k, d.i, v.ap, r.v)); continue; }
    v.ap = r.v; v.ti = r.v; v.sap = r.v === false || v.es === false ? false : r.v && v.es ? true : null; out.push(JSON.stringify({ k: d.k, i: d.i, v })); console.log(d.k, d.i, 'n', A.n, 'AP', r.v, 'es', v.es, 'cp', v.cp, 'np', v.np, 'sis', v.sis.join()); }
  fs.writeFileSync(__dirname + '/w.jsonl', out.join('\n') + '\n'); console.log('settled', out.length, 'checked against the engine', chk, 'agree', agree, 'disagree', off); }
