{
const $ = (i) => document.getElementById(i), esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]), num = (x) => x.toLocaleString('en'), rg = (n) => [...Array(n).keys()];
const P = Object.fromEntries(PROPS.map((p) => [p[0], p])), low = (s) => (/^[A-Z][a-z]/.test(s) && !/^(Fraser|Taylor)/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const EXTRA = [['sm', '𝔄 simple'], ['si', '𝔄 subdirectly irreducible'], ['pr', '𝔄 primal'], ['sc', '𝔄 structurally complete']], XI = { si: 0, pr: 1, sc: 2 };
const VB = PROPS.reduce((s, p) => s | BIT[p[0]], 0), KI = Object.fromEntries(KINDS.map((k) => [k.k, k]));
const HB = Object.fromEntries(HAND.map((h) => [h[0], h[1]]));
let alg = [], pats = [], stat = [], st = { y: ['edpc', 'es'], n: ['ap'] }, shown = 3, cdOnly = true, cell = null, timer = 0;

/* ---------- questions ---------- */
const bits = (l) => l.reduce((s, k) => s | (BIT[k] || 0), 0);
const fits = (p, y, n, xs) => (p.y & y) === y && (p.n & n) === n && xs.every(([i, c]) => p.x[i] === c);
const may = (p, y, n, xs) => !(p.n & y) && !(p.y & n) && xs.every(([i, c]) => p.x[i] === c || p.x[i] === '-');
const extras = (s) => [...s.y.filter((k) => k in XI).map((k) => [XI[k], 'y']), ...s.n.filter((k) => k in XI).map((k) => [XI[k], 'n'])];
// algebras whose product has the properties y and lacks n, each as small as possible, or null
function product(y, n) { const o = pats.map((_, i) => i).filter((i) => stat[i].c).sort((a, b) => stat[a].min - stat[b].min), f = factors(o.map((i) => [pats[i].y, pats[i].n]), y, n); return f && f.length > 1 ? f.map((j) => alg.filter((r) => r.p === o[j]).reduce((a, b) => (b.n < a.n ? b : a))) : null; }
// t: excluded by a theorem, e: there is an example, g: neither
function status(y, n) {
  if (!consistent(y, n)) return { s: 't' };
  let c = 0, min = 99, u = 0;
  pats.forEach((p, i) => { if (fits(p, y, n, [])) { c += stat[i].c; min = Math.min(min, stat[i].min); } else if (may(p, y, n, [])) u += stat[i].c; });
  if (c) return { s: 'e', c, min }; const f = product(y, n); return f ? { s: 'e', c: 0, min: '×', f } : { s: 'g', u };
}
const say = (y, n) => ((l) => l.map((s, i) => (i ? low(s) : s)).join(', '))([...y.map((k) => (P[k] ? P[k][1] : EXTRA.find((e) => e[0] === k)[1])), ...n.map((k) => 'not ' + low(P[k] ? P[k][1] : EXTRA.find((e) => e[0] === k)[1]))]);
const theoremHtml = (i) => { const [p, c, src, url, arg, todo] = THEOREMS[i], nm = (k) => (k[0] === '−' ? 'not ' + nm(k.slice(1)) : P[k] ? low(P[k][1]) : low(HB[k])); const t = p.split(' ').map(nm).join(' and ');
  return `<div class="th"><p>${esc(t[0].toUpperCase() + t.slice(1))} ${c ? '⇒ ' + esc(nm(c)) : 'exclude each other'}</p>${arg ? `<p class="sm">${esc(arg)}</p>` : ''}${src ? `<p class="sm">${url ? `<a href="${esc(url)}">${esc(src)}</a>` : esc(src)}</p>` : ''}${todo ? `<p class="sm"><span class="tag gap">Still to check in the book</span> ${esc(todo)}</p>` : ''}</div>`; };

const ABOUT = [
  'The subsets of {a, b}, with the empty set doubled to 0 and 1. The elements 2, 3, 4 are {a}, {b}, {a, b}. m is a majority operation, and s(x,y,z,w) = z if x ≠ y and z, w are in {0, 1}, and w otherwise.',
  'The subsets of {a, b}, with three copies 0, 1, 2 of the empty set. The elements 3, 4, 5 are {a}, {b}, {a, b}. m is a majority operation. If x and y are different copies of the empty set, t(x,y,w) is the third copy and s(x,y,z,w) = z. Otherwise both have the value w.',
  'The atoms are 1 to 4. t(x,y,z,w) is the fourth atom if x, y, z are three different atoms, and w otherwise.',
  'The subsets of {1, 2, 3}, with the empty set doubled to 0 and 1. The nonempty subsets are constants, m is a 4-ary near-unanimity operation, and s(x,y,z,w) = z if x ≠ y and z, w are in {0, 1}, and w otherwise.',
  'The lattice 2×2 with each atom replaced by a block of four elements. c exchanges the two middle elements of a block. If x ≠ y are in one block, p(x,y,z) and q(x,y,z) are the least and the greatest element of the block of z. If x ≠ y and z, w are in one block, s(x,y,z,w) = z. Otherwise the last argument is returned.',
  'The lattice 2×2 with a new top 4. g(x,y,4) is the Heyting implication, and g(x,y,z) for other z is the Boolean implication of 2×2, with 4 read as 3.',
  'The subsets of {1, 2, 3}, with three copies 0, 1, 2 of the empty set. The nonempty subsets are constants, m is a 4-ary near-unanimity operation. If x and y are different copies of the empty set, t(x,y,w) is the third copy and s(x,y,z,w) = z. Otherwise both have the value w.',
  'The pair (a, b) is 2a + b. The first bit is the value of an element of the first sort, the second bit one of the second sort. d takes the first bit of x and the second of y. g keeps the first bit of x, and its second bit is the product of the first bits of x and y.',
  'x+0 = 0+x = x, x·1 = x and x·0 = 0. Every other sum is 1 and every other product is 0.',
  'x·1 = x, 1·2 = 1, and every other product is 0. All three elements are constants.',
  'x+0 = 0+x = x, and every other sum is 2. x·1 = x, x·0 = 0 and x·2 = 2. All three elements are constants.',
  'The group of the vectors (a, b, c) over the two-element field, written as a + 2b + 4c, with u(a, b, c) = (0, a, 0) and v(a, b, c) = (0, 0, a).'];
const PROOFS = 'https://github.com/ovgeo/atlas-of-small-algebras/blob/main/PROOFS.md';

/* ---------- one algebra ---------- */
const FIX = { chain3: 2, bao4: 5, modal: 5, mono: 5 };
const boolLab = (n) => { const k = Math.log2(n); return rg(n).map((x) => (x === 0 ? '0' : x === n - 1 ? '1' : rg(k).filter((i) => (x >> i) & 1).map((i) => 'abcd'[i]).join(''))); };
function full(r) { // the algebra with all its operations
  const k = KI[r.k], sig = (r.ops || k.ops).split(' ').map((s) => { const j = s.lastIndexOf('/'); return [s.slice(0, j), +s.slice(j + 1)]; }), n = r.n, own = r.t.split('|').map((s) => [...s].map((c) => parseInt(c, 36)));
  const fx = FIX[r.k] || 0, two = (g) => rg(n * n).map((i) => g((i / n) | 0, i % n)), T = fx === 2 ? [two(Math.max), two(Math.min)] : fx === 5 ? [two((x, y) => x | y), two((x, y) => x & y), rg(n).map((x) => (n - 1) ^ x), [0], [n - 1]] : [];
  return { n, name: r.name || `${k.title}, no. ${r.i + 1}`, labels: fx === 5 ? boolLab(n) : null, ops: sig.slice(0, fx + own.length).map(([name, ar], j) => ({ name, ar, t: j < fx ? T[j] : own[j - fx] })) };
}
function table(A, o) { const L = A.labels || rg(A.n), n = A.n;
  if (o.ar === 0) return `<div><p class="pl">${esc(o.name)} = ${L[o.t[0]]}</p></div>`;
  if (o.ar > 2) return '';
  if (o.ar === 1) return `<div><table class="op"><tr><th>x</th>${rg(n).map((x) => `<th>${L[x]}</th>`).join('')}</tr><tr><th>${esc(o.name)}${/^[a-z]+$/.test(o.name) ? '(x)' : 'x'}</th>${rg(n).map((x) => `<td>${L[o.t[x]]}</td>`).join('')}</tr></table></div>`;
  return `<div><table class="op"><tr><th>${esc(o.name)}</th>${rg(n).map((y) => `<th>${L[y]}</th>`).join('')}</tr>${rg(n).map((x) => `<tr><th>${L[x]}</th>${rg(n).map((y) => `<td>${L[o.t[x * n + y]]}</td>`).join('')}</tr>`).join('')}</table></div>`; }
function hasse(A) { const n = A.n, m = A.ops.find((o) => o.name === '∧'), b = A.ops.find((o) => o.name === 'b'), le = (x, y) => (m ? m.t[x * n + y] === x : b.t[(x * n + y) * n + y] === x), lt = (x, y) => x !== y && le(x, y);
  const h = Array(n).fill(0); for (let i = 0; i < n; i++) for (const x of rg(n)) for (const y of rg(n)) if (lt(x, y)) h[y] = Math.max(h[y], h[x] + 1);
  const H = Math.max(...h), rows = rg(H + 1).map((l) => rg(n).filter((x) => h[x] === l)), W = Math.max(...rows.map((r) => r.length)) * 44 + 24, pos = []; rows.forEach((r, l) => r.forEach((x, i) => (pos[x] = [W / 2 + (i - (r.length - 1) / 2) * 44, (H - l) * 38 + 14])));
  const e = []; for (const x of rg(n)) for (const y of rg(n)) if (lt(x, y) && !rg(n).some((z) => lt(x, z) && lt(z, y))) e.push(`<line x1="${pos[x][0]}" y1="${pos[x][1]}" x2="${pos[y][0]}" y2="${pos[y][1]}" stroke="var(--ink)" stroke-width="1.5"/>`);
  return `<div><svg class="hasse" width="${W + 14}" height="${H * 38 + 28}" role="img" aria-label="Hasse diagram">${e.join('')}${rg(n).map((x) => `<circle cx="${pos[x][0]}" cy="${pos[x][1]}" r="5" fill="var(--ink)"/><text x="${pos[x][0] + 9}" y="${pos[x][1] + 5}">${x}</text>`).join('')}</svg></div>`; }
function draw(r) { const A = full(r), k = r.k; let lead = '', o = A.ops, d = '';
  if (FIX[k] === 5) { const at = 'abcd'.slice(0, Math.log2(A.n)).split(''), f = o[5]; lead = `On the Boolean algebra of all subsets of {${at.join(', ')}}.`; o = [f];
    if (k === 'modal') { const e = at.flatMap((x, i) => at.flatMap((y, j) => ((f.t[1 << j] >> i) & 1 ? [x + '→' + y] : []))); lead += ` ◇ comes from the frame with ${e.length ? 'the arrows ' + e.join(', ') : 'no arrows'}.`; if (A.n > 8) o = []; } }
  else if (k === 'chain3') { lead = 'On the chain 0 < 1 < 2.'; o = [o[2]]; }
  else if (['lattice', 'latunary', 'flew', 'baker'].includes(k)) { d = hasse(A); o = o.slice(2); if (k === 'baker') { o = []; lead = 'b(x,y,z) = x∧(y∨z) in this lattice.'; } if (k === 'flew') o = o.slice(0, 2); }
  else if (k === 'built') { lead = ABOUT[r.i]; o = o.filter((x) => x.ar && x.ar < 3); }
  else if (A.n > 8) { o = []; lead = `${A.n} elements. The tables are in the workbench.`; }
  return `${lead ? `<p class="pl">${lead}${k === 'built' ? ` <a href="${PROOFS}">Proofs</a>` : ''}</p>` : ''}<div class="ops">${d}${o.map((x) => table(A, x)).join('')}</div>`; }
function profile(r) { const p = pats[r.p], yes = [], no = [], un = []; for (const [k, name] of PROPS) { const f = (p.ry | p.rn) & BIT[k] ? '' : '*'; (p.y & BIT[k] ? yes : p.n & BIT[k] ? no : un).push(low(name) + (p.y & BIT[k] || p.n & BIT[k] ? f : '')); }
  for (const [k, name] of EXTRA) { const v = k === 'sm' ? (p.y & BIT.sm ? 'y' : 'n') : p.x[XI[k]]; (v === 'y' ? yes : v === 'n' ? no : un).push(name); }
  const all = [...yes, ...no].some((s) => s.endsWith('*'));
  return `<p class="pl"><b>Holds:</b> ${yes.map(esc).join(', ') || 'none'}</p><p class="pl"><b>Fails:</b> ${no.map(esc).join(', ') || 'none'}</p>${un.length ? `<p class="pl"><b>Undecided:</b> ${un.map(esc).join(', ')}</p>` : ''}${all ? '<p class="sm">* follows from the theorems; it was not decided directly.</p>' : ''}`; }
const card = (r) => `<div class="card"><h3>${esc(r.name || KI[r.k].title + ', no. ' + num(r.i + 1))}</h3><p class="sm" style="margin:0">${r.n} elements${r.name ? '' : ', ' + esc(KI[r.k].desc)}</p>${draw(r)}<details><summary>All its properties</summary>${profile(r)}</details><p class="pl" style="margin-top:12px"><a class="btn" data-w="${r.id}" href="https://ovgeo.github.io/finite-algebra-workbench/">Open in the workbench</a></p></div>`;

/* ---------- links that the workbench can read ---------- */
async function link(r) { const A = full(r), d = { m: 'Atlas: ' + A.name, n: A.n, ...(A.labels ? { l: A.labels } : {}), o: A.ops.map((o) => [o.name, o.ar, o.t.map((v) => v.toString(36)).join('')]) };
  const raw = new TextEncoder().encode(JSON.stringify({ A: { $: d }, t: 'vprofile', T: 'Profile of V(𝔄)', p: { cap: 5000 } }));
  let h = 2166136261; for (const x of raw) h = Math.imul(h ^ x, 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477); h ^= h >>> 15;
  let z = null; try { z = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); } catch {}
  const sq = z && z.length < raw.length; let s = '1'; for (const x of [h & 255, (h >>> 8) & 255, (h >>> 16) & 255, ...(sq ? z : raw)]) s += x.toString(16).padStart(2, '0');
  return 'https://ovgeo.github.io/finite-algebra-workbench/#w-' + (sq ? 'z' : 'r') + BigInt('0x' + s).toString(36); }
