import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
let html=fs.readFileSync("studio.html","utf8").replace("/*COPY*/null",()=>fs.readFileSync("library.json","utf8"))
for(let [slot,name] of [['COVER','обложка'],['INSIDE','Adobe']]){
 let src='example/nandi.png'
 html=html.replace('@'+slot+'@','data:image/png;base64,'+fs.readFileSync(src).toString('base64'))
}
new Function(html.split('<script>')[1].split('</script>')[0])
fs.writeFileSync('../Nanda-Carousel-Studio.html',html)
