import { Path2D } from '@napi-rs/canvas'
import { studio } from './studio'

export const title = 'Portrait'
export const { pages, page, w, h } = studio(490, 678, 4)
const paper = page(1)
paper.fillStyle = '#fff'
paper.fillRect(0, 0, 490, 678)

// Use reference coordinates. Each layer is independent and can be revisited.
// Example: shape(4, 'M100 132 Q125 90 157 132 L125 185 Z', '#ffe101')
function shape(layer:number, d:string, fill?:string, ink?:string, width = 0.8) {
  const c = page(layer), p = new Path2D(d)
  if (fill) { c.fillStyle = fill; c.fill(p) }
  if (ink) { c.strokeStyle = ink; c.lineWidth = width; c.stroke(p) }
}
// 02 Construction   • eye line, tilt, chest center and limb axes
// 03 Rough Sketch   • silhouette, overlaps, clothing and prop landmarks
// 04 Skin           • face, ears, neck, fingers and exposed wrists
// 05 Hair           • masses and the bangs that frame the eyes
// 06 Clothing       • cut, folds, pockets, collars and cuffs
// 07 Accessories    • headwear, straps, tie and other attached pieces
// 08 Eyes & Mouth   • gaze, expression and facial details
// 09 Cel Shadows    • clip shadows to the receiving shape
// 10 Line Art       • taper contours and interrupt hidden edges
// 11 Fine Details   • lettering, stitching, trim and blush
// 12 Highlights     • broad reflections following material and light
// 13 Sparkles       • small final glints
