import fs from 'node:fs'
import assert from 'node:assert/strict'
const html=fs.readFileSync('../Nanda-Carousel-Studio.html','utf8'),code=html.split('<script>')[1].split('</script>')[0]
const noop=()=>{},ctx=new Proxy({measureText(s){return {width:s.length*parseFloat(this.font.match(/([0-9.]+)px/)[1])*.55}},createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
const nodes={},el=()=>({children:[],style:{},classList:{toggle:noop,add:noop},setAttribute:noop,click:noop,add:noop,replaceChildren(...xs){this.children=xs},append(...xs){this.children.push(...xs)},prepend:noop,checkValidity:()=>true,getContext:()=>ctx})
const doc={getElementById:i=>nodes[i]??=el(),querySelectorAll:()=>[],createElement:el}
let blob
const env=new Function('document','Image','Option','URL',code+';return {openProject,go,T,M,S,asset,showTab,projects,paint}')(doc,class {naturalWidth=1122;width=1122;height=1402},class {},{createObjectURL(b){blob=b;return ''},revokeObjectURL:noop})
for(let j=0;j<8;j++){env.openProject(j);for(let n=0;n<5;n++){env.go(n);for(let b of nodes.bg.children)b.onclick();for(let t of ['words','visual','mascot'])env.showTab(t)}}
env.openProject(-1);assert.equal(env.asset(),null);nodes.content.oninput({target:{value:'Свой заголовок',checkValidity:()=>true}});nodes.demo.onclick();nodes.pos.onclick({target:{dataset:{pos:'left'}}});nodes.save.onclick()
let file=await blob.text();nodes.load.onclick();nodes.picker.files=[{text:async()=>file}];await nodes.picker.onchange();assert.equal(env.projects[-2].slides[0].layers[2].t,'Свой заголовок');assert.equal(env.M().x,-2);env.openProject(2);assert.notEqual(env.M().x,-2);console.log('40 slides, 6 backgrounds, project IO and isolation OK')
