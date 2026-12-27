# Check detail in the game

## 11 Sharp edges make every object look injection-molded

```text
Choose a nearby stone, timber beam and iron hoop. Keep their original scale. Inspect untextured gray meshes under side lighting.
Shape edges according to manufacture. Keep chisel marks and occasional chips on stone, gently plane the beam's long edges and leave a narrow highlight on thin iron.
Increase bevel width from zero until each edge catches plausible light at gameplay distance. Tune widths to each asset's size.
Fix normals on flat faces, UV seams and self-intersections in thin areas. Restore the original materials.
Move sideways and watch for breaks in the highlights. If flat faces bulge, check smoothing normals and topology before widening the bevel.
```

## 12 The entire street looks varnished after rain

```text
Inspect base color, roughness and normals separately. Verify color space for color and data maps, normal orientation and channel packing.
Build a wetness mask from depressions, wheel ruts and drainage direction. Allow for dry stone, damp stone and a thin layer of water.
Keep dry stone grainy. Darken damp areas slightly and reduce roughness. Gradually flatten stone micro-normals under puddles and blend the waterline.
Treat bare stone as nonmetallic. Keep shadows out of base color and avoid pure white reflections in every joint.
Preview the mask. Check that the road crown and raised edges stay drier. Restore shading and walk with the light behind you, then toward it. Watch for reflections sliding with the camera.
```

<a id="prompt-13"></a>

## 13 A row of houses pops into view on approach

```text
Record a repeatable route through the worst transition. Identify what changes abruptly across the threshold. Is it a whole building, fine geometry, texture resolution or shadows?
For a missing building, check level streaming, instance bounds, culling distances and proxy coverage in that order.
For geometry changes, compare projected roof ridges, window openings and building bases at adjacent levels of detail. Correct pivot, scale and silhouette mismatches.
Keep the skyline and broad color shapes at long range, recessed doors and windows at midrange, and tile ends, rivets and weaving up close.
Make two round trips at gameplay speed, then turn quickly. Separate initial loading from cached runs. Compare peak frame times and video memory use.
Avoid maximizing every draw distance. With video alone, mark the location and settings to investigate. Leave the cause open until tested.
```

## 14 How can we tell the mesh improved?

```text
Save both versions and keep the original intact. Lock camera position, field of view, sun direction, exposure, materials, output resolution and quality preset.
Swap only the test mesh in the same level. Align pivots and world positions. Wait for textures and temporal antialiasing to settle, then save two full-resolution images at identical dimensions.
Add a close sideways move to reveal changing occlusion. Repeat the same gameplay route to check collisions, level transitions and frame time.
If composition, materials, lighting or engine changed too, label this a whole-scene comparison and list the variables.
Report visible improvements, remaining flaws and actual measurements. Distinguish the playback rate of a frame-by-frame render from real-time gameplay FPS.
If you cannot run the project, supply retest steps. Never invent captures or measurements.
```
