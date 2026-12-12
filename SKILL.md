---
name: layered-portrait
description: Draw or revise cel-shaded portraits one layer at a time on a TypeScript canvas. Use for reference-based character artwork, editable 13-layer PSDs, PNG exports and interactive stage viewers.
---

# Layered portrait

Use the user’s pose and wardrobe references to author a new drawing. The exporter handles compositing and verification. It cannot infer a new face or silhouette from an image.

## Start from the right source

- For a new pose, start blank. For an existing commission, work in a copy of its drawing source and keep the last approved render for comparison.
- Resolve each reference’s job first. Use the pose reference for identity, expression and proportions, clothing views for garment construction, and swatches for color. Follow later corrections over earlier examples.
- The user’s chosen layer method means drawing on independent surfaces. A flattened draft is useful for composition only. Keep it out of the production stack.
- Run these commands with the actual paths. The destination must be new. Use the skill’s own directory for the script and the workspace for the output.

```sh
bun /path/to/layered-portrait/scripts/start.ts /path/to/new-portrait
cd /path/to/new-portrait
bun install --frozen-lockfile
```

Never run project edits inside the installed skill.

## Map and draw

1. Inspect the supplied images. Optionally run `bun run grid /path/to/pose.png 490 10` and view `output/reference-grid.png`. It labels every fifth grid line. Preserve the source image. Use the printed logical dimensions for the drawing.
2. Set the artwork title and `studio(width, height, scale, extraTop)` in `art.ts`. Extra space above the head keeps the reference origin intact.
3. Define shared contours using SVG path commands and Canvas Path2D. Draw the same path on different layers for fills, clipping and line work. Save and restore transforms and clipping. Use local coordinates to fit rotated badges, cuff stripes and eye highlights.
4. Build in the order below. Use `page(n)` to choose a layer. Run `bun run preview 3` for the rough, `bun run preview 7` for the outfit and `bun run preview` for the current composite. Inspect those PNGs and correct the drawing before export.

| Layer | What to draw and check |
|---|---|
| 01 Paper | Set the background and crop. Leave space above headwear. |
| 02 Construction | Mark skull, jaw, eye line, shoulders, elbows, wrists and chest axis. |
| 03 Rough Sketch | Resolve the pose, overlaps and clothing silhouette. Guides 02–03 hide from stage 04 onward. |
| 04 Skin | Fill all exposed skin, including the ear, fingertips and opposite wrist. |
| 05 Hair | Start with masses. Keep the fringe consistent with the eye line. |
| 06 Clothing | Fit fabric to the body. Keep pockets inside the chest seams and turn their flaps with the torso. |
| 07 Accessories | Follow the skull with the hat band. Anchor each end of a cord. Keep it clear of the pockets. |
| 08 Eyes & Mouth | Match gaze and expression. Clip iris colors to the eyes. |
| 09 Cel Shadows | Shade the receiving surface. Separate occlusion under hair, chin, fingers and cuffs. |
| 10 Line Art | Vary stroke weight. Remove contours behind hands, fabric and other foreground shapes. |
| 11 Fine Details | Preserve readable lettering, trim order, fasteners, stitching and insignia. |
| 12 Highlights | Break broad highlights at material boundaries. |
| 13 Sparkles | Place small glints in the eyes and on polished metal. |

## Revise and deliver

- Change only the relevant paths and their dependent shadows, ink and glints. For a recolor, inspect the silhouette for missed skin. Compare the old and new composites outside the intended region. For clothing changes, verify seam, pocket, tie and cord clearances on the actual pose.
- Run `bun run build`. It requires 13 populated layers, reopens the PSD, checks the guide visibility and compares the visible composite with the PNG. Each successful run creates a fresh directory under `output/`.
- Inspect the full portrait, then zoom in on hands, eyes, garment edges and text. Review the offline HTML stage viewer in both composite and isolated modes. Its views are cumulative renders of the saved layers, not a recording of brush strokes.
- Deliver the requested PNG, editable raster PSD and HTML viewer. Keep the TypeScript source and local inputs available for revisions. Distinguish visual checks from automated checks.
