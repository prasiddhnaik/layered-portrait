import { names, isGuide } from './studio'

const steps = [
  ['Frame the drawing', 'Choose one reference for the pose. Use the others to guide clothing, color and accessories. Set the crop before drawing.', 'Leave room above the hair for headwear. Keep the paper separate so the background can change.'],
  ['Find the tilt', 'Mark the skull, jaw, eye line, shoulders and elbow joints. Draw the center of the chest and the wrist angle.', 'The eye line should agree with the head tilt. Trace a continuous path from each shoulder to its hand.'],
  ['Test the silhouette', 'Block in the hair, chin, fingers and clothing with loose contours. Draw through overlaps to locate the hidden edges.', 'Can you tell what supports the head? Shift the shapes now, before shading.'],
  ['Block in the skin', 'Hide the two guides. Give the face, ears, neck, fingers and wrists one family of base colors. Reserve cast shadows for layer 9.', 'When recoloring, include every exposed area. A sleeve may cover part of the skin layer.'],
  ['Shape the hair', 'Draw the hair as a few connected masses, then cut the fringe into overlapping locks. Use the silhouette to establish volume.', 'Check the hairline at both temples. The bangs should frame the gaze.'],
  ['Fit the clothing', 'Use the torso centerline and sleeve seams to place the collar, pockets and cuffs. Shorten the apparent width of the farther pocket as the chest turns.', 'Follow the seam down the arm. Both pockets must stay on the chest. Check the wrist inside its cuff.'],
  ['Attach the accessories', 'Fit a hat to the head ellipse and a tie to the chest axis. Attach straps or cords at both ends. Use the garment underneath to guide each curve.', 'Check where the band touches the hair and where the cord disappears under the arm.'],
  ['Set the expression', 'Match the gaze first, then the lids, nose and mouth. Use a clipped shape to keep irises inside the whites of the eyes.', 'At thumbnail size, compare the direction of the eyes and the angle of the mouth with the pose reference.'],
  ['Place the shadows', 'Pick a light direction. Clip the hard shadow shapes to the surfaces that receive them. Draw contact shadows under the fringe, jaw, fingers and fabric folds.', 'Keep eye whites clear. Hide this layer to check that the underlying shapes are complete.'],
  ['Control the line weight', 'Use a firmer outline on the silhouette and finer lines on the face and folds. Stop each stroke where the next surface comes forward.', 'Inspect the jaw against the fingers and the cuffs against the wrists. Remove lines crossing a foreground shape.'],
  ['Check the small details', 'Align lettering, ribbons, stitching and badges with the cloth. Sample colors from the supplied artwork and preserve the stripe order.', 'Read the name at actual size. Check the viewer’s left and right against the reference before mirroring anything.'],
  ['Describe the light', 'Add broad reflections across the hair, skin, folds and metal. Break them at edges and vary their intensity with the material.', 'Toggle this layer and compare the expression and badge colors. Reflections should preserve both.'],
  ['Finish and verify', 'Add small catchlights to the eyes and a few glints to reflective surfaces. Export the PNG, the layered PSD and the stage viewer.', 'Reopen the PSD, composite the visible layers and compare with the PNG. Review the silhouette at thumbnail size and the seams at full size.']
]
const esc = (s:string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num = (n:number) => String(n).padStart(2,'0')
const image = (b:Buffer) => 'data:image/png;base64,'+b.toString('base64')

export function viewer(title:string, stages:Buffer[], singles:Buffer[]) {
  const subject = esc(title)
  const buttons = names.map((n,i)=>`<input class="radio" type="radio" id="s${i}" name="stage" ${i===12?'checked':''}><label for="s${i}"><b>${num(i+1)}</b> ${esc(n)}</label>`).join('')
  const controls = names.map((_,i)=>`main:has(#s${i}:checked) .stage-${i}{display:contents}`).join('\n')
  const frames = steps.map(([action,how,check],i)=>`
  <article class="stage stage-${i}"><figure>
    <img class="all" alt="${esc(names[i])} stage" src="${image(stages[i])}">
    <img class="single" alt="${esc(names[i])} layer alone" src="${image(singles[i])}">
  </figure><section>
    <small>${num(i+1)} / 13 · ${esc(names[i])}</small>
    <h2>${action}</h2><p>${how}</p>
    <h3>What to check</h3><p>${check}</p>
    ${isGuide(i+1)?'<p class="muted">This guide is hidden in the final PSD.</p>':''}
  </section></article>`).join('')
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${subject} · Layered portrait workflow</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f6f6f2;color:#1d2b28;font:15px/1.5 system-ui,sans-serif}
body>header,main,details{width:min(1230px,94vw);margin:auto}
body>header{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:23px 0 20px;border-bottom:1px solid #d6dcd6}
h1,h2{font:normal 32px/1.1 Georgia,serif;letter-spacing:-.025em;margin:0}h2{font-size:30px;margin:9px 0 16px}
h3,small{font-size:11px;font-weight:660;color:#416657;text-transform:uppercase;letter-spacing:.1em}h3{margin:20px 0 6px}
main{display:grid;grid-template-columns:196px minmax(0,1fr) minmax(225px,290px);grid-template-areas:"menu image notes";gap:clamp(20px,3vw,52px);align-items:center;padding:24px 0}
nav{grid-area:menu}nav label{display:block;cursor:pointer;padding:6px 9px;border-radius:5px;font-size:14px}label:hover{background:#e6eae5}
b{font:12px ui-monospace,monospace;opacity:.7;margin-right:8px}input:checked+label{background:#1e3a32;color:#fff}
.radio{position:absolute;opacity:0;width:1px;height:1px}input:focus-visible+label{outline:2px solid #236baf;outline-offset:2px}
figure{grid-area:image;margin:0;min-width:0}section{grid-area:notes}p{margin:6px 0 14px}nav p,.muted{font-size:13px;color:#546b61}
img{display:block;width:100%;height:min(72svh,810px);object-fit:contain}
.switch{display:flex;align-items:center;gap:8px;cursor:pointer;padding:6px 9px;border-radius:5px;font-size:14px;white-space:nowrap}
.switch input{accent-color:#1e3a32;width:17px;height:17px}
.single,.stage,body:has(#solo:checked) .all{display:none}
body:has(#solo:checked) .single{display:block;background:repeating-conic-gradient(#cfd4d1 0 25%,#e6e9e6 0 50%) 0/20px 20px}
details{border-top:1px solid #d6dcd6;padding:16px 0 32px}summary{cursor:pointer;font-weight:550}details p{max-width:740px}code{font-size:13px;overflow-wrap:anywhere}
${controls}
@media(max-width:970px){main{grid-template-columns:190px 1fr;grid-template-areas:"menu image" "notes notes"}section{max-width:690px}img{height:min(75svh,670px)}}
@media(max-width:660px){h1{font-size:24px}body>header{padding:14px 0;gap:5px}main{grid-template-columns:1fr;grid-template-areas:"image" "menu" "notes";gap:15px;padding:14px 0}nav{display:grid;grid-template-columns:repeat(2,1fr)}nav p{display:none}nav label{padding:5px;font-size:13px}b{margin-right:3px}img{height:min(51svh,115vw)}.switch{font-size:12px;padding:4px}.switch input{margin:0}h2{font-size:25px}}
</style></head>
<body><header><h1>${subject} · Drawing workflow</h1><label class="switch"><input type="checkbox" id="solo">Isolate layer</label></header>
<main><nav aria-label="Drawing stages"><p>Choose a stage or use the arrow keys after selecting one.</p>${buttons}</nav>${frames}</main>
<details><summary>How to reuse this process</summary>
<p>Start with a pose reference and a separate reference for anything you want changed. Write down what must stay the same, then choose the layers that need work. These views show the drawing built up in layer order. They do not record the timing of individual strokes.</p>
<p>For a new portrait, use <code>$layered-portrait</code> with your references. The Bun starter gives you the drawing surfaces, preview commands and export checks. The character’s contours and shading are authored for each pose.</p>
</details></body></html>`
}
