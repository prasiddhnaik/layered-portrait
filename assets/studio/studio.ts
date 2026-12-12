import {createCanvas} from '@napi-rs/canvas'

export const names = [
  'Paper','Construction','Rough Sketch','Skin','Hair','Clothing','Accessories',
  'Eyes & Mouth','Cel Shadows','Line Art','Fine Details','Highlights','Sparkles'
]
export const isGuide = (n:number) => n === 2 || n === 3

export function studio(width:number, height:number, scale = 4, top = 0) {
  const w = width * scale, h = (height + top) * scale
  const pages = names.map(() => createCanvas(w,h))
  function page(n:number) {
    const layer = pages[n-1]
    if (!layer) throw RangeError('Choose a layer from 1 through 13')
    const ctx = layer.getContext('2d')
    ctx.setTransform(scale,0,0,scale,0,top*scale)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    return ctx
  }
  return {pages, page, w, h, top, scale}
}
