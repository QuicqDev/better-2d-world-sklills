---
name: game-camera-readability
description: Diagnose and fix lost player silhouettes, sprite sorting, blocked sightlines, roof cutaways and camera framing in 2D, isometric and 3D game levels. Use when a route or gameplay cue disappears in the player view.
---

# Game Camera Readability

Start from the moment the player loses information. Identify the actor, the intended action, the cue they need and the last place they can still act on it. Preserve the project's projection, controls and collision unless the brief calls for a change.

## Locate the failure

Record the camera setting that actually runs, the viewport and HUD margins, the actor's foot position, supporting floor, movement direction and camera follow state. Use the same conditions for comparisons. An overview helps locate geometry. Judge readability in the gameplay view.

| Symptom | Inspect first | Local correction |
| --- | --- | --- |
| A sign is visible too late to turn | Project the sign at the last safe turn point, including camera lag | Move it upstream or place a matching cue before the bend |
| A tall sprite jumps in front during idle | Compare its sort origin across animation frames | Pin sorting to a stable ground contact and keep frame padding out of the key |
| A roof hides an actor in an adjacent alley | Compare the roof footprint with the occupied room and floor | Gate the cutaway by room and layer, then mask the obstructing part |
| The leader is clear but the tail vanishes | Examine each follower's head and feet separately | Combine obstruction requests from all affected actors before restoring a part |
| A hazard disappears near a wall | Compare the floor warning with depth, particles and HUD enabled separately | Preserve the warning footprint and reduce the overlapping effect |

## Match the method to the renderer

- **Flat or isometric sprites.** Sort actors and props that share a walk layer by the projected depth of their contact point. Derive the near direction from the camera or tile transform. With a fixed diamond grid where increasing either tile coordinate moves south, the ground row is proportional to `i + j`. Break equal rows with a stable ID. Keep a jumping actor's sort anchor on its ground projection. Split long walls at corners and separate overhead foliage from the trunk if one order cannot describe the overlap.
- **Stacked 2D paths.** Give each walk surface an identity. Resolve the actor's layer through the traversal connection it used. Draw the lower actor behind the deck and the upper actor on it. Change groups at a landing where the joins meet. Keep the near rail independently sortable. A global screen-Y sort can invert two players at the same crossing.
- **3D or HD-2D.** Project the head, torso and feet into the actual camera. Clip sightline queries to the segment between each point and the camera, following the projection direction for orthographic views. Ignore the actor's own geometry. Check visible meshes or matching occlusion proxies, since collider bounds can include empty archways. Distinguish a target outside the image from one hidden inside it.

## Choose the smallest intervention

Fix the responsible pivot, prop or framing first. For architecture the player passes behind, split roof, rail, deck and supports into independent parts. Preserve the floor holding the actor. Fade only the parts blocking the requested view, or use a localized outline where the structure must stay legible. Keep sightline visuals independent of physics and enemy perception. Restore original materials when the last actor clears the obstruction. Delay restoration slightly if a pillar edge causes flicker, and reset immediately on teleport or room change.

## Worked diagnosis

In Highwater, the street, middle bridge and crown bridge share ground coordinates `(0, -5)` at heights −2, 5.2 and 12.4 m. On the street, inspect both overhead decks along the camera rays. At 5.2 m, preserve the middle deck and inspect the upper span and near rail. At 12.4 m, neither lower path should trigger a cutaway solely because its footprint overlaps. If an actor disappears only when descending, inspect the layer handoff and camera lag at the landing.

For a review, return the first failing position, facing, floor, occluding part, lost cue and proposed fix. For an implementation, apply the change in the existing scene and describe what remains unobserved. When captures are available, compare approach, overlap and exit in both directions at the requested aspect ratios.
