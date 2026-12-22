# KingOfC · face and mask study

[Open the Blender master](KingOfC-DynamicHead.blend) · [Watch the six-second loop](KingOfC-Blinks.mp4) · [Get the lighter FBX](KingOfC-Face.fbx)

## Where to look

| Blender scene | What to do |
| --- | --- |
| 01 · Blink study | Press Space to play at 24 fps. Pause on frame 15 for a full blink, 54 for the open jaw, 77 for the upper mask eye and 83 for the lower mask eye. The action loops across frames 1–144. |
| 02 · Roblox pose library | Frame 0 is the supplied resting smirk. Scrub 1–25 to isolate each facial pose. Inspect the string properties on Head_Geo and the matching timeline markers. |
| 03 · Manual controls | Select **Face Controls** in the Outliner and open **Object Properties → Custom Properties**. Adjust **MaskUpper**, **MaskLower** or **BlinkAll** between 0 and 1. Reset them before testing another expression. |

The eyes in the raised plate share the character's right blink in the Roblox mapping. The independent mask sliders belong to the Blender study. The armatures have separate actions and share the artwork and mesh. Use the viewport overlays menu to inspect bones if hidden. See the Blender text block **START HERE** for the full map.

## What changed

The supplied kingofc.blend contained a static mesh and an external 1,024 × 1,024 atlas. It had no facial rig. The hair, face and plate were combined. The original was kept intact. The master preserves the source's graphic brow angles, red eyes, cheek ink and toothy smirk. The underlying head was rebuilt, the raised mask was adapted from its own source geometry and the supplied face artwork was reused. The UV footprint and its filter margin were packed into the file. No new face painting or hair geometry was added.

## Isolate the right pieces

The supplied object had 7,704 vertex records and 3,975 triangles in one material. Grouping triangles by spatially coincident positions, with a five-decimal weld for analysis at this scale, separated a 3,178-triangle hair mass, a 451-triangle open head and a 346-triangle eye plate. UV connectivity alone split the front and rear of the skull. Test the components visually before committing. Coincident positions can also join unrelated pieces.

A front view suggested a complete head. The rear view revealed that hair hid missing geometry. Preserve silhouette and eye spacing, infer the covered volume from the intact profile and record the inference. This study used a rounded cylindrical profile with a new rear and caps. The graphic marks came from the existing face UVs. A footprint mask retained relevant source texels and a small filtering margin. No new facial paint was needed.

## Change the blink mechanism when the ink stretches

First attempt: compress the printed mask eyes on the existing mesh. The diagonals pulled the ridges into the eye and left distorted sclera. Stronger weights aggravated the distortion.

Retained method:

1. Record inner/outer corners and separate upper and lower curves on each eye. For a raised mask, test against the frontmost surface of the mask, independently of the skin below it.
2. Fit narrow upper and lower lid bands to the open contours. Construct a shared closure curve between the contours with a slight bend. Re-sample surface depth at the open and closed positions. Give depth its own deformation component so the lid glides across the curved relief. Keep an ink strip at the moving edge.
3. Use independent upper-mask and lower-mask controls for authoring. Combine them into the correct side's mapped blink for Roblox. Here the mask is on the viewer's left, so it follows the character's RightEyeClosed. Keep the separate mix controls out of the exported FACS names.
4. Check the silhouette and gaps at open, halfway and closed poses from both turns. Inspect eyelid slivers at real display size and test the blink with gaze down. Never count a shrunken iris alone as closure.
5. Check cheek and chin support across the full expression blends. This study initially folded the cheek and chin triangles. Smoothing the falloff across the mouth boundary and reducing excessive travel removed the flagged normal reversals for the tested controls and blends.

## Study results and limits

The dense source study contained 4,572 vertices and 8,712 triangles. The separate export preserved denser samples around eyes and lips while thinning less active areas. It had 2,057 vertices and 3,762 triangles on Blender reimport. Each independent mask control moved 228 vertices in the master. The combined blink, individual controls and neutral reset were checked in Blender. The moving lids are intentionally separate open surfaces. The mouth uses a dark deformable strip between the lips, with no deep oral cavity. The gaze range is limited by the original illustrated eyes. Normal checks cannot certify absence of intersecting surfaces.

The FBX retained 25 non-neutral keyed poses plus Neutral, the facial root, texture and mesh properties on Blender reimport. The lighter asset has no fitted Roblox outer cage. Studio behavior, accessory fit and Marketplace acceptance remain separate tests.

## What I verified

- Reopened the packed master in Blender 5.0.1. All 25 non-neutral poses changed evaluated vertex positions. All 85 manual driver channels were valid. Resetting controls restored neutral with zero measured displacement.
- Checked front, side, rear, top, underside and three-quarter views. Reviewed solid, wireframe, flat color and two lighting directions. Checked both lids together and independently. The crown and rear were reconstructed because the original geometry was incomplete under the hair.
- Both meshes passed the rest-to-pose triangle orientation comparison for each isolated key, the combined downward blink and the happy and sad test blends. This does not exhaust every possible slider mix.
- Reimported the head-only FBX into a clean Blender session. It contained one mesh and one 56-bone armature, a maximum of four influences per vertex, a packed 1,024-square texture, the Head → DynamicHead hierarchy, the frame map and motion across frames 0–25.
- Before a Marketplace submission, fit a compatible head outer cage, test attachments on the intended avatar, inspect imported FaceControls and run the actual Studio checks. No asset was uploaded or published.

## Frame map

| Frame | Control | Frame | Control |
| --- | --- | --- | --- |
| 0 | Neutral | 13 | RightInnerBrowRaiser |
| 1 | LeftEyeClosed | 14 | LeftLipCornerDown |
| 2 | RightEyeClosed | 15 | RightLipCornerDown |
| 3 | EyesLookDown | 16 | LeftLowerLipDepressor |
| 4 | JawDrop | 17 | RightLowerLipDepressor |
| 5 | Pucker | 18 | EyesLookLeft |
| 6 | LeftLipCornerPuller | 19 | EyesLookRight |
| 7 | RightLipCornerPuller | 20 | EyesLookUp |
| 8 | ChinRaiser | 21 | LipsTogether |
| 9 | ChinRaiserUpperLip | 22 | LeftLipStretcher |
| 10 | LeftCheekRaiser | 23 | RightLipStretcher |
| 11 | RightCheekRaiser | 24 | LeftUpperLipRaiser |
| 12 | LeftInnerBrowRaiser | 25 | RightUpperLipRaiser |
