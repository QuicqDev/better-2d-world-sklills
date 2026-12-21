---
name: game-encounter-layout
description: Design or revise combat arenas, ambushes and stealth spaces in game levels. Use for enemy sightlines, patrol timing, cover, readable attack warnings, escape routes and safe movement between hazards.
---

# Encounter layout

Identify the intended player decision first. A crossing under fire, a stealth bypass and a fight for high ground need different sightlines. Read the project's actor footprints, movement, targeting, damage timing and gameplay camera. Preserve established combat tuning when adjusting space. Label estimates when values are missing.

## Place the encounter in space and time

1. Trace each approach from the last safe pause to first warning, commitment, contact, recovery and exit. Include the reverse entrance if players can backtrack. Keep a place to read the situation before a forced drop or camera transition.
2. Mark enemy eye, weapon and player target heights above their actual floors. Draw separate lines for detection, projectile travel and the player's view. A low wall may interrupt a shot while leaving the head visible. A roof faded by the camera can still block projectiles.
3. Place cover for a named threat and direction. Check the approach, the protected position and the first step out. Use projectile radius or the game's collision shape when checking narrow gaps. For arcing attacks, follow the trajectory. For melee, include the attacker's advance and sweep.
4. Lay out the threat at warning, impact and recovery. Expand the damaging footprint by the player's collision radius when the game uses body overlap. Inset safe floor edges by the same radius. Use the game's actual hit rule for center-only checks. Keep the safe region connected to the player during the available time.
5. Trace a retreat or reposition route while enemies occupy their expected positions. Budget space for turning, followers, knockback and doors that close. If the fight seals the entrance, show the boundary before commitment and preserve room to recover inside.

## Worked example · firing lane at a bridge exit

Assume a flat yard at elevation 2.4 m, with ground coordinates **[x, z]** in metres. The player enters from [4, 0]. A sentry at [11, 0] warns before firing down a strip centered on z = 0. A side lane opens toward positive z.

- At [6, 0], an attack half-width of 0.9 m and player radius of 0.3 m require the player's center to move more than 1.2 m sideways. A target of [6, 1.4] leaves 0.2 m of extra clearance.
- With a 0.9 s warning, 0.25 s reaction allowance and 0.1 s movement delay, 0.55 s remains. At a constant 4 m/s the upper bound is 2.2 m. Acceleration, turns, crowds and obstacles can shorten that distance.
- If the warning starts on the narrow bridge between parapets, the player may have to move forward before moving sideways. Measure that actual path. If it exceeds the movement budget, shift the trigger into the yard or open a refuge before the bottleneck.
- For a full-height screen between [7, 1] and [8, 2], trace from the sentry to [6, 1.4]. At x = 8 the ray is at z = 0.84, and at x = 7 it is at z = 1.12. The ray clips the corner. Move the screen farther across the sightline if reliable cover is intended. Check that its new footprint still leaves the escape lane open.

## Adapt to the encounter

| Case | Spatial question | First adjustment |
| --- | --- | --- |
| Patrol | Can the player see a complete opening from concealment? | Move the waiting pocket or change the turn point |
| Crossfire | Does leaving one firing lane force entry into the other at impact? | Offset one angle or stagger exposure with a wall |
| Area attacks | Do successive warnings erase every reachable safe patch? | Separate the hazard anchors or widen the connecting lane |
| Height advantage | Can the player locate an attacker above the camera crop? | Reveal the perch earlier or move first contact beyond the overhang |
| Reinforcements | Can enemies arrive inside the retreat route without warning? | Move the entry behind a readable approach and reserve its travel time |

## Hand off the layout

Give coordinates and floors for entry, enemy, cover, warning trigger, refuge and exit. For each critical moment, record the visible cue, threatened area, reachable response and remaining margin. State which conclusions come from geometry, timing estimates or actual play. Keep encounter logic in the game's own data or scripts.
