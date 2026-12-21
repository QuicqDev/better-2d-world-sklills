---
name: game-world-seams
description: Design transitions between game maps, rooms, streaming chunks and connected regions. Use for mismatched entrances, visible seams, spawn facing, follower transfer, return trips and boundary loading.
---

# Game World Seams

Identify how the crossing works. A continuous road needs a shared physical edge. A door between separately loaded rooms needs a paired arrival transform. A teleport can deliberately break continuity. Keep these behaviors explicit.

## Describe both sides together

Record the source exit and receiving entrance IDs, coordinate spaces, floor or layer, center of the opening, outward normal, usable width, surface height, approach grade and arrival facing. Record whether the return is available and which game state controls it. For a two-way link, describe the reverse arrival separately.

For a seamless edge, compare samples at both usable ends and the center in one world space. Check height, slope, collision, navigation connections and visual materials independently. If two terrain chunks generate their own borders, share the boundary samples or derive them from the same world coordinates. Compute normals from neighboring samples and use a consistent texture origin. A skirt can hide a crack while collision still fails.

## Transfer a moving actor

1. Project the actor's position onto the opening's lateral axis. Define positive lateral directions by the same physical landmark on both sides, such as the river bank. Two outward-facing frames can mirror left and right.
2. For unequal openings, reserve the actor radius and clearance on each side. Preserve the fraction of usable half-width where appropriate. If either opening cannot fit the actor, change the geometry or use an explicit alternate transition.
3. Place the actor on the named receiving surface. Advance inward enough to clear the trigger and collision boundary. Map velocity and facing through the intended rotation. A door may reset speed, while a continuous road preserves it.
4. Keep the previous region available until the destination's collision and navigation are ready. On failure, retain a reachable source-side position. Require exit from the paired trigger before it can send the actor back.
5. Keep a continuous follower trail across a loaded road. For a room change rebuild the formation behind the leader on reachable ground. Preserve persistent IDs for opened doors, collected objects and shortcuts.

### Worked crossing

A road narrows from 6 m to 4 m. With radius 0.4 m and an extra 0.1 m per side, usable half-widths are 2.5 m and 1.5 m. An actor 1.25 m toward the river arrives 0.75 m toward the river. If the receiving gate faces west, its inward direction is east. Check that the target is clear of the gate swing and lies on the road level even if a tunnel passes below.

## Make the approach readable

Carry a feature of the destination across the boundary. A mill approach can introduce wheel ruts, a diverted stream, then the wheel itself. Give the reverse approach its own distant cue. Keep clues outside trigger space and leave a clear decision point before a one-way drop.

Hand off a paired entrance table and identify any discontinuity in width, height, facing, visibility, loading or saved state. Distinguish an authored transition from behavior actually observed in the engine. For a static blockout, leave streaming and trigger logic in the engine plan.
