---
name: game-terrain-design
description: Shape playable hillsides, cliffs, riverbanks and coastal settlements in 2D, isometric or 3D game levels. Use for contour-based paths, terrain cross sections, terrace foundations, shore transitions and slopes that are hard to read.
---

# Game Terrain Design

Start with the ground that has to stay fixed. Read the project's axes, units, height samples or tile rules, player scale and camera. Mark immutable entrances, shore contacts and connections to neighboring chunks. Keep heights inferred from an image separate from surveyed values. In an angled view, screen height alone cannot distinguish distance from elevation.

## Shape the land around the journey

1. Sketch the drainage line, ridges, saddles and shelves in plan. Trace where runoff would reach the low ground. Place a ford on a broad shallow reach, a bridge at a narrow crossing or a trail through a saddle when it fits the fiction. Give a cliff or embankment an identifiable top, face and foot.
2. Draw contours at a height interval meaningful to the character or tile set. Closely spaced lines indicate steep ground. Follow a contour for a level street. Cross contours obliquely to stretch a climb. Reserve flat space where a switchback reverses, a door opens or two routes meet.
3. Cut a section perpendicular to the route at its steepest bank. Mark the uphill cut, usable tread width, downhill fill or supports, and anything below. Carry a building on one level pad or stepped foundations. Anchor each pier to a specific surface. Keep spans open where a path or stream passes underneath.
4. Set the water datum before dressing the shore. Distinguish wet margin, traversable bank and deep water. If the water changes, draw the high and low shorelines and identify the routes available in each state. Place stairs, ramps and mooring points where a character can actually arrive. A decorative water plane supplies neither buoyancy nor a movement boundary.

## Fit a route to the slope

For a constant grade, divide vertical rise by horizontal run measured along the path in plan. Multiply by 100 for percent grade. Use the project's intended grade for that route class. A controller's maximum slope is only one constraint on how a climb feels.

Suppose a dock at 1 m must reach an inn at 4 m. An 8 m direct approach gives a 37.5% grade. A cart route designed for 20% needs at least 15 m of horizontal climbing distance. Fit two 7.5 m runs with a level turn at 2.5 m. Add the turn's length separately. If the site cannot fit both lanes and the turning footprint, follow the hillside farther or relocate the approach. A stair shortcut may serve pedestrians.

These numbers assume planar runs. Check the steepest local segment on uneven terrain and crossfall across the whole tread. In a tile map, convert the run into ground tiles before rounding up. Keep the projected diamond's pixel height separate from world rise.

## Make height legible

- Place a visible seam or change in material at the crest, a shaded face below it and contact detail at the toe. Keep the walkable edge aligned with collision. Avoid a decorative bright line that suggests an accessible ledge.
- Let a fence, stair stringer or drainage channel follow the slope. Keep posts vertical so the grade reads against them. Break up long straight banks outside the movement corridor with exposed strata, roots or settled debris.
- From below, expose the first climb and a clue to the destination. From above, show where the descent starts and where it lands. Check whether a near bank hides the path when the camera looks downhill.

For planning, return an annotated plan and critical sections with elevations, run lengths, support choices and unresolved assumptions. For an edit, preserve fixed joins, change the terrain and collision sources together, and identify the views or seasonal states still unverified.
