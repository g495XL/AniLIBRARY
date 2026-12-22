# AniTexture 04 · Directional painting

[Gallery](Index.html) · [Interactive stroke viewer](Workflow.html) · [Front details](Details.png) · [Tone experiment](Tones.png) · [Full results](Results.csv) · [Blender assemblies](Blender/Assemblies.blend)

## Blind comparison

**96.58% repeat match** across 491 pieces, with 3.42% remaining difference. The earlier independent repaint scored 84.54%. The new camera scored **96.70%**. Each piece has equal weight. Median repeat match was 97.75%.

| Group | Pieces | Prior match | Current match | Color | Interior edges | New angle | Pieces ≥92 match |
|---|---:|---:|---:|---:|---:|---:|---:|
| Accessory | 12 | 86.27% | 96.46% | 96.83% | 93.28% | 96.50% | 12 |
| Anatomy | 66 | 81.70% | 95.91% | 96.83% | 92.84% | 96.17% | 56 |
| Armor | 70 | 83.67% | 96.02% | 97.00% | 91.97% | 95.94% | 63 |
| Clothing | 203 | 83.45% | 96.72% | 97.52% | 93.23% | 96.82% | 184 |
| Hair | 104 | 90.31% | 98.28% | 98.31% | 92.19% | 98.20% | 104 |
| Nonblocky | 36 | 80.36% | 93.23% | 96.61% | 90.79% | 94.20% | 23 |
| All | 491 | 84.54% | 96.58% | 97.44% | 92.60% | 96.70% | 442 |

Across the repeated cameras, shared color agreement changed from 85.30% to 97.44%. Interior edge agreement changed from 45.06% to 92.60%. The share of common pixels within an average channel error of 12 is 88.38%. Color reached 92% on 486 pieces, and edges reached it on 333. At recorded precision, 489 pieces improved on both measures and two tied.

The 92% target applies separately to color, match and detail. A high average does not imply every piece reached the target. The lowest repeat scores are [meshpart583](Review/meshpart583.jpg) at 79.60%, [meshpart522](Review/meshpart522.jpg) at 82.62%, [meshpart142](Review/meshpart142.jpg) at 82.67%, [meshpart532-2](Review/meshpart532-2.jpg) at 82.82%.

## Four detail checks

The [41 regions](Details.csv) were chosen on visible front views before painting. Each row measures **interior edge agreement** and color in those areas. A region can include more than one type of mark. The percentages are location checks on familiar views. They cannot rate the artistic quality of a fold or identify an ornament by name.

| Focus | Checks | Prior edges | New edges | Prior color | New color | Checks ≥92 edges |
|---|---:|---:|---:|---:|---:|---:|
| [Linework](Review/Linework.png) | 8 | 54.33% | 91.12% | 81.24% | 96.50% | 5 |
| [Folds](Review/Folds.png) | 10 | 44.32% | 90.21% | 89.76% | 98.42% | 7 |
| [Ornaments](Review/Ornaments.png) | 11 | 56.13% | 97.03% | 84.17% | 96.73% | 11 |
| [Hair](Review/Hair.png) | 12 | 58.54% | 94.22% | 89.73% | 98.26% | 9 |

All 41 checks contained reference edges. On the detail sheets green indicates a nearby counterpart, orange a missed reference contour and blue an extra painted contour. Fine strokes can change a thin border by one pixel without changing its apparent direction. Inspect the image and both error types.

## What changed during the pass

The [pen experiment](PenTrials.csv) uses 36 distinct pieces from those regions and tests the three repeat cameras. The same object-space renderer evaluates broad and fine stroke stages to isolate refinement from UV filtering. Adding narrow marks changed interior edges from **90.27% to 92.70%** and color from 97.06% to 97.53%. They improved edges on 35 of 36. The corresponding Painter exports reached 92.44% edges and 97.58% color after mask filtering and UV sampling.

