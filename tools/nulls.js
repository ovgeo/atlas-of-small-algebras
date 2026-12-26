const T=require('../theorems.js'),fs=require('fs');const c={};
for(const f of ['p0.jsonl','p1.jsonl','u.jsonl'])for(const l of fs.readFileSync(f,'utf8').trim().split('\n')){const d=JSON.parse(l);if(d.v.err){console.log(d.k,d.i,d.v.err);continue}
const o=c[d.k]??={rows:0,cdNull:0,cdYes:0};o.rows++;if(d.v.cd==null)o.cdNull++;if(d.v.cd){o.cdYes++;for(const k of ['cp','ap','es','ss','cep','mj','np'])if(d.v[k]==null)o['cd:'+k]=(o['cd:'+k]||0)+1}else{if(d.v.sd==null)o.sdN=(o.sdN||0)+1;if(d.v.ty==null)o.tyN=(o.tyN||0)+1}
if(d.v.pr==null)o.prN=(o.prN||0)+1;if(d.v.sc==null)o.scN=(o.scN||0)+1}
console.table(c)
