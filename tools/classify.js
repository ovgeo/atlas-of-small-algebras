// Decides the properties of every algebra. node classify.js part parts out [sample]
const { KINDS, E, R } = require('./kinds.js'); const fs = require('fs');
const [, , part, parts, out, sample] = process.argv;
const ROW = { cd: 'Congruence distributive', cm: 'Congruence modular', cp: 'Congruence permutable', np: 'n-permutable for some n', ar: 'Arithmetical', ss: 'Semisimple', dr: 'Directly representable', dv: 'Discriminator variety', cep: 'Congruence extension property', fh: 'Fraser–Horn property', edpc: 'Equationally definable principal congruences', ap: 'Amalgamation property', es: 'Surjective epimorphisms', sap: 'Strong amalgamation property', ti: 'Transferable injections', mn: 'Minimal (equationally complete)' };
const cap = +process.env.CAP || 3000, g = (f) => { try { const v = f(); return v === true || v === false ? v : null; } catch (e) { if (e instanceof E.Cap) return null; throw e; } };
function decide(A) {
  const v = {}, r = E.run('vprofile', A, { cap }); for (const k in ROW) v[k] = r.rows.find((x) => x.title === ROW[k]).v ?? null;
  v.mj = v.cd === false ? false : g(() => E.run('term', A, { id: 'majority', k: 0, cap }).v);
  v.sd = v.cd ? true : g(() => E.run('sdmeet', A, { cap }).v);
  v.ty = v.cm || v.np || v.sd ? true : g(() => E.run('term', A, { id: 'taylor', k: 0, cap }).v);
  const un = A.ops.every((o) => o.ar < 2), ab = v.cd || v.sd ? false : g(() => E.SCOND.abelian(A, cap));
  v.ab = un ? true : ab === false ? false : ab && v.cm ? true : null;
  const S = v.cd ? E.variety(A) : null; v.cl = S ? S.closed : null;
  if (S) v.sis = S.si.map((D) => D.n);
  v.sm = g(() => E.isSimple(A)); v.si = g(() => E.isSI(A));
  v.pr = g(() => E.run('primal', A, { cap }).v ?? E.run('primal', A, { cap }).rows?.find((x) => x.title === 'Primal')?.v);
  v.sc = g(() => E.run('sc', A, { cap }).v);
  return v;
}
if (require.main === module) {
  const w = fs.openSync(out, 'a'), only = process.env.ONLY ? process.env.ONLY.split(',') : Object.keys(KINDS), done = new Set(fs.readFileSync(out, 'utf8').split('\n').filter(Boolean).map((l) => { const d = JSON.parse(l); return d.k + d.i; }));
  for (const k of only) { const L = KINDS[k][2](); let T = Date.now(), c = 0, mx = 0;
    L.forEach((A, i) => { if (i % parts != part || (sample && i % sample) || done.has(k + i)) return; const t = Date.now(); let v; try { v = decide({ name: 'A', ...A }); } catch (e) { v = { err: String(e.message).slice(0, 80) }; } const ms = Date.now() - t; mx = Math.max(mx, ms); c++; fs.writeSync(w, JSON.stringify({ k, i, ms, v }) + '\n'); });
    console.log(k, c, 'of', L.length, Date.now() - T + 'ms', 'max', mx); }
}
module.exports = { decide };
