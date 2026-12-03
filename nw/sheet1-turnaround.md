# Sheet 1: full-body turnaround (identity)

Generate this FIRST, in a new ChatGPT chat. Attach: `references/party-members-banner.png`, `references/nw-pixel-crop-x8.png`, `references/nw-key-art-painted.png`. Paste the master block from `MASTER-PROMPT.md`, then this task prompt.

Sprite-sheet rules used here (standard character model sheet):
- orthographic views, the SAME scale in every view, feet on ONE shared baseline, head tops on the same height line;
- neutral relaxed standing pose, arms slightly away from the body so the silhouette and the outfit read clearly;
- the same pixel size, outline thickness and palette in every view (no anti-aliasing, no half-pixels);
- plain flat background, no props outside the character, no text or labels.

```
TASK: Make ONE character turnaround model sheet (sprite sheet) of Nw, wide landscape image.

TOP ROW: five full-body views of Nw side by side, all at exactly the same scale, standing on one shared invisible baseline, head tops on one height line, with equal spacing:
1. front view
2. front 3/4 view (turned toward the left)
3. side profile (facing left)
4. back 3/4 view (turned away, toward the right)
5. back view
Relaxed neutral standing pose, arms slightly away from the body, small happy closed-mouth smile, ears up, tail visible in every view. The big backpack is on Nw in every view, with the same bottles, chests, scrolls and herbs in the same places, so the back, side and 3/4 views show the pack from the correct angle.

BOTTOM ROW: left: Nw front view and side view WITHOUT the backpack (to show the body, scarf, tunic, belts, pouch and tail). Right: a color palette strip of 12 plain square color chips (fur white, orange patch, inner-ear pink, amber eye, scarf green, tunic cream, leather brown, gold, potion red, potion blue, potion pink, outline dark brown). Chips are plain squares with NO text.

Background: flat neutral light gray (#D0D0D0) everywhere, no shadows, no floor, no gradient.
The design must be IDENTICAL in every view and match the master description and the attached references. No text, no labels, no numbers, no speech bubbles.
```

Review checklist for the result (Claude): same face and patch shape in all views; same pack contents; tail and ears correct in back views; same pixel size everywhere; no hat or new accessories; no text. Save the raw result in `nw/incoming/sheet1-turnaround-v1.png` and show the user a list of fixes before any retry.
