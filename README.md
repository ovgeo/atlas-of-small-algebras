# Atlas of small algebras

29,273 finite algebras up to isomorphism, with 21 properties of the variety each one generates, the theorems that connect these properties, and the combinations that neither an example nor a theorem settles.

Open `index.html` through a web server (for example `python3 -m http.server`).

| File | Contents |
| --- | --- |
| `theorems.js` | properties, theorems with sources, and the reasoning with them |
| `algebras.csv`, `patterns.json`, `atlas.js` | the algebras, their verdicts, the open combinations (written by `tools/export.js`) |
| `page.js`, `index.html` | the page |
| `tools/kinds.js` | generates the algebras |
| `tools/classify.js`, `tools/pass2.js` | decide the properties with the engine of the Finite algebra workbench |
| `tools/build.js`, `tools/gaps.js`, `tools/export.js` | put the verdicts together, find the open combinations, write the data |
| `tools/check.js` | a check on a random sample that shares no code with the engine |
| `tools/p0.jsonl`, `p1.jsonl`, `u.jsonl`, `v.jsonl` | verdicts of the engine; `q0.jsonl` and `q1.jsonl` hold the second pass with a higher limit |

## Rebuilding the data

You need Node.js 18 or later and the [Finite algebra workbench](https://github.com/ovgeo/finite-algebra-workbench) in a folder next to this one, or its path in the variable `WORKBENCH`.

```
cd tools
node export.js     # writes the page's data from the stored verdicts
node check.js 60   # independent check on a random sample
```

## How far to trust it

The program has not been peer reviewed. "Open here" means only that no algebra in the atlas is an example and no theorem in the list excludes one. Several theorem numbers, mainly for Burris-Sankappanavar and Hobby-McKenzie, still have to be checked against the books.