const wire = (el) => el.querySelectorAll('a[data-w]').forEach((a) => link(alg[+a.dataset.w]).then((u) => (a.href = u)).catch(() => {}));

/* ---------- search ---------- */
const PRESET = [['Deduction theorem and Beth, no amalgamation', 'edpc es', 'ap'], ['Arithmetical and Beth, no CEP', 'ar es', 'cep'], ['Amalgamation, no Beth', 'ap', 'es'], ['Discriminator, no amalgamation', 'dv', 'ap'], ['Congruence distributive and AP, no CEP', 'cd ap', 'cep'], ['n-permutable, not modular', 'np', 'cm'], ['Beth, not arithmetical', 'cd es', 'ar'], ['Amalgamation, SI not closed under subalgebras', 'cd ap', 'cl']];
const chip = ([k, name]) => { const s = st.y.includes(k) ? 'y' : st.n.includes(k) ? 'n' : ''; return `<button data-k="${k}" data-s="${s}" aria-label="${esc(name)}: ${s === 'y' ? 'must hold' : s === 'n' ? 'must fail' : 'any'}"><span class="lg">${esc(name)}</span><span class="st" aria-hidden="true">${esc((P[k] && P[k][2]) || name.replace('subdirectly irreducible', 'SI').replace('structurally complete', 'SC'))}</span></button>`; };
function answer() {
  $('props').innerHTML = [...PROPS, ...EXTRA].map(chip).join('');
  if (!alg.length) return;
  const y = bits(st.y), n = bits(st.n), xs = extras(st), K = $('f-kind').value, q = say(st.y, st.n), A = $('answer');
  if (!q) { A.innerHTML = '<div class="ver"><b>Choose a property</b><p>Tap once to require it and twice to exclude it. The answer is the smallest example, the theorems that rule it out, or the news that it is open here.</p></div>'; return; }
  if (!consistent(y, n)) { A.innerHTML = `<div class="ver"><span class="tag">Impossible</span><b style="margin-top:8px">No finite algebra does this</b><p>${esc(q)}. These theorems exclude it together:</p></div>${reasons(y, n).map(theoremHtml).join('')}`; return; }
  const hit = [], un = []; const pf = pats.map((p) => (fits(p, y, n, xs) ? 2 : may(p, y, n, xs) ? 1 : 0)); for (const r of alg) { const f = pf[r.p]; if (f && (!K || r.k === K)) (f === 2 ? hit : un).push(r); }
  hit.sort((a, b) => a.n - b.n || a.id - b.id); un.sort((a, b) => a.n - b.n || a.id - b.id);
  const where = K ? 'among ' + low(KI[K].title) : 'in the atlas', by = {}; hit.forEach((r) => (by[r.k] = (by[r.k] || 0) + 1));
  let h;
  if (hit.length) h = `<div class="ver"><span class="tag ex">Example</span><b style="margin-top:8px">${hit.length === 1 ? 'One algebra' : num(hit.length) + ' algebras'} ${where}, the smallest with ${hit[0].n} elements</b><p>${esc(q)}.</p>${K ? '' : `<p class="sm">${Object.entries(by).map(([k, c]) => `${esc(KI[k].title)} ${num(c)}`).join(', ')}</p>`}</div>`;
  else if (!K && !xs.length && product(y, n)) { const F = product(y, n); $('answer').innerHTML = `<div class="ver"><span class="tag ex">Example</span><b style="margin-top:8px">A product of ${F.length} algebras</b><p>${esc(q)}.</p><p>No single algebra of the atlas does this, but 𝔄⊗𝔅 does, the algebra on A×B with the operations of each factor on its own coordinate and d((a,b),(a′,b′)) = (a,b′). It has a property other than minimality exactly when all its factors have it, and it is never minimal.</p></div><h3>The factors</h3>${F.map(card).join('')}`; wire(A); return; }
  else { const anywhere = K && alg.some((r) => pf[r.p] === 2); h = `<div class="ver"><span class="tag gap">${anywhere ? 'None of this kind' : 'Open here'}</span><b style="margin-top:8px">${anywhere ? 'There is no example ' + where : 'No example, and no theorem in the list that excludes one'}</b><p>${esc(q)}.</p><p>${un.length ? `${un.length === 1 ? 'One algebra' : num(un.length) + ' algebras'} ${where} could still be an example, because some of the properties are undecided for ${un.length === 1 ? 'it' : 'them'}.` : `Every algebra ${where} fails at least one of these conditions.`}</p></div>`; }
  const list = hit.length ? hit : un;
  h += `${!hit.length && un.length ? '<h3>Candidates, not examples</h3>' : ''}${list.slice(0, shown).map(card).join('')}${list.length > shown ? `<button id="more">Show ${Math.min(10, list.length - shown)} more of ${num(list.length - shown)}</button>` : ''}`;
  A.innerHTML = h; wire(A);
}
const setQuery = (y, n) => { st = { y: y.filter(Boolean), n: n.filter(Boolean) }; shown = 3; go('q-' + [...st.y, ...st.n.map((k) => 'x' + k)].join('-')); };
$('props').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k, s = b.dataset.s, y = st.y.filter((z) => z !== k), n = st.n.filter((z) => z !== k); if (!s) y.push(k); else if (s === 'y') n.push(k); setQuery(y, n); $('props').querySelector(`[data-k=${k}]`)?.focus({ preventScroll: true }); };
$('clear').onclick = () => { $('f-kind').value = ''; setQuery([], []); };
$('f-kind').innerHTML = '<option value="">all algebras</option>' + KINDS.map((k) => `<option value="${k.k}">${esc(k.title)}, ${num(k.count)}</option>`).join('');
$('f-kind').onchange = () => { shown = 3; answer(); };
$('answer').onclick = (e) => { if (e.target.id === 'more') { shown += 10; answer(); } };
$('presets').innerHTML = PRESET.map((p, i) => `<button data-i="${i}">${esc(p[0])}</button>`).join('');
$('presets').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const p = PRESET[b.dataset.i]; $('f-kind').value = ''; setQuery(p[1].split(' '), p[2].split(' ')); $('answer').scrollIntoView({ block: 'nearest' }); };

