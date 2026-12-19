import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const src=fileURLToPath(new URL('.',import.meta.url)),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'nanda-check-')),cwd=path.join(tmp,'nanda-ai-carousel')
try{
 fs.cpSync(src,cwd,{recursive:true})
 const run=(...args)=>execFileSync(process.execPath,args,{cwd,stdio:'inherit'})
 for(const f of ['composition','check-composition','lab','test','studio','check-studio'])run(f+'.mjs')
 run('prepare.mjs','example/project.json','../Nanda-Carousel-Ready.html')
 run('verify-ready.mjs')
 run('proof.mjs','example/proof.json','../Nanda-Infographics.html')
 for(const name of fs.readdirSync(tmp).filter(n=>n.endsWith('.html'))){
 const h=fs.readFileSync(path.join(tmp,name),'utf8')
 new Function(h.split('<script>')[1].split('</script>')[0])
 assert(!h.includes('@COVER@'))
 }
 const codes=fs.readFileSync(path.join(cwd,'references/compositions.md'),'utf8').match(/^K\d+/gm)
 assert.deepEqual(codes,Array.from({length:66},(_,i)=>'K'+String(i+1).padStart(2,'0')))
 console.log('K01–K66, ready project, generated HTML OK')
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
