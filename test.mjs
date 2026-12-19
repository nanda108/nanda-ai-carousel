import fs from 'node:fs'
import assert from 'node:assert/strict'
const html=fs.readFileSync('../Nanda-Carousel-Lab.html','utf8'),code=html.split('<script>')[1].split('</script>')[0]
const elements={},el=()=>({style:{},children:[],classList:{toggle(){}},getBoundingClientRect(){return {top:0,bottom:10}},clientHeight:100,append(a){this.children.push(a)},replaceChildren(){this.children=[]},querySelector(){return el()},get firstChild(){return this.child??=el()},scrollIntoView(){}})
const doc={getElementById:i=>elements[i]??=el(),createElement:el},values={},store={getItem:k=>values[k],setItem:(k,v)=>values[k]=v}
const boot=()=>new Function('document','window','localStorage',code+';return {key,copy,render,state}')(doc,{},store)
let env=boot()
function select(dataset){doc.onclick({target:{dataset}})}
for(let t=0;t<8;t++){elements.topic.onchange({target:{value:t}});for(let h=0;h<3;h++){select({h:String(h)});assert.equal(elements.layouts.children.length,12);assert.equal(env.key(),'C0'+(t+1)+'-H'+(h+1));for(let k of elements.layouts.children)assert(!k.firstChild.innerHTML.includes('undefined'))}}
select({hide:'D01'});select({like:'C08-H3'});elements.hook.value='Тест';elements.hook.oninput();env=boot();elements.topic.onchange({target:{value:7}})
assert.equal(env.copy()[0],'Тест');assert.equal(elements.layouts.children.length,11);assert(env.state.likes.includes('C08-H3'));console.log('288 combinations + state OK')
