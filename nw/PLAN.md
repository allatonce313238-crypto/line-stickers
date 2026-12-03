# Nw LINE Stickers: plan

**New chat / new computer? Read this whole file first, then continue from "Next step".** Reply in Thai. Keep replies short.

## Status (2026-12-03, handover to a new session)
- Repo `allatonce313238-crypto/line-stickers`, branch `claude/nw-clumsy-merchant-cat` (created from the finished Ert branch; pushed; the other sets, references and tools are all here).
- Done: character master prompt, four sprite-sheet prompts, the 24-sticker idea list, the common sticker block, reference images, user decisions on hat / feet / cauldron / text / tears.
- NOT done: nothing has been generated with ChatGPT yet; the 24-sticker list is not approved; `tools/make_sticker.py` has no magenta key option yet.

## Files (read in this order)
1. `PLAN.md` (this file)
2. `MASTER-PROMPT.md`: the character description block pasted at the start of every ChatGPT chat.
3. `sheet1-turnaround.md` → `sheet2-head-expressions.md` → `sheet3-pack-props.md` → `sheet4-poses.md`: ChatGPT prompts, in this order.
4. `stickers-plan.md`: the 24 sticker ideas + hat / tear / text proposals (pending approval).
5. `prompts/_common.md`: block that ends every sticker prompt + processing notes.
6. `references/`: banner, pixel crop, painted key art. Other characters: `ert/`, `mangkorn/`, `mx/`, `earth/` folders in this repo; Mx originals in `allatonce313238-crypto/team-kpi-dashboard`, branch `claude/line-stickers-bg-dicut-302vim`, folder `line-stickers/` (read-only).

## How the user works (important)
- Replies in Thai, short. Do not guess: if a request is unclear or information is missing, ask first; if unsure, say where. Do not invent facts, names or steps.
- The user makes the images in ChatGPT and sends them to Claude; Claude reviews, saves raw files to `nw/incoming/`, processes only after approval, and tells which parts were checked and which could not be checked.
- If the user sends an image or file, first describe what is really seen, then ask if still unsure what they want.

