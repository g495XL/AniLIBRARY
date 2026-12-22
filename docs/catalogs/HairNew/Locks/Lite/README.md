# R6 hair · Lite

[Review all 218](Review.html) · [Before and after](Compare.jpg) · [Wireframes](Wire.jpg) · [Individual measurements](Scores.csv)

Use the Lite grids for the reduced hair. Each collection has a baked hair mesh with its attached details and a separate copy of the regular R6 head. Search for the code in the Outliner, select the hair and press Numpad period. For a hair-only export select just the mesh named with the four-character code. Keep the head available to check placement.

| Blender 5.0 file | Contents | Styles | Mean vertices | Mean triangles | Mean outline overlap |
|---|---|---:|---:|---:|---:|
| [LiteA](LiteA.blend) | Regular hair | 59 | 1,947 | 3,249 | 99.38% |
| [LiteB](LiteB.blend) | Mixed styles and attached details | 127 | 1,883 | 3,412 | 99.71% |
| [LiteC](LiteC.blend) | Supplied head pair studies | 32 | 1,856 | 3,493 | 99.86% |
| All | | 218 | 1,896 | 3,380 | 99.64% |

## Budget and fit

These are Blender hair-mesh counts. They include ornaments, hats and any other details already in the fitted hair. Each separate head adds 425 vertices and 846 triangles. The full grids contain many placements. The project budget applies to each individual hairstyle.

- Vertices fell from 1,549,426 to 413,429 across the set, a 73.32% reduction. Individual results range from 1,767 to 2,000.
- Triangles fell from 2,715,337 to 736,853, a 72.86% reduction. Individual results range from 1,915 to 3,520. Every hairstyle has at least 480 triangles of headroom against the requested 4,000-triangle ceiling.
- All 13,495 fitted hair and detail groups are represented by faces. The integer **lock** attribute now lives on faces. Adjacent sections may share edge vertices. Use the original Curves grids for independent edits. The project retains the unchanged Wear comparison grids and full-resolution masters in the sibling Models folder.
- I reopened all three Lite files and verified counts, group membership, parenting, placement, head geometry, finite coordinates and head intersections. The checks found zero hair-to-head triangle intersections, loose vertices, duplicate indexed faces, collapsed triangles at the tested threshold, over-shared edges or inconsistent adjacent winding. Open edges remain on intentional ribbons, return cuts and the underside.
- The total number clear of body contacts at rest remained 21. Nine were clear at rest and all four temporary yaw checks of ±15° and ±30°. These are head-fitted studies. The longer styles still need clearance work for a specific torso and outfit. Raw triangle-pair counts depend on tessellation.
- Shading uses baked custom corner normals. Sharp edges, normal splits and export options can increase the imported vertex count. Recheck the exported mesh in its destination. This package was tested in Blender. No Roblox upload or marketplace validation was performed.

## What to look at

Compare [A020](Review.html#A020) for layered tips, [A032](Review.html#A032) for braid crossings and [C006](Review.html#C006) for small accessories. Check [A053](Review.html#A053) for fine curl spacing and [B084](Review.html#B084) for changes around the rear bun and hanging ribbons. The reduction is lossy. Fine strands can become more angular, and some narrow gaps, seam shadows and tiny tips differ from Wear.

The viewer uses the same head, scale, cameras and neutral light for both meshes. Select any angle to enlarge it. Sort by outline, shading or scalp gaps to inspect the largest changes first. The earlier Wear grid is above Lite in the six-view comparison.

## How the measurements work

All comparisons use the approved Wear mesh at its existing placement. Each is a compression comparison, independent of the earlier blind and source-guided study scores.

| Measure | Mean | Lowest |
|---|---:|---:|
| Six-view outline overlap | 99.64% | 97.16% on A053 |
| Nearby scalp-gap agreement | 99.98% | 98.72% on B027 |
| Surface F1 within 0.5% of the Wear diagonal | 99.99% | 99.35% on B109 |

Outline is the mean intersection over union of six 320-pixel hair-only masks. The lowest individual angle was 96.64% on A053. Gap agreement uses 4,096 regular-head samples, includes those within 0.15 units of either mesh and tests a difference of at most 0.05 units. Surface F1 combines 4,096 area-weighted samples in each direction with nearest-triangle distances. The CSV includes 1%, 0.5% and fixed 0.02-unit tolerances. A sample passing a tolerance can still differ visually.

The CSV also records the 95th and 99th percentiles of the one-way Wear-to-Lite distance, crown and lowest-tip height changes, and average absolute shading differences in 8-bit channel values over the combined occupied pixels of the matched previews. These values guide review. No single number expresses the perceived quality of a hairstyle.

## Repeating the reduction

1. Preserve the full curve master and fitted Wear surface first. Capture the evaluated mesh, section IDs and corner normals. Keep the head separate.
2. Try reducing both the Wear geometry and a version with matched borders from the evaluated curve master at the recorded Wear seat. Match both edge endpoints before sharing a station. Keep unrelated locks separate and preserve their sharp boundaries. A simple uniform reduction opened the crown on B084 and shortened A004's fringe.
3. Use a quadric edge-collapse cost with added boundary constraints. Protect terminal points, crest height and the last face of each group. Reject reversals and protect the scalp. Spend detail on exposed bends and screen silhouettes. Fewer triangles can suffice on open strips.
4. Transfer normals from the corresponding Wear section and average only within each smooth fan. Compare six shaded views, detached strands, changes to the visible head and full extents. Retest the worst styles with different boundary and tip weights.
5. Recheck the actual solid head after reduction. An edge can cross it even if both endpoints clear. Lift local offending vertices and rerun the triangle test. Verify the saved geometry and both budgets again after seam repair.
