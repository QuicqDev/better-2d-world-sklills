# Better 2D World Skills

Ten English skills for agents working on 2D, isometric and HD-2D game worlds. Each folder works independently. The HD-2D builder includes a runnable map generator. The nine specialist skills provide design procedures, calculations, modeling prompts and worked examples for your own game.

## Choose a skill

| What needs to change? | Skill | Useful output |
| --- | --- | --- |
| Build a walkable map from a brief or sketch | [HD-2D World Builder](skills/hd2d-world-builder/SKILL.md) | Editable plan, offline viewer, GLB and Godot preview |
| A locked district can be bypassed or traps the player | [Level Topology](skills/game-level-topology/SKILL.md) | Directed routes, gate conditions and recovery paths |
| A hill looks like stacked slabs | [Terrain Design](skills/game-terrain-design/SKILL.md) | Terrain section, graded approach and terrace foundations |
| The party catches on a turn or misses a landing | [Traversal Clearance](skills/game-traversal-clearance/SKILL.md) | Required space, movement limits and a local repair |
| The cursor picks the street below a bridge | [Spatial Coordinates](skills/game-spatial-coordinates/SKILL.md) | Coordinate conversions, layer selection and a worked point |
| A roof hides a turn or sprites sort incorrectly | [Camera Readability](skills/game-camera-readability/SKILL.md) | Occluder diagnosis and camera or sorting changes |
| Players cannot reach cover before an attack lands | [Encounter Layout](skills/game-encounter-layout/SKILL.md) | Sightlines, threat timing and escape space |
| A path feels empty or every district looks alike | [Environment Staging](skills/game-environment-staging/SKILL.md) | Landmarks, activity, wear and clear approach lanes |
| Buildings look flat, props float or distant models pop in | [Game Model Detail](skills/game-model-detail/SKILL.md) | [14 modeling prompts](skills/game-model-detail/README.md) and in-game comparison checks |
| A region transition flips the player or breaks the party | [World Seams](skills/game-world-seams/SKILL.md) | Paired entrances, elevation, facing and arrival logic |

## Use with an agent

Copy the desired folders from [skills](skills) into your agent's skills directory. For project-local Codex use, place them directly under `.agents/skills/` in the target repository. Keep each folder intact. Alternatively, point an agent at the relevant `SKILL.md`. Only the builder's generator and walker need Node.js 18+. They run offline without a package install.

> Use $game-level-topology to plan a route from the quay to the archive. The player should see the archive early, find a key uphill and open a short way back. Give me the route and gate states only.

> Use $game-camera-readability to find why the party disappears under the archive bridge. Preserve the camera angle and both walking surfaces. Identify the smallest piece we can fade.

## Combine skills on one map

Give the next skill the same floor names, units, actor dimensions, camera and fixed landmarks. For a steep district, start with terrain, use traversal clearance to size the bends, then use the builder to create the chosen layout. For a single camera bug start directly with the camera skill.

> Use $hd2d-world-builder to lay out an original hillside market. Let the player see the watchtower from the quay, pass beneath a bridge, climb to the market, then cross the same bridge. Keep the quay fixed when adjusting the market height. Verify the return journey and a blocked ledge. Deliver an editable plan and report the tightest headroom.

## How height edits work

In an [elevation plan](skills/hd2d-world-builder/references/elevation.md), each floor refers to a named elevation. Buildings, lights, spawn points and route checkpoints refer to their supporting floor. Change one elevation and rebuild to resolve all those heights together. The agent gets the signed rise, grade, and minimum headroom at overlapping floors. Stairs have visible treads over a smooth movement surface. The offline viewer’s **Heights** button colors the terrain by elevation.

## Two example maps

| [Simple · Cairnfall](skills/hd2d-world-builder/examples/cairnfall/plan.json) | [Complex · Highwater](skills/hd2d-world-builder/examples/highwater/plan.json) |
| --- | --- |
| ![Cairnfall with a bridge and lookout](docs/images/cairnfall.png) | ![Highwater with district loops and stacked bridges](docs/images/highwater.png) |
| Three elevations, nine floors and one overpass | Six elevations, 44 floors, 18 climbs and four bridges |
| Learn how to raise a terrace and its buildings. | Plan [district routes](skills/hd2d-world-builder/references/districts.md) and test three paths at the same coordinates. |

See the [visual walkthrough](docs/images/README.md) to locate the stacked routes and interpret the height colors.

## Verify the HD-2D builder

Read [what each check covers](tests/README.md). Run from the repository root. Use a fresh output folder for each build.

```sh
node tests/smoke.mjs
node tests/elevation.mjs
node skills/hd2d-world-builder/scripts/check-world.mjs skills/hd2d-world-builder/examples/cairnfall/plan.json
node skills/hd2d-world-builder/scripts/blockout.mjs skills/hd2d-world-builder/examples/cairnfall/plan.json builds/simple
node skills/hd2d-world-builder/scripts/blockout.mjs skills/hd2d-world-builder/examples/highwater/plan.json builds/complex
```

Open the generated `index.html` offline. **Tour** follows a test route. Use WASD, Shift to run, Space to switch views and R to reset. Sampling proves only the supplied paths under the preview’s movement rules. Check final art, collision, camera and party movement in the target engine.

### Optional Godot route replay

With Godot 4 on PATH, import a generated project and replay its routes using the preview controller. Run from the repository root in PowerShell. Repeat with the complex build.

```powershell
godot --headless --audio-driver Dummy --path builds/simple --import
godot --headless --audio-driver Dummy --path builds/simple --script "$PWD/tests/replay.gd"
```

## Further reading

[Game Model Detail](skills/game-model-detail/README.md) translates [starwakelabs-sketch/game-model-detail](https://github.com/starwakelabs-sketch/game-model-detail/tree/bb7b777a93132b1c386cbc18ee8e62c457323e15) into English. The upstream snapshot declares no license. Confirm redistribution rights for this skill separately before publishing.

Use the [workflow](skills/hd2d-world-builder/references/guide.md) to find instructions for concept sketches, layout, modeling, materials, pixel art, party movement and review. The [lighting guide](skills/hd2d-world-builder/references/lighting.md) describes the seven Godot presets shown in the [upstream lighting captures](docs/images/light).

The HD-2D builder is adapted from [Return7-T/hd2d-world-builder](https://github.com/Return7-T/hd2d-world-builder/tree/861b79c2649e12362abb7e3a0fda384776d53ff2). This edition puts the English workflow inside the installable skill, translates the viewer, and adds named elevations, terrain support, stair geometry, elevation checks and regression tests. See the [MIT license](LICENSE) and the bundled [Three.js license](skills/hd2d-world-builder/templates/web/vendor/THREE-LICENSE.txt).
