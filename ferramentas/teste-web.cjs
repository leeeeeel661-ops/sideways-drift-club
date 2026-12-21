const assert = require('node:assert/strict')
const vm=require('node:vm'),fs=require('node:fs')
const s=fs.readFileSync('site/site.js','utf8')
const ctx={platform:{windows:[],android:[]}}
vm.runInNewContext(s.slice(s.indexOf('const project='),s.indexOf('function fetchBlock')),ctx)
const base=JSON.parse(fs.readFileSync('site/versoes.json'))
const release={name:'Teste de versão',tag_name:'v5.11',draft:false,prerelease:false,published_at:'2026-01-01',assets:[]}
for(const file of ['Windows.zip','Android.apk','Projeto.zip']){
 const name='Sideways-5.11-'+file
 release.assets.push({state:'uploaded',name,size:10000000,browser_download_url:'https://github.com/leeeeeel661-ops/sideways-drift-club/releases/download/v5.11/'+name})
}
const onlyAndroid={...release,assets:release.assets.slice(1,2)}
const onlyPC={...release,assets:release.assets.slice(0,1)}
assert.equal(ctx.releaseCatalog([release]).length,2)
for(const bad of [{draft:true},{prerelease:true},{tag_name:'v5.2'},{published_at:null},{assets:[{...release.assets[0],browser_download_url:'https://example.org/x'}]}]){
 assert.equal(ctx.releaseCatalog([{...onlyPC,...bad}]).length,0)
}
const rows=ctx.mergeCatalog(base,ctx.releaseCatalog([onlyPC]))
assert.equal(rows.find(r=>r.os==='android').version,ctx.mergeCatalog(base,[]).find(r=>r.os==='android').version)
assert.equal(rows.find(r=>r.os==='windows').version,'5.11')
assert.equal(ctx.mergeCatalog(base,[]).length,base.length)
console.log('OK • versão por sistema, links, rascunhos e versões de teste')

const mobile=ctx.mergeCatalog(base,ctx.releaseCatalog([onlyAndroid]))
assert.equal(mobile.find(r=>r.os==='windows').version,ctx.mergeCatalog(base,[]).find(r=>r.os==='windows').version)
assert.equal(mobile.find(r=>r.os==='android').version,'5.11')
for(const os of ['windows','android']){
 const row=ctx.mergeCatalog(base,[]).find(r=>r.os===os)
 assert.equal(row.parts.length,Math.ceil(row.bytes/(8*1024*1024)))
 console.log(os,row.version,row.bytes,row.parts.length)
}
