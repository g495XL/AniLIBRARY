# HairStudyNew • 218 head studies

Open [Review.html](Review.html) beside the plates_final folder. Search for a study code or the numeric MeshPart ID. The arrows step through each filtered list. Click any strip to enlarge the six views. The first row is the reference, the second is the blind study, and the third is the compact copy. The regular R6 head is shown in blue-gray to distinguish it from the hair. All comparisons use geometry only.

| Section | Placements | Blind master | Compact study | Surface F1 | Near-head fit | Hair silhouette |
|---|---:|---|---|---:|---:|---:|
| A · Regular | 59 | [BlindA](BlindA.blend) | [FittedA](FittedA.blend) | 69.20% | 49.14% | 93.02% |
| B · Mixed hair and accessories | 127 | [BlindB](BlindB.blend) | [FittedB](FittedB.blend) | 76.48% | 60.09% | 94.18% |
| C · Supplied head and hair | 32 | [BlindC](BlindC.blend) | [FittedC](FittedC.blend) | 44.59% | 39.23% | 84.60% |
| All placements, equal weights | 218 | | | 69.83% | 54.07% | 92.46% |

Each Blender file is a grid. Search the Outliner by code, select the hair and press Numpad period. Each hair is a mesh parented to its copy of the fixed Male_Head from r6 blender rigs FIXED.blend. The heads share mesh data. The source rig has no armature. Work on a duplicate. All full-resolution studies precede reduction. Fitted A–C are reduced and locally repaired versions with no source surface transfer. The folder also retains intermediate work.

## Blind protocol

HairStudyNew.blend contains one joined object. To make individual view sets, the rendering tool used group labels from the matching NewHairStudy OBJ and checked spatial correspondence with the Blend geometry. It read the source to separate and render placements. The modeling process received the studio-lit RGB views and their camera calibration, the placement IDs and the fixed head. It received no source vertex positions, face lists, topology statistics, depth buffers, wireframes or cross-sections. This is a calibrated multi-view study. Single-photo performance may differ substantially.

The regular row ran first. Each placement used 144 untextured images at 192 × 192 from three turntable sweeps. Stereo correspondence, silhouette carving and surface nets produced new sculpt meshes. The workflow adjusted ridges from visible lighting, estimated a seat for the head, cut the inner opening and relaxed contact zones. The crowns, parts and locks were reconstructed by script. Thin surfaces, interior roots, separate tips, ornaments, open ribbons and overlapping layers are the main weaknesses. Repeated placements remain separate, so 218 entries need not represent 218 unique designs.

The blind Blend files were saved, hashed and reopened. Membership, nonempty geometry and finite positions were verified for every pair. The comparison tool required all three matching hashes before exporting the geometry for inspection. The renderer, blind reconstruction and scoring code are separate. The original Blend was read with automatic scripts disabled and never saved. No texture or material edits were made.

## How to interpret the scores

- **Surface F1** uses 4,096 area-weighted samples each way with fixed seeds and nearest-triangle distances. A sample passes within 1% of the reference hair bounding-box diagonal. F1 is the harmonic mean of precision and coverage. The same tests at 0.5% and 0.02 units appear in the CSV. No best-fit alignment was used for the reported scores.
- **Near-head fit** uses the same 4,096 area-weighted points on the regular head. Compare each point's nearest distance to each hair. Include points within 0.15 units of either hair. Fit is the percentage with an absolute gap difference of at most 0.05 units, about 4.2% of head width. This measures gap agreement. It can favor a build that reproduces an original intersection. Rest intersections are checked independently.
- **A and B** have no supplied head position. Both sides use the same blind seat and scale. Fifty-two standalones used a uniform size adjustment before comparison. These scores measure agreement on the chosen rig and cannot establish an artist's intended anchor.
- **C** has a supplied head. After locking the builds, the inspection tool selected the likely head component and estimated its center by fitting the regular rounded head profile. Several source heads are partial. The blind placement stays fixed while the original hair is measured relative to its own head. The median center error was 0.074 units. Non-head objects, including ornaments and occasional face details, remain in the comparison group. The automated separation can leave remnants or remove close-fitting tips.
- **Silhouette** is the mean intersection over union of six aligned hair-only masks at 224 × 224. The regular head is excluded. This outline measure misses internal layers and surface ridges.
- **Compression** preserved 99.85% mean outline overlap against the blind master. The compact studies averaged 69.81% F1 and 53.99% fit against the references. Maximum individual totals including one head were 6,867 vertices and 13,406 triangles. The grid files contain many separate pairs. All reopened compact meshes passed the rest intersection and over-shared-edge checks. 152 have open borders, including cut inner edges. Inspect seams, small floating pieces and merged locks before reuse. No shoulder, neck or motion tests were run.

