// Written by tools/export.js
const KINDS = [
 {
  "k": "groupoid",
  "title": "Groupoids",
  "desc": "one binary operation, 2 and 3 elements",
  "count": 3340,
  "ops": "·/2"
 },
 {
  "k": "semigroup",
  "title": "Semigroups",
  "desc": "associative, 4 elements",
  "count": 188,
  "ops": "·/2"
 },
 {
  "k": "cig",
  "title": "Commutative idempotent groupoids",
  "desc": "4 elements",
  "count": 192,
  "ops": "·/2"
 },
 {
  "k": "quasigroup",
  "title": "Quasigroups",
  "desc": "4 elements",
  "count": 35,
  "ops": "·/2"
 },
 {
  "k": "unary",
  "title": "Unary algebras",
  "desc": "one operation up to 5 elements, two up to 3",
  "count": 215,
  "ops": "f/1 g/1"
 },
 {
  "k": "group",
  "title": "Groups",
  "desc": "with inverse and unit, up to 8 elements",
  "count": 13,
  "ops": "·/2 i/1 e/0"
 },
 {
  "k": "ring",
  "title": "Rings",
  "desc": "not necessarily with unit, up to 4 elements",
  "count": 15,
  "ops": "+/2 neg/1 0/0 ·/2"
 },
 {
  "k": "uring",
  "title": "Rings with unit",
  "desc": "the unit is an operation, up to 8 elements",
  "count": 20,
  "ops": "+/2 neg/1 0/0 ·/2 1/0"
 },
 {
  "k": "lattice",
  "title": "Lattices",
  "desc": "up to 7 elements",
  "count": 77,
  "ops": "∨/2 ∧/2"
 },
 {
  "k": "latunary",
  "title": "Lattices with a unary operation",
  "desc": "up to 4 elements",
  "count": 423,
  "ops": "∨/2 ∧/2 f/1"
 },
 {
  "k": "chain3",
  "title": "Three-valued chain with an implication",
  "desc": "3-element chain with any binary operation",
  "count": 19683,
  "ops": "∨/2 ∧/2 →/2"
 },
 {
  "k": "flew",
  "title": "Residuated lattices",
  "desc": "commutative, integral and bounded (FLew-algebras), up to 6 elements",
  "count": 165,
  "ops": "∨/2 ∧/2 ·/2 →/2 0/0 1/0"
 },
 {
  "k": "baker",
  "title": "Lattice reducts x∧(y∨z)",
  "desc": "one ternary operation, from the lattices with up to 6 elements",
  "count": 24,
  "ops": "b/3"
 },
 {
  "k": "imp",
  "title": "Implication reducts",
  "desc": "→ and 1 of the residuated lattices with up to 6 elements",
  "count": 165,
  "ops": "→/2 1/0"
 },
 {
  "k": "bao4",
  "title": "Boolean algebras with any unary operation",
  "desc": "2 and 4 elements",
  "count": 140,
  "ops": "∨/2 ∧/2 ¬/1 0/0 1/0 f/1"
 },
 {
  "k": "modal",
  "title": "Modal algebras",
  "desc": "complex algebras of frames with 3 and 4 points",
  "count": 3148,
  "ops": "∨/2 ∧/2 ¬/1 0/0 1/0 ◇/1"
 },
 {
  "k": "mono",
  "title": "Monotone Boolean algebras",
  "desc": "a monotone operation that is not normal additive, 8 elements",
  "count": 1336,
  "ops": "∨/2 ∧/2 ¬/1 0/0 1/0 f/1"
 },
 {
  "k": "example",
  "title": "Workbench examples",
  "desc": "the named algebras with up to 16 elements",
  "count": 94
 },
 {
  "k": "built",
  "title": "Built for a question",
  "desc": "made to refute an implication",
  "count": 7
 }
];
const GAPS = {"cd":[],"pairs":[
{"l":["ab","−cl"],"test":62,"may":250},
{"l":["ab","−ap"],"test":273,"may":39},
{"l":["ab","−es"],"test":273,"may":39},
{"l":["ab","−sap"],"test":273,"may":39},
{"l":["ab","−ti"],"test":273,"may":39},
{"l":["mn","−ss"],"test":11389,"may":130},
{"l":["mn","−cl"],"test":11389,"may":124},
{"l":["mn","−cep"],"test":11389,"may":63},
{"l":["mn","−ap"],"test":11389,"may":63},
{"l":["mn","−ti"],"test":11389,"may":63},
{"l":["fh","−cm"],"test":27035,"may":303},
{"l":["fh","−ty"],"test":27035,"may":266},
{"l":["ap","−cep"],"test":25052,"may":1969},
{"l":["ap","−ti"],"test":25052,"may":1969},
{"l":["sap","−cep"],"test":13162,"may":1969},
{"l":["sap","−ti"],"test":13162,"may":1969}]};
