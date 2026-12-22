# AniTexture 04 · Test plan

Reuse the independent target meshes and receiving UVs, omit the 97 face-only entries and mask the 18 mixed pieces as before. Use rendered visible model views 0 through 9 only for painting. Exclude the original UVs, raw source maps, prior paintings, benchmark views and previous results. Lock all selections before grading.

Try for at least 92% on each category, color similarity and interior edge agreement. Keep the three repeat views and the original 320-pixel metric. Add a fourth view at −37° yaw and +16° elevation after the lock. Also record bidirectional interior edge agreement within two pixels for each working-front detail family in jobs/targets.py. Selected front details are diagnostics on observed views. They do not measure unseen-view fidelity. Equal weight per marked rectangle. Report empty edge sets separately. Track false edges, missed edges and color independently.

Construct independent object-space marks using shape, direction, scale and a limited palette. Evaluate whole candidate strokes by the change in rendered appearance across working angles. No projection, extracted source masks or pixel tracing. Preserve a coarse stage for comparison and keep the geometry and palette fixed through refinement. Confirm output through Substance Painter and reopen saved projects.

Hypotheses to test

- Long thin strokes should keep piping connected. Extra short dashes will increase false contours where a band is already smooth.
- Folds narrow toward their anchor. A wide return plus a tapered dark cut should explain the visual weight better than repeating a single crease width.
- An isolated bright dot is weak evidence for hardware. A dark seat, colored body and small glint should restore its outline without lightening the cloth around it.
- Hair locks follow a local arc. Directional cuts should restore interruptions between locks. Uniform texture noise should be rejected when it raises contour count without agreement.
- A stronger edge score with lower color agreement can mean overly dark marks. Report regressions even where the combined score rises.