/* ---------- map of implications ---------- */
function map() {
  if (!alg.length) return; const by = cdOnly ? BIT.cd : 0, base = closure(by, 0), L = PROPS.map((p) => p[0]).filter((k) => !((base.y | base.n) & BIT[k]));
  $('m-all').setAttribute('aria-pressed', !cdOnly); $('m-cd').setAttribute('aria-pressed', cdOnly);
  const c = (p, q) => { if (p === q) return '<td class="d"></td>'; const s = status(by | BIT[p], BIT[q]), on = cell && cell[0] === p && cell[1] === q ? ' on' : ''; return `<td><button data-p="${p}" data-q="${q}" class="${s.s}${on}" aria-label="${esc(P[p][1])} implies ${esc(low(P[q][1]))}: ${s.s === 't' ? 'yes' : s.s === 'e' ? 'no' : 'not known here'}">${s.s === 't' ? '⇒' : s.s === 'e' ? s.min : '?'}</button></td>`; };
  $('grid').innerHTML = `<thead><tr><th></th>${L.map((q) => `<th><span>${esc(P[q][2])}</span></th>`).join('')}</tr></thead><tbody>${L.map((p) => `<tr><th title="${esc(P[p][1])}">${esc(P[p][2])}</th>${L.map((q) => c(p, q)).join('')}</tr>`).join('')}</tbody>`;
  if (!cell || !L.includes(cell[0]) || !L.includes(cell[1])) { $('cell').innerHTML = '<p style="margin:0">Tap a square to see the theorem or the example.</p>'; return; }
  const [p, q] = cell, s = status(by | BIT[p], BIT[q]), head = `${esc(P[p][1])} ⇒ ${esc(low(P[q][1]))}`;
  $('cell').innerHTML = s.s === 't' ? `<b>${head}</b><p>Yes. ${reasons(by | BIT[p], BIT[q]).map((i) => esc(THEOREMS[i][2] || 'short argument')).join('; ')}</p><button data-go>Show the theorems</button>` : s.f ? `<b>${head}?</b><p>No. A product of algebras of the atlas has the first property without the second.</p><button data-go>Show the factors</button>` : s.s === 'e' ? `<b>${head}?</b><p>No. ${s.c === 1 ? 'One algebra has' : num(s.c) + ' algebras have'} the first property without the second, the smallest with ${s.min} elements.</p><button data-go>Show the examples</button>` : `<b>${head}?</b><p>Open here. ${s.u ? num(s.u) + ' algebras could still be counterexamples.' : 'Every algebra in the atlas agrees with it.'}</p><button data-go>Show the question</button>`;
}
$('grid').onclick = (e) => { const b = e.target.closest('button'); if (b) { cell = [b.dataset.p, b.dataset.q]; map(); $('grid').querySelector('.on')?.focus({ preventScroll: true }); } };
$('cell').onclick = (e) => { if (e.target.closest('[data-go]')) setQuery([cdOnly && 'cd', cell[0]], [cell[1]]); };
$('m-all').onclick = () => { cdOnly = false; map(); }; $('m-cd').onclick = () => { cdOnly = true; map(); };

