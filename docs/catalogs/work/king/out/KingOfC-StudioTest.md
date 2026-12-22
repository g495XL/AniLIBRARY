# KingOfC · Studio test

Use KingOfC-Fitted.blend and KingOfC-Fitted.fbx for the latest cage. The earlier KingOfC-Caged import is the comparison model.

## What changed

The [Roblox Blocky Character reference](https://create.roblox.com/docs/avatar/dynamic-heads/test) provided Head_OuterCage. Its 335 vertices, source UV layout and topology were retained. The first cage failed on the character’s right blink even though the mask visibly closed. The revised eight-point opening follows the upper mask eye’s moving lid bands. Both mask eyes still close with RightEyeClosed. Keeping the lower cage coordinates at their original precision avoided a degenerate triangle near the lips.

## Test in Place1

The original FBX import generated FaceControls and HeadWrapTarget. In Edit mode, the exposed eyes and both mask eyes blinked, the jaw opened, and zero restored the original expression. The head-only import initially lacked R15 naming, scale and attachments. A separate copy named KingOfC-Fitted uses an editable revised cage, a Head MeshPart, Classic scale metadata and estimated attachment positions. Studio's ValidateUGCBodyPartAsync for Head returned PASSED on this copy. The neck and accessory positions still need checking against the intended body. The place has not been saved or published.

## Repeating the test

Import KingOfC-Fitted.fbx with Uses Cages enabled. In Explorer select the newly imported model and run the supplied KingOfC-Setup.luau in Studio’s Command Bar if you want a separate copy with the same R15 metadata. It preserves the imported model. Inspect Head → FaceControls. Set RightEyeClosed, LeftEyeClosed and JawDrop to 1 separately, returning to 0 each time. Check the copy against the intended avatar before submission.

The final FBX was checked by Blender reimport. It retained the 335 cage positions within 0.000001 Blender units, one cage UV layer, 56 bones, 25 moving poses plus neutral and the 2048-square PNG. The Studio pass was measured on the in-memory revision. A fresh import of this final FBX and full avatar or Marketplace validation are separate tests.
