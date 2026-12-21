---
name: game-traversal-clearance
description: Size and diagnose game traversal spaces using actual character movement and collision. Use for narrow passages, clipped turns, low ceilings, ledge support, jump reach, landing zones, followers and vehicles.
---

# Game Traversal Clearance

Identify the required action and direction at each bottleneck. A door may admit a walking hero but reject a carried crate. A drop may be intentionally one-way. Preserve the intended movement rules unless the request includes controller tuning.

## Start with movement data

Read the controller and collision shapes in world units. Record the foot pivot, body radius or half-extents, standing and crouching heights, collision margin, step and slope limits, turning behavior, speed and braking. For jumping, include takeoff speed, gravity, air control, launch delays and any variable-height rules. Label unknown values and give conditional dimensions where needed.

For parties, record the widest moving formation, follower spacing and where it can collapse to single file. For vehicles or carried objects, include the swept corners during turns. Track sprite overhang separately so a visual clip can be fixed without changing a working collider.

## Find the limiting location

| Symptom | Geometry to inspect | Candidate correction |
| --- | --- | --- |
| Gets through the doorway but sticks turning | Entire swept footprint from approach through exit, including the door leaf | Recess the post or move the turn away from the threshold |
| Feet float or snap to the upper deck | Previous supporting surface, allowed step, rim support and overlapping floors | Select a continuously reachable floor and align the join |
| Head clips a beam on a ramp | Highest foot position beneath the lowest underside across the actor footprint | Raise the beam or shift it downhill |
| Leader fits, party cuts through a wall | Follower trail around the inside corner and the tail at the landing | Follow the traveled path by distance and regroup beyond the turn |
| Jump lands but momentum carries the player off | First supported contact, landing speed and usable braking distance | Extend the landing or adjust its approach |

For a circular body on flat ground, expand solid obstacles by radius plus margin and inset unsupported edges by the same amount when full support is required. Trace the center through the remaining space. At an inside corner the expansion rounds the obstacle. A straight-line width measurement misses this turn. For rotating boxes or articulated bodies, sweep the actual shape through intermediate orientations.

For example, a 0.35 m radius with 0.05 m side allowance needs 0.80 m between straight walls. Two such actors abreast with 0.10 m between body edges and 0.05 m at each wall need 1.60 m. A 1.20 m doorway admits the first arrangement. Provide formation change space on both sides if the group needs to reform.

## Estimate jump and landing envelopes

Use positive height upward. For a point launched with vertical speed `v` under constant downward acceleration of magnitude `g`, the descending time to a target `dy` above launch is `t = (v + sqrt(v² − 2g·dy)) / g`. A negative discriminant means the target is above the apex. With constant horizontal speed `u`, the center travels `u·t`. Compare this to the distance between feasible **center positions** at takeoff and first contact.

At `v = 6 m/s`, `g = 18 m/s²` and `u = 4.5 m/s`, a level jump lasts about 0.67 s and travels 3 m. Requiring the center to stay 0.4 m inside each edge leaves at most 2.2 m of open gap before timing allowance. At 9 m/s² constant braking, stopping from that speed needs another 1.125 m after contact. Account for any delay before braking starts.

Treat this as an estimate. Sweep the body through the arc, including the ceiling near the apex and the front lip of the destination. Use the project's discrete controller for variable gravity, moving platforms, coyote time, air acceleration and partial ledge support. A walking route sampler cannot establish jump feasibility.

## Deliver the spatial decision

For each issue, give the route and direction, position and layer, required action, available versus required space, and the smallest geometry edit that preserves nearby routes. Separate calculated bounds from observed behavior. If the task includes playtesting, try the approach at relevant speeds, check the return if intended, and exercise one adjacent move that should still fail.
