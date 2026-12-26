# Atlas of small algebras

29,285 finite algebras up to isomorphism, with 21 properties of the variety each one generates, the theorems that connect these properties, and the combinations that neither an example nor a theorem settles.

The atlas is at https://ovgeo.github.io/atlas-of-small-algebras/. To run your own copy, open `index.html` through a web server (for example `python3 -m http.server`).

| File | Contents |
| --- | --- |
| `theorems.js` | properties, theorems with sources, and the reasoning with them |
| `algebras.csv`, `patterns.json`, `atlas.js` | the algebras, their verdicts, the open combinations (written by `tools/export.js`) |
| `PROOFS.md` | proofs for the algebras built to refute an implication, and for the product argument |
| `page.js`, `index.html` | the page |
| `tools/kinds.js` | generates the algebras |
| `tools/classify.js`, `tools/pass2.js` | decide the properties with the engine of the Finite algebra workbench |
| `tools/build.js`, `tools/gaps.js`, `tools/export.js` | put the verdicts together, find the open combinations, write the data |
| `tools/ap.js` | decides amalgamation when the subdirectly irreducible members are not closed under subalgebras (takes about two minutes) |
| `tools/small.js` | searches small members of a variety for a failure of the CEP, AP, ES and other properties |
| `tools/es.js`, `tools/built.js` | check the algebras built for a question |
| `tools/complete.js` | checks that no combination with congruence distributivity is left open |
| `tools/check.js` | a check on a random sample that shares no code with the engine |
| `tools/p0.jsonl`, `p1.jsonl`, `u.jsonl`, `v.jsonl` | verdicts of the engine; `q0.jsonl` and `q1.jsonl` hold the second pass with a higher limit, `x.jsonl` the algebras built for a question, `w.jsonl` the verdicts of `ap.js`, `y.jsonl` the failures found by `small.js`, `z.jsonl` verdicts of engine version 1.4.0 for congruence permutable varieties |

## Rebuilding the data

You need Node.js 18 or later and the [Finite algebra workbench](https://github.com/ovgeo/finite-algebra-workbench) in a folder next to this one, or its path in the variable `WORKBENCH`.

```
cd tools
node export.js     # writes the page's data from the stored verdicts
node check.js 60   # independent check on a random sample
node small.js check 150   # searches for failures of properties that are known to hold; must find none
node small.js built   # the examples of PROOFS.md, section 8
node built.js      # finite facts used in PROOFS.md
```

## How far to trust it

The program has not been peer reviewed. "Open here" means only that no algebra in the atlas is an example and no theorem in the list excludes one. The theorem numbers for Burris-Sankappanavar and Bergman have been checked against the books, and the papers through their online texts or abstracts. Numbers for Hobby-McKenzie, and Köhler-Pigozzi 1980, have only been checked at second hand; `theorems.js` marks each one.

## Licence

The code and the data are under the MIT licence (`LICENSE`). The fonts in `fonts/` are under the SIL Open Font License (`fonts/OFL.txt`). To cite the atlas, use `CITATION.cff`.
