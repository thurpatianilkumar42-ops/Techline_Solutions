# Design Brief

## Direction
Techline Solutions — Professional dark IT company website with cyan/blue gradient accents and clean editorial layout.

## Tone
Tech-forward, trustworthy, refined minimalism. Deep navy dark with geometric sans-serif display font creates confident, modern aesthetic.

## Differentiation
Cyan-to-blue gradient accent elements on CTAs and highlights create visual rhythm without visual clutter, signaling tech expertise and innovation.

## Color Palette

| Token      | OKLCH            | Role                                |
| ---------- | ---------------- | ----------------------------------- |
| background | 0.095 0.012 260  | Dark navy base (dark mode primary)  |
| foreground | 0.95 0.01 260    | High-contrast white text            |
| card       | 0.14 0.014 260   | Elevated surface (dark surfaces)    |
| primary    | 0.72 0.18 200    | Cyan accent (interactive elements)  |
| accent     | 0.72 0.18 200    | Matches primary for gradient layers |
| muted      | 0.18 0.02 260    | Secondary surface (subtle bg)       |

## Typography

- Display: Space Grotesk — geometric, tech-forward headings and hero text
- Body: DM Sans — clean, readable UI labels and body paragraphs
- Mono: JetBrains Mono — code snippets and technical details
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold`, label `text-sm font-semibold uppercase tracking-widest`, body `text-base leading-relaxed`

## Elevation & Depth

Subtle, intentional layering: dark backgrounds (0.095L) → cards (0.14L) → popovers (0.18L). Minimal shadows (subtle + elevated), no glow effects.

## Structural Zones

| Zone    | Background      | Border                    | Notes                              |
| ------- | --------------- | ------------------------- | ---------------------------------- |
| Header  | card (0.14L)    | border with 0.24 opacity  | Sticky nav with gradient accents   |
| Content | background      | — or subtle muted border  | Alternating sections with muted bg |
| Footer  | muted (0.18L)   | border-t with opacity     | Contact info, social links         |

## Spacing & Rhythm

Generous vertical rhythm (6rem gaps between sections), grid-based card layouts. Micro-spacing uses Tailwind defaults (gap-4, p-6). Card padding 1.5rem, section padding 3rem vertical.

## Component Patterns

- Buttons: gradient from cyan to blue (primary to accent), rounded-md, hover scales slightly with smooth transition
- Cards: subtle shadow, rounded-lg (0.5rem), bg-card, hover lifts with shadow-elevated
- Badges: rounded-full, bg-muted, text-foreground, small caps

## Motion

- Entrance: slide-up + fade-in on scroll (0.6s cubic-bezier for spring effect)
- Hover: scale(1.02) + shadow-elevated on interactive cards (0.3s smooth)
- Decorative: fade-in stagger on hero elements, smooth transitions on gradient overlays

## Constraints

- No full-page gradients; accents only on interactive elements
- Maintain AA+ contrast (all text on background/card 0.95L on 0.095–0.14L)
- Fixed border-radius: 0 (none) → 4px (sm) → 8px (md) → 12px (lg) → 9999px (full)

## Signature Detail

Cyan-to-blue gradient overlays on CTA buttons and accent text create a distinctive tech identity without overwhelming the professional dark aesthetic.
