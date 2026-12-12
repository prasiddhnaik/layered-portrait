import { createCanvas } from '@napi-rs/canvas'
import { initializeCanvas, readPsd, writePsdBuffer } from 'ag-psd'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { names, isGuide } from './studio'
import { title, pages, w, h } from './art'
import { viewer } from './viewer'

const [command, number] = process.argv.slice(2)
const preview = command === 'preview'
const end = Number(number ?? names.length)
if (!['preview','build'].includes(command) || !Number.isInteger(end) || end < 1 || end > names.length || (!preview && number))
  throw Error('Run bun run preview [1–13] or bun run build')
const out = join(import.meta.dir,'output')
mkdirSync(out, {recursive:true})
const composite = createCanvas(w,h), ctx = composite.getContext('2d')
const slug = title.normalize('NFC').replace(/[^\p{L}\p{N}_-]+/gu,'-').slice(0,60) || 'portrait'
function small(canvas:typeof composite) {
  const width = Math.min(w,735), height = Math.round(h*width/w)
  const preview = createCanvas(width,height)
  const context = preview.getContext('2d')
  context.imageSmoothingQuality = 'high'
  context.drawImage(canvas,0,0,width,height)
  return preview.toBuffer('image/png')
}
if (preview) {
  for (let n=1;n<=end;n++) {
    if (end >= 4 && isGuide(n)) continue
    ctx.drawImage(pages[n-1],0,0)
  }
  const path = join(out,'preview-'+end+'.png')
  writeFileSync(path,composite.toBuffer('image/png'))
  console.log(path)
  process.exit(0)
}
initializeCanvas(createCanvas as any)
const stages:Buffer[] = [], singles:Buffer[] = []
const children = pages.map((layer,i)=>{
  const n = i+1
  const imageData = layer.getContext('2d').getImageData(0,0,w,h)
  assert.ok(imageData.data.some((v,p)=>p%4===3 && v>0), 'Empty layer '+n+' '+names[i]+'. Use preview while drawing.')
  if (n===4) {
    ctx.clearRect(0,0,w,h)
    ctx.drawImage(pages[0],0,0)
  }
  ctx.drawImage(layer,0,0)
  stages.push(small(composite))
  singles.push(small(layer))
  return {name:names[i], id:n, hidden:isGuide(n), protected:i===0?{all:true}:undefined, imageData}
})
const imageData = ctx.getImageData(0,0,w,h)
const png = composite.toBuffer('image/png')
const psd = writePsdBuffer({width:w,height:h,children,imageData,imageResources:{layerState:3,layerSelectionIds:[4]}},{trimImageData:true})
const saved = readPsd(psd,{useImageData:true})
assert.deepEqual(saved.children?.map(l=>l.name),names)
assert.ok(Buffer.from(saved.imageData!.data).equals(Buffer.from(imageData.data)), 'PSD composite mismatch')
const check = createCanvas(w,h), verify = check.getContext('2d')
for (const [i,layer] of saved.children!.entries()) {
  assert.equal(!!layer.hidden,isGuide(i+1))
  if (layer.hidden) continue
  const d = layer.imageData!
  const el = createCanvas(d.width,d.height), c = el.getContext('2d')
  const r = c.createImageData(d.width,d.height)
  r.data.set(d.data)
  c.putImageData(r,0,0)
  verify.drawImage(el,layer.left??0,layer.top??0)
}
assert.ok(check.toBuffer('image/png').equals(png),'Visible layers differ from final PNG')
const directory = mkdtempSync(join(out,slug+'-'))
const save = (file:string, payload:Buffer|string)=>writeFileSync(join(directory,file),payload)
mkdirSync(join(directory,'Stages'))
stages.forEach((data,i)=>save('Stages/'+String(i+1).padStart(2,'0')+' '+names[i]+'.png',data))
save(slug+'.png',png)
save(slug+'.psd',psd)
save(slug+'-stages.html',viewer(title,stages,singles))
console.log('Verified all 13 layers at '+w+' × '+h+'. Saved to', directory)
