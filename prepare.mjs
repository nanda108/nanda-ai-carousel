import fs from 'node:fs'
import path from 'node:path'
const [input,out]=process.argv.slice(2)
const d=JSON.parse(fs.readFileSync(input,'utf8')), assets=d.assets={}
function embed(file){
 if(!file)return null
 const type={'.png':'png','.jpg':'jpeg','.jpeg':'jpeg','.webp':'webp'}[path.extname(file).toLowerCase()]
 if(!type)throw Error(file)
 const id='asset'+Object.keys(assets).length
 assets[id]='data:image/'+type+';base64,'+fs.readFileSync(path.resolve(path.dirname(input),file),'base64')
 return id
}
d.mascot=embed(d.mascot)
if(!d.slides.length)throw Error('Нет слайдов')
for(const [i,s] of d.slides.entries()){
 for(const v of [s.title,s.body])if(!Array.isArray(v)||v.length<2||!v.every(t=>typeof t==='string'&&t.trim()))throw Error('Проверь варианты слайда '+(i+1))
 if(s.picture){s.picture.id=embed(s.picture.file);delete s.picture.file}
 s.mascot=embed(s.mascot)
}
const html=fs.readFileSync(new URL('studio.html',import.meta.url),'utf8').replace('/*COPY*/null','[]').replace(/@COVER@|@INSIDE@/g,'').replace('/*READY*/null',()=>JSON.stringify(d).replaceAll('<','\\u003c'))
fs.writeFileSync(out,html)
