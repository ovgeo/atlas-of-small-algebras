// Properties and theorems of the atlas. Everything is about V(𝔄) for a finite algebra 𝔄 with more than one element and finitely many operations.
const PROPS = [
  // key, name, short name, what it says, its logical counterpart when V(𝔄) is the algebraic semantics of an algebraizable logic
  ['cd', 'Congruence distributive', 'CD', 'Every congruence lattice in V(𝔄) is distributive.'],
  ['cm', 'Congruence modular', 'CM', 'Every congruence lattice in V(𝔄) is modular.'],
  ['cp', 'Congruence permutable', 'CP', 'V(𝔄) has a Maltsev term: p(x,x,y) = y and p(x,y,y) = x.'],
  ['np', 'n-permutable for some n', 'n-perm', 'V(𝔄) has Hagemann–Mitschke terms.'],
  ['ar', 'Arithmetical', 'Arith', 'Congruence distributive and congruence permutable; equivalently, it has a Pixley term.'],
  ['mj', 'Majority term', 'Maj', 'm(x,x,y) = m(x,y,x) = m(y,x,x) = x.'],
  ['sd', 'Congruence meet-semidistributive', 'SD∧', 'Every congruence lattice in V(𝔄) satisfies α∧β = α∧γ ⇒ α∧β = α∧(β∨γ).'],
  ['ty', 'Taylor term', 'Taylor', 'V(𝔄) satisfies a nontrivial idempotent Maltsev condition.'],
  ['ab', 'Abelian', 'Abel', 'Every member of V(𝔄) satisfies the term condition.'],
  ['ss', 'Semisimple', 'SemiS', 'Every subdirectly irreducible member of V(𝔄) is simple.'],
  ['cl', 'Subdirectly irreducibles closed under subalgebras', 'SI↓', 'Every nontrivial subalgebra of a subdirectly irreducible member is subdirectly irreducible. The atlas decides it when V(𝔄) is congruence distributive, and otherwise only through the theorems.'],
  ['mn', 'Minimal', 'Min', 'V(𝔄) has no nontrivial proper subvariety.', 'The logic is maximal: it has no consistent proper axiomatic extension.'],
  ['dr', 'Directly representable', 'DirRep', 'V(𝔄) has, up to isomorphism, finitely many finite directly indecomposable members.'],
  ['dv', 'Discriminator variety', 'Disc', 'One term is the ternary discriminator on every subdirectly irreducible member.'],
  ['cep', 'Congruence extension property', 'CEP', 'Every congruence of a subalgebra is the restriction of a congruence of the whole algebra.', 'Local deduction theorem.'],
  ['fh', 'Fraser–Horn property', 'FH', 'Every congruence of a finite product is a product of congruences.'],
  ['edpc', 'Equationally definable principal congruences', 'EDPC', 'Principal congruences are defined by one finite set of equations.', 'Deduction theorem.'],
  ['ap', 'Amalgamation property', 'AP', 'Any two extensions of an algebra embed, over it, in a common one.', 'Robinson property, when the class of algebras is closed under subalgebras.'],
  ['es', 'Surjective epimorphisms', 'ES', 'Every epimorphism of V(𝔄) is onto.', 'Beth property (implicitly definable means explicitly definable).'],
  ['sap', 'Strong amalgamation property', 'SAP', 'Amalgamation in which the two extensions meet only in the given algebra.', 'Strong Robinson property, under the same condition.'],
  ['ti', 'Transferable injections', 'TI', 'Every span with one injective leg can be completed with the opposite leg injective.', 'Maehara interpolation.'],
];
const HAND = [
  ['un', 'Every basic operation of 𝔄 depends on at most one argument'],
  ['sl', '𝔄 is a semilattice, with no other operation'],
  ['pj', 'Every basic operation of 𝔄 is a projection'],
  ['sm', '𝔄 is simple'],
  ['pt', '𝔄 is idempotent, or the value of a constant term forms a one-element subalgebra'],
  ['ru', '𝔄 is a ring with unit, with 0 and 1 among the operations'],
  ['ag', '𝔄 is an abelian group'],
];
const BS = 'Burris–Sankappanavar', CB = 'Bergman, Universal Algebra', HM = 'Hobby–McKenzie', FM = ['Fussner–Metcalfe, arXiv:2205.05148', 'https://arxiv.org/abs/2205.05148'];
const KM = ['Kiss–Márki–Pröhle–Tholen 1983', 'https://tholen.mathstats.yorku.ca/files/2022/09/kmpt_pp79-111.pdf'], KV = ['Kozik–Krokhin–Valeriote–Willard, Characterizations of several Maltsev conditions', 'https://ms.mcmaster.ca/~matt/publications/MaltsevPaper.pdf'];
const KS = ['Kearnes–Szendrei, The relationship between two commutators', 'https://spot.colorado.edu/~kearnes/Papers/affabfix.pdf'], MV = ['Kearnes–Szendrei, A characterization of minimal locally finite varieties', 'https://spot.colorado.edu/~kearnes/Papers/minimal.pdf'];
const BK = 'https://www.ams.org/journals/proc/1988-103-02/S0002-9939-1988-0943041-2', CV = 'https://arxiv.org/abs/1506.07501';
const PR = 'https://github.com/ovgeo/atlas-of-small-algebras/blob/main/PROOFS.md';
// [premises, conclusion, source, link, argument, what is still to be checked in a book we do not have]. A leading − negates. Conclusion '' means that the premises exclude each other.
const THEOREMS = [
  ['cd', 'cm', BS + ' I 3.4'],
  ['cp', 'cm', BS + ' II 5.10; ' + CB + ' 4.65'],
  ['cp', 'np', 'By definition, n = 2'],
  ['cd cp', 'ar', BS + ' II 12.4 and ' + CB + ' 4.69, the definition'], ['ar', 'cd', BS + ' II 12.4, the definition'], ['ar', 'cp', BS + ' II 12.4, the definition'],
  ['ar', 'mj', BS + ' II 12.5; ' + CB + ' 4.71'], ['mj', 'cd', BS + ' II 12.3; ' + CB + ' 4.67'],
  ['cm', 'ty', KV[0] + ', Table 1', KV[1], 'Modularity is a nontrivial congruence identity, and that gives a nontrivial idempotent Maltsev condition.', HM + ', Theorem 9.6'],
  ['np', 'ty', KV[0] + ', Theorem 1.6', KV[1], 'A locally finite variety is n-permutable for some n iff it omits the types 1, 4 and 5, and it has a Taylor term iff it omits type 1.', HM + ', Theorem 9.14'],
  ['sd', 'ty', KV[0] + ', Table 1 and Theorem 1.6', KV[1], 'SD∧ means that the types 1 and 2 are omitted, and a Taylor term exists iff type 1 is omitted.', HM + ', Theorems 9.6 and 9.10'],
  ['cd', 'sd', 'Distributive lattices are meet-semidistributive'],
  ['cm sd', 'cd', BS + ' I 3.5 and 3.6', '', 'A modular lattice that is not distributive contains the lattice with three atoms, a top and a bottom, and that lattice is not meet-semidistributive.'],
  ['ab sd', '', KV[0] + ', Table 1', KV[1], 'A nontrivial locally finite abelian variety has only the types 1 and 2, and SD∧ excludes both.', HM + ', on the types of abelian algebras'],
  ['ab cm', 'cp', BS + ' II 13.4 and the remark after its proof', '', 'Abelian and congruence modular varieties are affine. Bergman proves this for congruence permutable varieties (7.35).'],
  ['ab ty', 'cp', KS[0] + ', Theorem 4.8 and Corollary 5.6', KS[1], 'A locally finite variety with a Taylor term has a weak difference term, so its abelian algebras are affine. Here all members are abelian, so the term is a Maltsev term.', HM + ', Theorem 9.6'],
  ['ab', 'es', 'With Kiss–Valeriote 1993; PROOFS.md, section 9', 'https://experts.mcmaster.ca/scholarly-works/282919', 'A proper subalgebra D of C is a block of a congruence θ of C. The quotient map onto C/θ and the constant map to the element D agree on D only, so D is not epic.'],
  ['ab fh', '', 'With Kiss–Valeriote 1993; PROOFS.md, section 9', 'https://experts.mcmaster.ca/scholarly-works/282919', 'The diagonal of 𝔄² would be a block of a product congruence.'],
  ['ab', 'cep', 'Kiss–Valeriote, Abelian algebras and the Hamiltonian property, J. Pure Appl. Algebra 87 (1993)', 'https://experts.mcmaster.ca/scholarly-works/282919', 'A locally finite variety is abelian iff every subalgebra of a member is a block of a congruence, and such varieties have the CEP.'],
  ['ab cm', 'sap', '', '', 'The variety is affine. Fix an element of the common subalgebra as zero and take the pushout of modules, which is a strong amalgam.'],
  ['ab cm', 'cl', '', '', 'The variety is affine. Fix an element of the subalgebra as zero: a submodule with more than one element contains the smallest nonzero submodule.'],
  ['ab mn', 'ss', MV[0] + ', Corollary 4.7', MV[1], 'The generator is affine and strictly simple, or a matrix power of a two-element set, with or without a constant. In each case every subdirectly irreducible member is simple.'],
  ['ab mn', 'cl', MV[0] + ', Corollary 4.7', MV[1], 'The generator is affine and strictly simple, or a matrix power of a two-element set, with or without a constant.'],
  ['ab mn', 'sap', MV[0] + ', Corollary 4.7', MV[1], 'The variety is affine, or equivalent as a category to sets or to sets with a constant.'],
  ['dv', 'ar', BS + ' IV 9.4(a)'], ['dv', 'ss', BS + ' IV 9.4(b)'],
  ['dv', 'cl', BS + ' IV 9.2(b) and 9.4(c)', '', 'The discriminator term makes every nontrivial subalgebra of a subdirectly irreducible member simple.'],
  ['cd ss cl', 'cep', BS + ' IV§11, Exercise 8 (Day); ' + FM[0] + ', Corollary 2.5 (Davey)', FM[1], 'Subalgebras of the subdirectly irreducible members are simple, so these members have the CEP, and in a finitely generated congruence distributive variety that is enough. ' + CB + ' 5.16 proves exactly this statement.'],
  ['cd ss cep', 'cl', CB + ', remark after 5.14', '', 'A subalgebra of a simple algebra with the CEP is simple or trivial.'],
  ['ar ss cl', 'dv', 'With ' + BS + ' IV 10.1 and 10.4', '', 'The finitely many subdirectly irreducible members are hereditarily simple, so the argument of IV 10.7 for one quasiprimal algebra gives them a common discriminator term.'],
  ['cp ss', 'dr', CB + ' 6.3, with PROOFS.md, section 9', PR, 'Every finite member is a product of simple algebras, and there are finitely many of these.'],
  ['cp ss fh', 'cd', CB + ' 6.3, with PROOFS.md, section 9', PR, 'Every finite member is a product of simple algebras, and its congruences are product congruences, so they form a Boolean lattice.'],
  ['dr fh', 'cd', CB + ' 7.9 and 7.56 (McKenzie), with PROOFS.md, section 9', PR, 'Subdirectly irreducible members are simple or abelian. An abelian one is affine, and its square has a congruence that is not a product.'],
  ['dr', 'cp', BS + ' IV 13.7 and ' + CB + ' 7.9 (McKenzie)'], ['cd dr', 'ss', BS + ' IV 13.8 and ' + CB + ' 7.11 (Burris)'], ['ar ss', 'dr', BS + ' IV 13.8 and ' + CB + ' 7.2'],
  ['cd', 'fh', BS + ' IV 11.10'],
  ['edpc', 'cd', 'Köhler–Pigozzi 1980', 'https://doi.org/10.1007/BF02483100', '', 'the paper itself'], ['edpc', 'cep', 'Köhler–Pigozzi 1980; Campercholi–Vaggione, arXiv:1506.07501, Proposition 15', CV],
  ['cep fh', 'edpc', 'Campercholi–Vaggione, arXiv:1506.07501, Corollary 16', CV, 'This holds for locally finite varieties.'],
  ['ti', 'ap', KM[0] + ', Proposition 1.6; Bacsich', KM[1]], ['ti', 'cep', KM[0] + ', Proposition 1.6; Bacsich', KM[1]], ['ap cep', 'ti', KM[0] + ', Proposition 1.6; Bacsich', KM[1]],
  ['sap', 'ap', KM[0] + ', Propositions 1.9 to 1.11; Isbell', KM[1]], ['sap', 'es', KM[0] + ', Propositions 1.9 to 1.11; Isbell', KM[1]], ['ap es', 'sap', KM[0] + ', Propositions 1.9 to 1.11; Isbell', KM[1]],
  ['cd ap', 'cep', 'Bergman–McKenzie 1988', BK, 'This holds for residually small varieties. A finitely generated congruence distributive variety is one (' + BS + ' IV 6.10).'],
  ['dr ap', 'cep', 'Bergman–McKenzie 1988; ' + CB + ' 7.9 and 7.12', BK, 'A residually small congruence modular variety with the AP has the CEP when its free algebra on two generators is finite. V(𝔄) is congruence permutable, and it has only finitely many subdirectly irreducible members, all finite.'],
  ['cd cl es', 'ar', 'Carai–Kurtzhals–Moraschini, arXiv:2402.14745, Theorem 6.1', 'https://arxiv.org/abs/2402.14745', 'The condition on subalgebras cannot be dropped, even here: see the lattice M₄ with a fourth-atom operation among the algebras built for a question.'],
  ['cd mn', 'ss', 'With ' + BS + ' II 10.13 (Magari) and IV 6.10', '', 'Up to isomorphism there is one subdirectly irreducible member S. V(𝔄) contains a simple algebra, so S is simple.'],
  ['cd mn', 'cl', '', '', 'The one subdirectly irreducible member S has no proper nontrivial subalgebra, since that would have a smaller subdirectly irreducible quotient.'],
  ['cd mn', 'ap', 'With ' + FM[0] + ', Corollary 3.4', FM[1], 'S is simple and has no proper nontrivial subalgebra. Spans over S are completed by automorphisms, and spans over a trivial algebra by constant maps.'],
  ['ar mn', 'es', 'With Campercholi; ' + FM[0] + ', Theorem 4.5', FM[1], 'The only proper subalgebras of S are single elements {a}, and the identity and the constant map to a agree there. So S has no proper epic subalgebra.'],
  ['cm mn −ab', 'cd', 'PROOFS.md, section 9', PR, 'A smallest nontrivial member is simple, not abelian, and has only trivial proper subalgebras. All its subpowers are neutral, so their congruence lattices are distributive.'],
  ['un', 'ab', '', '', 'Every term depends on at most one variable in V(𝔄), so the term condition holds.'],
  ['un', 'cep', '', '', 'A congruence of a subalgebra, together with equality outside it, is a congruence.'],
  ['un', 'cl', 'PROOFS.md, section 9', PR, 'A congruence of a subalgebra, together with equality outside it, is a congruence, so it contains the monolith.'],
  ['un', 'sap', '', '', 'The union of the two extensions over the common subalgebra is again in the variety, since every element lies in one of the two.'],
  ['sl', 'cep', KM[0] + ', table', KM[1]], ['sl', 'sap', 'Horn–Kimura 1971; ' + KM[0] + ', table', KM[1]],
  ['sl', 'sd', KV[0] + ', Table 1', KV[1], 'Semilattices have type 5 only.', HM + ', Theorem 9.10'],
  ['sl', 'mn', BS + ' II§8, Exercise 7', '', 'The two-element semilattice is the only subdirectly irreducible one.'], ['sl', 'ss', BS + ' II§8, Exercise 7', '', 'The two-element semilattice is the only subdirectly irreducible one.'], ['sl', 'cl', BS + ' II§8, Exercise 7', '', 'The two-element semilattice is the only subdirectly irreducible one.'],
  ['pj', 'ab', '', '', 'Every term is a projection.'], ['pj', 'cep', '', '', 'Every equivalence relation is a congruence.'], ['pj', 'sap', '', '', 'The members are bare sets, and the union over the common part is a strong amalgam.'],
  ['pj', 'ss', '', '', 'The members are bare sets, and only the two-element one is subdirectly irreducible.'], ['pj', 'mn', '', '', 'The members are bare sets, and any set with two elements generates all of them.'],
  ['sm ab cm', 'ss', CB + ' 7.67 and its proof', '', 'The subdirectly irreducible members are 𝔄 and at most one other algebra of the same size, and both are simple.'],
  ['sm ab cm', 'dr', CB + ', remark 2 after 7.67'],
  ['sm ab cm pt', 'mn', CB + ' 7.67(1)'],
  ['cp mn −ab', 'ar', CB + ' 7.68', '', 'Every minimal, locally finite, congruence permutable variety is arithmetical or abelian.'],
  ['cp mn ab', 'dr', CB + ', remark 2 after 7.67', '', 'A minimal variety is generated by a simple algebra.'],
  ['ru', 'fh', BS + ' IV§11, Exercise 2; Fraser–Horn 1970'], ['ru', 'cp', BS + ' II§12, Example 2 after 12.2'],
  ['ag', 'dr', BS + ' IV§13, Exercise 3', '', 'Every finite abelian group of exponent dividing m is a product of cyclic groups of prime power order dividing m.'], ['ag', 'ab', BS + ' II 13.4', '', 'Abelian groups are modules over the integers.'],
];
// The product argument. For 𝔄 and 𝔅 there is a finite algebra 𝔄⊗𝔅 on A×B, whose operations are those of 𝔄 on the first coordinate, those of 𝔅 on the second, and d((a,b),(a′,b′)) = (a,b′).
// Every member of V(𝔄⊗𝔅) is C×D with C in V(𝔄) and D in V(𝔅), and its subalgebras, congruences and homomorphisms are products too. So each property except minimality holds in V(𝔄⊗𝔅) iff it holds in V(𝔄) and in V(𝔅),
// and V(𝔄⊗𝔅) is never minimal. Hence P ⇒ Q₁ or Q₂ can hold only if P ⇒ Q₁ or P ⇒ Q₂ holds.
// factors(C, y, n): indices of patterns C[i] = [holds, fails] whose product satisfies y and fails n, or null. One index: that algebra alone will do.
function factors(C, y, n) {
  const one = C.findIndex(([a, b]) => (a & y) === y && (b & n) === n); if (one >= 0) return [one];
  if (y & BIT.mn || (y | n) & ~PB) return null; const L = [];
  for (const [k] of PROPS) if (n & BIT[k] && k !== 'mn') { if (L.some((i) => C[i][1] & BIT[k])) continue; const i = C.findIndex(([a, b]) => (a & y) === y && b & BIT[k]); if (i < 0) return null; L.push(i); }
  if (!L.length) { const i = C.findIndex(([a]) => (a & y) === y); if (i < 0) return null; L.push(i); }
  return L.length > 1 ? L : [L[0], L[0]];
}
const ATOMS = [...PROPS.map((p) => p[0]), ...HAND.map((p) => p[0])];
const BIT = Object.fromEntries(ATOMS.map((k, i) => [k, 1 << i])), PB = PROPS.reduce((s, p) => s | BIT[p[0]], 0);
// a clause as [must be true, must be false]: together they are impossible
const CLAUSES = THEOREMS.map(([p, c]) => { let y = 0, n = 0; for (const k of p.split(' ')) if (k[0] === '−') n |= BIT[k.slice(1)]; else y |= BIT[k]; if (c) n |= BIT[c]; return [y, n]; });
// all consequences of a partial assignment by unit steps; use: the theorems needed, or null when it is contradictory
function closure(y, n, cl = CLAUSES) {
  const why = {}; let ch = true;
  while (ch) { ch = false;
    for (let i = 0; i < cl.length; i++) { const [a, b] = cl[i], ra = a & ~y, rb = b & ~n; if (ra & n || rb & y) continue;
      if (!ra && !rb) return { y, n, why, bad: i };
      if (!ra && !(rb & (rb - 1))) { y |= rb; why[rb] = i; ch = true; } else if (!rb && !(ra & (ra - 1))) { n |= ra; why[ra] = i; ch = true; } } }
  return { y, n, why, bad: -1 };
}
// is the assignment consistent with the theorems? closure plus case splits, so that the answer is exact
function consistent(y, n, cl = CLAUSES) {
  const c = closure(y, n, cl); if (c.bad >= 0) return false;
  for (const [a, b] of cl) { if (a & c.n || b & c.y) continue; const f = (a & ~c.y) || 0, g = (b & ~c.n) || 0; if (!f && !g) continue; const bit = f ? f & -f : g & -g; return consistent(c.y | bit, c.n, cl) || consistent(c.y, c.n | bit, cl); }
  return true;
}
// a shortest-by-deletion list of theorems that exclude the assignment
function reasons(y, n) { let L = CLAUSES.map((_, i) => i); for (let i = CLAUSES.length - 1; i >= 0; i--) { const M = L.filter((j) => j !== i); if (!consistent(y, n, M.map((j) => CLAUSES[j]))) L = M; } return L; }
if (typeof module !== 'undefined') module.exports = { PROPS, HAND, THEOREMS, ATOMS, BIT, CLAUSES, closure, consistent, reasons, factors };