/* ---------- open questions ---------- */
const NOTE = {
  'ab −cl': 'It holds when a term is a Maltsev operation (modules), and when every basic operation depends on one argument.',
  'ab −ap': 'It holds when a term is a Maltsev operation (modules), and when every basic operation depends on one argument. By <a href="https://experts.mcmaster.ca/scholarly-works/282919">Kiss and Valeriote</a> an abelian 𝔄 always gives the congruence extension property and surjective epimorphisms, so amalgamation, strong amalgamation and transferable injections are one question here.' };
const gapHtml = (g, cd) => { const y = g.l.filter((k) => k[0] !== '−'), n = g.l.filter((k) => k[0] === '−').map((k) => k.slice(1)), pre = y.map((k) => P[k][1]), t = pre.length ? pre.map((s, i) => (i ? low(s) : s)).join(' and ') + ' ⇒ ' + n.map((k) => low(P[k][1])).join(' or ') : 'Always ' + n.map((k) => low(P[k][1])).join(' or ');
  return `<div class="gap"><div><h3>${esc(t)}?</h3><p class="sm">True of ${num(g.test)} algebras${g.test ? '' : ', so nothing here tests it'}. ${g.may ? num(g.may) + ' could still be counterexamples.' : 'No algebra here is undecided.'}</p>${NOTE[g.l.join(' ')] ? `<p>${NOTE[g.l.join(' ')]}</p>` : ''}</div><button data-y="${[cd ? 'cd' : '', ...y].filter(Boolean).join(' ')}" data-n="${n.join(' ')}">${g.may ? 'Candidates' : 'Search'}</button></div>`; };
