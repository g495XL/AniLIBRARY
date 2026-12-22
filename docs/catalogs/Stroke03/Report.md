# AniTexture 03 · Blind repaint and review

[Gallery](Index.html) · [All 491 pieces](Results.csv) · [Draft comparison](StudyPairs.png) · [Guided corrections](Corrections/Revised.png) · [Blender assemblies](Blender/Assemblies.blend)

**84.54% repeat match, up 5.16 percentage points from pass 02.** The new angle scored 85.06%. Of 491 pieces, 408 improved, 80 declined and 3 tied at the recorded precision. Median repeat match was 85.06%. The earlier non-projected pass is the baseline.

Color placement improved more than linework. Shared color agreement rose from 80.10% to 85.30%. The share of pixels within 12 channel levels rose from 30.22% to 34.63%. Interior edge agreement **fell from 48.66% to 45.06%**. Only 169 pieces improved on edges. The simplified folds, missing ornaments and inaccurate pattern spacing are visible even in some high-scoring pieces.

| Group | Pieces | Pass 02 | Pass 03 | New view | Pass 03 edges |
|---|---:|---:|---:|---:|---:|
| Accessories | 12 | 81.19% | 86.27% | 85.87% | 46.02% |
| Anatomy | 66 | 73.44% | 81.70% | 81.95% | 47.65% |
| Armor | 70 | 77.70% | 83.67% | 83.83% | 55.96% |
| Clothing | 203 | 77.59% | 83.45% | 84.35% | 41.80% |
| Hair | 104 | 88.64% | 90.31% | 90.63% | 42.60% |
| Non-blocky | 36 | 76.26% | 80.36% | 80.74% | 44.28% |
| All | 491 | 79.38% | **84.54%** | **85.06%** | **45.06%** |

## What was blind

The subjects were familiar from prior work. The rebuilt geometry and its independent UVs were held fixed. This tests repainting from visible model views on familiar subjects. It cannot establish accuracy on an unseen design. The original UVs and texture files were excluded from paint construction. The render step displays the visible base color. No imagery was projected onto the targets. The same 97 face entries were omitted and 18 mixed pieces used protected regions. The protected mask can also remove adjacent detail.

The [color brief](Brief.json) reduces masked model renders to named swatches such as upper arm, chest, lower garment, rear, crown and nape. The brush functions receive colors and target geometry. They use shared design families, per-piece choices and individually shaped paths and gradients. No freehand brushwork was used. The painted channel is Base Color only. Substance 3D Painter 12 composited the native color fills through generated grayscale masks and exported 2048 × 2048 maps with infinite padding. The selected maps use 4,040 fills in 85 projects. The masks are bitmap resources, with their construction rules saved under [jobs](jobs).

All 602 exports and 103 project files were [hashed](lock.json) before generating the new camera and grading. The selection used all seven Fine versions, all 104 Lock versions and the other 380 first drafts. The [gallery](Index.html) links the selected SPP, texture set, 2K PNG, earlier run and review for each ID. Search for Fine or Lock to inspect the paired drafts. The header links the separate guided work.

## What the extra work bought

[Seven visual pairs](StudyPairs.png) · [All 111 measurements](Ablation.csv)

| Comparison within pass 03 | Repeat match | Interior edges | New view | Higher match |
|---|---:|---:|---:|---:|
| Seven individual studies | 85.85 → 86.58 | 55.21 → 61.42 | 86.37 → 86.66 | 3 of 7 |
| Revised hair | 90.05 → 90.31 | 44.65 → 42.60 | 90.24 → 90.63 | 83 of 104 |

These comparisons measure bundles of changes. They do not isolate any single layer. The uniform gained 17.61 points of edge agreement when the V became a closed facing with six fasteners, while match fell 0.42 points. The sleeve with the pale cuff gained 2.21 points of match and 12.96 points on edges. The sash gained 8.96 points on edges and lost 2.10 on match. Its grid still needs folds that interrupt the weave. Breaking the horizontal hair boundary helped broad color placement slightly while losing contours. Prioritize the shape and overlap of major locks before adding highlights.

## Guided work after scoring

[Comparison sheet](Corrections/Revised.png) · [Results](Corrections/Revised.csv) · [Packed Blender file](Corrections/Revised.blend) · [Outfits in Painter](Corrections/Books/Tailor/Tailor.spp) · [Silver arms in Painter](Corrections/Books/Silver/Silver.spp)

| Piece | Blind → guided match | Blind → guided edges | Change |
|---|---:|---:|---|
| meshpart396 | 66.64 → 73.86 | 68.56 → 83.21 | Separate the two muscle patterns, darken inner planes and narrow the glints on the wrist rings. |
| meshpart468 | 67.06 → 91.40 | 14.81 → 73.87 | Limit the pale pinstripes to the inset. Restore the dark dress around it and draw the bow over the stripes. |
| meshpart534 | 74.75 → 91.17 | 61.19 → 75.30 | Separate the tail, satchel and harness from the skirt. Center piping on the torso and preserve the angled belt. |

The [first silver correction](Corrections/Study.png) reached 67.63%. The second corrected the inner shadow and the cuff. The fine ink texture and exact muscle boundaries remain approximate. The [lowest blind match](Review/meshpart582.jpg) was 56.99%. All corrections remain outside the benchmark.

## Measurement and checks

The three repeat views are (24°, −12°), (−126°, 19°) and (71°, 43°), averaging 84.39%, 85.14% and 84.09% respectively. The new view is (133°, 28°). The front is for inspection. Each 320 × 320 view compares visible sRGB channels on common foreground. Color equals one minus mean absolute channel error divided by 255. Multiply by silhouette intersection over union, average three camera products, then weight each piece equally. Mean silhouette overlap was 99.10%. The remaining difference was 15.46%. Edge agreement counts interior Canny edges with a partner within two pixels in each axis in both directions. Two empty edge sets receive full credit. These scores describe rendered views. They cannot certify exact maps or native-resolution seam quality.

[Painter checks](audit.log) reopened the 85 selected projects and checked resolution, source layers, fill and mask counts. [Blender checks](library.log) verified all 491 packed 2K maps against their hashes, receiving UVs, protected material assignments and 169 linked placements across 80 assemblies. Keep the six adjacent libraries with Assemblies.blend. [Assembly scores](Assemblies.csv) average member pieces. They do not evaluate seams between parts or shadows cast across an assembled outfit. The extension cache warning during background Blender work did not prevent the saved files from reopening.
