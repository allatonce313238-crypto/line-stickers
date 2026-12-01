# Ert LINE Stickers — plan

**New chat / new computer? Read this whole file first, then continue from "Start here".** Reply in Thai. Keep replies short.

## STATUS: SET COMPLETE (2026-12-02)
- All 24 approved and in `ert/stickers/` (fur recoloured to black-grey with `tools/fur_recolor.py`; originals in `ert/stickers-original/`).
- LINE upload: `ert/line-upload/01.png`–`24.png`, `main.png` 240×240 and `tab.png` 96×74 (both from 04 Thank you, chosen by the user), all validated; ZIP `ert/ert-line-stickers-upload.zip`.
- Final list: 01 Hello, 02 OK, 03 No, 04 Thank you, 05 Sorry, 06 Roger captain, 07 Glasses push (meme), 08 Winged cat ride, 09 Landed! (caption), 10 Delay, 11 Captain announcement, 12 Eating, 13 Jet lag, 14 Good night, 15 Don't wanna work, 16 ทำงานแทนหน่อย, 17 Off work, 18 Day off, 19 ขี้เกียจจัง, 20 ตื่นเหอะ (Mx wakes Ert), 21 Sulking, 22 Payday, 23 Burn the work, 24 Bye.

## Old handover (2026-12-01, history only)

Done: **24 / 24** (09, 21, 22 added 2026-12-01 evening). Next step: get the user's answers to the questions below, then continue.

| # | Sticker | State | What's left |
|---|---|---|---|
| 01–08, 10–15, 17, 18 | (see list below) | ✅ approved, background removed → `ert/stickers/` | nothing |
| 09 | Landed | 🔧 | User must pick version: v1 `incoming/09-landed-v1.png` (paws holding hat on head) or v2 `incoming/09-landed-v2.png` (hat held up as parachute) + English caption: I'm here! / Arrived! / Landed!. Then **ChatGPT** adds the caption (v2: caption at the bottom). `stickers/09-landed.png` is v1 without text (placeholder). |
| 16 | Do it for me | 🔧 | Caption "ทำแทนหน่อยย" made by ChatGPT → `incoming/16-do-it-for-me-text-v1.png` (spelling OK). User: text floats too high → ask ChatGPT to move it down so it overlaps the top of Ert/hat. `stickers/16` = no-text placeholder. |
| 21 | Sulking | ❓ | `incoming/21-sulking-v1.png` (hugs knees, not tail). Waiting for OK. |
| 22 | Payday | ❓ | `incoming/22-payday-v1.png` (star eyes, gold sack, small fangs). Waiting for OK / remove fangs? |
| 23 | Wait a minute | ❓ | Idea only (prompt `prompts/23-wait-a-minute.md`), NOT generated. Waiting for idea approval. |
| 19, 20, 24 | — | ❓ | Need 3 NEW ideas. Offered (user has not chosen): A lazy "fighting!" cheer, B "never mind" floating on upturned hat, C working reluctantly at a pile of papers, D coffee before the flight, E bye-bye pulling a suitcase, F missing you hugging a plane pillow, G cute angry (puffed cheeks, no fangs). |

