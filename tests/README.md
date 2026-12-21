# What the spatial checks cover

Run commands from the repository root. These checks exercise the HD-2D builder. The other skills are instructions an agent applies to a specific project.

| Question | Where to look | Limits |
| --- | --- | --- |
| Can an installed copy generate both examples? | `node tests/smoke.mjs path/to/hd2d-world-builder` | Checks files, layout preservation, geometry and selected material errors. Does not render a frame. |
| Do heights, anchors, routes and visible stairs agree? | `node tests/elevation.mjs` | Exercises the supplied examples and deliberate failures. Coverage is per floor, not every point or direction. |
| Does the preview controller reach the route points? | [Godot replay instructions](../README.md#optional-godot-route-replay) | Replays movement in the generated preview. A project's own physics, follower logic and triggers can differ. |

## When a map fails

1. Find the failing route and point in the compiled numeric files. Points are `[x,z,y]` in metres. For automatically appended returns, follow the original path backwards.
2. Compare the reported floor and expected height at the last valid position. A wrong layer suggests a mismatched approach or a height reference. An early stop often comes from a corner, pole, wall, footprint edge or low ceiling.
3. Fix the source plan. Keep the accepted snapshot, build to a fresh folder and compare the affected route in each direction. A negative path can stop at the wrong obstruction. Put a positive checkpoint just before the intended barrier.
4. For a problem that occurs only in play, record the actor dimensions, camera, floor, facing and game state. A screenshot of a bridge and a successful path beneath it answer different questions.

## Review an agent's spatial design

Ask the agent to explain one concrete decision. For a locked shortcut, trace the route before and after the key. For an occluded landing, identify the blocking mesh and player position. For a region seam, compare arrival position, facing and floor in both directions. Keep any unobserved behavior labeled as a prediction.