$('g-cd').innerHTML = GAPS.cd.map((g) => gapHtml(g, true)).join('') || `<p>No question is left here. Every combination of these properties is excluded by the theorems, or an algebra of the atlas or a product of its algebras has it. The first version of the atlas asked these two questions. The <a href="${PROOFS}">proofs</a> of the answers are in the source and have not been peer reviewed.</p><div class="gap"><div><h3>Surjective epimorphisms ⇒ arithmetical?</h3><p>No. A five-element algebra refutes it. Without "finitely generated" the answer was known: the variety of all lattices is a counterexample (<a href="https://arxiv.org/abs/2402.14745">Carai, Kurtzhals and Moraschini</a>, Remark 6.4). It is a theorem when the subdirectly irreducible members are closed under nontrivial subalgebras (Theorem 6.1 of the same paper).</p></div><button data-y="cd es" data-n="ar">Show it</button></div><div class="gap"><div><h3>Amalgamation property ⇒ subdirectly irreducibles closed under subalgebras?</h3><p>No. The ortholattice O₆ is one of the counterexamples.</p></div><button data-y="cd ap" data-n="cl">Show them</button></div>`; // strong amalgamation and transferable injections are the same question as amalgamation for abelian algebras
$('g-all').innerHTML = GAPS.pairs.filter((g) => !(g.l[0] === 'ab' && /sap|ti/.test(g.l[1]))).map((g) => gapHtml(g)).join('') + `<p style="margin-top:16px">Four small algebras refute eleven other implications that the first version of the atlas listed here (<a href="${PROOFS}">proofs</a>, not peer reviewed):</p>` + [
  ['Strong amalgamation property ⇒ congruence extension property?', 'No. A four-element algebra refutes it. For varieties that need not be finitely generated the answer was known: the variety of all groups has strong amalgamation (Schreier) and not the congruence extension property (<a href="https://arxiv.org/abs/2512.00924">Metcalfe</a>, Examples 11 and 20). Its variety has the amalgamation property but not transferable injections. It also has arbitrarily large subdirectly irreducible members. The implication is a theorem for residually small congruence modular varieties (<a href="https://www.ams.org/journals/proc/1988-103-02/S0002-9939-1988-0943041-2">Bergman and McKenzie</a>). Whether residual smallness alone is enough is a problem of W. Taylor, which <a href="https://arxiv.org/abs/1112.3864">Ouwehand</a> still calls open in 2011.', 'sap', 'cep'],
  ['Fraser–Horn property ⇒ congruence modular? ⇒ Taylor term?', 'No. One four-element algebra has the Fraser–Horn property and generates a variety that has no Taylor term and is not congruence modular.', 'fh', 'ty'],
  ['Minimal ⇒ amalgamation property? ⇒ congruence extension property? ⇒ semisimple?', 'No. One three-element algebra refutes all three. For congruence modular varieties all three are theorems.', 'mn', 'ap cep ss'],
  ['Minimal ⇒ subdirectly irreducibles closed under subalgebras?', 'No. A three-element algebra refutes it, and it is not the one above.', 'mn', 'cl']].map(([t, x, y, n]) => `<div class="gap"><div><h3>${t}</h3><p>${x}</p></div><button data-y="${y}" data-n="${n}">Show it</button></div>`).join('');
