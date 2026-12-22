# KingOfC • Four-eye illusion

## Try it in Studio

In the current place select Workspace → KingOfC-Parallax → Head and press F. Orbit left and right in Edit mode. Watch the ruby irises against the rims as you move. The apparent follow comes from the shape of the eye. No Play session or script is required.

## Fresh import

1. Extract the ZIP. Import KingOfC-Illusion.fbx with Studio's 3D Importer into Workspace. Preserve the rig, facial animation data, cage and texture. Keep upload off for a local test. Check that the model is named KingOfC-Illusion and Head_Geo has FaceControls and a WrapTarget.
2. Select that new model. Paste KingOfC-IllusionSetup.luau into the Studio Command Bar once in Edit mode. It sets up the overlay, Classic scale and approximate attachments. Check attachment fit on your target avatar. If the texture is missing, assign KingOfC-Parallax.png to the head's SurfaceAppearance ColorMap and use Overlay. Change Head.Color to preview skin tones.
3. Run KingOfC-IllusionValidate.luau from the Command Bar and inspect Output. Both helpers are for editing and testing only. Leave them out of the wearable.
4. Leave all EyesLook values at zero for the orbit test. Then test individual gaze controls and LeftEyeClosed and RightEyeClosed from 0 to 1 and reset. In Blender use frame 0 for neutral, 1 and 2 for blinks, 3 for down and 18–20 for left, right and up.

## Study notes

I inferred the technique from visual samples of the provided MOV, especially the turn around 6–8 seconds. I kept the original eye design. The orbit preview shows the visible mesh before the final invisible cage adjustment.

## Passive following eyes, four-eye gaze and colorable skin

Use this for an optical illusion on a wearable head. The KingOfC reference MOV showed a rotating close-up around 6.05–7.55 seconds. The iris appeared to move relative to the lid as the view changed. The clip shows the result only. The following method was developed on the supplied model.

1. Keep the aperture and blink edges in front of the iris. Shape a shallow concave eye surface inside each opening. Pin the outer edges to the rim, recess the center along the viewing axis and taper the depth into the whites. Under an oblique view the iris shifts relative to the foreground rim. A first estimate of apparent shift on the rim plane is recess depth times the tangent of the viewing angle. The illusion weakens at neutral and can break at grazing angles.
2. Use separate depths for different openings. In KingOfC the two exposed eyes used 0.038 and 0.026 Blender units and the two raised mask eyes used 0.079 and 0.067 relative to the local surface. Each patch used seven columns by five rows plus two tips. Derive values from socket width, lid clearance and the target viewing arc. Preserve the surface under each moving iris when sampling FACS destinations.
3. Inspect the backing at both turns and from below. In this study hidden face ink first protruded through the mask. Move the hidden surface away and bring the plate forward as needed. Deeply recessing the whole cheek dents the silhouette. Remove duplicate printed whites behind the inserts to prevent a second white crescent. Keep a dark backing and recheck cage clearance and eye landmark projection after repositioning the mask.
4. Keep authored gaze separate from the optical effect. The 2K atlas has four separate iris regions. The interior vertices slide with EyesLookLeft, EyesLookRight, EyesLookUp and EyesLookDown. Keep the moving lids in front and test both eye closures with downward gaze. The character's RightEyeClosed drives both mask eyes. The passive effect needs no camera LocalScript or per-frame driver. Do not ship a tracker in a passive build.
5. For colorable skin, use a 2048-square RGBA PNG with exposed skin and skin-colored eyelids transparent, shaded areas partly transparent and details opaque. In Studio assign it to SurfaceAppearance.ColorMap, set AlphaMode to Overlay, clear any duplicate MeshPart texture after transfer and leave the head opaque. Test Head.Color at several values. A black import preview can indicate missing overlay setup.
6. Verify the illusion at frame 0 with no animation, or in Studio Edit mode with all four gaze values at zero. Orbit the camera position across both sides and above and below. Keep framing and distance consistent. Check the apparent shift against the rim and confirm the control values stayed at zero. Test active gaze and blinks separately. Reimport the FBX, check its embedded image and pose map, and repeat validation on the actual Studio copy. The KingOfC parallax FBX has 3,986 head triangles, 88 bones and a 335-vertex cage. A pass from an older version does not transfer to the new mesh.
7. A visually closed blink can still fail validation. In the KingOfC study, eight cage landmarks on the exposed side needed to line up with the moving lid bands. Check triangle orientation after narrowing the gap. Two faces folded back until points 103 and 55 moved laterally by +0.020 and −0.020 on Blender X respectively. These indices apply only to this mesh. The corrected Studio head passed the head check. The matching FBX was checked separately by reimporting it in Blender. Repeat Studio validation after fresh imports.
