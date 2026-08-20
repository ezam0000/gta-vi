---
name: vice-visual-language
description: Locks this companion site to the scraped VI design language and tagged private refs. Use when scaffolding UI, writing Tailwind, building prompts for Gemini or ChatGPT, filling asset slots, or when the user mentions Vice, Leonida, design tokens, or reference stills.
---

# Vice visual language

This project copies the **look** of rockstargames.com/VI. It does not ship Rockstar files.

## Before UI or prompts

1. Read `design-language.md` and `design-tokens.css` at repo root.
2. Read `_ref/rockstar/catalog.json` if it exists (gitignored). Pick 1 to 3 stills by `flair_tags`.
3. Read `ASSETS.md` for slot sizes before writing a prompt.

Tokens exist. Do not invent a generic dark theme or shadcn zinc.

## Layout

Use the token variables, not shadcn zinc. Follow `mobile-web-ux` for breakpoints. Nav, CTAs, type scale, and density must read as the same family as the official VI pages without cloning the Rockstar wordmark.

## Prompts (Gemini / ChatGPT, not Higgsfield)

Write paste-ready prompts with `reference-locked-visual-prompts`. Each prompt names:

- Slot slug and exact pixel size from `ASSETS.md`
- Which `_ref/rockstar/` files Ed should attach
- Design-language constraints (palette, lighting, grain)
- Forbidden: Rockstar logos, wordmarks, leaked maps, recognizable Jason/Lucia likenesses on anything that ships

Save prompts under `prompts/<slot-slug>.md`. Do not download or commit generated binaries. Ed generates outside Cursor and returns approved files.

## Never

- Copy `_ref` into `public/`
- Use Rockstar stills as site images
- Call Higgsfield for site art