$('v-open').onclick = (e) => { const b = e.target.closest('button'); if (b) setQuery(b.dataset.y.split(' '), b.dataset.n.split(' ')); };

/* ---------- contents ---------- */
$('kinds').innerHTML = KINDS.map((k) => `<tr><td>${esc(k.title)}<div class="sm">${esc(k.desc)}</div></td><td>${num(k.count)}</td></tr>`).join('');
$('defs').innerHTML = PROPS.map((p) => `<dt>${esc(p[1])} <span class="sm">${esc(p[2])}</span></dt><dd>${esc(p[3])}${p[4] ? `<div class="sm">In logic: ${esc(p[4][0].toLowerCase() + p[4].slice(1))}</div>` : ''}</dd>`).join('') + '<dd class="sm" style="margin-top:14px">The logical readings hold when V(𝔄) is the equivalent algebraic semantics of an algebraizable logic. For the exact hypotheses see Andréka, Gyenis, Németi and Sain, Universal Algebraic Logic, chapter 4, for Beth; Gyenis and Öztürk, Logic Journal of the IGPL 32 (2024), for the Robinson property; Metcalfe, <a href="https://arxiv.org/abs/2512.00924">arXiv:2512.00924</a>, for interpolation.</dd>';
$('ths').innerHTML = THEOREMS.map((_, i) => theoremHtml(i)).join('');
$('total').textContent = num(KINDS.reduce((s, k) => s + k.count, 0));

