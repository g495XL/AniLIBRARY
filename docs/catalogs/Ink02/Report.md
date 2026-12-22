# Faces and hair | Blind pass 02

[Compare all 254 subjects](Index.html) · [Four close comparisons](Detail.png) · [Every change](Change.csv) · [Current scores](Results.csv) · [Angles](Angles.csv) · [Contour evidence](Contours.csv)

Both hair collections exceeded 92% mean contour agreement on three withheld views. Every collection mean for face features, hair color, overlap and overall match held or improved. Individual exceptions remain. The main metric allows a two-pixel displacement at 320 × 320.

| Blender file | Subjects | Hair contours, first → second | Overall match, first → second | Hair contours ≥ 92% |
| --- | ---: | ---: | ---: | ---: |
| [FaceStudy](FaceStudy_Painted.blend) | 95 placements | — | 98.85 → 99.62% | — |
| [LiteB](LiteB_Painted.blend) | 127 hair only | 91.90 → **94.76%** | 95.96 → 97.57% | 104/127 |
| [LiteC](LiteC_Painted.blend) | 31 visible face and hair pairs | 91.68 → **96.18%** | 97.07 → 98.20% | 28/31 |
| [C001](Index.html#C001) | 1 visible hair, no expression | 97.21 → 98.94% | 96.11 → 97.58% | 1/1 |

All 32 LiteC hairstyles together averaged 96.26% on contours. The earlier LiteB mean stored in the CSV is 91.9048% and rounds directly to 91.90%. The previously published 91.91% used an intermediate rounded value. The LiteB increase is 2.85 percentage points. The paired LiteC increase is 4.49 points.

## View and edit

Open the [gallery](Index.html) locally. Filter by ID or feature, sort by weakest contours and choose a camera or a stage. **Show first pass** changes the image while the score panel keeps the new results and the numeric comparison. The first-pass switch relies on the adjacent InkStudy folder. The design observations are the original reference notes, loaded for review after the second freeze. The score changes and review notes describe this pass.

The packed Blender copies are separate from the masters and first pass. Use Material Preview or a render for the inner-cap color. Solid texture mode can show the external pigment on both sides. The LiteB heads remain unpainted. LiteC is intended for the supplied hair and head together. Do not assume covered skin is ready for a hair swap. Direct Blender renders are available for [the faces](FaceStudy-preview.png), [LiteB](LiteB-preview.png) and [LiteC](LiteC-preview.png).

There are 286 native 2048 × 2048 Base Color exports, 1,134 Painter fills and 848 mask effects across 36 books. Each nonuniform set uses a ground and value-separated color layers made from the new 3D stroke art. A mask can control several regions. For an isolated edit duplicate a layer, add a local selection and repaint only the chosen feature. Select the painted object in Blender to see its Paint set and Painter project properties. A paired C set uses a D set with the same number for skin.

The drive had little free space. Eight saved native projects were retained and reopened for verification. One additional book was rebuilt and checked. All 36 books keep their meshes, sources, grayscale masks, manifests and tested rebuild path. The loose maps are in [Color](Color/). The full records are in [Books](Books/).

| Ready Painter projects | Contents |
| --- | --- |
| [B_01](Books/B_01/B_01.spp), [B_02](Rebuilt/B_02.spp), [B_07](Books/B_07/B_07.spp), [B_14](Books/B_14/B_14.spp), [B_16](Books/B_16/B_16.spp) | B001–016, B049–056, B105–112 and B121–127 |
| [C_05](Books/C_05/C_05.spp), [C_07](Books/C_07/C_07.spp) | C017–020 and C025–028 with their corresponding heads |
| [F_08](Books/F_08/F_08.spp), [F_09](Books/F_09/F_09.spp) | F057–072 including the soft blush studies |

To regenerate a compact project on this machine, finish the current Painter session and use [Rebuild.ps1](Rebuild.ps1) from the Ink02 directory. Replace the book ID with the gallery entry. The command checks the inputs, launches a dedicated Painter session, verifies the fill and mask counts, then saves into Rebuilt. It refuses to overwrite an existing rebuild. B_02 was tested from its compact inputs.

```powershell
.\Rebuild.ps1 -Book F_02
```

Painter flagged a pending change after exporting B_14. That session was saved separately as B14Session.spp before reopening and exporting the original B_14.spp. Use the book linked above for the frozen version.

## What improved and what still needs work

![Reference, first pass and second pass](Detail.png)

- **Blush.** On the [12 preselected faces](Blush.csv), average absolute RGB error in smooth under-eye regions fell from 3.59 to 0.84 levels out of 255, a 76.6% reduction. All 12 improved. The broader cheek windows including ink fell from 8.49 to 3.33. In F067 the nested pink bands became a continuous warm fade. The lower lashes, small marks and smile now separate from it. Some fine hatching in F065 is still too soft. The smooth-region high-frequency residual is 0.69 against 0.88 in the reference, so there is some oversmoothing.
- **Fine pale strands.** On [18 selected hairstyles over 54 held frames](White.csv), mean absolute brightness error on 156,430 pale pixels near a dark separator fell from 11.20 to 7.78 levels, about 30.6%. The fraction still above the brightness threshold rose from 87.11% to 90.96%. C017 went from 74.04% to 88.55% retained and B121 from 79.68% to 91.59%. B014, B036 and B118 had slightly higher brightness error. The test also picks up pale ornament edges. It cannot count individual hairs.
- **B109.** The lining now ends cleanly at the white fringe. The bright-and-dark alternation still loses contrast at grazing angles. Its contour match is 99.63% but the overall match is 90.37%, the only LiteB result below 92% for overall match. The weakest hair view is 88.63% at 72° / 38°.
- **Flat masses and small accents.** In B124, fine false lines spread through the gold inset beneath the dark spikes. Its contour score fell to 43.07%. In C023 a tiny pink iris accent on the hair-associated surface was lost. Only 52 reference edge pixels contributed to one view and the other two views had no detectable hair contours. Its 66.67% shows the sensitivity of sparse evidence. C017 has a stray pale mark beneath the chin from below. Inspect the actual pictures.
- **Individual changes.** All 127 LiteB hair matches and 31 paired LiteC overall matches improved. LiteB contour scores improved on 115, declined on 11 and tied on one. All 31 paired hair contour scores improved. FaceStudy F012 and F071 declined by 0.24 and 0.59 points on expression score. Five paired face subscores also declined, most on C014 at 0.97 points. The largest drops and every other change are in [Change.csv](Change.csv). The gallery highlights exceptions. No corrections were made after review.

## Controls and scoring

The same subject set and the broad failure types were familiar. All painting observations were fresh model displays. The original texture PNGs, original UVs, earlier stroke plans, scored renders and prior results files were excluded from painting. The previously prepared independent receiving geometry and its blank UV layout were reused. The unpainted row was excluded. FaceStudy used the expressly requested face studies and LiteC expressions. All held reference frames were rendered after sealing the new maps.

A program fitted complete 3D marks to permitted working views. This was **numerically assisted painting**. The brush chose one pigment and opacity profile for an entire mark, fitting the combined color change across working views. It replayed 5,107,173 marks on the receiving meshes without camera projection. Blender furnished reference displays. Substance 3D Painter 12 assembled editable texture fills and effects and exported the maps. This was neither a freehand-only exercise nor an evaluation of arbitrary unseen art styles.

Compared with the first pass, the brush can blend a full range of pigments. Hair used 18 working angles with three samples per pixel and improved silhouette alignment. The hair front is a working view with different sampling between passes. The front face checks use the same feature window as before. The extra cameras and alignment changed alongside the brush, so the full gain cannot be attributed to any one technique.

| Independent check | LiteB | LiteC pairs |
| --- | ---: | ---: |
| Earlier mean color → current | 97.89 → 98.63% | 96.88 → 97.86% |
| Earlier mean overlap → current | 98.02 → 98.93% | 97.96 → 99.07% |
| Earlier hair match → current | 95.96 → 97.57% | 94.91 → 96.96% |
| New texture alone, contour agreement | 94.49% | 96.18% |
| New material, earlier framing, contour agreement | 94.51% | 95.92% |
| New material, earlier framing, hair match | 96.33% | 95.03% |
| Exact edge locations, nonempty views | 73.06% | 73.26% |
| Within one pixel, nonempty views | 91.91% | 93.36% |
| Within two pixels, nonempty views | 94.70% | 95.96% |

The [fixed-framing check](Fixed.csv) verified pixel-identical withheld hair references and matching geometry and UV files for both runs. It applied the first pass alignment to the new frozen textures. Both contour means still passed, and both hair matches improved. Some of the main score gain comes from placement. A separate uniform reverse color was supported by working views for 30 hair materials. The texture-only check disables that branch.

Standalone front face color went from 98.98% to 99.54%, and contour agreement from 98.71% to 99.70%. The separate whole-head oblique match rose from 99.08% to 99.35%. Visible LiteC faces averaged 99.44%, up from 99.23%. The 31 paired results average face and hair equally. C001 is reported separately.

Color is 100 times one minus the mean absolute sRGB channel error on shared foreground divided by 255. Hair match averages color multiplied by fractional foreground intersection over union across three held angles. The face score equally weights front color and internal contours in the visible feature window. Images are measured at 320 × 320. Angles 10, 11 and 12 are 25° / −13°, −125° / 21° and 72° / 38°. Contours use a 3 × 3 Gaussian at sigma 0.65, Canny 32/65, two-pixel erosion of shared coverage and two-direction hits in a square window. The earlier metric gives a perfect tie to two empty edge sets. The strict check excludes those views and retains unilateral misses. There were 377/381 nonempty LiteB and 88/93 nonempty paired LiteC views.

The extra wash test uses symmetric ellipses below the eyes on 512-pixel fronts. A local five-pixel grayscale range below 16 defines a smooth area. The pale-strand check uses reference luminance at least 195 next to a drop of 50 within two pixels on common hair interiors. Both checks are descriptive and keep their own sample masks. They do not alter the headline scores.

[Protocol](Protocol.md) · [Regions](Regions.md) · [Broad and fine stages](Stages.csv) · [Freeze manifest](lock.json) · [File verification](verified.log) · [Painter verification](audit.log) · [Rebuild verification](Rebuilt/painter.log)

