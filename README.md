# Layered Portrait

A Codex skill for drawing cel-shaded portraits in 13 editable layers. It includes a blank TypeScript canvas project.

<p align="center">
  <a href="examples/salute.png"><img src="examples/salute.png" height="480" alt="A red-eyed character salutes with a slight smile. The white bird and globe on his blue shoulder patch also appear in silver on the cap he carries."></a>
</p>

**Salute** shows how the 13 layers work for a full-body pose. Select the image to see it at full resolution.

The artist or agent draws the contours, colors and shadows in `art.ts`. The Bun scripts create previews, export a layered Photoshop file and verify that its visible layers reproduce the PNG. The workflow runs locally without an image generation API key.

## Install the skill

With Git and [Bun](https://bun.sh/) available, clone the repository into a new skill directory.

```sh
git clone https://github.com/prasiddhnaik/layered-portrait.git "${CODEX_HOME:-$HOME/.codex}/skills/layered-portrait"
```

Start a fresh Codex session, attach your pose and clothing references, and try this prompt.

> Use $layered-portrait to draw this character. Keep the pose and expression from the first image and use the clothing from the second. Show the rough sketch and outfit previews, then export the PSD, PNG and stage viewer.

## Draw a portrait

Create a new project in a workspace of your choice. The starter refuses to overwrite an existing directory.

```sh
bun "${CODEX_HOME:-$HOME/.codex}/skills/layered-portrait/scripts/start.ts" portrait
cd portrait
bun install --frozen-lockfile
bun run preview
```

The first preview shows a blank canvas. Draw the portrait in `art.ts` using the [drawing guide](SKILL.md).

- Use `bun run grid /path/to/pose.png 490 10` for a labeled coordinate grid over a copy of your reference.
- Use `bun run preview 6` to check the clothing, or `bun run preview` for the current composite.
- Use `bun run build` once all 13 layers contain artwork. Each successful build writes a new output directory.

Open the exported HTML file to step through the drawing or select **Isolate layer** to inspect a single layer. Construction and Rough Sketch stay editable in the PSD and are hidden in the final image.
