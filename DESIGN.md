# Tiny Pages site: design system

The site is the app's front door, so it uses the app's own design language:
warm paper, ink, one accent, a serif for words people write and a clean sans
for everything else. Calm, private and unhurried, never "startup".

## Colour

Light ("Paper", the app default) and dark ("Night ink"), following the
visitor's system setting.

| Role | Light | Dark | Use |
|---|---|---|---|
| `paper` | `#F6F0E4` | `#1E1A17` | Page background |
| `card` | `#EDE4D3` | `#2A2420` | Cards, phone frames, FAQ items |
| `ink` | `#3B2F2A` | `#F1E8D9` | Body text, headings |
| `ink-soft` | `#6E5F55` | `#B3A595` | Secondary text, captions |
| `accent` | `#B85A33` | `#E08A5E` | Links, buttons, section kickers |
| `on-accent` | `#FFFBF3` | `#1E1A17` | Text on accent buttons |
| `rule` | ink at 12% | ink at 14% | Dividers, borders |

The accent is darkened slightly from the app's `#C2643C` so small text passes
4.5:1 on paper. Mood colours (from the app): awful `#6E7F99`, bad `#8FA3A0`,
okay `#C9B79C`, good `#DB9A6B`, great `#E6B740`; used only for mood faces and
the theme strip, never for text.

The seven app themes (Paper, Sage, Rose, Sky, Lavender, Honey, Mint) appear
only as a showcase, not as site colours.

## Type

- **Lora** (serif): headings and anything that reads like a journal line.
  Weights 500. Italic for prompts ("What made you smile today?").
- **Inter** (sans): navigation, body copy, buttons, labels.
- Scale: hero 56/60 (mobile 38/44), h2 36/44 (mobile 28/36), h3 20/28,
  body 18/30, small 15/24. Max line length about 64 characters.

## Space and shape

- 8 px grid. Section padding 96 px desktop, 64 px mobile. Content width 1080 px.
- Radius: 16 px cards, 28 px phone frames, 999 px buttons and chips.
- Shadows: one soft shadow only, for phone frames
  (`0 20px 50px -20px rgba(59,47,42,.35)`). Cards are flat on `card`.

## Components

- **Button**: pill, accent fill, `on-accent` text, 48 px tall. Secondary: ink
  outline. Focus ring: 3 px accent outline with 3 px offset.
- **Phone frame**: real app screenshot inside a 28 px rounded card frame.
- **Feature card**: small drawn icon or mood face, Lora title, Inter body.
- **Mood faces**: the app's own drawings (SVG), never emoji.
- **FAQ**: native `<details>` items on `card`.

## Voice

Plain, warm, short sentences. Talk about the visitor's days, not about
features. No hype words, no fake numbers, no testimonials we don't have.
