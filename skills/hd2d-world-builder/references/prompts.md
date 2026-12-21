# Six build prompts and spatial repairs

Start at the stage you need. Replace the brackets and attach the latest approved files. Tell the assistant which parts are fixed and which image tools and budget it may use.

## 1. Compare routes

> Design a [place] where the player travels from [entrance] to [destination] and experiences [idea]. Keep [landmarks] fixed. If my route preference is unclear, ask once whether I want a direct path or more exploration. Show two or three layouts in the same style and camera view. Draw the routes, mark the first landmark players see and explain how the return trip differs. Wait for me to choose.

## 2. Turn the concept into a plan

> Keep [chosen plan]. Reuse existing art where possible. Draw each level from above, mark inferred areas and use door height to set scale. Write world.json and routes.json in metres. Record the footprints, connectors and heights at crossings. Test the trip out and back plus a path that should hit a real barrier.

For a height edit, try this prompt.

> Raise the upper market 0.5 m in the [named plan](elevation.md). Keep the quay fixed. Rebuild, compare underpass headroom and stair grades, then walk from the quay to the market and back. Tell me if a route only works by changing the player dimensions.

See [concept prompts](concepts.md) and the [map format](blockout.md).

## 3. Walk the blockout

> Run check-world.mjs, then blockout.mjs in a new folder. Deliver offline HTML, a GLB and a Godot project. Show the overview and player camera. Identify any failed segment by position and floor, fix it and walk it again. Pause for my approval.

## 4. Build editable models

> Preserve the approved routes. Start with [representative area], then finish [full scope]. With textures off, inspect silhouettes, entrances, supporting structures and the reverse view. Share components where useful. Check clearance, retain editable sources and list unfinished areas.

## 5. Paint the surfaces

> Match [reference] and the character’s pixel scale. Separate repeating materials, whole doors and windows, and transparent props. Set UVs to real dimensions. Check seams, identical wear marks, window light and shimmer in motion. Rework only affected pieces.

See [modeling](modeling.md) and [pixel art](pixel-art.md).

## 6. Review in play

> Keep the gameplay camera fixed. Compare neutral lighting, the intended lighting and depth of field separately. Follow the party out and back. If the scene looks too smooth or repetitive, isolate the first stage where that happens. Fix it, recapture and deliver the source files, runnable build, test results and remaining gaps.

See [lighting](lighting.md) and [visual review](review.md).

## Spatial repair prompts

Choose the one that matches the symptom. Replace the names and measurements with the project's own values.

> At [junction], preserve the entrance, the tower and the camera. Explain where the route first becomes ambiguous from each direction. Propose one change to the silhouette or approach before adding signs.

> Move [upper district] by [height]. Keep [lower street] fixed. List the affected landings, roofs and attached props. Show which underpass loses the most headroom and give the revised run of each approach.

> A follower drops onto [lower road] while the leader crosses [bridge]. Trace floor selection and path history around the turn. Separate a world-position error from a sprite sorting error.

> The player can see [exit] before obtaining [key]. Trace the shortest legal route, a plausible bypass and the return after opening the shortcut. Include the state after a checkpoint reload.
