# Better 2D World Skills

[**HD-2D World Builder**](skills/hd2d-world-builder/SKILL.md) is an English skill for coding agents that design or revise walkable, multilevel game maps. Give the agent a brief, sketch, existing map or problem crossing. It can plan the route, change the elevation of a whole district, check headroom and movement, and export an offline preview, GLB and Godot project.

## Use it with an agent

Copy the whole [hd2d-world-builder](skills/hd2d-world-builder) folder into your agent’s skills directory. For a project-local Codex installation, use `.agents/skills/hd2d-world-builder/` in the target repository. For direct use, point the agent at [SKILL.md](skills/hd2d-world-builder/SKILL.md). All required scripts, references, templates and examples travel with that folder. The generator and walker need Node.js 18+ and no package install.

> Use $hd2d-world-builder to lay out an original hillside market. Let the player see the watchtower from the quay, pass beneath a bridge, climb to the market, then cross the same bridge. Keep the quay fixed when adjusting the market height. Verify the return journey and a blocked ledge. Deliver an editable plan and report the tightest headroom.

## How height edits work

In an [elevation plan](skills/hd2d-world-builder/references/elevation.md), each floor refers to a named elevation. Buildings, lights, spawn points and route checkpoints refer to their supporting floor. Change one elevation and rebuild to resolve all those heights together. The agent gets the signed rise, grade, and minimum headroom at overlapping floors. Stairs have visible treads over a smooth movement surface. The offline viewer’s **Heights** button colors the terrain by elevation.

## Two example maps

| [Simple · Cairnfall](skills/hd2d-world-builder/examples/cairnfall/plan.json) | [Complex · Highwater](skills/hd2d-world-builder/examples/highwater/plan.json) |
| --- | --- |
| ![Cairnfall with a bridge and lookout](docs/images/cairnfall.png) | ![Highwater with district loops and stacked bridges](docs/images/highwater.png) |
| Three elevations, nine floors and one overpass | Six elevations, 44 floors, 18 climbs and four bridges |
| Learn how to raise a terrace and its buildings. | Plan [district routes](skills/hd2d-world-builder/references/districts.md) and test three paths at the same coordinates. |

## Verify the skill

Run from the repository root. Use a fresh output folder for each build.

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

Use the [workflow](skills/hd2d-world-builder/references/guide.md) to find instructions for concept sketches, layout, modeling, materials, pixel art, party movement and review. The [lighting guide](skills/hd2d-world-builder/references/lighting.md) describes the seven Godot presets shown in the [upstream lighting captures](docs/images/light).

Adapted from [Return7-T/hd2d-world-builder](https://github.com/Return7-T/hd2d-world-builder/tree/861b79c2649e12362abb7e3a0fda384776d53ff2). This edition puts the English workflow inside the installable skill, translates the viewer, and adds named elevations, terrain support, stair geometry, elevation checks and regression tests. See the [MIT license](LICENSE) and the bundled [Three.js license](skills/hd2d-world-builder/templates/web/vendor/THREE-LICENSE.txt).
