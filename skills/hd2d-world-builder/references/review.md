# Review the scene in play

Confirm the game loaded the intended export. Match camera transform, character position, resolution, time and weather. Walk both ways. Isolate the first change that makes an area look wrong, repair that layer and capture it again.

| Compare | Look for | Try first |
| --- | --- | --- |
| Blockout and neutral clay | Repeated silhouettes, thin eaves, missing supports | Change entrances and volumes. Inspect side walls and bridge undersides. |
| Clay and base color | Plastic roofs or mismatched pixel scale | Isolate specular and normal effects. Match the character’s color clusters. |
| Street view and close-up | Identical cracks, snow patches, repeated handles | Map large wear across a whole surface. Fit a door or window once. |
| Local lights off and on | White windows, floating feet, dark ground | Separate emission, street lighting, bloom and contact shadows. |
| Cutouts and moving camera | White edges, floating roots or flat side views | Check alpha, anchoring and angle. Try crossed planes or geometry. |
| Depth of field off and on | Blurred followers and unreadable junctions | Cover party heads and feet in the focus range. |
| Outbound and return | Popping occlusion, gaps or edge shimmer | Check mesh contact, mipmaps and the exact route again. |

## Inspect a static GLB

Run from the Skill directory. The second path is optional.

```sh
node scripts/audit-art.mjs current.glb accepted/blockout.glb > art-review.json
```

- **matchingBaseline** lists unchanged local triangle geometry. **repeatedGeometry** groups identical meshes in the active scene. Shared beams and preserved terrain are often intentional.
- **uvReview** flags missing or collapsed texture coordinates. Check visible faces first. A thin edge can deliberately sample one color.
- **withoutBaseColorMap** lists nodes with no base color map. Inspect **details** for material names, primitive counts and texture slots. Vertex color and emissive materials can be deliberate.

Use ordinary uncompressed static triangle GLBs. The comparison ignores node transforms and materials. Rebuilding topology can change a match. Check the actual view and [clearance](clearance.md) separately. Report changes, reuse, placeholders and untested areas by location, with source files and reproducible views.

## Report the first failing position

Use a reproducible sentence such as “Approaching the east landing from the lower road at [x,z,y], the near parapet hides the next stair until the player has passed the turn.” Include the camera and direction. Then identify what failed.

| Observation | Inspect first |
| --- | --- |
| The player cannot move but the lane looks open | Footprint, rim support, overhead solids and invisible colliders |
| The actor moves correctly but vanishes | Camera ray, draw order, alpha and occlusion groups |
| A click selects the upper path while walking stays below | Pointer conversion, ray intersections and selected layer |
| A route is physically open too early | Gate state, alternate entrances and save restoration |
| The route works but the player misses the destination | First visible cue, foreground contrast and where the path branches |

Give one local correction and the nearby behavior it must preserve. Keep predicted results separate from observed changes.
