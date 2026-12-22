# KingOfC-Gaze · four-eye dynamic head

## In Place1

The display is Workspace → KingOfC-Gaze → Head. Select Head, press F to frame it and change Color in Properties. Leave Transparency at 0. SurfaceAppearance uses the 2048 × 2048 RGBA image in Overlay mode. Transparent pixels show Head.Color. The eyelids use the same base color as the rest of the exposed skin. The mask, eyes, markings and mouth keep their own colors.

To check a direction manually, use Edit mode. Select FaceControls under Head and move EyesLookLeft, EyesLookRight, EyesLookUp or EyesLookDown from 0 to 1. Reset each before testing the next. Directions are character-relative. LeftEyeClosed closes the uncovered eyes, RightEyeClosed closes the two mask eyes. The four eyes move together. The narrow slanted sockets limit vertical travel and can stretch the iris outline near the edges.

## Camera tracking

KingOfCCameraEyes is a LocalScript in StarterPlayer → StarterPlayerScripts. Press Play, switch to the client view and move the camera around the front of the display. It is positioned high above the baseplate alongside the previous study. For an easier test use the client free camera if available or move the anchored display near your spawn in Edit mode first. Moving the camera position matters. Rotating it in place keeps the same point relative to the eyes.

The script converts the current camera position to head-local coordinates, maps the viewing angle to four FaceControls channels and smooths the result. The eyes relax when the camera moves behind the head. Each viewer sees their own gaze. Smaller YAW_LIMIT and PITCH_LIMIT values make the response stronger. SPEED controls smoothing. Reserve the four gaze channels for the script during Play. Other facial animations can still blink or move the mouth.

The LocalScript runs in experiences where you install it. It does not travel with a Marketplace avatar item. To target a different displayed model with a Head and FaceControls, edit TARGET. Use one unique target name under Workspace.

## New place

1. Import KingOfC-Gaze.fbx with Uses Cages and Add to Workspace on. Leave uploads off while testing. Keep the 2K PNG as a fallback. The preview may show black until Overlay is set.
2. Select the freshly imported KingOfC-Gaze model. Paste KingOfC-GazeSetup.luau into the Studio Command Bar in Edit mode and run once. This converts Head_Geo to Head, moves the imported texture to the overlay, adds the study's Classic scale and estimated attachment offsets, and anchors the display root. The script is for this standalone import only.
3. Create a LocalScript under StarterPlayer → StarterPlayerScripts, name it KingOfCCameraEyes and paste KingOfC-CameraEyes.client.luau into it. Press Play.
4. To repeat the head check, run KingOfC-GazeValidate.luau in the Edit mode Command Bar. Check Output. Adjust attachments for the target body before publishing.

## Study notes

The old texture baked irises into the face. Moving nearby skin gave weak gaze. Four separate eye surfaces now share one head mesh and atlas. The rig slides their inner vertices along the sloped openings while retaining the original blinking bands. The FBX round trip retained 3,986 head triangles, 88 bones, the fitted 335-vertex cage and 25 poses plus neutral. Compared with the original, the pupils travel about 45% of the opening width between horizontal limits. Blender frames 0, 1, 2, 3, 18, 19 and 20 are neutral, exposed blink, mask blink, down, left, right and up. For the Blender preview, use the Preview skin node in the material. Unhide the cage and include it for re-export. Connect the PNG directly to the Principled base color for FBX export.

Studio confirmed skin changes, blinks and gaze on the local import. The individual Head validator passed after the display setup. In Play mode the script responded to left, right, above, below and centered camera positions. Full avatar fit, Marketplace moderation and publication were not tested.

[Roblox skin tone guidance](https://create.roblox.com/docs/avatar/character-bodies/specifications#custom-skin-tone) · [FaceControls](https://create.roblox.com/docs/reference/engine/classes/FaceControls) · [AlphaMode](https://create.roblox.com/docs/reference/engine/enums/AlphaMode)
