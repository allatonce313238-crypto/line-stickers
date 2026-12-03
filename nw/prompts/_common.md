# Rules for every Nw sticker prompt

Attach (once per ChatGPT chat): the approved Sheet 1 and Sheet 2 combined as `nw/references/attach-nw.png` (to be built after the sheets are approved, same idea as `ert/references/attach-ert.png`). Paste the master block from `nw/MASTER-PROMPT.md` first only if the chat does not already have it.

Every sticker prompt = one pose paragraph (from `nw/stickers-plan.md`, approved by the user) + this block:

```
Character: Nw (Namwan), the chibi calico merchant cat in the attached reference sheets. Keep the design IDENTICAL: white face and body with a warm orange patch over the top of the head and ears, big round amber-brown eyes with white shine, pink inner ears, small pink nose, rosy cheeks with tiny orange whisker streaks, fluffy orange-cream and white tail; olive-green scarf with a gold clasp, cream tunic with gold embroidery and green plaid hem, brown leather belts with gold buckles, small brown belt pouch; the gigantic brown leather backpack stacked with chests, scrolls, herbs and potion bottles (red, blue, green, amber, purple, pink) with a hanging cream paw-print tag. Bare paws with pink pads, no boots. By default no hat (only wear a hat from the pack if the pose paragraph names it, e.g. a chef hat or bunny-ear hat); no wings, no new accessories.
Personality: cheerful, clumsy, kind-hearted merchant and potion-maker.
Style: PIXEL ART exactly like the attached reference sheets: 16-bit retro game sprite look with clearly visible square pixels, pixel-stepped edges and bold dark pixel outlines, limited flat colors with simple pixel shading. NOT smooth vector cartoon, NOT painted, NOT anime illustration. Cute chibi proportions (head about half of the body height).
Output: ONE single sticker image, square 1:1, centered, with empty space around the subject on every side. Framing as written in the pose above (full body, upper body, close-up or partial).
Background: solid flat pure magenta (#FF00FF) everywhere, no shadow, no floor, no gradient. Do not use magenta or any similar pink-purple on the character, the potions or the effects. [CONFIRM background color, see PLAN.md]
Facing: the face and eyes turned to the viewer (front view or 3/4), unless the pose says otherwise.
NO white border or sticker outline. By default NO text, letters, numbers or speech bubbles and NO tears, unless the pose paragraph explicitly asks for them. Effects are yellow, orange, blue or red, never white.
Do NOT copy the pose, angle or layout of any earlier sticker in this chat: follow only the pose written above.
```

Never put the sticker name in quotes in the prompt (ChatGPT then writes it as text). Describe the meaning instead.

Text and tears are NOT banned for Nw (user, 2026-12-03). The default is none because ChatGPT overdoes both. When a sticker would be better with them, Claude proposes it to the user first, then writes the exact text or tear description into that sticker's pose paragraph (one small tear, a few tears, or a short word, never a lot). Text is always drawn by ChatGPT, never added in code.

## Processing (Claude), after the user approves the raw image

`python3 tools/make_sticker.py nw/incoming/NN-name-vN.png nw/stickers/NN-name.png --no-border`

`tools/make_sticker.py` removes a GREEN background. Nw wears a green scarf and green plaid and carries green potions, so the green key would eat the artwork. The tool needs a magenta (or other) key option before the first sticker is processed: add it then, test on one approved image, and keep green unchanged for the other sets.
