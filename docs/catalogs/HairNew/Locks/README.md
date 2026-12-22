# HairStudyNew · Layered hair

For the latest reduced copies, open [Lite](Lite/README.md) or [compare Wear and Lite](Lite/Review.html). The 218 Lite meshes use 1,767–2,000 hair vertices and 1,915–3,520 hair triangles per placement. The original Curves, Compact and Wear grids below remain available.

[Open the 218 studies](Review.html) · [Before and after](Overview.jpg) · [Wireframes](Wire.jpg) · [Measurements](Scores.csv)

Use **Wear** for the fitted hair on the existing R6 Male_Head, **Curves** for edits, and **Compact** for a reduced copy at the original study placement. The final nine Blender files are in [Models](Models/). The files outside Models are build stages and analysis tools. The earlier image-only attempts and the supplied files are unchanged.

| Section | Placements | Editable | Reduced study | Head fitted |
|---|---:|---|---|---|
| Regular | 59 | [Curves A](Models/CurvesA.blend) | [Compact A](Models/CompactA.blend) | [Wear A](Models/WearA.blend) |
| Mixed and accessories | 127 | [Curves B](Models/CurvesB.blend) | [Compact B](Models/CompactB.blend) | [Wear B](Models/WearB.blend) |
| Supplied head pairs | 32 | [Curves C](Models/CurvesC.blend) | [Compact C](Models/CompactC.blend) | [Wear C](Models/WearC.blend) |

## Edit a lock

1. Find a code in the viewer or search by numeric MeshPart. Find its collection in the corresponding Curves file. Select the hair and use Numpad period to frame the selection.
2. Enable overlays. Reveal the matching **Flow A032** object, for example, using the Outliner eye. Keep the profile library hidden. Select the Flow object and enter Edit Mode. Deselect all and hover over a strand, then use L to select its linked spline.
3. Adjust one point at a time. Use G to move, Alt S for radius and Ctrl T for tilt. Inspect the other side of each join. The surface follows the evaluated bevel rings. A small change at a narrow bend can have a large effect on the outer edge.
4. Retain spline order, point counts, bevel topology and resolution. The section weights depend on the sample indices. Rebuild the binding after any structural change. The baked meshes carry an integer point attribute named **lock**. Changes to the masters do not propagate to the separately saved Compact and Wear copies.
5. When revising the fit, restore any changed seat from the CSV, check the hairline and underside, finish editing and save a new full master before reducing a duplicate. Recheck the final geometry with the head present. A reduced result can change the inside edge even if its outer shape appears unchanged.

## What was built

This is a **source-guided geometry revision** following the frozen blind study. The previous audit had already exposed the source meshes. Their welded positions, face adjacency, boundaries and shape supplied the anchors and cross sections. The high retention scores measure this specific rebuild. They cannot predict accuracy from a new photo.

The process traced each disconnected shell and followed surface distance to terminal ridges, penalizing paths across sharp valleys. It split layers into separate vertex groups, resampled edges, relaxed interior knots, tapered profiles and turned open borders inward. Each path uses a copy of NurbsPath.278 with the Circle.123 profile from Hair curves.blend, six NURBS controls and 25 evaluated triangular rings. Each section vertex uses six weighted samples from two rings through Geometry Nodes. This retains irregular sections, pointed cuts and ornament outlines. The result is a fitted mesh surface driven by curves. Some broad caps span several visible ridges and some braids use a guide per lobe. The 13,521 guides include accessory and seam sections. They do not count individual hair fibers.

Each of the three editable grids was saved and reopened before reduction. The smaller study copies retained all guide groups. Wear started from the reduced meshes. The fit pass tuned the opening, split long chords near the scalp, trimmed hidden triangles, folded short inner returns and lifted roots for clearance. Eight placements lost a total of 26 entirely buried groups. Wear retains 13,495 groups. The reference and the fitted copy use the same recorded seat for Wear comparisons. The CSV records offsets and uniform scale relative to the earlier audited placement. A and B began with inferred head centers. C used the supplied head centers. For Wear, C011, C025 and C026 received small additional seat adjustments. There were no texture, UV or face-painting changes.

## Fitted results

| Section | Whole-surface F1 | Exposed F1 | Scalp gaps | Six-view outline |
|---|---:|---:|---:|---:|
| A | 99.05% | 99.94% | 99.59% | 98.63% |
| B | 98.51% | 99.84% | 99.41% | 98.86% |
| C | 95.08% | 99.40% | 98.68% | 98.82% |
| All 218 | 98.15% | 99.81% | 99.35% | 98.79% |
| Lowest per-style result | 85.33% | 96.98% | 92.90% | 96.58% |

