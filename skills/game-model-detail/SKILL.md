---
name: game-model-detail
description: "Refine 3D game buildings, streets and props in Blender, Unreal Engine, Three.js or procedural mesh projects. Use for repetitive buildings, plastic surfaces, floating or intersecting objects, missing close-up detail, distant pop-in, screenshot diagnosis, modeling prompts and before-and-after comparisons."
---

# Game Model Detail

Determine whether the user wants a ready-to-paste prompt, a screenshot diagnosis or edits to a project. For a prompt, fill in the object, scale, change and inspection angle. For a screenshot, separate visible symptoms from possible causes. Leave polygon counts, gaps and material settings unknown until measured.

## Choose by symptom

Start with the flaw that stands out most from the player's camera. Read the relevant file and adapt one or two prompts.

- [Buildings and streets](references/streets.md) covers 01 shop silhouettes, 02 recessed windows, 03 tiles and eaves, 04 masonry arches and 05 paving and wheel ruts.
- [Close-up props](references/props.md) covers 06 woven baskets, 07 cart wheels and ground contact, 08 barrels and rope, 09 awnings and 10 produce displays.
- [Materials and in-game review](references/review.md) covers 11 bevels and seams, 12 wet surfaces, 13 level of detail and 14 controlled comparisons.

## When editing a project

1. Check units, axes, character height and asset origin. Locate the generator, source mesh or instance data that survives re-export. Save the original and a baseline you can restore.
2. Capture the usual gameplay view and an oblique close-up that exposes the flaw. Check silhouette, construction, thickness and contact. Try a gray material under the same lights. For a flat-looking window, look along the wall to see if an opening exists.
3. Make one testable change within scope. Use geometry where it changes outlines, occlusion or contact. Use textures for fine marks at gameplay distance. Keep the existing engine, workflow and performance targets.
4. Re-export from source and inspect in the target runtime at the same camera position, field of view and aspect ratio. Approach, sidestep and turn around. Diagnose any remaining fault before revising. If tools are missing, give reproducible steps and identify the checks you could not run.
5. Report what changed, where to look, the cost and remaining issues. Label captures with their source and changed conditions. Identify offscreen measurements as such.

## Starter prompt

```text
Pick the first detail in my scene that would look wrong to a player.
In one sentence, locate it and tell me which angle will reveal the cause.
Keep the old version. Change one example at the current scale and in the same style.
Move close and sideways to check silhouette, thickness, supports and contact shadows.
Apply the fix to similar objects only if the sample works. Show matching before and
after views, list the edits and flag any checks that failed or remain open.
If you only have an image, give editing instructions and a checklist for the model.
```

See the [English guide and source attribution](README.md).
