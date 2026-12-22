# AniTexture · Pass 05

[Interactive comparison](Index.html) · [Four examples](Compare.png) · [Packed Blender collection](Blender/Study05.blend) · [Protocol](Plan.md) · [Frozen manifest](lock.json)

**Linework and folds both passed the 92% mean target.** This is a new blind repaint of all 36 pieces in the 41 established detail checks. The rest of the 491-piece catalog was outside this test. Both versions were evaluated again on the same pieces. No guided correction was applied.

## What changed

| Fixed front crops | Pass 04 edges | Pass 05 edges | At least 92% | Pass 04 color | Pass 05 color |
|---|---:|---:|---:|---:|---:|
| [Linework](Review/Linework.png) | 91.12% | **96.31%** | 7 / 8 | 96.51% | 97.71% |
| [Folds](Review/Folds.png) | 90.21% | **96.19%** | 9 / 10 | 98.42% | 98.81% |
| [Ornaments](Review/Ornaments.png) | 97.03% | **97.08%** | 11 / 11 | 96.73% | 97.01% |
| [Hair](Review/Hair.png) | 94.22% | **94.22%** | 9 / 12 | 98.26% | 98.26% |

These figures measure contours inside fixed **working-front** crops on a 320-pixel frame. The check accepts a corresponding edge within two pixels along each axis. It counts both directions and erodes the common foreground before Canny detection. All 41 reference crops contained edges. Several checks come from the same object. Each crop has equal weight. [Individual measurements](Details.csv) include both missed and extra pixels.

As a sensitivity test, [one-pixel agreement](Tolerance.csv) rose from 87.22% to 93.84% for lines and 87.49% to 94.01% for folds. Exact pixel agreement rose from 66.87% to 76.75% and 67.56% to 78.08% respectively. These stricter tests use the same saved exports. None influenced the paint.

## Independent angles

| 36 pieces, paired cameras | Prior match | New match | Prior color | New color | Prior edges | New edges | Within 12, prior → new |
|---|---:|---:|---:|---:|---:|---:|---:|
| Original three withheld angles | 97.11 | **97.30** | 97.58 | 97.78 | 92.44 | 93.83 | 89.77 → 90.92 |
| Fourth, −37° / +16° | 97.14 | **97.38** | 97.62 | 97.86 | 93.44 | 94.64 | 89.16 → 90.52 |
| New, +52° / −17° | 96.89 | **97.16** | 97.38 | 97.64 | 91.95 | 93.34 | 87.72 → 89.22 |
| Five-angle average | 97.07 | **97.29** | 97.55 | 97.77 | 92.54 | 93.90 | 89.24 → 90.50 |

Percentages use common-foreground mean absolute sRGB channel error. Color equals one minus that error divided by 255. Match multiplies color by silhouette intersection over union for each camera before averaging. The five-angle difference from 100 is 2.71 points and the mean silhouette overlap is unchanged at 99.50%. Within 12 counts foreground pixels with mean absolute channel error at most 12. The weakest mean camera for match was +71° / +43° at 97.07%. The lowest three-camera piece match was 85.67% on meshpart492. [Results](Results.csv) cover the three repeat angles and [Angles](Angles.csv) contains both versions for every view.

## What I see in the paintings

- **Coat lining, meshpart590.** The bright vertical front trim and the plain inner panel are different surfaces. The previous horizontal mottling is gone. The linework crop moved from 72.53% to 99.12%. The same improvement appears on obliques. Facing, stroke count and antialiasing changed together, so the size of the gain cannot be assigned to facing alone.
- **Dark trousers, meshpart635.** The broad diagonal roll reads more clearly. Edge agreement reached 100% on just 131 reference edge pixels. The original has smoother intermediate values. A perfect edge match here leaves visible tonal steps.
- **Red jacket, meshpart618.** The waist still has stray pale marks. The front crop reached 90.18%, with 604 extra and 69 missed contour pixels. Try isolating the hem, lapel and undershirt by receiving component on a future attempt. Another global sharpening pass risks reinforcing the error.
- **Dark sleeve, meshpart469.** The narrow contact under the ridge still fades too early. 81.94% edges with 84 missed and zero extra pixels despite 99.55% color. Preserve an independent tapered contact and soften the raised roll separately.
- **Cost of the change.** Three linework, two fold and three ornament checks declined individually. All three ornament drops were below 0.40 points. The crossed collar on meshpart460 gained color but lost 1.43 points of whole-view edges over five cameras. The small gold pendant still reads red. A rare accent can disappear from a 16-ink palette. Check inventory and hue separately from edges. The three hair controls below 92% were meshpart164, meshpart323 and meshpart552. The test preserves the group averages but does not certify every piece.

## How the test was run

Only the ten permitted working renders of the familiar models and the face-filtered receiving geometry with independent UVs informed the paint. Three pieces used fitted receiving geometry and 33 used the existing evaluated recreations. No original texture, UV or earlier painting was used as a paint source. No image projection, original-surface sampling or freehand painting. The system numerically fitted whole object-space marks using 16 observed swatches. Their masks were drawn in the receiving UVs. Adobe Substance 3D Painter 12 composited editable Base Color fills and exported all 36 maps at native 2048 × 2048.

The 17 linework and fold pieces used a whole-piece comparison of fresh standard and facing-restricted marks. Larger and smaller tips, shadow weighting and seven mask widths were compared on eight of the ten working views, with extra weight on front and back. A color and outlier limit constrained the decision. No crop coordinates were passed to this selection. All 17 chose facing restriction plus the shorter tip. The other 19 were painted anew as standard controls. The final plans retained 292,356 marks, including overpainting. Painter grouped them into 575 fills with 539 masked layers. Editing an ink can affect more than one garment feature.

For the 17 experimental pieces, [replaying stored stages](Stages.csv) across five withheld views gave 93.07%, 94.82% and 95.17% interior edges after the broad, directional and short marks respectively. The final Painter exports gave 94.99% on that subset. The short step improved mean color from 97.91% to 97.93% before compositing. It reduced edges on four of those pieces. Compare final texture sampling separately from direct geometric replay.

All six [Painter projects](Books/) and the exports were hashed before the comparison. The fifth angle was rendered after this lock. Saved projects reopened with their expected texture sizes, fills and mask effects. Portable replay regenerated all 539 mask arrays exactly and refitted two plans. The Blender collection was saved, reopened and checked against the export hashes. All faces were excluded. A mixed hair mesh retained 2,941 protected triangles with a blank material in Blender. See [Painter audit](audit.log), [mask replay](replay.log) and [Blender checks](verified.json).

The study measures numerical reconstruction of familiar models. A new character from a single illustration requires independent landmark drawing and hypotheses for hidden regions. No result here measures that ability directly.