/* ---------- pages and loading ---------- */
function show() { const h = location.hash.slice(1); let v = ['map', 'open', 'about'].includes(h) ? h : 'search';
  if (h.startsWith('q-') || h === 'q') { const y = [], n = []; for (const s of h.slice(2).split('-')) { const x = s[0] === 'x', k = x ? s.slice(1) : s; if (P[k] || EXTRA.some((e) => e[0] === k)) (x ? n : y).push(k); } st = { y, n }; }
  for (const s of ['search', 'map', 'open', 'about']) { $('v-' + s).hidden = s !== v; document.querySelector(`nav a[href="#${s}"]`)[s === v ? 'setAttribute' : 'removeAttribute']('aria-current', 'page'); }
  if (v === 'search') answer(); if (v === 'map') map(); }
const go = (h) => { const was = !$('v-search').hidden; if (location.hash === '#' + h) show(); else location.hash = h; if (!was) scrollTo(0, 0); };
addEventListener('hashchange', show);
document.querySelector('nav').onclick = (e) => { const a = e.target.closest('a'); if (a && a.hash === '#search' && $('v-search').hidden) { e.preventDefault(); go('q-' + [...st.y, ...st.n.map((k) => 'x' + k)].join('-')); } };
show();
(async () => { try {
  const j = await (await fetch('patterns.json')).json(); pats = j.map(([ry, rn, x]) => { const c = closure(ry, rn); return { ry, rn, y: c.y, n: c.n, x }; }); stat = pats.map(() => ({ c: 0, min: 99 }));
  const res = await fetch('algebras.csv'), rd = res.body.getReader(), D = new TextDecoder(); let txt = '', got = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; got += value.length; txt += D.decode(value, { stream: true }); if ($('prog')) $('prog').textContent = num(Math.round(got / 1000)) + ' KB'; }
  const cnt = {}, L = []; for (const l of (txt + D.decode()).split('\n').slice(1)) { if (!l) continue; const [k, n, t, p] = l.split(',', 4); const r = { id: L.length, k, n: +n, t, p: +p, i: (cnt[k] = (cnt[k] ?? -1) + 1) };
    if (k === 'example' || k === 'built') { const rest = l.split(',').slice(4).join(','), m = /^"((?:[^"]|"")*)",(.*)$/.exec(rest); r.name = m[1].replace(/""/g, '"'); r.ops = m[2]; } const s = stat[r.p]; s.c++; s.min = Math.min(s.min, r.n); L.push(r); }
  alg = L; show();
} catch (e) { $('answer').innerHTML = '<div class="ver"><b>The algebras did not load</b><p>Reload the page to try again.</p></div>'; } })();
}