The [tone study](BlendTrials.csv) keeps the palette and marks fixed, with a wider filter restricted to nearby colors. The softer variants never replace the official results.

| Variant group | Main color | Soft color | Main edges | Soft edges |
|---|---:|---:|---:|---:|
| [Hair](Review/BlendHair.png) | 98.20% | 98.12% | 92.57% | 90.50% |
| [Six outfits](Review/BlendCloth.png) | 97.93% | 97.92% | 96.38% | 89.44% |

## Method and limits

The subjects were familiar from earlier work. The [test plan](Plan.md) uses face-safe visible original model renders 0–9 for numerical fitting. Earlier paintings, benchmark views, source textures and source UVs were excluded from paint construction. The 97 standalone face entries were omitted, with conservative exclusions on 18 mixed pieces. Geometry and independently prepared receiving UVs were held fixed. The new camera was rendered after the [lock](lock.json). The results cannot establish performance on an unfamiliar photograph or a differently proportioned body.

The procedure proposed new chisel marks, tapered cuts, ellipses and ovals in the target object's coordinates. It compared the change in render error for whole candidate strokes over the working views, testing directions, widths, lengths and swatches. This is automated reference fitting with extensive numerical feedback. No reference imagery was projected. No freehand brush strokes were used. [Stroke plans](Plans) preserve 2,704,220 accepted marks, including later overpainting. Stages one to four establish forms. The last two sweep narrow strokes in several directions.

Grayscale receiving masks were made at 2048 × 2048. Painter 12 combined 7,801 native Base Color fills across 82 selected projects and exported the PNGs. Two additional projects hold 12 tone variants. Layers are organized by ink. A shared fill can affect several motifs. Use the saved plan or an extra mask when editing a single fastener. Only Base Color was authored. [Turn checks](Review/Turn.png) and [fold checks](Review/FoldCheck.png) show eight pieces with an illustrative directional light. Their lit views are for inspection only.

The repeat cameras are (24°, −12°), (−126°, 19°) and (71°, 43°), averaging 96.50%, 96.81% and 96.44%. The new view is (−37°, 16°), with 97.50% color and 93.22% edge agreement. Each 320 × 320 view uses one minus the mean absolute sRGB channel difference on common foreground divided by 255. Multiply by silhouette intersection over union and average the camera products for match. Average silhouette overlap is 99.10%. Interior Canny contours are counted in both directions within two pixels per axis. Two empty edge sets receive full credit. A high result at this scale can hide stepped tones, small gaps and inaccurate recesses at native size.

The gallery needs the adjacent Stroke03 directory for the prior comparison column. Keep the six [packed libraries](Blender) beside Assemblies.blend. The [80 assembly scores](Assemblies.csv) are averages of member pieces. They cannot verify contacts or shadows between assembled parts.

## Guided revisions and verification

[Guided study notes](Guided/Notes.md) · [Six revisions](Guided/Revisions.png) · [Painter project](Guided/Books/Refinement/Refinement.spp) · [Packed Blender file](Guided/Blender/Refinement.blend) · [Local jacket study](Guided/Local/Comparison.png)

All six first revisions were evaluated together on the same front checks, with the remaining checks unchanged. Linework reached **94.75%** and folds **95.72%** after review. They are outside the blind totals. The separate local jacket edit kept the hem clean while improving repeat color. Individual details can still fall below 92%.

The [Painter audit](audit.log) reopened all 84 study projects, including identical copies of the two interrupted projects. Re-exporting those copies reproduced all 12 affected PNGs byte for byte. The gallery uses the verified copies so the user can open them independently. [Blender verification](library.log) checked the packed map hashes, dimensions, receiving UVs and 169 linked placements. The first new-angle render exhausted memory and produced an empty image. [Six smaller sections](recovery/strips.log) preserved the camera and pixel scale. All [491 replacement views](recovery/restore.log) contained foreground. The repeat measurements stayed unchanged.