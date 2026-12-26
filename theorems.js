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
  ['cl', 'Subdirectly irreducibles closed under subalgebras', 'SI↓', 'Every nontrivial subalgebra of a subdirectly irreducible member is subdirectly irreducible. The atlas decides it only when V(𝔄) is congruence distributive.'],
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
  ['un', 'All basic operations of 𝔄 have at most one argument'],
  ['sl', '𝔄 is a semilattice, with no other operation'],
  ['pj', 'Every basic operation of 𝔄 is a projection'],
  ['sm', '𝔄 is simple'],
  ['pt', '𝔄 is idempotent, or the value of a constant term forms a one-element subalgebra'],
  ['ru', '𝔄 is a ring with unit, with 0 and 1 among the operations'],
];
const BS = 'Burris–Sankappanavar', FM = ['Fussner–Metcalfe, arXiv:2205.05148', 'https://arxiv.org/abs/2205.05148'];
// [premises, conclusion, source, link, argument]. A leading − negates. Conclusion '' means that the premises exclude each other.
const THEOREMS = [
  ['cd', 'cm', 'Distributive lattices are modular'],
  ['cp', 'cm', BS + ' II 5.10'],
  ['cp', 'np', 'By definition, n = 2'],
  ['cd cp', 'ar', BS + ' II 12.5'], ['ar', 'cd', BS + ' II 12.5'], ['ar', 'cp', BS + ' II 12.5'],
  ['ar', 'mj', BS + ' II 12.5'], ['mj', 'cd', BS + ' II 12.3'],
  ['cm', 'ty', 'Day terms are not projections; Hobby–McKenzie, ch. 9'], ['np', 'ty', 'Hagemann–Mitschke terms are not projections; Hobby–McKenzie, ch. 9'], ['sd', 'ty', 'Hobby–McKenzie, ch. 9'],
  ['cd', 'sd', 'Distributive lattices are meet-semidistributive'],
  ['cm sd', 'cd', '', '', 'A modular lattice that is not distributive contains M₃, and M₃ is not meet-semidistributive.'],
  ['ab sd', '', 'Hobby–McKenzie, ch. 9', '', 'A nontrivial locally finite abelian variety has only the types 1 and 2, and SD∧ excludes both.'],
  ['ab cm', 'cp', 'Freese–McKenzie, Commutator Theory, ch. 5', '', 'Abelian and congruence modular varieties are affine.'],
  ['ab cm', 'cep', '', '', 'The variety is affine. Fix an element of the subalgebra as zero: congruences become submodules, and a submodule of a submodule is a submodule.'],
  ['ab cm', 'sap', '', '', 'The variety is affine. Fix an element of the common subalgebra as zero and take the pushout of modules, which is a strong amalgam.'],
  ['dv', 'ar', BS + ' IV 9.4'], ['dv', 'ss', BS + ' IV 9.4'],
  ['dv', 'cl', BS + ' IV 9.4', '', 'The discriminator term makes every nontrivial subalgebra of a subdirectly irreducible member simple.'],
  ['cd ss cl', 'cep', 'Davey; ' + FM[0] + ', Corollary 2.5', FM[1], 'Subalgebras of the subdirectly irreducible members are simple, so these members have the CEP, and in a congruence distributive variety that is enough.'],
  ['cd ss cep', 'cl', '', '', 'A subalgebra of a simple algebra with the CEP is simple or trivial.'],
  ['ar ss cl', 'dv', BS + ' IV 10.7', '', 'The finitely many subdirectly irreducible members are hereditarily simple, so the argument for quasiprimal algebras gives a discriminator term.'],
  ['dr', 'cp', 'McKenzie; ' + BS + ' IV§13'], ['cd dr', 'ss', BS + ' IV§13'], ['ar ss', 'dr', BS + ' IV§13'],
  ['cd', 'fh', BS + ' IV§11'],
  ['edpc', 'cd', 'Köhler–Pigozzi 1980', 'https://doi.org/10.1007/BF02483100'], ['edpc', 'cep', 'Köhler–Pigozzi 1980'],
  ['cep fh', 'edpc', 'Campercholi–Vaggione, arXiv:1506.07501, Corollary 16', 'https://arxiv.org/abs/1506.07501', 'This holds for locally finite varieties.'],
  ['ti', 'ap', 'Bacsich; ' + FM[0] + ', §1', FM[1]], ['ti', 'cep', 'Bacsich; ' + FM[0] + ', §1', FM[1]], ['ap cep', 'ti', 'Bacsich; ' + FM[0] + ', §1', FM[1]],
  ['sap', 'ap', 'Isbell; ' + FM[0] + ', Theorem 4.4', FM[1]], ['sap', 'es', 'Isbell; ' + FM[0] + ', Theorem 4.4', FM[1]], ['ap es', 'sap', 'Isbell; ' + FM[0] + ', Theorem 4.4', FM[1]],
  ['cd ap', 'cep', 'Bergman–McKenzie 1988', 'https://www.ams.org/journals/proc/1988-103-02/S0002-9939-1988-0943041-2', 'This holds for residually small varieties. A finitely generated congruence distributive variety is one.'],
  ['cd cl es', 'ar', 'Carai–Kurtzhals–Moraschini, arXiv:2402.14745, Theorem 6.1', 'https://arxiv.org/abs/2402.14745'],
  ['cd mn', 'ss', '', '', 'Up to isomorphism there is one subdirectly irreducible member S. V(𝔄) contains a simple algebra, so S is simple.'],
  ['cd mn', 'cl', '', '', 'The one subdirectly irreducible member S has no proper nontrivial subalgebra, since that would have a smaller subdirectly irreducible quotient.'],
  ['cd mn', 'ap', 'With ' + FM[0] + ', Corollary 3.4', FM[1], 'S is simple and has no proper nontrivial subalgebra. Spans over S are completed by automorphisms, and spans over a trivial algebra by constant maps.'],
  ['ar mn', 'es', 'With Campercholi; ' + FM[0] + ', Theorem 4.5', FM[1], 'The only proper subalgebras of S are single elements {a}, and the identity and the constant map to a agree there. So S has no proper epic subalgebra.'],
  ['un', 'ab', '', '', 'Every term depends on at most one variable, so the term condition holds.'],
  ['un', 'cep', '', '', 'A congruence of a subalgebra, together with equality outside it, is a congruence.'],
  ['un', 'sap', '', '', 'The union of the two extensions over the common subalgebra is again in the variety, since every element lies in one of the two.'],
  ['sl', 'cep', 'Kiss–Márki–Pröhle–Tholen 1983, table'], ['sl', 'sap', 'Horn–Kimura 1971; Kiss–Márki–Pröhle–Tholen 1983, table'],
  ['sl', 'sd', 'Hobby–McKenzie, ch. 9'],
  ['sl', 'mn', '', '', 'The two-element semilattice is the only subdirectly irreducible one.'], ['sl', 'ss', '', '', 'The two-element semilattice is the only subdirectly irreducible one.'],
  ['pj', 'ab', '', '', 'Every term is a projection.'], ['pj', 'cep', '', '', 'Every equivalence relation is a congruence.'], ['pj', 'sap', '', '', 'The members are bare sets, and the union over the common part is a strong amalgam.'],
  ['pj', 'ss', '', '', 'The members are bare sets, and only the two-element one is subdirectly irreducible.'], ['pj', 'mn', '', '', 'The members are bare sets, and any set with two elements generates all of them.'],
  ['sm ab cm', 'ss', '', '', 'The variety is affine over a ring that acts faithfully on a simple finite module. Such a ring is simple Artinian, so all its modules are semisimple.'],
  ['sm ab cm', 'dr', '', '', 'As for semisimplicity: congruences permute and every member is a product of simple ones when it is finite. The finite simple members all have the size of 𝔄, so there are finitely many.'],
  ['sm ab cm pt', 'mn', '', '', 'Every member is a module over a simple Artinian ring, up to the choice of a zero, and that ring has one simple module.'],
  ['ru', 'fh', 'Fraser–Horn 1970'], ['ru', 'cp', 'Rings have the Maltsev term x − y + z'],
];
const ATOMS = [...PROPS.map((p) => p[0]), ...HAND.map((p) => p[0])];
const BIT = Object.fromEntries(ATOMS.map((k, i) => [k, 1 << i]));
// a clause as [must be true, must be false]: together they are impossible
const CLAUSES = THEOREMS.map(([p, c]) => { let y = 0, n = 0; for (const k of p.split(' ')) y |= BIT[k]; if (c) n |= BIT[c]; return [y, n]; });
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
if (typeof module !== 'undefined') module.exports = { PROPS, HAND, THEOREMS, ATOMS, BIT, CLAUSES, closure, consistent, reasons };
