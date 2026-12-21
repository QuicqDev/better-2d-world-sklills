---
name: hd2d-world-builder
description: Design, build, or repair original HD-2D game maps with walkable elevations, slopes, stairs, layered bridges, and grounded props. Use for editable map plans, offline 3D blockouts, GLB export, Godot previews and checks on authored routes.
---

# HD-2D World Builder

Start at the requested stage. Read the project's current map, movement settings, camera, and any accepted layouts first. Keep approved landmarks and exits fixed unless the brief changes them. Use only the references needed for the task. If the user asks for prompts or a plan, stop at that deliverable. For a build, create editable files in the target project and run the relevant checks.

## Choose the scope

For a map build, keep a single editable source of truth for named floors, heights and paths. For a narrow issue, work directly on the affected layer. If installed, these specialist skills can help with decisions the blockout cannot make on its own.

| Decision | Optional skill |
| --- | --- |
| Who can reach which room before a gate opens? | `$game-level-topology` |
| Where should the land rise, flatten or meet water? | `$game-terrain-design` |
| Will an actor, party or vehicle fit the maneuver? | `$game-traversal-clearance` |
| Which tile, layer or world position does a point represent? | `$game-spatial-coordinates` |
| What hides the player or a critical cue? | `$game-camera-readability` |
| Can the player respond to a threat in time? | `$game-encounter-layout` |
| What belongs along this route and what stays clear? | `$game-environment-staging` |
| Where and how does the party arrive in another scene? | `$game-world-seams` |

Use only the guidance needed for the brief. Preserve layer IDs when passing work between stages. The preview models walking on rectangular surfaces. Keep game-specific locks, jumps, attacks, streaming and NPC logic in the target project.

## Design the climb

- Trace a journey before drawing roofs. Name the destination the player can see, the obstacle, a way up, and what the new height reveals. Give the return trip its own view. A flat clearing can stay flat.
- For concepts, use [site design](references/concepts.md) and [stage prompts](references/prompts.md). Compare different paths and sightlines with the same camera. For a sketch, recover the ground plane from bases, doorways and retaining walls using [layout](references/layout.md). Mark hidden connections as inferred.
- For a multilevel build or height edit, read [elevation](references/elevation.md). Use a named-level plan when several objects must move together. For existing numeric maps, preserve the [world and route format](references/blockout.md). Use the project's actor dimensions. Points are **[x, z, y]** in metres, height last.
- Use separate surfaces above and below a crossing. Connect elevations at shared edges. Keep landings clear of props, account for slab thickness, and size each run for the actual character. When a climb fails, fix the geometry before changing movement limits.

## Build and verify

Run Node.js 18+ from this skill's directory. For an existing world, work from its own files. For a new world, choose the closest route structure and adapt a copy in the target project.

- **Simple · [Cairnfall](examples/cairnfall/plan.json)** teaches a visible destination, one bridge, three elevations, a stair approach and an alternate descent.
- **Complex · [Highwater](examples/highwater/plan.json)** teaches district loops, switchbacks, separate approaches to stacked bridges and a summit route. Read [multi-district planning](references/districts.md) before scaling up.

Treat the sizes as examples. Keep the user's scope and topology. Substitute absolute project paths in these example commands. Use a fresh output directory.

```sh
node scripts/check-world.mjs examples/cairnfall/plan.json
node scripts/blockout.mjs examples/cairnfall/plan.json ../../builds/cairnfall
```

Review `untestedFloors` for missing destinations. Check continuous outbound and return routes, two elevations at the same crossing, and a deliberately blocked edge or wall. A warp checks one position. A route tests continuity. For failed segments, report the floor, coordinate and intended height, correct the source and rebuild. Inspect the offline HTML or Godot preview from the gameplay camera at both ends of each climb. Look for floating feet, blind turns, roofs that hide the party and unsupported edges.

## Continue into art or integration

- Save accepted numeric world and route files before [modeling](references/modeling.md). Compare silhouettes and entrances in clay. Keep editable sources. Check [support and clearance](references/clearance.md) on the actual replacement meshes as well as the walk data.
- Use [pixel art](references/pixel-art.md) and [materials](references/materials.md) for texel scale, repeating surfaces, whole façades and transparent props. Review [lighting](references/lighting.md) and [party movement](references/exploration.md) at gameplay distance. Compare matching camera views using [visual review](references/review.md).
- See the [workflow](references/guide.md) for GLB checks and delivery. State what was generated, which paths and engines you exercised, and what remains unverified. Keep blockout geometry, detailed art and in-engine playtest results distinct.
