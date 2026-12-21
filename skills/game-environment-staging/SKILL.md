---
name: game-environment-staging
description: Stage landmarks, props, vegetation, surface wear and local activity along game routes. Use when a town, trail, dungeon or district feels empty, repetitive or hard to navigate and its established paths need to stay usable.
---

# Game Environment Staging

Find who uses the place, what moves through it, and what the player should recognize before reaching it. Read the route, terrain, actor dimensions, camera and existing art vocabulary. Preserve accepted footprints, exits and intentionally open ground. For a plan, describe placements in the project's units. For a scene edit, place the assets in the project's existing layers and keep their anchors editable.

## Work along the approach

1. **Map the protected space.** Mark the route swept by the moving body, turn space, interaction positions, arrival zones, combat warnings and camera sightlines. Include moving doors, NPC work cycles, carts and the last party member. Mark the floor at each crossing. A canopy may overhang a walk lane if its underside and camera projection both leave the route readable.
2. **Give the destination a silhouette.** Choose a feature recognizable in a small, untextured gameplay view. At the first fork, frame the feature or show an unmistakable trace of its activity. At the destination, make the usable entrance distinct. On the return, give the player a different cue visible from the opposite side.
3. **Place evidence of a process.** Follow material from arrival through use to storage or disposal. Group tools by reach and orientation. Put stock near access, empty containers near collection and debris where wind, slope or sweeping would move it. Leave working space beside doors, benches and hoists.
4. **Ground each group.** Anchor to the intended floor. Check broad bases at their corners, align small debris to the local slope and keep load-bearing posts upright. Put a level pad or stepped foundation under a rigid stall on a grade. In tilemaps, separate blocking footprints from canopy or roof overhang. Give projected shadows the same contact point as the object.
5. **Vary density by use.** Concentrate detail around work and waiting areas. Keep movement lanes and places for the eye to rest clear. Scatter secondary variation only inside suitable ground masks, with stable local seeds. Hand-place silhouettes near forks and landings so a regeneration cannot hide an exit.

## Worked placement

For a net market above a ferry, let the trade appear before the buildings. A high drying rack marks the destination. Damp rope loops hang on the quay side of the stairs. Worn tread centers and repaired outside corners trace the climb. At the upper landing, turn a mending bench toward daylight and leave the path to the auction hall open. On the way down, frame a ferry pennant between the rack posts.

For a straight 4 m lane centered on local `x = 0`, suppose the project requires a 2.4 m clear corridor including body clearance. Keep colliders outside `[-1.2, 1.2]`. A 0.6 m deep bin centered at `x = 1.6` occupies `[1.3, 1.9]` and fits. If its lid swings 0.4 m toward the lane, the open bin reaches `x = 0.9` and obstructs traffic. Rotate the hinge or move the bin into a recess. Recompute the footprint around bends and landings.

## Diagnose generic scenery

| Symptom | Change |
| --- | --- |
| A fork looks identical in both directions | Give each branch a distinct activity cue visible before the choice |
| Props look sprinkled across every surface | Gather related items at a source of use and clear the unused gaps |
| A hillside reads as stacked boxes | Expose drainage, retaining supports and worn access where levels meet |
| A district change happens at a hard seam | Carry a material, supply trail or sound across the approach and change its intensity near the source |
| A lively street becomes hard to cross | Move waiting and work positions into pockets and preserve an uninterrupted through lane |

Hand off each important placement with its floor, anchor, footprint, facing, purpose and nearest protected space. Distinguish static dressing from moving actors or interactable objects. For a visual review, identify the first place the intended destination becomes recognizable going each way and flag any view that is still inferred.
