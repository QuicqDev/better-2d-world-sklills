# Planning a complex world

Use [Highwater](../examples/highwater/plan.json) to study route structure. Keep the [elevation format](elevation.md) the same as for a small map. Scale the number of decisions a player makes independently of building count.

## Establish the main journey

Trace a route from the arrival point to the main destination and back. Write each transition as a pair of named places with an elevation change. In Highwater the player starts at the jetty, climbs through Net Market and Weavers Close, crosses the orchard, and reaches the keep. The eastern descent passes an abbey and a brewery. A shorter trip can turn back at the first market or cross the middle bridge.

Place each district around its own activity. Show the destination from below, hide part of it during the approach, then reveal a different face at the next landing. Place taller structures along the far side of a lane when they would hide the player. Check the return camera before filling open space.

## Build a crossing in section

Highwater has three passes at the same plan coordinate. Check them separately in the exported numeric data.

| X | Z | Foot height | Surface | Continuous access |
| --- | --- | --- | --- | --- |
| 0 | −5 | −2 m | Old Cut | Walk north from South Wharf |
| 0 | −5 | 5.2 m | Guild Bridge | Climb Silk Stairs from Net Market |
| 0 | −5 | 12.4 m | Crown Bridge | Reach Orchard Walk, turn south and ascend West Sky Steps |

For each pair of vertically adjacent surfaces, subtract the upper slab thickness from their separation. The lowest road does not have the entire distance to the top bridge available. Check the middle deck as an obstruction. Look along the camera ray for any other intervening roofs or parapets.

## Connect the districts

- Give a detour a purpose. Highwater's outer west stairs lead to a shrine and a switchback lookout. A longer ridge route rejoins the castle approach. The east cliff road lets carts bypass the central stairs.
- At a switchback, leave room past the end of the first flight to turn on a flat landing. Offset its return flight sideways. Keep lamps and railings outside the turn. Put an actual waypoint on each side of the turn so the walker cannot cut the corner.
- Pair an upper crossing with a route beneath it. A visibility shortcut can frame the destination without connecting to it. Test a blocked drop from the deck to the lane and a solid wall at the destination.
- Build in passes. Walk the main loop first, then add a district and its return route. Retest after adding buildings, walls and lamps. In the final art pass, inspect the underside of structures, foundations, silhouettes and first-person-scale gaps at the gameplay camera.

## Interpret the checks

`floorsVisited` counts surfaces touched by the centers of successful movement samples. A spot or an expected block alone does not count. For each name in `untestedFloors`, add a walk through it or explain why it is intentionally unreachable. Full floor coverage still allows isolated routes. Trace at least one path from spawn that reaches each branch junction. Check that a route's independent start can be reached without warping.

Use `returnTrips` for reverse traversal. Write a separate path for a different journey home. In the preview, **Tour** cycles through the open routes. **Go to** helps compare the three heights directly.

## Separate geography from progression

For a gated district, record the opening condition on the connection. Keep the underlying floor and height stable across quest states. For example, a west gate opened from the garden side can shorten the return journey. Trace what happens if the player drops down before touching the gate, then reloads at the last checkpoint.

Use separate open and closed collision snapshots when both states need a geometric check. A successful walk in the open snapshot says nothing about whether the key or lever is obtainable. Keep the state transition in the game logic.
