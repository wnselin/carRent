---
name: no-ai-slop
description: Use for any web design, frontend code, or copywriting task. Rules that prevent generic AI-generated design ("neuroslop"), filler copy, and template code. Load before writing UI, marketing text, or landing pages.
---

# No AI Slop

Rules for design, copy, and code. Violations are bugs, not style preferences.

## Copy

- Every sentence must carry a fact, a number, a condition, or an action. If a sentence could be deleted without losing information, delete it.
- Banned words and constructions (RU): "погрузитесь", "откройте для себя", "незабываемый", "уникальный опыт", "мы не просто X, мы Y", "в мире, где", "ваш надежный партнер", "команда профессионалов", "широкий спектр", "идеальное решение", "воплотите мечты".
- Banned (EN): "elevate", "unlock", "seamless", "embark", "journey" (literal travel excepted), "we don't just X, we Y", "in today's fast-paced world", "your trusted partner", "game-changer", "take it to the next level".
- No poetry, no metaphors about roads/sunsets/freedom in a rental catalog. A car rental page states cars, prices, terms, contacts.
- No italic or "elegant" serif accents inside headings. No em dashes or en dashes: use a plain hyphen "-" everywhere, in every language of the project.
- No numbering decorations ("01 / 02 / 03") on sections or feature lists.
- No exclamation marks in UI copy. No emoji in headings or buttons.
- Prices, dates, phone numbers: concrete and formatted consistently (e.g. "от 2 500 ₽/сутки"). Round, plausible numbers, not "9 999".
- Write like a person who runs the business: short declarative sentences, real terms (deposit, mileage limit, delivery), no hype.

## Layout and visual design

- Banned: a row of 3-4 identical feature cards with icon + heading + two lines of vague text. Present advantages as an editorial list, asymmetric blocks, or a table - whatever fits the content, not a template.
- Banned: centered hero with eyebrow label, giant gradient headline, subtext, two buttons (primary + ghost), and a stats strip. That exact stack is the signature of generated pages.
- Banned: purple/indigo gradients on white, glassmorphism panels, neon glow on dark, decorative blobs, abstract 3D shapes, grain overlays, "trusted by" logo strips with fake logos.
- Banned: fake stats ("500+ клиентов", "10 лет опыта") unless the owner supplied them. Demo data must be plausible and internally consistent.
- Banned: numbered section markers, decorative lines with a dot, "scroll down" arrows, marquee tickers.
- Pick one accent color and use it sparingly (buttons, prices, active states). Everything else: neutrals from the brand palette. No rainbow category chips.
- Typography: one family, 2-3 weights, a real scale (e.g. 13/15/17/22/32/48). Body text 15-17px, line-height 1.45-1.6. No letter-spaced uppercase micro-labels on every block.
- Whitespace is structural: consistent spacing scale (4/8/12/16/24/32/48/64). Sections separated by space or a 1px rule, not by colored background alternation on every section.
- Border radius: pick one system (e.g. 10px cards, 8px inputs, full-round only for pills/avatars) and keep it. Shadows: at most one subtle elevation, or none - use borders.
- Product grids are legitimate for catalogs (that is the content). Feature/benefit/testimonial card rows are not.
- Icons: only where they speed up scanning (phone, messenger, filter). Stroke style consistent. No icon above every heading.
- Motion: hover states and 150-250ms transitions. No scroll-triggered fade-ins on every block, no parallax, no bouncing.

## Code

- No dead code, no commented-out blocks, no "TODO: implement later" shipped to main.
- No wrapper components/functions that only forward arguments. No utils file with one function used once - inline it.
- No lorem ipsum, no placeholder names like "Card Title", no `console.log` left in shipped code.
- CSS: custom properties for the palette and spacing, no `!important` unless fighting third-party code, no unused selectors.
- TypeScript: strict mode, no `any` unless interfacing with an untyped API, data typed at the boundary.
- Dependencies: justify each one. A static catalog does not need a framework, a state library, or an icon package. Prefer platform APIs (IntersectionObserver, URLSearchParams, fetch).
- Assets: compress images, subset fonts, lazy-load below the fold, no render-blocking third-party scripts. Target: first load under 300KB without images.
- Accessibility is not optional: semantic landmarks, alt text, focus styles, contrast >= 4.5:1 for body text, keyboard-operable controls.

## Self-check before finishing

1. Read every visible string. Delete any sentence that adds no information.
2. Search the diff for banned characters: em dash, en dash, curly quotes in code, emoji in UI.
3. Look at the page: could a stranger tell it was generated from a prompt? If a section matches a banned pattern above, redesign it.
4. Verify numbers agree across pages (prices, counts, phone).
5. Check the page at 360px width and with JS disabled: content must still be readable.