## What the topology inspection taught

| Section | Median hair width / head width | Depth / head width | Height / head width | Median original triangles | Median separate islands |
|---|---:|---:|---:|---:|---:|
| A | 1.69 | 1.51 | 2.62 | 3,988 | 20 |
| B | 1.93 | 1.78 | 2.32 | 3,945 | 9 |
| C | 1.59 | 1.51 | 1.55 | 3,344.5 | 6.5 |

Dimensions include fitted scale and ornaments. Ratios describe this set and should not be imposed on a new design. The head measures about 1.198 units across and 1.202 high. Across all placements the median original hair group used 7,609 stored vertices but only 1,938 distinct positions at five-decimal precision. Splits can encode seams and shading. Preserve separate shells when their gaps or overlap convey the shape.

- [A020 · part 634](Review.html#A020) has one connected source shell. Its main spikes survived with 86.81% F1 and 79.01% fit. Thin tips still rounded off.
- [A001 · part 174](Review.html#A001) has 87 source islands. A 93.47% outline overlap coexists with only 37.57% F1 and 13.70% fit. Plan the inner cap, rear fan and separate tapered rows before sculpting these styles.
- [A032 · part 649](Review.html#A032) has 23 islands. The paired braids retained an outline of 94.18% but reached only 21.67% fit. Keep the crossing order and sculpt the gaps between lobes.
- [B025 · part 66](Review.html#B025) has a high hat. Its outline can dominate the measurements. Assess the under-brim hairline separately from hat height and hanging ends.
- [C005 · part 708](Review.html#C005) exposed a large anchor error. Its surface F1 was 24.69% on the head and 61.24% in the original camera frame. A simple shift can improve surface agreement while leaving the interior opening wrong.

Among standalones, 24 single-island originals averaged 79.86% F1 and 63.28% fit. The 65 with at least 20 islands averaged 69.41% F1 and 50.97% fit. The compact reconstructions have a median of one island. Additional sculpt density alone cannot restore the absent overlaps.

## Audit files

[Scores.csv](Scores.csv) contains the original IDs, dimensions, stored and welded counts, islands, boundaries, head shifts, fit scales, precision, coverage and both stages. Vertices and triangles in the columns named vertices and triangles include the regular head. The columns v, t, finalV and finalT are hair-only. Silhouette and fit values are percentages. Border counts and edge diagnostics use triangulated geometry. Original connectivity groups positions rounded to five decimals. Head-to-hair overlap counts are triangle pairs. Frame metrics for C compare in camera space as a diagnostic only. Blind and fitted JSON files record checksums and individual pair budgets. Use a fresh directory for a repeat study and keep post, audit, results, original topology and this report away from any new blind trial.

## Separate guided C trial

[Guided C](RefitC.blend) uses the head centers measured after inspection. The same photographic drafts were cut again around the regular head at the measured locations, with a revised inner margin and small-fragment cleanup. The guided compact file averaged 69.69% surface F1 and 41.89% fit. Fit rose for 22 of 32 compared with the blind masters. These figures are outside the blind totals. The original camera-frame diagnostic averaged 68.41% F1 and 37.18% fit. The guided trial changed both anchor and cutout, so these comparisons do not isolate a single cause.

For new paired references, line up the visible lower head before shaping the crown and retain that seat across all cameras. Judge the temple opening, forehead, ears and nape individually. Use a continuous underlayer for support where the design calls for one and build distinct outer shells for repeated spiky tiers, braid crossings and flyaways. Recheck per-region head clearance before reduction.
