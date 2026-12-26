// Is every combination of properties that contains congruence distributivity either excluded by the theorems or realised by an algebra, or by a product of algebras, of the atlas?
const { rows, PK, T } = require('./build.js'), { BIT, closure, consistent, factors } = T;
const U = [...new Map(rows.map((r) => [r[3] + ',' + r[4], [r[3], r[4]]])).values()], base = closure(BIT.cd, 0), free = PK.filter((k) => !((base.y | base.n) & BIT[k])); let total = 0; const miss = [];
const go = (i, y, n) => { if (!consistent(y, n)) return; if (i === free.length) { total++; if (!factors(U, y, n)) miss.push(PK.filter((k) => y & BIT[k]).join(' ') + ' | fails: ' + PK.filter((k) => n & BIT[k]).join(' ')); return; } go(i + 1, y | BIT[free[i]], n); go(i + 1, y, n | BIT[free[i]]); };
go(0, BIT.cd, 0); console.log(total, 'combinations are consistent with the theorems,', miss.length, 'of them without an example'); miss.forEach((m) => console.log('  ' + m)); process.exitCode = miss.length ? 1 : 0;
