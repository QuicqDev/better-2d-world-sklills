# Build a playable blockout

Use Node.js 18+ from the installed Skill folder. Three.js is bundled. Each output directory must be new or empty. Copy [simple Cairnfall](../examples/cairnfall/plan.json) or [complex Highwater](../examples/highwater/plan.json) to start your own project.

```sh
node scripts/check-world.mjs examples/cairnfall/plan.json
node scripts/blockout.mjs examples/cairnfall/plan.json ../../builds/simple
node scripts/blockout.mjs examples/highwater/plan.json ../../builds/complex
```

For numeric v1 input, both tools read routes.json beside world.json. An explicit path can be added as the last argument. Without routes only the standing points are checked.

- Open index.html offline. Use WASD or arrows, Shift to run, Space for overview, drag to rotate, wheel to zoom, R to reset. The on-screen joystick works on touchscreens.
- Import project.godot in Godot 4.8 Forward+. Use B for overview, N for the next spot, R to reset, H for the HUD, 1–7 for [lighting](lighting.md), F for depth of field.
- Import blockout.glb for the meshes and materials. Movement, lighting and camera logic live in the preview scripts. Edit the source data and regenerate in a fresh folder.

For editable heights, use an [elevation plan](elevation.md) as the input to either command. Plans contain their own routes and compile to this same numeric format.

## Format v1

Use metres. X points right, Z points south and Y points up. Point arrays use **[x,z,y]**. See the [world schema](../schemas/world.schema.json) and [route schema](../schemas/routes.schema.json).

| Field | Meaning |
| --- | --- |
| version, name | 1 and the map name |
| player | Optional height, radius and step. Defaults are 1.8, 0.32 and 0.35 m. |
| floors | Named rectangles with x < X, z < Z and elevation y. For slopes set axis to x or z and end to the height at the larger coordinate. Types include land, deck, bridge, ramp and stairs. |
| water | Optional non-walkable water height below the lowest floor. |
| solids | Rectangles from y to absolute top. Use box, house, tower or tree. |
| lights | Optional lamp centers with x, z and y. The posts block movement. |
| spots | At least one [name,x,z,y]. The first is the spawn. Give stacked paths separate heights. |
| routes.json | Each polyline has at least two points. Only its last point may have a fourth value of false, indicating that the last segment must be blocked. |

Sloping stairs render as steps with smooth movement. Ramps render with a continuous surface. Freestanding land, ramps and stairs extend down to a common base. Use explicit `thickness` for a suspended slab. Make sure the space below is a real walkable floor if you want an underpass.

Preserve both approved numeric files for [model checks](guide.md). Sampling covers the supplied paths and spots. Test nearby edges in play as well.

## Translate a design into walk data

Use floor names for the surfaces a character can stand on. A roof, sign or visual tile only needs a floor if it is meant to carry the player. For a winding road, split the path at changes of direction and give each bend a supported landing. Drawing a diagonal route through a pair of rectangles can cut across a missing corner.

When adapting a tile map, record the ground origin and metres per tile. Convert each footprint from its outer bounds. A three-tile strip starting at column 4 with 0.5 m tiles and zero origin spans x = 2 to X = 3.5. The first tile center is at 2.25 m. Using centers for both boundaries would shrink the strip by one tile.
