---
name: tactile-editorial-ui
description: Apply the Tactile Material & Editorial Frosted Glass design system (inspired by signaturecoffee.co.za and Discover Buffalo City) to React / Tailwind CSS v4 web apps.
---
# Tactile Material & Editorial Frosted Glass UI System

## 1. Core Design Philosophy
1. **Zero Flat Solid Backgrounds:** Never leave full sections on plain `#FFFFFF`, `#F7F7F6`, `#F8FAFC`, or `#000000`. Alternate `.surface-abyss` (or `.surface-espresso`) → `.surface-stone` → `.surface-linen` → `.surface-abyss` (all pre-defined in `src/index.css` with inline SVG `feTurbulence` grain, radial studio lighting, and micro-rib lines).
2. **Specular Frosted Glass Cards:** Interactive cards, floating navbars, and drawers sit on `.surface-glass` (light) or `.surface-glass-dark` (dark) with `inset 0 1px 0` specular top highlight and soft diffused shadows.
3. **Editorial Serif + Precision Sans Contrast:** Pair light-weight **`Playfair Display`** (`font-serif font-light`, normal + italic accent phrase in `#D4A373`, tracking `-0.03em`) with **`Plus Jakarta Sans`** body copy, uppercase micro-eyebrows (`text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.26em]`), and `.tabular-nums` for phones, hours, and metrics.
4. **Pill Chrome & Generous Radii:** `rounded-full` for CTAs, segmented category tabs, filter pills, and floating chrome; `rounded-[1.75rem]` to `rounded-[2.25rem]` for primary tactile cards and photo frames.
5. **Motion & Ergonomics:** Wrap the app in `<MotionConfig reducedMotion="user">` (`motion/react`), use spring `layoutId` pills on nav/tabs, crossfade imagery with `AnimatePresence`, and enforce `>= 44px` tap targets (`.tap-target`).

## 2. Signature Section Cadence (Required)
1. **Scroll-Morphing Floating Glass Navbar:** `fixed top-0 left-0 right-0 z-50 pointer-events-none`. At `scrollY <= 28`: transparent dark top gradient scrim over the dark hero. At `scrollY > 28`: morphs (`transition-all duration-500 ease-out`) into a centered `max-w-5xl rounded-full surface-glass-dark px-6 py-2.5` pill with `motion.span layoutId="navCapsulePill"` active pill.
2. **Full-Bleed Dark Editorial Hero (`min-h-[80vh]`):** Darkened full-bleed photography (`brightness-[0.40]` + vertical gradient scrim over `.surface-abyss` or `.surface-espresso`), immediate full-contrast `<h1>` in `Playfair Display` (`font-light text-4xl sm:text-6xl lg:text-[4.6rem] leading-[0.96] tracking-[-0.03em]`) with an italic `#D4A373` phrase, crisp pill CTAs, and an interactive bottom-right `.surface-glass-dark rounded-3xl` visual switcher dock when multiple photos exist.
3. **Tactile Trust / Craft Signal Strip (`.surface-stone`):** `py-5 border-y border-[#0B1F3A]/10` with hairline-separated verified credentials, hours, service area, and direct phone (`.tabular-nums`).
4. **Split Visual Atelier (`.surface-linen`):** 12-column editorial grid (`lg:grid-cols-12 gap-8 lg:gap-12`):
   - Left (`lg:col-span-5 lg:sticky lg:top-28`): `aspect-[4/5] rounded-[2.25rem]` high-craft photography frame (or architectural editorial swatch/monogram showcase if no photos) that crossfades via `AnimatePresence` when switching service categories, with a bottom `.surface-glass-dark rounded-2xl` caption overlay.
   - Right (`lg:col-span-7`): `.surface-glass rounded-[2.25rem] p-6 sm:p-10` interactive ledger with spring `layoutId` segmented category pills and dashed hairline dividers (`border-b border-dashed border-[#0B1F3A]/15`) — NOT generic icon-in-box cards!
5. **Brushed Dark Story & Interactive Quote Atelier (`.surface-abyss` / `.surface-espresso`):** High-contrast dark brushed section pairing the company's real story/craft pillars with an interactive `.surface-glass-dark rounded-[2.25rem]` WhatsApp / Call Quote Builder that pre-fills a tailored message or direct call link.
6. **Editorial Footer + Floating Mobile Glass Dock:** `.surface-abyss` footer (`pb-28 md:pb-16`) + `fixed bottom-4 left-4 right-4 z-40 md:hidden surface-glass rounded-full p-1.5 shadow-2xl` mobile action dock (3–4 ergonomic `.tap-target` pills).

## 3. Strictly Banned 2024 ChatGPT Tropes
- NEVER add a pulsing red/orange top emergency announcement bar (`animate-pulse`).
- NEVER build a sticky white/light-gray header with `border-b border-gray-200` and a square colored Lucide icon logo box.
- NEVER render generic 3- or 4-column flat white cards with circular/square colored Lucide icons stacked above text.
- NEVER leave any full section on flat `#FFFFFF`, `#F7F7F6`, or `#F8FAFC`.
- NEVER invent fake star ratings, fake testimonials, or unverified Rand/USD pricing.
