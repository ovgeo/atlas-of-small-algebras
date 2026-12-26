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
 }
];
const GAPS = {"cd":[
{"l":["−cp","es"],"test":13269,"may":291},
{"l":["−cl","ap"],"test":24745,"may":308},
{"l":["−cp","np","−cep"],"test":21185,"may":291},
{"l":["−mj","cl","−cep"],"test":26781,"may":292},
{"l":["−cp","np","mj","−cl"],"test":20998,"may":0},
{"l":["−cp","np","mj","−ti"],"test":20998,"may":0},
{"l":["cp","−cl","cep","−sap"],"test":20446,"may":16},
{"l":["mj","−cl","cep","−ap"],"test":25893,"may":17},
{"l":["np","ss","−cl","−es"],"test":17694,"may":247},
{"l":["−np","−mj","cl","−ti"],"test":26781,"may":290},
{"l":["−np","−cl","cep","−ap"],"test":26356,"may":291},
{"l":["−cl","cep","−ap","es"],"test":13216,"may":307},
{"l":["−np","−mj","cl","−mn"],"test":26625,"may":446},
{"l":["−np","−mj","−mn","cep"],"test":26201,"may":446}],"pairs":[
{"l":["ab","−cl"],"test":0,"may":312},
{"l":["ab","−cep"],"test":273,"may":39},
{"l":["ab","−ap"],"test":273,"may":39},
{"l":["ab","−es"],"test":273,"may":39},
{"l":["ab","−sap"],"test":273,"may":39},
{"l":["ab","−ti"],"test":273,"may":39},
{"l":["cl","−cd"],"test":26781,"may":2256},
{"l":["cl","−cm"],"test":26781,"may":2115},
{"l":["cl","−sd"],"test":26781,"may":1951},
{"l":["cl","−ty"],"test":26781,"may":1657},
{"l":["cl","−fh"],"test":26781,"may":2245},
{"l":["mn","−ss"],"test":11389,"may":139},
{"l":["mn","−cl"],"test":11342,"may":194},
{"l":["mn","−cep"],"test":11389,"may":63},
{"l":["mn","−ap"],"test":11389,"may":63},
{"l":["mn","−ti"],"test":11389,"may":63},
{"l":["dr","−ss"],"test":17603,"may":95},
{"l":["fh","−cm"],"test":27028,"may":303},
{"l":["fh","−ty"],"test":27028,"may":266},
{"l":["ap","−cl"],"test":24745,"may":2272},
{"l":["ap","−cep"],"test":25032,"may":1969},
{"l":["ap","−ti"],"test":25032,"may":1985},
{"l":["sap","−cl"],"test":12856,"may":2271},
{"l":["sap","−cep"],"test":13143,"may":1969},
{"l":["sap","−ti"],"test":13143,"may":1984},
{"l":["ti","−cl"],"test":24745,"may":2125}]};
