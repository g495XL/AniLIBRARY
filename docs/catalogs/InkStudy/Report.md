# AniTexture | FaceStudyNew and HairStudyNew

[Browse 254 subjects](Index.html) · [Design notes for every subject](Observations.md) · [Examples](Examples.jpg) · [Painter books](Books/) · [2K exports](Color/)

Direct renders of the packed Blender files show [F003, F053 and F067](FaceStudy-preview.png), [B004, B016 and B109](LiteB-preview.png) and [C013, C017 and C026](LiteC-preview.png).

## Open the work

| Blender copy | Contents | Main match | Mean difference | At least 92% |
| --- | --- | ---: | ---: | ---: |
| [FaceStudy](FaceStudy_Painted.blend) | 95 head placements | 98.85% | 1.15% | 95/95 |
| [LiteB](LiteB_Painted.blend) | 127 hairstyles, heads left bare | 95.96% | 4.04% | 122/127 |
| [LiteC](LiteC_Painted.blend) | 31 visible expressions paired with hair | 97.07% | 2.93% | 31/31 |
| [LiteC C001](Index.html#C001) | Hair over a plain cheek, scored on hair only | 96.11% | 3.89% | 1/1 |

The front face test uses a working view. Hair is judged from three withheld views. The scores describe different properties. They cannot establish unaided drawing accuracy or predict the score on an unrelated character. All 31 paired LiteC heads receive equal weight for hair and visible face, even when the visible area is small. LiteC hair alone averages 94.91% for these heads and 94.95% with C001 included.

Start at [C013](Index.html#C013) for a paired study. For the closest inspection of cheeks or eyelashes, choose **Close-up** and open the image. The reference is on the left and the new Painter export is in the middle. Orange shows the mean absolute RGB channel error, reaching full orange at 65 byte levels. Blue shows pixels with different silhouettes. **Stages** shows the model, broad strokes, fine plan and final Painter export from left to right. The color chips are the actual Painter fills. Hover for their hex colors.

The Blender copies open in flat texture view. Use front orthographic view and frame a selected object. Each painted mesh has a Paint set and Painter project custom property. C013 uses C013 for hair and D013 for the head. Open Books/C_04/C_04.spp for that pair. Each book groups up to eight sets. The Blender images are packed. Editing the loose PNGs does not refresh a packed image. Work on a duplicate to keep the scored version intact.

## What the comparisons show

- **Eyes and expressions.** In [F003](Index.html#F003), the dark upper lid cuts across the iris while the lower rim stays fine. This makes the gaze read without a heavy perimeter. At larger scale, the outer lashes and smile are less continuous. [F006](Index.html#F006) shows why a glasses frame should be drawn separately from the lash. [F053](Index.html#F053) has such large opposing socket planes that it reads even with a small palette.
- **Cheeks and subtle transitions.** In [F067](Index.html#F067), a 94.46% result still leaves visible steps in the blush beneath both eyes. Repeated flat fills approximate a soft wash poorly. The tiny hatches disappear into uneven pink bands. A feathered mask beneath independent hatch marks would put the softness and the hard accents under separate control. Check F007, F024, F048 and F064–F066 at the same scale.
- **Hair masses.** [B004](Index.html#B004) keeps the blue-black turn and broken highlight. [B016](Index.html#B016) separates a hue change along the length from the light band across it. [B033](Index.html#B033) reads from its dark red underside before the small pink accents. Inspect B023, B024, B029, B040, B065, B070, B097 and B124 from below for exterior strokes reaching the inner cap.
- **Fine strands.** [B109](Index.html#B109) is the weakest hairstyle at 87.94%. White fringes darken, merge or fill in. The two-pixel edge score is 97.47%, yet only 50.97% of shared pixels average at most 12 byte levels of error. Neighboring stripes can match each other's contours. Compare bright strand width, background gaps and local value as well as edge position. [B026](Index.html#B026) loses a fringe opening. A painted line cannot restore a silhouette gap.
- **Hair and expression together.** Compare [C025](Index.html#C025) with [C026](Index.html#C026). A small shift in brow angle, iris opening and cheek warmth changes the expression under a similar fringe. In [C017](Index.html#C017), the face scores 99.20% while the hair scores 86.47%. Violet seams between light spikes lose separation. C030 needs finer control of the small colored headpiece accents. The face can mask these problems in a joint score.
- **Swapping hair.** The paired heads were made for their supplied fringes. A Blender check with the hair absent revealed stray fringe colors under the hairline on C013, C017 and C026. The visible-face score cannot certify a scalp behind a different hairstyle. For a modular version, isolate and remove the transferred edge colors on a separate copy. Extend the underlying skin and check the head with and without the fringe.

The five LiteB misses were B026 at 89.94%, B039 at 91.97%, B084 at 90.42%, B109 at 87.94% and B121 at 90.47%. LiteC hair alone fell below 92% on C017 at 86.47%, C020 at 90.66% and C030 at 89.04%. Among the 31 pairs the lowest combined result was C017 at 92.83%.

## What was blind

Blender displayed the original models as flat base color with opacity. The rendering setup routed shader outputs for display and used slot IDs to group geometry. No original texture PNGs or UV layouts were opened as painting guides. FaceStudy used geometry-only copies with independent UVs. Repeat placements count separately. HairStudy supplied the visible reference, and the existing LiteB and LiteC models supplied the receiving geometry. The untextured row was omitted. Hair and head were fitted and scored by visible receiving surface. A change in occlusion can assign some error to the neighboring part.

This was a **computer-assisted reconstruction**. I examined the visible models and recorded the shape, palette and shadow decisions. A program numerically fitted a palette and whole, directional 3D marks against allowed rendered pixels. It used camera registration, target positions and surface normals. It did not paste a camera image onto the UVs, trace a source outline or transfer original texels. The final marks were rasterized on independent UVs. The program could use many small marks. This is a different exercise from drawing every stroke freehand by eye.

Standalone faces had a 512-pixel front and supplementary views. Hair had ten 320-pixel working views, including the crown, underside, profiles, back and diagonals. LiteC complexions also used a 768-pixel front. The masks encode up to 16 inks per set. Substance 3D Painter 12 built and exported the native Base Color stacks. There are 4,536 editable fills, 4,250 masks, 286 exports of 2048 × 2048 and 36 editable projects. A single ink can color several details. For a one-off change, isolate the feature on a new layer. The two [soft](Brushes/preview.png) and [angular](Brushes/Angular/preview.png) mask examples were drawn separately after scoring to demonstrate how to build new designs.

The [protocol](Protocol.md) and [feature windows](Regions.md) were fixed ahead of comparison. The [lock](lock.json) records plans, outputs, projects, geometry, working references and code. The evaluation cameras were rendered after the lock. No comparison-driven repaint is included. All three packed Blender files were reopened, and each image was matched to the corresponding export by SHA-256. All 36 saved Painter projects were reopened for [verification](audit.log). The lock, including all masks referenced in the project manifests, was checked again.

## How the measurements work

| Region | Mean color | Mean overlap | Mean edge agreement within 2 px | Score |
| --- | ---: | ---: | ---: | ---: |
| FaceStudy front features | 98.98% | — | 98.71% | 98.85% |
| FaceStudy full oblique | 99.09% | 99.99% | 98.05% | 99.08% |
| LiteB hair | 97.89% | 98.02% | 91.90% | 95.96% |
| LiteC visible faces | 98.81% | — | 99.65% | 99.23% |
| LiteC hair, paired heads | 96.88% | 97.96% | 91.68% | 94.91% |

- The frame is 320 × 320. Color is 100 times one minus the mean absolute sRGB channel error on common foreground divided by 255. Overlap is foreground intersection divided by union. Hair uses the mean of the per-angle products of color and fractional overlap. The full oblique check uses that same formula. Background earns no credit.
- The face window covers the central 87% of head width, from 25.4% of head width above the center to 39% below it. The window moves down on F068 and F076 for bundled accessories. A visible face score is the arithmetic mean of window color and interior edge agreement. The oblique is separate. LiteC uses only visible receiving-head pixels in the window. C001 has no measurable expression.
- Edges use grayscale, a 3 × 3 Gaussian with sigma 0.65 and Canny thresholds 32 and 65. Erode the common foreground by two pixels. Count edge pixels near the other drawing in both directions, then divide the total hits by the total edge count. A two-pixel square neighborhood allows small displacements and can overstate quality on dense strands. The original metric counts two empty edge sets as agreeing. The additional strict table omits these cases.
- Angle 0 is the working front. Angle 10 is 25° / −13°, 11 is −125° / 21°, and 12 is 72° / 38°. The weakest held views were F068 at 96.10% on 10 for the whole placement, B109 at 86.99% on 12 and C017 hair at 85.92% on 10.

### Extra contour check after freezing

| Region | Nonempty views | Exact | Within 1 px | Within 2 px | Contour pixels with mean channel error ≤ 12 |
| --- | ---: | ---: | ---: | ---: | ---: |
| FaceStudy features | 95/95 | 83.61% | 97.53% | 98.71% | 67.84% |
| LiteB hair | 377/381 | 60.46% | 87.79% | 91.82% | 73.94% |
| LiteC visible faces | 31/31 | 89.49% | 98.90% | 99.65% | 83.60% |
| LiteC paired hair | 91/93 | 58.53% | 87.69% | 91.50% | 71.59% |

These are averages per nonempty view. Both edge sets were empty in all three B003 views, B124 view 11 and C005 views 10 and 12. A contour in only one image still counts as a miss. Whole-subject, face-only and hair-only edge counts can differ considerably. Only 83/127 LiteB and 23/31 paired LiteC heads reached 92% on the original hair edge measure. Soft transitions may never trigger an edge. Inspect them visually.

### Where extra strokes helped

| Whole working front | Broad draft edges | Fine plan edges | Export edges | Broad color | Export color |
| --- | ---: | ---: | ---: | ---: | ---: |
| FaceStudy | 95.77% | 98.19% | 98.59% | 98.48% | 99.34% |
| LiteB | 90.59% | 94.65% | 93.70% | 97.75% | 98.13% |
| LiteC including C001 | 96.62% | 98.34% | 98.33% | 96.38% | 97.83% |

The extra strokes improve the front on average. LiteB loses nearly a point between the fine plan and the final filtered map. Check the exported map on the mesh before increasing the stroke count. A larger output alone cannot supply missing observations, repair a closed gap or turn discrete color bands into a smooth gradient.

[Scores and differences](Results.csv) · [Per camera](Angles.csv) · [Contour measurements](Contours.csv) · [Draft comparison](Stages.csv) · [Full observation list](Observations.md)

