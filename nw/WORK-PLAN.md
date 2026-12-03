# Nw work plan (how we make the 24 stickers)

Source of the 24 poses: `nw/stickers-plan.md` (v2). Do not start a batch until the user approves that list.

## Who does what
- **User:** generates images in ChatGPT (Claude has no access to ChatGPT from this environment), then sends the raw images to the chat. Also answers the questions in `stickers-plan.md`.
- **Claude:** writes the prompts (one code block each), describes what it really sees in each image, checks it against the checklist, saves raw files to `nw/incoming/`, and processes only after approval.

## Step 0: character sheets (before any sticker)
1. Sheet 1 (turnaround) → Sheet 2 (heads) → Sheet 3 (pack and props) → Sheet 4 (poses). Each in its own new ChatGPT chat.
2. After Sheet 1 is approved, use it in the next sheet. Build `nw/references/attach-nw.png` (Sheet 1 + Sheet 2 combined).
3. Update `MASTER-PROMPT.md` with anything the approved sheets changed.

## Sticker batches: 4 batches of 6
Each batch is sent to Claude as **one message with all 6 images** (not one at a time).

| Batch | Stickers | Notes |
|---|---|---|
| 1 | 01 Hello, 02 OK, 03 No, 04 Thank you, 05 Sorry, 06 Love | Basic set. Sets the look. |
| 2 | 07 LOL, 08 Surprised, 09 Oops!, 10 Dropped it, 11 Heavy, 12 Stuck in the pack | Includes the close-up and partial framings. |
| 3 | 13 Sit and rummage, 14 Special offer, 15 Point at you, 16 Jump for joy, 17 Chef cooking, 18 Boom! | Contains the hat (17). Needs H1 approval first. |
| 4 | 19 Reading, 20 Good night, 21 Look back, 22 Fight!, 23 Shy, 24 Walk away | Includes the back view (21). |

## For each batch
1. The user confirms the batch list is still approved.
2. Claude writes 6 prompts, one code block each, following the rules in `prompts/_common.md`, with the pose line from `stickers-plan.md`.
3. The user generates the 6 images and sends them together.
4. **Claude checks before replying (the user should not have to find the problems):**
   - Each image against the review checklist in `PLAN.md` (face, outfit, pack, style, rules, cleanup).
   - Similarity: compare all 6 side by side. If two look alike in pose, framing or prop, list it and ask for a new pose.
   - Requirement check: the pose matches the list, and there is no text, tear or hat unless the list says so.
   - Only then reply to the user with an overview image plus the list of fixes (if any).
5. Fixes go back to ChatGPT. Claude never edits the art.
6. Once the user approves the raw image, run `tools/make_sticker.py` (magenta key option needed first; see `prompts/_common.md`).

## Final step
- Main image 240×240, tab image 96×74 (user picks), files in `nw/line-upload/`, ZIP, one commit and push. Commit only when the user asks.

## Open items
- Magenta background (#FF00FF) not yet confirmed by the user.
- `tools/make_sticker.py` has no magenta option yet.
- Pronouns: still unknown.
