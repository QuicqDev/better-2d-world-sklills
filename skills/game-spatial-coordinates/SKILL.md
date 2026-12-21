---
name: game-spatial-coordinates
description: Convert tile, isometric, world, local and screen positions in games. Use for misplaced spawns, offset props, click picking, sprite anchors, or mismatches between imported geometry and walk data.
---

# Game Spatial Coordinates

Start with one reproducible mismatch. Identify the source and destination spaces, then find the first conversion where the expected location diverges. Preserve the engine's native transforms and the project's origin.

## Record the coordinate conventions

Write down units, axis directions, tile size, origin, anchor and parent for each space involved. Distinguish a cell index from a continuous position, a sprite's foot from its image center, and a building pivot from its foundation.

- For an orthogonal grid with cell size `s`, use `floor((position − origin) / s)` per axis after undoing the grid transform. Truncating toward zero gives the wrong cell just west of the origin. For a cell's center add half a cell after scaling its index.
- For a nested object, transform a point from source local space to world and then through the inverse destination transform. Directions use only the linear part. Apply camera zoom, display scaling and viewport offsets exactly once.
- The HD-2D builder serializes points in metres as `[x,z,y]`, height last. A point `[3,-5,2]` becomes `(3,2,-5)` in its Y-up runtime or `(3,5,2)` in its Blender convention. Check importer settings before adding another axis conversion.

## Invert a diamond grid

For a fixed orthographic diamond map, let `W,H` be the diamond width and height in pixels. Let `O` be the projected center of cell (0,0) at height zero. One height unit moves a point up by `P` pixels. Undo the viewport and camera first. For continuous grid coordinates `i,j` at elevation `h` use

```text
u = Ox + (i - j) W/2
v = Oy + (i + j) H/2 - h P

a = (u - Ox) / W
b = (v - Oy + h P) / H
i = b + a
j = b - a
```

With 64 × 32 diamonds, `P=16` and zero origin, (4,2) at height 2 projects to (64,64). Assuming height zero returns (3,1). Both are valid candidates. For center-indexed cells use `floor(i + 0.5)` and the same for j, with a consistent tie rule. Respect partial tiles and holes.

For stacked floors, invert each plausible layer and reject candidates outside the footprint. In a perspective scene use the engine's camera ray against actual selectable surfaces. Separate the visible hit from the reachable navigation target. Decide whether an inaccessible deck should reject the click or offer an alternate route. Never silently redirect to the same X/Z below it.

## Localize the repair

Trace the origin, one point along each positive axis, one negative cell, and two points sharing a footprint at different heights. A fixed offset suggests an anchor or origin mismatch. Error growing with distance suggests scale. Mirroring suggests axis order or sign. A shift only while panning suggests a duplicated camera transform.

Return the conversion at the responsible boundary, the before and after coordinates of the failing point and any unresolved ambiguity. For a planning request give the formulas and a worked point. For implementation, keep conversions centralized so rendering, navigation and input agree.
