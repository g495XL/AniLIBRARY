# AniTexture 02 · Independent surface paint

[Open the gallery](Index.html) · [Piece results](Results.csv) · [Assembly results](Assemblies.csv) · [Cadet turnaround](Review/Cadet_turn.png) · [Guided corrections](Corrections/BeforeAfter.png)

## Results

The 491 selected pieces average **79.38%** on the repeat cameras, down 17.52 percentage points from the earlier projection pass. Median match is 80.48%. A new angle generated after locking the work scored **79.18%**. Each piece counts equally. Neither percentage measures exact texture identity.

| Group | Count | Previous projection | No projection | New angle | Interior edge agreement |
|---|---:|---:|---:|---:|---:|
| Accessories | 12 | 96.12% | 81.19% | 81.05% | 51.34% |
| Anatomy | 66 | 96.25% | 73.44% | 72.86% | 46.27% |
| Armor | 70 | 96.41% | 77.70% | 78.05% | 62.88% |
| Clothing | 203 | 97.01% | 77.59% | 77.15% | 46.13% |
| Hair | 104 | 98.67% | 88.64% | 88.48% | 45.03% |
| Non-blocky | 36 | 93.65% | 76.26% | 76.96% | 49.25% |
| All | 491 | 96.90% | **79.38%** | **79.18%** | **48.66%** |

The average shared color similarity was 80.10% and silhouette overlap was 99.10%. Only 30.22% of common foreground pixels were within an average channel error of 12. The geometry and broad color family often read correctly even when the pattern placement was wrong. A dark upper sleeve and a light cuff can have the same palette as the reversed arrangement. The five weakest cases illustrate that failure.

## What was independent

The original visible model was available as a reference. The first test had already been seen in this conversation. This is a repeat on familiar subjects, with one new held-out view. The rebuilt, source-guided geometry and its independent UVs were reused to hold shape constant. The face exclusions remained in force, including 97 omitted face entries and protection on 18 mixed pieces. No original UVs, texture PNGs or earlier projected paint were used to construct the new catalog maps.

For color selection, the script reduced visible, masked front and back observations to unordered color swatches and their frequencies. The drawing functions receive no source pixels or camera coordinates. Artist-specified paths, analytic shapes, garment coordinates and repeated procedural design families create grayscale masks on the target surface. Native Painter color fills receive those masks. Painter 12 creates the final composite, saves the SPP and exports Base Color directly. The catalog contains 3,166 selected fills. This was programmatic painting using editable masked fills. No freehand strokes were performed. Different pieces share design rules, so some are clearly simplified and some have missing motifs. This is not an exact reproduction of the original artwork or a test of manually drawing 491 individual pieces.

All final map choices were made before [locking hashes](lock.json). The repeat cameras are yaw and elevation (24°, −12°), (−126°, 19°) and (71°, 43°). The new camera is (−61°, −22°). The first image row is a front view for inspection. The following three are the repeat comparison and the last is the new camera. To keep the old test comparable, scoring uses the same 320-square view buffers. These thumbnails do not show native 2K detail. Use the linked PNGs and Blender libraries to check the real maps.

For each camera, color agreement equals one minus the mean absolute sRGB channel difference on common foreground divided by 255. Multiply by silhouette intersection over union, then average the three products to compute each repeat score. Difference is 100% less that score. The new view is calculated separately. Edge agreement checks interior Canny contours within two pixels, with full credit for two empty edge sets. Group scores average their members. They do not measure how the pieces shade one another.

## Files

[Assemblies.blend](Blender/Assemblies.blend) uses the adjacent six [Blender libraries](Blender). Keep them together. The 80 sets contain 169 linked placements. Use the Outliner to find a piece by ID and frame the selection. Each object records its Painter book and texture set. [The gallery](Index.html) maps each ID to the selected SPP and the exported [PNG](Color). The catalog uses 87 Painter projects. Earlier experiments in Books and Color have been retained separately from the selections in Results.csv. Follow the gallery for the selected work.

The 87 selected catalog projects and Cadet were [reopened in Painter](audit.log) and checked for resolution, fill counts, base-color sources and masks. [Blender verified](library.log) all selected packed map hashes and sizes, UV layers, mixed-piece exclusions and linked assembly counts. Only the base-color channel was repainted and compared.

## Cadet correction

[4K Painter](Books/Cadet/Cadet.spp) · [Packed Blender](Blender/Cadet.blend) · [4K map](Color/Cadet.png) · [Mirror measurements](mirror.json)

The previous design switched to different trim rules at the side, and the belt changed height with signed horizontal position. The new design draws both sides using one continuous angle, a common belt elevation and mirrored hardware. Its front and rear remain distinct. The mean absolute RGB error on overlapping opposite profiles after flipping fell from 7.89 to 1.00 levels out of 255 in 960-square renders. Minor differences remain because of mesh shape, UV sampling and filtering. This separate red outfit is not the original navy meshpart367 test.

## Resolution

The original shared 2048-square atlases allocated only 512 × 512 per part. This pass assigns each item a dedicated 2048 × 2048 set, a sixteenfold pixel budget. Cadet uses a native 4096 × 4096 set. The masks were drawn at the target size and Painter exported with infinite dilation. Actual density depends on packing and surface area. Increasing the export size alone cannot reconstruct detail that was never painted. Adobe documents [texture set resolution](https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/interface/texture-set/texture-set-settings), [set-specific export overrides](https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/getting-started/export/export-window/export-settings) and [padding for mipmaps](https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/technical-support/workflow-issues/export-issues/texture-dilation-or-padding).

## Post-review work

[Original, blind, corrected](Corrections/BeforeAfter.png) · [SPP](Corrections/Books/SecondLook/SecondLook.spp) · [Blender](Corrections/SecondLook.blend) · [Scores](Corrections/After.csv)

The five weakest pieces were repainted after the comparison. The rows show meshpart113 (36.03 → 88.51), meshpart469 (45.80 → 95.88), meshpart390 (47.84 → 88.17), meshpart396 (52.76 → 65.75) and meshpart546 (53.32 → 84.59). Fixes included reversing the wrong fabric-to-skin transition, moving the cuff to the wrist and separating the pale outer coat from the dark inner clothing. These are guided scores. The blind files and averages remain unchanged.