## The project
- **Nw** (full name **Namwan**, spelled "Namwan" in the party banner), "the Clumsy Merchant": calico cat merchant and potion-maker with a gigantic backpack full of wares. 4th character of the Fluffy Party, after Mx, MawKorn and Ert.
- The party banner (`references/party-members-banner.png`) shows the other members for later sets: Max (Shielder), Earth/Ert (Great Wizard), Mangkorn (Shapeshifter), Namwan (Clumsy Merchant), Lcky (Assassin), i-Ploii (Fighter).
- Format (user's choice): **24 static LINE stickers**, varied poses, everyday expressions that show the character's identity. Not every sticker needs Nw, and not every sticker needs a full body. Include the basic set like Mx / MawKorn / Ert (hello, OK, no, thank you, sorry...) plus signature merchant / potion / clumsy stickers.
- Folders: prompts `nw/prompts/`, raw ChatGPT images `nw/incoming/`, finished stickers `nw/stickers/`, references `nw/references/`.

## References (what each image really is)
- `references/party-members-banner.png`: pixel-art "Party Members" banner, 556×188. Namwan is the 4th portrait. Small and blurry, but it is the pixel-art version of Nw.
- `references/nw-pixel-crop-x8.png`: Namwan cropped from the banner and enlarged 8× (nearest-neighbour, so still blurry): white and orange calico cat, brown eyes, winking, holding a blue round flask with pink liquid, huge brown backpack with a purple bottle and a tan roll on top.
- `references/nw-key-art-painted.png`: painted anime-style illustration, 1280×804, Nw running up castle stairs with the huge backpack. NOT pixel art: use it for shapes, outfit and prop details only.

## Decisions made by Claude (the user said "recommend, then do it"): redirect me if you disagree
1. **Style = pixel art**, like Mx, MawKorn, Ert and the banner. The painted key art is a design reference only.
2. **Branch base = the Ert branch**, not an empty branch: it already holds the other sets, the rules, `tools/make_sticker.py` and the reference images the new chats need.
3. **Four sheets, not three**, because the backpack is the signature: Sheet 1 full-body turnaround (front, 3/4, side, back 3/4, back + no-pack views + palette), Sheet 2 head turnaround + 10 expressions, Sheet 3 backpack and props, Sheet 4 twelve action poses. Each in its own ChatGPT chat (the MawKorn sheets drifted when too much was attached).
4. **Sheet background = flat light gray**; **sticker background = magenta #FF00FF**, NOT green: Nw wears green and carries green potions, and `tools/make_sticker.py` removes green. The tool must get a key-color option first (see `prompts/_common.md`).
5. Prompts say "Nw", never he/she: the user has not given pronouns.

## Still to confirm with the user
- Sticker list approval (`stickers-plan.md`), including which hat, tear or text ideas to add.
- Sticker background magenta #FF00FF (decision 4 above) and the Sheet 3 hat list (only the chef hat and bunny-ear hat came from the user).
- Pronouns (default: avoid).

## Decided by the user (2026-12-03)
- **Hat:** normally NO hat, but Nw can wear one: the backpack holds many hats for different jobs (chef hat, bunny-ear hat, other occupation hats). Hat stickers are welcome.
- **Feet:** bare paws, no boots.
- **Cauldron:** allowed, but a minor prop, not the main theme.
- **Text and tears:** NOT banned. The old rules existed only because ChatGPT adds too much of both. Default is none; when Claude thinks a sticker is better with a tear or a short text, Claude PROPOSES it to the user first. The user adds them by hand when not sure.

## Rules from the user (carried over from Ert and MawKorn, follow every time)
1. **Claude NEVER edits the art itself**: no captions, recolours or cropping out parts. Every art change goes back to **ChatGPT**. Background removal + fitting with `tools/make_sticker.py` is allowed (packaging only).
2. **Show new ideas to the user BEFORE sending anything to ChatGPT.** Only generate what the user approved.
3. Remove the background only after the user approves the raw image.
4. Review every image thoroughly against the checklist and list the fixes before replying.
5. Send the user an overview image of each batch (they follow from the phone too).
6. Prompts go in the Claude chat as text in a code block (ChatGPT can't read private repo files): attach images instead.
7. Keep replies short. ONE commit at the end of a big batch.
8. Never change Notion or send anything to Kling without an explicit "go".

### Review checklist (every image)
1. **Face vs Sheet 1:** white face, orange head patch in the same place, big round amber-brown eyes with white shine, pink inner ears and nose, rosy cheeks with the tiny orange whisker streaks.
2. **Outfit and pack:** olive scarf with gold clasp, cream tunic, brown belts, belt pouch; the pack has the same family of items (chests, scrolls, herbs, bottles in red/blue/green/amber/purple/pink, paw-print tag); no boots (bare paws), no wings or new accessories; a hat only if the sticker idea says so.
3. **Style:** true pixel art with visible square pixels and one consistent pixel size, never smooth.
4. **Pose and set fit:** matches the approved idea, reads at small size, clearly different from the other stickers.
5. **Rules:** no white border, no text or tears unless the approved idea includes them (then check they are small and correct, not excessive), no magenta on the character or effects, effects never white.
6. **After cleanup:** check the transparent PNG on dark and white for holes and leftover key color.

## LINE sticker specs (from `tools/make_sticker.py` and the earlier sets)
- Sets of 8/16/24/32/40 stickers; each sticker max 370×320 px, main image 240×240, tab image 96×74. Check the current LINE guideline page before submitting.

## Next step (Start here)
1. Claude gives the user, in the chat as ONE code block, the full text to paste into ChatGPT for Sheet 1: the master block from `MASTER-PROMPT.md` + the task prompt from `sheet1-turnaround.md`, and names the three images to attach (`references/party-members-banner.png`, `nw-pixel-crop-x8.png`, `nw-key-art-painted.png`). Short answers from the user to "Still to confirm" can come at the same time.
2. User generates Sheet 1 in a new ChatGPT chat and sends the image; Claude describes what it really sees, reviews it against the checklist, lists the fixes, saves the raw file to `nw/incoming/sheet1-turnaround-v1.png`, and does NOT process anything yet.
3. After Sheet 1 is approved: save it as `references/sheet1-turnaround-final.png`, update the master block, then Sheets 2, 3, 4 (each in its own new chat, only the approved Sheet 1 attached; Sheet 4 with Sheet 1 only).
4. Build `references/attach-nw.png` (Sheet 1 + Sheet 2 in one image, like `ert/references/attach-ert.png`).
5. Get the sticker list approved, add the magenta key option to `tools/make_sticker.py` (test on one approved image), then make stickers in order, one prompt at a time.
6. At the end: main image 240×240, tab 96×74 (user picks), `nw/line-upload/`, ZIP, one commit + push.

## Message to paste to start the new session
> อ่าน nw/PLAN.md บน branch claude/nw-clumsy-merchant-cat แล้วทำโปรเจกต์สติกเกอร์ Nw ต่อ ตอบภาษาไทย
