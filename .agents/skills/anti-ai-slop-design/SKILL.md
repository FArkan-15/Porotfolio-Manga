---
name: anti-ai-slop-design
description: >-
  Enforces high-craft, intentional UI/UX and visual design standards to eliminate
  generic "AI slop" aesthetics across Figma designs and frontend code. Use this
  skill whenever designing layouts, choosing typography/font pairings, defining
  color palettes, arranging spacing/grids, or reviewing visual quality for any
  website, portfolio, or product UI.
---

# Anti-AI-Slop Design Skill

This skill prevents generic, templated "AI-generated" UI aesthetics and enforces
deliberate, human-grade art direction across **typography**, **color**,
**layout/composition**, and **visual craft**.

---

## 1. Banned "AI Slop" Clichés (Never Do These)

Reject the following default patterns unless explicitly requested by the user:

- **Generic Dark-Mode SaaS Palette**: Dark `#0f172a` / `#0a0a0a` canvas +
  purple/indigo-to-cyan gradient blobs + glowing borders.
- **Cookie-Cutter Card Grids**: Endless 3-column grids of identical `rounded-2xl`
  glassmorphism cards with a small icon inside a tinted square at top-left.
- **Slop Badge Syndrome**: Putting a pill badge (`✨ Available for work`,
  `🚀 Next-gen Portfolio`) centered above every section heading.
- **Timid Typography**: Defaulting to `Inter` or `Roboto` for everything with
  weak size contrast between headings and body, or generic gradient-clipped
  text on hero titles.
- **Copywriting Clichés**: Avoid hollow filler like *"Passionate developer
  crafting seamless digital experiences"*. Use concrete, specific, punchy copy.
- **Unmotivated Effects**: Heavy Gaussian blur, rainbow glows, arbitrary
  drop-shadows, and bounce/float animations on every element.

---

## 2. Typography & Font Pairing Discipline

1. **Intentional Pairing (Max 2–3 Families)**:
   - **Display / Headline**: Must carry the theme's voice (editorial serif,
     brutalist condensed sans, or expressive comic/manga display).
   - **Body / UI**: High legibility at `15px–18px` with generous x-height and
     clean kerning (e.g., *Plus Jakarta Sans*, *DM Sans*, *IBM Plex Sans*).
   - **Mono / Metadata (Optional)**: For technical tags, dates, indices,
     issue numbers, or SFX captions (e.g., *JetBrains Mono*, *Space Mono*,
     *IBM Plex Mono*).
2. **Dramatic Scale Contrast**:
   - Hero Display vs. Body ratio should be **at least 3.5x–5x** (e.g.,
     `72px–120px` display vs. `16px` body on desktop).
   - Tighten letter-spacing on large display text (`-0.02em` to `-0.04em`) and
     line-height (`0.95` to `1.1`).
   - Keep body prose line-height between `1.5` and `1.65`, with max line width
     `55ch–70ch`.
3. **Micro-Typography**:
   - Use uppercase + wide tracking (`+0.08em` to `+0.14em`) only for small
     labels, metadata, or section kickers (`11px–13px`).
   - Use tabular numerals (`tabular-nums`) for stats, years, and numbering
     (`01`, `02`, `03`).
   - Avoid orphan single-word lines on headings.

---

## 3. Color & Surface Architecture

1. **The 60-30-10 Rule**:
   - **60% Dominant Canvas**: The primary background (e.g., warm manga paper
     `#F7F4EB` / `#FAF8F2`, or crisp `#FFFFFF`).
   - **30% Structural Ink / Surface**: Primary text, panel borders, secondary
     blocks (e.g., deep sumi ink `#111111`, soft neutral `#EAE6DC`).
   - **10% Decisive Accent**: One primary accent (e.g., Vermilion `#E63946` or
     Cobalt `#1D4ED8`) and at most one secondary highlight (e.g., Signal Yellow
     `#FFD60A`). Never use 4+ competing bright colors.
2. **Contrast & Borders**:
   - Ensure body text meets **WCAG AA (≥ 4.5:1)** contrast. Avoid washed-out
     gray text on off-white/dark backgrounds.
   - Prefer **crisp structural borders** (`1px–3px solid`), tonal shifts, or
     **hard offset shadows** (`4px 4px 0 #111111` for graphic/manga styles)
     over blurry `box-shadow` clouds.
3. **Theme Fidelity**:
   - Colors must belong to the chosen world. For **Manga / Print**: think
     sumi-ink black (`#111111`), newsprint/washi paper (`#F6F3EA`), screentone
     grays (`#D8D4C8`), and editorial red/yellow accents.

---

## 4. Layout, Grid & Visual Pacing (Penataan)

1. **Break Monotonous Symmetry**:
   - Do not center-align every section. Mix asymmetric 2-column splits (e.g.,
     `5/7` or `4/8`), editorial left-aligned headers, and varied card proportions.
   - Alternate visual density: pair a dense, structured section (e.g., project
     panels) with an open, breathing statement or contact section.
2. **Grid & Gutter Consistency**:
   - Desktop (`1440px`): Use a strict 12-column grid with consistent outer
     margins (`64px–96px` for editorial, or `32px–48px` for full-bleed comic
     layouts) and intentional gutters (`16px–24px`, or tight `12px–16px` for
     authentic manga panel gutters).
   - Mobile (`390px`): Design purposefully for single-column reading flow
     (`16px–20px` side padding) — never just shrink desktop grids until text
     becomes unreadable.
3. **Above-the-Fold Authority**:
   - Within the first `100vh` (`1440x900`), the user must immediately see:
     **Who** this is, **What** they do, the **Visual Signature** of the theme,
     and a clear **Primary Action** (e.g., View Works / Contact).
4. **Content Hierarchy**:
   - Every section must have **one clear focal point**. If everything is bold,
     bordered, and screaming for attention, nothing stands out.

---

## 5. Texture, Illustration & Craft

- **Restraint with Effects**: Textures (halftone dots, paper grain, speed lines,
  screentones) should frame or support content—never sit behind dense body copy
  where they hurt legibility.
- **Real Content First**: Populate designs with real project names, real tech
  stacks, and authentic copy—never `Lorem ipsum` or generic `Project 1`.

---

## 6. Pre-Delivery Anti-Slop Audit

Before finalizing any Figma frame or code implementation, verify:

1. **Squint Test**: Does the page have a clear focal point and visual rhythm,
   or does it look like a uniform grid of identical boxes?
2. **Swap Test**: If you removed the user's name, would this look like a
   generic template, or does it unmistakably belong to this specific theme?
3. **Typography Check**: Are there ≤ 3 font families, strong display-to-body
   contrast, and zero cramped or orphan headings?
4. **Color Check**: Is the palette disciplined (60-30-10) with high contrast on
   all readable text?
5. **Spacing Check**: Are paddings, panel gutters, and margins consistent on
   a `4px`/`8px` spatial scale?
