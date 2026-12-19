import fs from 'node:fs'
const [input,out]=process.argv.slice(2)
const {cards,ink='#211435',accent='#6537c7',paper='#f7f4fd'}=JSON.parse(fs.readFileSync(input))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
for(let c of [ink,accent,paper])if(!/^#[a-f0-9]{6}$/i.test(c))throw Error(c)
const box=(x,y,w,h,c,r=30)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const t=(x,y,s,n,c=ink,b=700,a='start')=>`<text x="${x}" y="${y}" font-size="${n}" font-weight="${b}" fill="${c}" text-anchor="${a}">${esc(s)}</text>`
const mid=(x,y,s,n,c)=>t(x,y,s,n,c,700,'middle')
function draw(d,i){
let v=box(0,0,1080,1350,paper,0)+t(64,89,'NANDA  /  STUDIO',28)+t(1016,89,d.tag,28,accent,700,'end')
d.title.forEach((s,j)=>v+=t(60,219+j*89,s,81))
if(d.mode==='fork'){
 v+=box(62,403,956,130,ink)+mid(540,484,d.question,44,'white')+`<path d="M540 533V596H291V666M540 596H789V666" fill="none" stroke="${accent}" stroke-width="6"/>`
 d.options.forEach(([answer,action,detail],j)=>{
 let x=291+j*498
 v+=box(x-229,659,458,269,'white')+mid(x,728,answer,31,accent)+mid(x,811,action,45)+mid(x,874,detail,31)
 })
}else{
 if(!['size','contrast'].includes(d.mode))throw Error(d.mode)
 for(let j=0;j<2;j++){
 const x=62+j*498,small=d.mode==='size'&&!j
 v+=box(x,410,458,419,d.mode==='contrast'&&!j?'#e2dcec':ink)+mid(x+229,620+(small?8:23),d.mark,small?23:65,'white')+mid(x+229,897,d.labels[j],35,accent)
 }
}
v+=box(62,994,86,8,accent,4)
d.note.forEach((s,j)=>v+=t(62,1080+j*57,s,42,ink,400))
v+=t(62,1282,d.footer,26,accent)+t(1016,1282,String(i+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0'),26,ink,700,'end')
return `<article><svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350" font-family="Arial, sans-serif">${v}</svg><button>PNG ↓</button><button>JPEG ↓</button></article>`
}
fs.writeFileSync(out,`<!doctype html><html lang=ru><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Nanda / Инфографика</title><style>body{background:#181520;color:white;font:16px Arial;margin:5vw}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(310px,100%),1fr));gap:24px}svg{width:100%;height:auto;display:block;border-radius:12px}button{background:#dfd4ff;color:#251441;border:none;padding:12px 24px;border-radius:30px;margin:16px 8px 0 0;cursor:pointer}p{color:#d4cbe5;margin-bottom:30px}</style><h1>Nanda Studio / Инфографика</h1><p>1080 × 1350 · PNG для публикации · JPEG 95%</p><main>${cards.map(draw).join('')}</main><script>
function save(b,n){let a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
document.querySelectorAll('article').forEach((el,i)=>{
let svg=el.querySelector('svg'),name='Nanda-'+(i+1),[png,jpg]=el.querySelectorAll('button')
let blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml;charset=utf-8'})
;[png,jpg].forEach((btn,j)=>btn.onclick=async()=>{let im=new Image();im.src=URL.createObjectURL(blob);await im.decode();let c=document.createElement('canvas');c.width=1080;c.height=1350;c.getContext('2d').drawImage(im,0,0);URL.revokeObjectURL(im.src);c.toBlob(b=>save(b,name+(j?'.jpg':'.png')),j?'image/jpeg':'image/png',.95)})
})</script></html>`)
