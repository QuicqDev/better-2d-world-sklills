# Game Model Detail

Asked for a more convincing house and got a sharper wall texture? Pick a prompt by the problem you can see. A screenshot is enough for diagnosis. Editing requires source files and a modeling tool that can open them.

## Start with a fruit basket

Up close, an apple basket in a medieval market looked like a stack of rubber hoses. The useful question was simple. Does each strip pass in front of the next upright or behind it?

```text
Duplicate the basket and keep its placement and outline. If the wall uses thick tubes, replace them on the copy.
Set an even number of upright stakes. Weave a flat strip over the first stake, under the second and over the third. Reverse the sequence on the next row. Check for loose ends and intersections where the loop closes.
Twist two strands around the rim and lash both ends of the handle to the frame.
Keep the original materials, lights and camera. Show matching before and after views, then move half a step along the rim so I can see the strips occlude each other as the viewpoint changes.
```

The close-up sample used 32 stakes. For other objects, trace how the parts connect before deciding which details deserve geometry.

## Choose a prompt

| What you see | Prompts |
| --- | --- |
| Identical shops, flat windows or thin roofs | [01–03 Silhouettes, openings and eaves](references/streets.md) |
| A hollow gate or flat paving | [04–05 Arch masonry, paving and ruts](references/streets.md#prompt-04) |
| Tubular baskets, floating wheels or stiff rope | [06–08 Weaving, wheel contact and coils](references/props.md) |
| Rigid awnings or rows of identical fruit | [09–10 Fabric tension and stacking](references/props.md#prompt-09) |
| Plastic surfaces or roads that look varnished | [11–12 Edges, normals and wetness](references/review.md) |
| Distant buildings pop in or changes are hard to judge | [13–14 Detail transitions and matched views](references/review.md#prompt-13) |

## Use with Codex

Copy this entire folder to `.agents/skills/game-model-detail/` in your project, or paste an individual prompt directly. Open the project and try this request.

> Use $game-model-detail to review this street from walking height. Identify the least convincing detail and explain why. Preserve the original and edit one sample. Compare it under the same light and camera, approach it to inspect clipping and ground contact, and list anything you could not test.

## Review the result

- With textures off, can you still see recessed openings and the thickness of the eaves?
- Up close, can you trace the load to a support, a rope to its tie or a hinge to its fasteners?
- Is the original flaw gone under identical viewing conditions? If the engine or lighting changed too, label the comparison accordingly.

This [skill](SKILL.md) provides modeling instructions and checks. It includes no game project, models or mesh subdivision plugin. Results depend on source assets, tool access and hardware.

## Source

English translation of [starwakelabs-sketch/game-model-detail](https://github.com/starwakelabs-sketch/game-model-detail/tree/bb7b777a93132b1c386cbc18ee8e62c457323e15). The upstream snapshot includes no license file or explicit redistribution terms. Confirm permission before redistributing this translation.
