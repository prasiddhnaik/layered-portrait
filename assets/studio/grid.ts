import { createCanvas, loadImage } from '@napi-rs/canvas'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [file, units='490', increment='10'] = process.argv.slice(2)
const width=Number(units), step=Number(increment)
if (!file || !Number.isInteger(width) || width<1 || !(step>0))
  throw Error('Usage: bun run grid LOCAL_IMAGE [drawing_width] [grid_spacing]')
const image = await loadImage(readFileSync(file))
const height = Math.round(image.height*width/image.width)
if (height<1 || Math.max(width,height)/step>600) throw Error('Choose a larger grid spacing or a less extreme aspect ratio.')
const scale = Math.min(3,3000/Math.max(width,height))
const canvas = createCanvas(Math.ceil(width*scale),Math.ceil(height*scale))
const c = canvas.getContext('2d')
c.scale(scale,scale)
c.fillStyle='#fff'
c.fillRect(0,0,width,height)
c.imageSmoothingQuality='high'
c.drawImage(image,0,0,width,height)
for (const vertical of [true,false]){
  const length=vertical?width:height
  for(let i=0;i*step<length;i++){
    const p=i*step
    c.strokeStyle=i%5===0?'#00957d9c':'#00957d48'
    c.lineWidth=(i%5===0?1.35:.75)/scale
    c.beginPath()
    c.moveTo(vertical?p:0,vertical?0:p)
    c.lineTo(vertical?p:width,vertical?height:p)
    c.stroke()
  }
}
c.font=(step*.39)+'px sans-serif'
for(let x=0;x<width;x+=5*step)for(let y=0;y<height;y+=5*step){
  const text=Math.round(x)+','+Math.round(y)
  c.fillStyle='#ffffffc9'
  c.fillRect(x,y,c.measureText(text).width+step*.2,.54*step)
  c.fillStyle='#005449'
  c.fillText(text,x+.1*step,y+.416*step)
}
const dir=join(import.meta.dir,'output')
mkdirSync(dir,{recursive:true})
const out=join(dir,'reference-grid.png')
writeFileSync(out,canvas.toBuffer('image/png'),{flag:'wx'})
console.log('Drawing size',width,height,'· Reference grid saved to',out)
