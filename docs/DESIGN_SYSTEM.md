# Design System

## Direction & brand

Original premium editorial beauty identity: black/espresso, champagne gold, warm ivory. Use supplied logo intact, no redesign. Copy is warm and confident, not exaggerated. Do not introduce unwanted wire-ring or 3D scissors effects.

## Tokens

| Token          | Value   |
| -------------- | ------- |
| Background     | #100e0c |
| Dark surface   | #1d1915 |
| Accent/primary | #d7b46d |
| Ivory          | #f4efe5 |
| Muted on dark  | #a79e92 |
| Light ink      | #251c13 |
| Light border   | #d1c2a8 |
| Error          | #a33030 |
| Success        | #4d6426 |

Typography: locally served Cormorant Garamond for editorial headlines, Manrope for body and controls. Headings use fluid clamp sizing; body default 15px, major explanatory copy 15–17px, labels 12–14px when practical, small metadata 10–12px. Never clip ascenders/descenders. Preserve hero-specific dramatic typography.

## Spacing and surfaces

Base 4px; 4/8/12/16/24/32/48/64/96px scale in `app/responsive.css`. Section padding uses fluid page gutter and vertical spacing (56–112px); related content gaps 12–24px, headings 24–56px. Cards use consistent inner padding and modest borders (not generic grids for service pricebook). Dark photo modules may use square edges; controls may be rounded, circles are icon controls. Primary CTA gold with dark text, secondary text/outlined controls, disabled visibly dimmed. Focus uses contrasting outline. Input surfaces match surrounding panel, labels visible; errors inline. Icons: Lucide, generally 16–24px. No new decorative motion without purpose.

## Responsive

Desktop ≥ 901px: full nav, dual-column service price book, gallery rows. Tablet 761–900px: compact header menu, fluid spacing, two/one columns where needed. Mobile ≤760px: stacked content, single complete review stream, compact media controls. Narrow ≤360px: reduce decorative numbering and header dimensions, keep core buttons accessible. Touch controls generally at least 44px, no page-level overflow; horizontal rails may intentionally scroll within bounds. For short viewports, reduce overlay text and spacing. Responsive means same content/identity, not fixed pixel-identical layouts.

## Motion & accessibility

GSAP scroll triggers with cleanup, native sticky panels, clip masks and image movement; avoid blocking navigation. Film/intro skip controls, review pause, reduced-motion static content. Use semantic headings/buttons, accessible names, keyboard focus, alt text, native dialogs and clear demo status. Keep real customer images appropriately consented. Contrast and cross-device QA required before production.
