# FIRSTLIGHT colour audit

Source of truth: `css/site.css` `:root`. Six colours, defined once. Everything else is `color-mix()` of these six with transparency (opacity variations) or another palette colour.

| Colour | Hex | Direct uses in CSS (selectors) |
|---|---|---|
| --coral-900 | #351016 | 13 rules: body; .skip; .btn-ghost:hover; .tone-light .btn-ghost:hover; .reveal; input,select,textarea; .chat-msg.visitor; .chat-msg.studio; #site-nav; option; input:-webkit-autofill,textarea:-webkit-autofill,select:-webkit-autofill; .nav-tools .btn; .nav-tools .btn:hover |
| --coral-700 | #A52E36 | 2 rules: .tone-light .btn-ghost; .chat-msg.visitor |
| --coral-500 | #E25454 | 2 rules: input[aria-invalid=true],textarea[aria-invalid=true]; .form-status::before |
| --coral-400 | #FF806A | 3 rules: .skip; input,select,textarea; input:-webkit-autofill,textarea:-webkit-autofill,select:-webkit-autofill |
| --coral-300 | #FFB29D | 4 rules: .btn:hover; .btn-ghost; input::placeholder,textarea::placeholder; .form-status.ok::before |
| --coral-100 | #FFE5DE | 9 rules: body; .btn-ghost:hover; .tone-light .btn-ghost:hover; .reveal; input,select,textarea; .chat-msg.visitor; .chat-msg.studio; option; input:-webkit-autofill,textarea:-webkit-autofill,select:-webkit-autofill |

## Role variables (resolve to palette colours)

| Variable | Dark section | Light section | Used for |
|---|---|---|---|
| --bg | coral-900 | coral-100 | section background |
| --text | coral-100 | coral-900 | headings and body |
| --text-2 | coral-300 | coral-700 | secondary text |
| --accent | coral-400 | coral-700 | links, eyebrows, small accents |
| --line / --line-2 | coral-400 at 30% / 55% | coral-700 at 28% / 50% | hairlines, dividers, timeline, input borders |
| --surface | coral-700 16% over coral-900 | coral-300 22% over coral-100 | cards, panels |
| --glow | coral-700 at 35% | n/a | hero and CTA radial glows |
| --veil | coral-900 at 78% | n/a | translucent header on scroll |
| --mk-* | logo: diamond coral-400, ray/horizon coral-100, sun coral-400, reflections coral-400 fading | diamond/horizon coral-900, ray/reflections coral-700, sun coral-400 | inline SVG logo and hero mark |

## Fixed roles taken from the brief
- Primary button: fill coral-400, text coral-900, hover coral-300 (300ms ease).
- Secondary button: 1px outline coral-300, text coral-100, hover fills coral-100 with coral-900 text (on light sections: outline coral-700, text coral-900).
- ::selection: coral-400 on coral-900. Caret: coral-400. Focus ring: coral-400 (coral-700 on light via --accent).
- Photography: coral-900 gradient overlay (45% to coral-700 12%) on every image.
- Error: coral-500 border/icon with text; success: coral-300 check icon with text. Never colour alone.
- Gradients: radial coral-700 to transparent (hero, CTA band); photo overlay coral-900 to coral-700; header hairline fade. Adjacent palette colours only.

## Light/dark rhythm
Light (coral-100) sections: Home positioning line, Home process; Process timeline; About story; Our Work case studies. Everything else dark (coral-900).

## Contrast (WCAG ratios, computed)
| Pair | Ratio | Result |
|---|---|---|
| coral-100 on coral-900 (body, dark) | 14.16:1 | pass AA |
| coral-300 on coral-900 (secondary, dark) | 9.79:1 | pass AA |
| coral-300 on dark card | 8.7:1 | pass AA |
| coral-400 on coral-900 (eyebrows, links, dark) | 6.91:1 | pass AA |
| coral-900 on coral-100 (body, light) | 14.16:1 | pass AA |
| coral-700 on coral-100 (secondary, light) | 5.75:1 | pass AA |
| coral-700 on light card | 5.32:1 | pass AA |
| coral-900 on coral-400 (primary button) | 6.91:1 | pass AA |
| coral-900 on coral-300 (button hover) | 9.79:1 | pass AA |
| placeholder coral-300 at 70% on coral-900 | 5.4:1 | pass AA |
| coral-500 on coral-900 | 4.55:1 | decorative only (and error icon/border) |
| coral-700 on coral-900 | 2.46:1 | decorative only (glows, hairlines), never text |
| coral-400 on coral-100 | 2.05:1 | never used as text on light |

## Off-palette scan (programmatic, all root and /ar pages, css, js, chat.js, favicon)
Hex or rgb()/hsl() values found outside `:root` in site.css: **none**.
The only other hex values in the site code:
- `<meta name="theme-color" content="#351016">` on 12 pages (required by the brief, a meta tag cannot use CSS variables).
- `img/favicon.svg`: a standalone file cannot read the page's CSS, so it declares its own three palette variables (coral-900, coral-400, coral-100) in its own `:root` and references only those.
- `img/og.png` is a raster built from the six palette values (read from site.css by `og.py`); coral-700 glow only.
No #FFFFFF, no #000000, no grey, no blue, no browser-default form colours (autofill, placeholder, caret, option, selection are all overridden).

## Not covered (outside this rebuild, still on their own colours)
`concepts/sahra`, `concepts/mirsa`, `concepts/dune` (invented-client demo sites with their own palettes, intentionally), `portal/`, `founder/` (separate apps with their own CSS). They are not part of the marketing site's colour system.
