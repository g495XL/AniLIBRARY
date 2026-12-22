# AniTexture · Blind study 01

[Browse all pieces](Index.html) · [Scores](scores.csv) · [Assembly membership](sets.csv) · [Reproduction notes](../anitexture/references/study.md) · [Cadet design exercise](Transfer/turn.png)

## Delivery

Open the [clothing](Clothing.blend), [hair](Hair.blend), [anatomy](Anatomy.blend), [armor](Armor.blend), [accessories](Accessory.blend) or [non-blocky](Nonblocky.blend) library in Blender. Use the Outliner to select a piece by its full ID, then Frame Selected. Flat texture shading shows the authored colors. Each file has packed base-color images and independent UVs on triangulated copies. Keep [Assemblies.blend](Assemblies.blend) next to the libraries. Its 169 linked placements make up 80 catalog groups after facial exclusions. Group scores average the painted components. No separate occlusion score was computed for a combined set.

In [Painter](Painter), AT01 through AT31 each group up to 16 meshes. Each ready file gives the IDs in row-major order from upper left. The catalog maps are 512² each. They form a 4 × 4 atlas in a 2048² SPP. The base layer is an edge-preserving smoothed image. The dark and light layers add local deviations through complementary masks. The empty brush layer is for later corrections. These are editable reconstructions of visible color. The original artist's layers and roughness, metal, normal or height maps were not recovered. The scored files are the independent PNGs in paint, before import into Painter. No claim of pixel-identical SPP re-export.

## Test design

The original model was rendered as unlit base color through Blender. No original UV layout, texture PNG or source image data was inspected or sampled directly. The renderer used the existing material internally. The target meshes received new UVs. Ten working cameras included the six axial views and four obliques. A script projected these visible colors onto each replica, rejected occluded samples and weighted competing cameras by orientation. Unobserved texels used a nearby observed 3D sample. On average 13.25% of covered UV pixels needed inference. This can cross nearby surfaces. The result demonstrates multi-view copying. It does not measure brush skill or performance on a new photograph.

The mesh selection used the later repaired versions wherever available. The geometry itself is source-guided. The initial independent Web.blend test had holes around the crown. Compare [early 293](meshpart293.png) with [repaired 293](review/meshpart293.jpg). This is a blind test of paint on the later geometry.

97 face entries were excluded. An initial clothing diagnostic exposed a face on meshpart190 and was discarded. The final pass also protected 18 mixed entries including companion heads and a second mouth. The protective volumes exclude 95,211 triangles from paint and mask corresponding image regions in the test. Conservative boxes hide some neighboring hair and garment detail. [Protected front views](protection.jpg) show these exclusions. The gallery blanks projected boxes, while Blender uses an unpainted neutral material on protected triangles. The 97 standalone face meshes were never included in the paint libraries.

[Lock file](blind-lock.json) records the mesh and map hashes before new views were rendered. Test angles in degrees were (24, −12), (−126, 19) and (71, 43) in yaw and elevation. Review images show the working front row followed by those three tests. The second column uses an independent software rasterizer on the new UVs and colors. The final column highlights color differences in orange and silhouette disagreement in cyan. JPEGs are for review. Scoring used the underlying 320² buffers.

## Results

| Category | Pieces | Combined match | Color | Silhouette | Edge agreement |
|---|---:|---:|---:|---:|---:|
| Accessories | 12 | 96.12% | 96.49% | 99.62% | 95.00% |
| Anatomy | 66 | 96.25% | 97.18% | 99.02% | 95.78% |
| Armor | 70 | 96.41% | 97.38% | 98.98% | 95.11% |
| Clothing | 203 | 97.01% | 97.81% | 99.17% | 95.66% |
| Hair | 104 | 98.67% | 98.70% | 99.97% | 95.21% |
| Non-blocky | 36 | 93.65% | 97.03% | 96.46% | 92.96% |
| All | 491 | **96.90%** | **97.76%** | **99.10%** | **95.29%** |

Match multiplies shared color similarity by silhouette intersection over union for each view, then averages views and pieces equally. Color is one minus the mean absolute channel difference divided by 255 on the common foreground. Difference = 100% − match. The mean difference was **3.10%**. On average, 88.78% of shared pixels fell within a 12-level mean RGB error. Edge agreement counts interior Canny edge pixels with a counterpart within two pixels in either direction, pooled over both sets of edges per view. Empty edge pairs receive full credit. This tolerant diagnostic is separate from the main score.

The median piece scored 98.23%. 31 fell below 90%. The worst, [meshpart583](review/meshpart583.jpg), scored 79.35%. The coat has missing side and lower panels, plus smeared gray lapels. Do not hide these gaps with painted shadows. Reserve any repaired version for a new comparison.

## Independent design exercise

[Cadet in Painter](Transfer/Cadet.spp) · [Cadet in Blender](Transfer/Cadet.blend) · [Turnaround](Transfer/turn.png) · [Construction](jobs/transfer.py)

This is a separate design, derived from visual study of fitted uniform 534 and painted on the differently proportioned 367. The paint is built from spatial rules and individually specified shapes. No image sampling or projection is performed by the design script. A different closure, tension folds, belt and rear yoke were designed for the new body. The transferred outfit was inspected in front, oblique and rear views. It has no blind similarity score. A non-Roblox photograph remains a separate real-world test.

## Verification and records

Blender reopened the six category files, checked packed PNG hashes and verified linked assembly counts. See [library log](library.log) and [triangle counts](verified.json). Painter reopened 31 plates and the Cadet project and checked expected fill counts, sources and masks. See [Painter log](verification.log). The [style survey](style.json) covers all 491 masked front views. Use [AniTexture](../anitexture/SKILL.md) for new work. Keep the locked study separate when refining paint.
