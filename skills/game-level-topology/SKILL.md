---
name: game-level-topology
description: Design or repair game progression through rooms, districts and stacked paths. Use for dungeon keys and locks, one-way drops, shortcuts, alternate routes, sequence breaks and softlocks.
---

# Level topology

Start with what the player must reach, what can be missed, and which shortcuts are intentional. Preserve the project's movement abilities and save rules. If the request is for a plan, return a route diagram and the resulting decisions. For an implementation, map those decisions to the project's rooms, portals, triggers and persistent state.

## Turn the level into a directed graph

1. Mark spawn, required stops, decisions, irreversible transitions, checkpoints and exits. Separate landings at different heights even when their map coordinates coincide. Split a room into nodes if a wall, ledge or locked door divides it.
2. Record each crossing with **from → to**, entry and exit anchors, required state, action cost, resulting state and reverse condition. A ladder can be bidirectional. Dropping from a ledge only adds a downward edge. Record a sightline as a clue, never as travel.
3. Trace the shortest intended route. For each detour, name the decision it changes, its payoff and where it rejoins. Compare branch travel times using path length, speed, waits and interaction time. Two paths that share the same locked entrance offer no bypass of that lock.
4. For a shortcut, specify which side can open it, what persists, and where the player sees the far end before opening it. Reserve enough landing space to turn around on either side.

## Reason about locks and recovery

Follow pairs of **location and state**. Include keys held, pickups already taken, locks opened, abilities and relevant world switches. Keep distinct states at the same location. A player returning with a key has new options.

- For a consumable key, spend it once and remember the opened door. Consider spending it on each reachable optional lock first. A mandatory route that works only with advance knowledge of the correct lock can strand the player.
- After a drop, closing gate or boss transition, trace a path to the next goal or a valid recovery point. Model death and reload with the checkpoint's actual inventory, switch and pickup rules.
- For a small graph, expand legal transitions from spawn until no new states appear. Traverse the resulting edges backward from valid completion states. Investigate reachable states outside that backward set, excluding intended endings and explicit failure states. For large maps, restrict the analysis to the affected gates and explain what was omitted.
- To find unintended skips, trace the goal while withholding each required action in turn. Include abilities such as dashes and jumps where the geometry permits them.

## Worked example · two ways into a locked district

Suppose the player needs a brass key before reaching a lookout. These example anchors use metres in **[x, z, elevation]** order. The lock is a proposed gameplay rule.

| Connection | Rule |
| --- | --- |
| Quay [0, 17, −1.2] ↔ western street [−9, 0, 2.4] | Open stairs |
| Quay ↔ eastern yard [9, −2, 2.4] | Open ramp. Collect the key in the yard |
| Eastern yard ↔ western street | Cross the deck at [0, 0, 2.4] |
| Western street ↔ lookout [−12, −13, 5.4] | Unlock at the foot of the final stairs [−12, −4, 2.4], then keep the gate open |
| Quay ↔ lower road [0, 0, −1.2] | Pass under the deck without connecting to it |

A lock on the bridge alone leaves the direct western stairs open. Put it on the final ascent, where both approaches converge. The player who finds the locked gate first can cross the bridge for the key and come back. The player who takes the ramp first can descend by a different route.

## Deliver the change

Give the smallest graph or edge table that explains the change, a legal route with state changes, a forbidden shortcut and a recovery route. Identify where scripts must enforce gates. A static walkable path demonstrates geometry only. Distinguish inferred connections from observed gameplay.
