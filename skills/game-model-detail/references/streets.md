# Buildings and streets

Give one prompt to a modeling assistant with project access. These examples use a medieval port. For a modern street, substitute the local construction methods for timber beams and stone arches.

## 01 Every shop looks identical

```text
Capture the roofline from the street entrance. Temporarily give all facades the same gray material to judge their silhouettes.
Choose three adjacent shops. Keep entrances, interaction points and clear road width. Adapt these examples to the businesses already there.
Connect the bakery oven to a flue and support the projecting upper floor with timber brackets.
Give the fish shop a washable stone counter and a drainage channel at the threshold.
Keep the warehouse freight door wide. Align the hoist beam with the upper loading opening. Check the beam supports and door swing.
Vary bay widths, eave heights, ridge directions and setbacks where the building's use warrants it. Keep materials and construction dimensions consistent across the district.
Check from both ends of the street. Each shop should be identifiable with textures off. Avoid random whole-building scaling.
```

## 02 A window looks like black paper pasted to the wall

```text
Test the nearest window. Inspect a section through the wall and frame. Preserve the clear opening width.
Model the sides and head of the opening and give the exterior sill thickness. Recess the frame into the wall and set the glass behind the glazing beads.
Check that the sash can swing on its hinges and that the hardware attaches to timber. Slope the sill outward and add a drip edge underneath.
Capture a front view, then look along the wall. The near frame should hide a sliver of the far glass.
If the window still looks flat, check depth, normals and backface culling before adjusting reflections.
```

## 03 The roof looks paper-thin and the tiles repeat

```text
Start at an eave visible from street level. Follow the existing pitch as you add rafter tails, fascia, exposed tile ends and ridge caps.
Lay courses from the eaves upward so each overlaps the one below. Finish the edges at gables, corners and chimney junctions.
Keep visible tile thickness and staggered joints up close. Use inexpensive normal and color variation across distant roof surfaces.
Look along the eaves and toward the light. Check for gaps showing sky, floating courses and thin, uniformly cut edges.
Preserve the roof pitch and direction in silhouette. Avoid rotating every tile randomly.
```

<a id="prompt-04"></a>

## 04 The city gate only works from the front

```text
Size the opening for the current character collider and vehicle clearance. Keep the travel surface fixed.
Arrange wedge-shaped stones along the inner arch. Seat the springing points on the piers and close the arch at the crown.
Give the passage depth. Join the front facade, curved underside and rear facade continuously.
Add a few chips, deposits and repairs near the wall base. Vary the wear radius around the opening.
Check from below and to one side for light leaks between arch and wall. Pass through both ways to catch invisible barriers, abrupt shadow changes and missing back faces.
```

## 05 The paving looks printed on a plane

```text
Build a short walkable sample near the camera. Use the player's stride, cart wheels and existing curb for scale.
Stagger individual stones on a compacted base. Give nearby stones visible sides, slightly crowned tops and varied chipped edges.
Trace two shallow continuous ruts along the wheel paths. Crown the road gently and slope both sides toward the gutters. Avoid independent random heights.
Keep puddles in hollows and worn areas. Leave raised stone tops rougher and drier. Show the base through joints.
Keep collision smooth. Inspect joints from ground level, then walk at gameplay speed to catch camera bumps, snags, flicker and repeating patterns.
```