**216 of 218** fitted copies clear 92% on all four measures. The lowest single outline view is B085 at 94.01%. All 218 pass the scalp-gap and exposed-surface checks. Two whole-surface scores remain below 92%.

| Study | Target samples inside head | Whole F1 | Exposed F1 | Scalp gaps |
|---|---:|---:|---:|---:|
| [C006](Review.html#C006) | 27.54% | 85.33% | 100.00% | 100.00% |
| [C008](Review.html#C008) | 24.15% | 87.10% | 99.91% | 100.00% |

At the supplied placements, 990 of 4,096 reference samples on C006 and 903 on C008 lie inside the head by more than the full F1 tolerance (0.02796 and 0.02625 units). An entirely external mesh cannot reach those samples. Even with 100% precision, whole-surface F1 on these samples is bounded above by **86.25% for C006 and 87.61% for C008**. The fitted versions come within one percentage point of both limits.

The broad caps under C006 and C008 pass through the skull. Keeping that material would reintroduce crossings. Compare the underside of Wear with Compact. For all 218 Curves and Compact pairs, the whole-surface and gap samples passed their tolerances at the original study placement. Their lowest six-view outline overlaps were 97.51% and 97.51% respectively. **194 pairs in each study set still intersect the head.** Use the Wear meshes for zero measured head crossings.

### Measurements

- The CSV prefixes m, c and w indicate master, Compact and Wear. Surface F1 combines precision and coverage from 4,096 area-weighted samples in each direction. A point passes if its nearest triangle is within 1% of the reference bounding-box diagonal. The CSV also reports 0.5% and 0.02-unit tests. A perfect pass rate is a tolerance result.
- Exposed F1 retains every Wear sample and limits the reference side to samples outside the actual head using the normal of the closest head triangle. This includes hair beneath outer layers. It does not remove occluded locks. Whole F1 always includes all reference samples.
- Fit tests 4,096 fixed head samples. For points within 0.15 units of either hair, it measures how often the two nearest-surface distances differ by at most 0.05 units. Gaps are unsigned. Triangle intersection counts are reported independently.
- Outline overlap uses the mean of six hair-only mask intersections divided by their respective unions at 224 pixels. The viewer shows the head in neutral contrast and includes the previous blind build, an offset display of the master groups and a seated reference for Wear.
- Trim and placement variants were evaluated during development. These results are in-sample. Studio views are geometry previews. Every hairstyle received programmatic checks and contact-sheet review. Selected cases received closer solid and wireframe inspection.

### Verification and limits

All nine files were reopened. Triangle coordinates and group assignments were checked after the last seam splits. Final meshes had no duplicate indexed faces, collapsed triangles at the tested threshold, inconsistently wound adjacent triangles or edges shared by over two faces. Open edges remain at cutaways, strips and underlaps. The meshes are not watertight solids. Overlapping hair layers may touch or cross one another. The checks do not certify every individual normal or every extreme curve edit.

For each editable hair the test displaced one point on its largest group by 0.046 units. Every target group moved. Neighbor motion and restoration error were zero. Reopened Compact pairs peak at 7,869 vertices and 14,760 triangles. Wear pairs peak at 7,998 vertices and 15,321 triangles. Counts include the 425-vertex, 846-triangle regular head. Editable masters are unrestricted.

Wear has **zero tested head intersections**. This is a head-fitting study. Against the separate fixed R6 body at rest, 21 of 218 were clear and 197 contacted the torso or limbs. Nine were clear at rest and at all four tested yaw offsets of ±15° and ±30°. These checks rotated temporary evaluated coordinates about the head center. The files contain no animation. Review body contacts in the viewer before integrating a long style with an outfit. Full-body use needs a separate shoulder, nape and clothing pass.

## Reuse

For a permitted guided revision, run the scripts from the HairNew directory in a separate working copy. The sequence is flow.py, build.py, bake.py for Compact, place.py, relief.py, bake.py for Wear, measure.py, joints.py, plates.py, seams.py, catalog.py and board.py. The actual paired meshes and hash manifests in Models are the delivery. The Blender scripts need Blender 5.0, the existing fixed rig and Hair curves.blend. Numerical processing uses the project Python environment and the geometry preview libraries from the previous study. Keep the whole Locks folder away from new blind work.
