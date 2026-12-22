# KingOfC · Blender to Roblox Studio

Use **KingOfC-Studio.fbx** to try the existing export. To change the face or repeat the export, use **KingOfC-Studio.blend**. This lighter source has a single scene, the pose library. The denser 2K master also contains a blink demo and manual controls. Neither of those scenes belongs in this FBX.

## Try the FBX in Studio

1. Open a blank test place. Choose **File → Import** or **Home → Import** and pick **KingOfC-Studio.fbx**. Keep **KingOfC-2K.png** nearby as a fallback. The FBX also embeds it.
2. In the preview, check the size, orientation, texture and skinning. The raised mask belongs on the viewer’s left when facing the head. Leave **Scale Unit** at **Studs** for this first check. Turn **Upload to Roblox** off for a local test.
3. Keep rig detection enabled. For this standalone head, start with **Custom** if the importer needs a choice. **No Rig** discards the rig. This file has no R15 body. Keep automatic body setup and UGC validation off for this test. Review warnings before clicking **Import**.
4. Expand the imported model in **Explorer**. Look under the head MeshPart for a generated **FaceControls**. If present, select it and use **Properties** to try each row below. Start from zero, raise one value to 1, then return it to zero.

| Control | What to look for |
| --- | --- |
| LeftEyeClosed | The uncovered eye pair closes. |
| RightEyeClosed | Both mask eyes close together. |
| JawDrop | The mouth opens. |

If FaceControls is missing or motion fails, check **Output** for the first facial import warning. Recheck the mesh name, custom properties, facial root, animation range and active action. Creating an empty FaceControls by hand cannot recover missing data. A visible model alone confirms only the mesh import. If the material is blank, check the embedded texture warning and the matching PNG before changing the UVs.

## Re-export in Blender 5.0

1. Open **KingOfC-Studio.blend**. In Object Mode, keep both **Head_Geo** and **Joints** selected. Press **A** over the 3D Viewport to reselect both in this two-object file.
2. Keep Start **0**, End **25** and **24 fps**. Check frames 0, 1, 2 and 4 for neutral, left blink, right blink and jaw opening. Return to 0. The two independent mask sliders are Blender authoring controls in the master. The exported RightEyeClosed pose combines them.
3. Choose **File → Export → FBX (.fbx)**. Give your revision a new name and use these settings.

| Panel | Settings used for this file |
| --- | --- |
| Path Mode | Copy, then enable the Embed Textures icon beside it |
| Include | Selected Objects on, Mesh and Armature, Custom Properties on |
| Transform | Scale 1.00, Apply Scalings **FBX Units Scale**, Apply Unit on, −Z Forward, Y Up. Keep scene Unit Scale 1.00. |
| Armature | Add Leaf Bones off. Keep Only Deform Bones off. |
| Animation | Animation and Key All Bones on. NLA Strips, All Actions and Force Start/End Keying off. Sampling Rate 1.00, Simplify 0.00. |

4. Click **Export FBX**. Repeat the Studio checks above. For a Blender round trip, import into a blank file with Animation Offset 0 and inspect the mesh properties and the take. The target is one mesh with 3,762 triangles, 56 bones, Head → DynamicHead, a packed 2048 × 2048 texture, and Frame0 through Frame25.

## Scope

This is a head-only study for import testing. It has no fitted outer cage, full body or accessory attachments. Studio facial playback and Marketplace acceptance require separate verification. No upload is necessary to inspect the local FBX.

Roblox documents [Blender FBX export](https://create.roblox.com/docs/avatar/character-bodies/export), [Importer settings](https://create.roblox.com/docs/studio/importer), [testing dynamic heads](https://create.roblox.com/docs/avatar/dynamic-heads/test) and [outer cage requirements](https://create.roblox.com/docs/avatar/dynamic-heads/specifications).

