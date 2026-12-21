# Elevation authoring

Use [Cairnfall](../examples/cairnfall/plan.json) as a working example. A plan is a single editable JSON file. Change one entry in `levels` and regenerate. The generator resolves every reference into the numeric [v1 files](blockout.md). Keep using those files for Blender, GLB comparisons and existing engines.

## Plan the section before detailing the street

Sketch a side view through each crossing. Start with the lower path, then add actor height, clearance margin and the depth of the upper structure. At Cairnfall, Lock Road is at −1.2 m, the bridge deck at 2.4 m, and the slab is 0.4 m thick. Available height is 2.4 − 0.4 − (−1.2) = 3.2 m. A 1.8 m character has 1.4 m to spare. Beams and signs consume that spare space.

Decide where the climb should be visible. A straight flight exposes the destination. A switchback hides it until the turn. Give a switchback a flat landing wider than the player diameter and test the corner with the camera facing both ways. Place a recognizable feature near the exit so the way back is legible from above.

## Write the plan

- Set `version` to 1. Supply a name and a `levels` object mapping names to metres. Negative heights work. Optionally set `water` to a level name below every floor for a non-walkable water plane. Set `player.height`, `radius` and `step` to match the game.
- Give each floor a unique name. Define the footprint with `x,z,X,Z` and use a **level name** for `y`. For a ramp or stairs, set `axis` to `x` or `z` and `end` to the level at the larger coordinate. The start can be higher. Adjacent floors meet edge to edge. In plans, a positive-area overlap means a real underpass. Trim accidental overlaps.
- On a solid, use `on` with a **floor name** and `height` measured from its surface. Keep the entire rectangle on one flat patch. Split a hillside into benches or add a flat pad before placing a house. A lamp uses `x,z,on,height` and can follow a slope. Its pole blocks movement.
- Write `spots` as `[label,x,z,floorName]`. The first is spawn. Write `routes` as an array of polylines with `[x,z,floorName]` points. Use an intermediate point inside each connector and each layer of a crossing. Add `false` as a fourth value only at the last point of a segment expected to stop. Place the target on a named floor, e.g. inside a building. Set `returnTrips` to true to append reversed copies of open paths.
- Run `node scripts/check-world.mjs path/to/plan.json`, then `node scripts/blockout.mjs path/to/plan.json path/to/new-build`. Plans include routes. Do not pass a separate route file. The build includes a source copy, `elevation-report.json`, numeric files, GLB, HTML and a Godot project.

For a six-level city with three stacked paths, see [Highwater](../examples/highwater/plan.json) and the [district guide](districts.md).

In the offline preview, switch **Heights** on to color the low street blue, intermediate heights green and the highest terrace gold. The legend spans the current map. Use **Tour** for a continuous path or **Go to** for a specific spot. Inspect the live height readout while walking back.

## Diagnose a height change

1. Check the connector's signed rise and horizontal run. The sampled walker needs `abs(rise) / run × radius <= step`. This is a movement limit. Pick a gentler grade for carts or a longer approach for a scenic view. Lengthen a run or split it at a landing if needed. Stairs show real treads over smooth collision. Their maximum visual offset from the plane is half a riser.
2. Check the smallest headroom across each overlap. The checker uses all four corners because each floor is planar. It subtracts upper slab thickness. Keep lower and upper points separate even if their X and Z match.
3. Inspect a complete walk to every intended destination. Checkpoints resolve from their named surfaces, so compare the resulting heights to the design brief too. A valid spot can still be isolated. Only supplied paths are sampled. Obstacles on untested paths, sightlines and party movement require separate checks.
4. For a quick regression, change Cairnfall's market to 3.0. The bridge, street buildings, lamp posts, stair ends and route points should move together. Change it to 0.8 and the check should fail with 1.6 m under the bridge. Restore the desired value and save the successful build separately.

## Decide what moves with a level

Before raising a district, separate attached objects from fixed constraints. In Cairnfall the two bridge lamps follow Copper Span, while the lamps beneath it follow Lock Road. Raising the market changes the grade of Salt Steps and Cart Ramp, and changes the Watch Steps approach to the fixed lookout.

For each affected connection, record the old and new end heights and what remains fixed. If a grade becomes unsuitable, borrow horizontal distance from an adjacent lane or add a turning landing. Avoid shifting every surrounding level to compensate for one steep flight.
