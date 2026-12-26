const { rows, PK, VB, T } = require('./build.js'), { BIT, closure, consistent } = T;
const P = new Map(); for (const r of rows) { const k = r[3] + ' ' + r[4]; (P.get(k) || P.set(k, []).get(k)).push(r); }
const C = [...P.values()].map((l) => [l[0][3], l[0][4], l.length]);
module.exports = function gaps(by, bn, max) { // gaps in the class of algebras satisfying by, −bn
  const has = (y, n) => C.some((c) => (c[0] & y) === y && (c[1] & n) === n), may = (y, n) => C.reduce((s, c) => s + (!(c[1] & y) && !(c[0] & n) ? c[2] : 0), 0);
  const base = closure(by, bn), lits = PK.filter((k) => !((base.y | base.n) & BIT[k])).flatMap((k) => [[BIT[k], 0, k], [0, BIT[k], '−' + k]]), G = [];
  const sub = (y, n) => G.some((g) => (g.y & y) === g.y && (g.n & n) === g.n);
  for (let size = 1; size <= max; size++) { const N = []; const go = (i, y, n, l) => { if (l.length === size) { if (!has(y | by, n | bn) && !sub(y, n) && consistent(y | by, n | bn)) N.push({ y, n, l, may: may(y | by, n | bn) }); return; } for (let j = i; j < lits.length; j++) { const [a, b, k] = lits[j]; if (a & n || b & y) continue; go(j + 1, y | a, n | b, [...l, k]); } }; go(0, 0, 0, []); G.push(...N); }
  const seen = new Map(); for (const g of G) { g.c = closure(g.y | by, g.n | bn); const k = (g.c.y & VB) + ' ' + (g.c.n & VB); if (!seen.has(k)) seen.set(k, g); }
  const U = [...seen.values()]; return U.filter((g) => !U.some((h) => h !== g && (h.c.y & g.c.y) === h.c.y && (h.c.n & g.c.n) === h.c.n));
};
if (require.main === module) { for (const [n, y] of [['CD', BIT.cd], ['CM not CD', null]]) { const G = y ? module.exports(y, 0, 4) : module.exports(BIT.cm, BIT.cd, 4); console.log(n, G.length); for (const g of G) console.log('  ', g.l.join(' '), '|', g.may); } }