Rejected so far (don't offer again): annoyed, secretly happy, shocked, love (heart), love spell, congrats (clapping + fireworks), scared ×4 (fangs; arched; jump; hiding), angry MAX lightning (staff grip unfixable). Files in `prompts/rejected/`, `incoming/rejected/`.

After all 24: main image 240×240 + tab 96×74 (user hasn't chosen; suggested 01 or 08), check LINE rules, ZIP, commit + push.

## Rules from the user (follow every time)
1. **Claude NEVER edits the art itself** — no captions, recolours, cropping out parts. Every change (including adding text) goes to **ChatGPT**. Background removal + fitting with `tools/make_sticker.py --no-border` is allowed (packaging only).
2. **Show new ideas to the user BEFORE sending anything to ChatGPT.** Only generate what the user approved.
3. Remove the background only after the user approves the raw image.
4. Pixel art like the reference sheets (not smooth cartoon). Cute, no fangs/snarls. No white border, no tears, pure green #00FF00 background, face the viewer, no text unless the user asks.
5. Wizard outfit only — NO pilot items.
6. Send the user an overview image of each batch (they follow from the phone too).

## The project
- **Ert**: grumpy, lazy chibi black cat wizard (yellow hat, blue robe, gold staff). Third Fluffy Party character (after Mx, MawKorn).
- Insight: in real life Ert is an **airline captain** who **hates working**. Catchphrase: "ไม่อยากทำงานนนน ไปบินแทนได้ไหม".
- 24 static LINE stickers. Folders: prompts `ert/prompts/`, raw ChatGPT images `ert/incoming/`, finished `ert/stickers/`.
- Attach for every new ChatGPT chat: `ert/references/attach-ert.png` (head sheet + body sheet).
- Prompt = pose paragraph + the common block in `ert/prompts/_common.md`. Always send the FULL prompt (short prompts drift to a smooth cartoon style).

## How Claude drives ChatGPT (Claude in Chrome)
- ChatGPT chat used so far: https://chatgpt.com/c/6b0da123-3120-83ec-a931-04da6c94fa4b ("Generate LINE Sticker", reference already attached). A new chat works too: upload `attach-ert.png` first.
- Type the prompt (one line, no newlines → Enter sends), wait ~70 s.
- Download: ChatGPT only renders images near the viewport. Scroll the new image into view, then in the page run JS that fetches the `img[alt^="Generated image"]` blob and clicks an `<a download>` → file lands in `~/Downloads`, copy to `ert/incoming/NN-name-vN.png`. Keep browser batches under ~70 s (longer ones dropped the connection).
- For edits: upload the image (file input "Attach photos") + an edit prompt that says what to change and "keep everything else exactly the same".

## The 24 stickers (current)

| # | Sticker | Pose |
|---|---|---|
| 01 | Hello | bored half-lidded wave |
| 02 | OK | blue magic circle with the staff + thumbs up |
| 03 | No | arms crossed, red magic X |
| 04 | Thank you | tips the hat brim, reluctant |
| 05 | Sorry | hugs the hat, ears down |
| 06 | Roger, captain | 3/4, heels together, salute, no staff |
| 07 | Take off | rides the staff diagonally up |
| 08 | Winged cat ride | rides an orange winged cat |
| 09 | Landed | see Start here |
| 10 | Delay | sits on a suitcase with an hourglass |
| 11 | Captain announcement | microphone, bored |
| 12 | Eating | in-flight meal tray |
| 13 | Jet lag | eye bags, messy fur |
| 14 | Good night | asleep on a blue cloud, moon |
| 15 | Don't wanna work | tantrum hugging a pillow |
| 16 | Do it for me | holds out the staff, pleading eyes + caption "ทำแทนหน่อยย" |
| 17 | Off work! | leaps with joy, throws the book |
| 18 | Day off | hammock between staff and palm tree |
| 19 | ? | new idea needed |
| 20 | ? | new idea needed |
| 21 | Sulking | hugs knees, pouting (pending OK) |
| 22 | Payday | gold coin sack, star eyes (pending OK) |
| 23 | Wait a minute | reads book, one finger up (idea pending) |
| 24 | ? | new idea needed |

## History (short)
- 2026-11-30: list approved; first batch was smooth-cartoon → redone as pixel art (full prompt every time).
- 01–08, 10–15, 17, 18 approved and processed.
- 2026-12-01: user banned code edits (captions made with a script looked bad) and asked to see ideas before generation. Several replacements rejected (see Start here).
- 2026-12-01 evening: 09 = v1 + caption "Landed!" by ChatGPT (`incoming/09-landed-text-v1.png`) APPROVED → `stickers/09`. 21, 22 APPROVED → `stickers/`. 16 v2 (caption moved down onto the hat, by ChatGPT) → `incoming/16-do-it-for-me-text-v2.png`, waiting for OK. User wants ONE commit at the end.
- 16 v2 APPROVED → stickers/16. Done 20/24. Left: 23 (idea pending), 19/20/24 (ideas to choose).
- 2026-12-01: fur colour. All stickers are browner than the reference sheet (measured red−blue on dark fur: sheet ≈24, stickers 40–86). User APPROVED an exception: AFTER all 24 are done, Claude may recolour **only the main body fur** in code (shift dark reddish-brown fur toward the sheet's black-grey). Do not touch boots, belt, book pouch, suitcase, palm tree, coin sack, the orange winged cat, eyes, ears, blush. Test on one sticker as a copy first, show before/after, then do the rest. Keep originals.
- RULE (2026-12-01): in EVERY sticker the hat must be truly WORN — sitting down on the head with the ears coming out from under/through the brim — never floating above the head or looking pasted on. Check this on every image.
- 19 = "ขี้เกียจจัง" (face down on desk, book piles, crying). v2 good except hat floats. v3 rejected (ChatGPT added Mx into the picture).
- 20 = Mx wakes Ert ("ตื่นเหอะ"), v5 latest (Mx eyes open; small fangs remain). 24 v2 = vintage case carried by handle (emblem looks like a compass). 23 idea still pending.
- 19 v4 rejected: looked headless (hat swallowed the head). Review rule: head must read as a head, hat worn on it.
- 19 v5 APPROVED → stickers/19-lazy-study.png. Done 21/24. Left: 20 (v5 pending), 24 (v2 pending), 23 (idea pending).
- 2026-12-02: 07 Take off DROPPED (same meaning as 08). Need new idea for 07. 16 caption → change to 'ทำงานแทนหน่อย' via ChatGPT.
- 2026-12-02: 16 v3 ('ทำงานแทนหน่อย') and 24 v2 APPROVED → stickers/. 07 new idea = glasses-push meme (Ert pushes up round glasses, lenses glint white). User wrote '20 add Bye then pass' — asked to confirm 20 vs 24.
- 07 v4 (index finger) and 23 v1 (fireball at purple slime) made, waiting for OK. 24 v3 has 'Bye'.
- 2026-12-02: 07 v4 + 24 v3 APPROVED → stickers/. 22/24 done (20 wake-up v5 still needs OK). 23 fireball v1 not convincing; new 23 ideas offered.
- 2026-12-02: 20 v5 + 23 v2 APPROVED → ALL 24 DONE. Next: fur recolour test (one sticker, copy), main/tab images, ZIP, one commit.
