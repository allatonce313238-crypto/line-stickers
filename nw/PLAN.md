# Nw LINE Stickers: plan

**New chat / new computer? Read this whole file first, then continue from "Next step".** Reply in Thai. Keep replies short.

## Status (2026-12-03)
- Branch `claude/nw-clumsy-merchant-cat` created from the finished Ert branch (so the other sets, references and tools are all here).
- Character master prompt written: `MASTER-PROMPT.md`.
- Four ChatGPT prompts for the character sprite sheets written (not generated yet): `sheet1-turnaround.md`, `sheet2-head-expressions.md`, `sheet3-pack-props.md`, `sheet4-poses.md`.
- 24-sticker idea list written, waiting for the user's approval: `stickers-plan.md`.
- Sticker common prompt block: `prompts/_common.md`.
- NOTHING has been generated with ChatGPT yet.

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
- Hat or no hat (the key art may show a pointed tip behind the pack; the master says no hat).
- Footwear (boots or bare paws).
- Cauldron as a new prop (used in stickers 17 and sheet 4 pose 9).
- Keep "no text in the art" and "no tears" from the other sets?
- Sticker list approval (`stickers-plan.md`).
- Pronouns (default: avoid).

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
2. **Outfit and pack:** olive scarf with gold clasp, cream tunic, brown belts, belt pouch; the pack has the same family of items (chests, scrolls, herbs, bottles in red/blue/green/amber/purple/pink, paw-print tag); no hat, wings or new accessories.
3. **Style:** true pixel art with visible square pixels and one consistent pixel size, never smooth.
4. **Pose and set fit:** matches the approved idea, reads at small size, clearly different from the other stickers.
5. **Rules:** no text, no white border, no tears, no magenta on the character or effects, effects never white.
6. **After cleanup:** check the transparent PNG on dark and white for holes and leftover key color.

## LINE sticker specs (from `tools/make_sticker.py` and the earlier sets)
- Sets of 8/16/24/32/40 stickers; each sticker max 370×320 px, main image 240×240, tab image 96×74. Check the current LINE guideline page before submitting.

## Next step (Start here)
1. User answers the "Still to confirm" list (short answers are enough).
2. User opens a new ChatGPT chat, attaches the three reference images, pastes the master block + `sheet1-turnaround.md` prompt, and sends the result back; Claude reviews it and lists fixes (raw image saved to `nw/incoming/`).
3. After Sheet 1 is approved: Sheets 2, 3, 4 (separate chats), then build `references/attach-nw.png`, then stickers in order from `stickers-plan.md`.
