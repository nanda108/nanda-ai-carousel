import fs from 'node:fs'
import assert from 'node:assert/strict'
const html=fs.readFileSync('../Nanda-Carousel-Ready.html','utf8'),code=html.split('<script>')[1].split('</script>')[0]
const noop=()=>{},ctx=new Proxy({measureText(s){return {width:s.length*parseFloat(this.font.match(/([0-9.]+)px/)[1])*.55}},createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
const nodes={},el=()=>({children:[],style:{},classList:{toggle:noop,add:noop},setAttribute:noop,click:noop,add:noop,replaceChildren(...xs){this.children=xs},append(...xs){this.children.push(...xs)},prepend:noop,checkValidity:()=>true,getContext:()=>ctx})
const doc={getElementById:i=>nodes[i]??=el(),querySelectorAll:()=>[],createElement:el}
let blob
const env=new Function('document','Image','Option','URL',code+';return {openProject,go,T,M,S,asset,showTab,projects,paint}')(doc,class {naturalWidth=1122;width=1122;height=1402},class {},{createObjectURL(b){blob=b;return ''},revokeObjectURL:noop})
for(let i=0;i<4;i++){
 env.go(i)
 assert(env.asset())
 for(let j of [2,3]){
 nodes.layers.children[j].onclick()
 for(let b of [...nodes.variants.children]){b.onclick();env.paint()}
 }
}
nodes.save.onclick()
let saved=JSON.parse(await blob.text())
assert(saved.assets[saved.series].startsWith('data:image/png'))
assert.equal(saved.slides.length,4)
