import fs from 'node:fs'
import assert from 'node:assert/strict'
let h=fs.readFileSync('../Nanda-Composition.html','utf8')
const element=()=>({style:{setProperty(){}},dataset:{},classList:{toggle(){}},click(){},value:''})
const articles=[...h.matchAll(/<article data-g="([^"]+)" id="(K\d+)">(<svg.*?<\/svg>)/g)].map(([,g,id,outerHTML])=>{let b=Array.from({length:4},element);return {id,dataset:{g},b,querySelectorAll:()=>b,querySelector:()=>({style:{},outerHTML})}})
assert.equal(new Set(articles.map(x=>x.id)).size,66)
const nodes={},get=s=>nodes[s]??=element(),list={article:articles,input:Array.from({length:4},()=>({value:'#111111'})),'[data-mode]':['all','favorite','hidden'].map(mode=>({dataset:{mode},classList:{toggle(){}}}))}
get('#nandi').outerHTML=h.match(/<image id="nandi".*?\/>/)[0]
let blob,raw
globalThis.Image=class{async decode(){raw=await blob.text()}}
const canvas=()=>({getContext:()=>({fillRect(){},drawImage(){}}),toBlob(cb,type,quality){assert.equal(this.width,1080);assert.equal(this.height,1350);assert.equal(quality,.95);cb(new Blob(['test'],{type}))}})
new Function('document','URL','setTimeout',h.split('<script>')[1].split('</script>')[0])({documentElement:element(),querySelector:get,querySelectorAll:s=>list[s],createElement:k=>k==="canvas"?canvas():element()},{revokeObjectURL(){},createObjectURL:b=>{blob=b}},()=>{})
articles[0].b[0].onclick();articles[1].b[1].onclick()
assert(articles[1].hidden)
list['[data-mode]'][1].onclick()
assert.equal(articles.filter(e=>!e.hidden).length,1)
get('#save').onclick()
let j=JSON.parse(await blob.text())
assert.deepEqual(j.favorite,['K01']);assert.deepEqual(j.hidden,['K02'])
for(let a of articles){for(let j of [2,3]){await a.b[j].onclick();assert.equal(blob.type,j===2?'image/png':'image/jpeg')}let output=raw;assert(!output.includes('var(--'));assert.equal(output.includes('data:image/png'),a.dataset.g==='Нанди')}
list['[data-mode]'][0].onclick()
for(let [filter,count] of [['new',12],['Нанди',18]]){
 get('select').value=filter;get('select').onchange()
 assert.equal(articles.filter(e=>!e.hidden).length,count)
}
for(let a of articles.slice(54)){
 a.b[0].onclick();get('#save').onclick();assert(JSON.parse(await blob.text()).favorite.includes(a.id))
 a.b[1].onclick();assert(a.hidden);a.b[1].onclick()
}
console.log('OK')
