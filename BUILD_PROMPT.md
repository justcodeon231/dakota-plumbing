# Build Brief — Dakota Plumbing

Prepared by **LocalAI Ops · Site Studio** with the hardcoded **Tactile Material & Editorial Frosted Glass** design system.

> **Mandatory Design Skill:** Read `.agents/skills/tactile-editorial-ui/SKILL.md` and `src/index.css` before writing any JSX. `Playfair Display`, `Plus Jakarta Sans`, `JetBrains Mono`, `motion/react`, and all `.surface-linen` / `.surface-stone` / `.surface-abyss` / `.surface-espresso` / `.surface-glass` / `.surface-glass-dark` material classes are already installed and configured.

## 1. Creative Direction

Design Style: Tactile Editorial Glass
Creative Direction:
HARDCODED DESIGN SYSTEM — TACTILE MATERIAL & EDITORIAL FROSTED GLASS (NON-NEGOTIABLE):
The repo ALREADY ships `Playfair Display` + `Plus Jakarta Sans` + `JetBrains Mono` in `index.html`, `motion` (`motion/react`) in `package.json`, and the complete tactile CSS material classes in `src/index.css`:
- `.surface-linen` (uncoated heavyweight ribbed linen paper `#F8F4EE` with SVG grain)
- `.surface-stone` (warm matte travertine/sandstone `#EDE5D8` with SVG grain)
- `.surface-abyss` (brushed deep dark navy `#081424` with burnished sand glow + SVG grain)
- `.surface-espresso` (brushed dark espresso `#130F0C` with warm gold glow + SVG grain)
- `.surface-slate-brushed` (brushed dark obsidian `#0B0E14` with SVG grain)
- `.surface-glass` (Apple-grade light frosted glass card with `inset 0 1px 0` specular highlight)
- `.surface-glass-dark` (Apple-grade dark frosted glass card/pill with `inset 0 1px 0` specular highlight)
- `.tabular-nums`, `.tap-target`

MANDATORY ARCHITECTURE (FOLLOW SIGNATURE COFFEE / DISCOVER BUFFALO CITY CRAFT):
1. Wrap the root in `<MotionConfig reducedMotion="user">` imported from `'motion/react'` (along with `motion` and `AnimatePresence`).
2. **Scroll-Morphing Floating Glass Navbar:** `fixed top-0 left-0 right-0 z-50 pointer-events-none`. Track `scrolled = window.scrollY > 28`. At top: full-width dark top scrim (`bg-gradient-to-b from-[#081424]/85 via-[#081424]/45 to-transparent px-5 sm:px-8 py-4`). When scrolled: centered `max-w-5xl mx-auto rounded-full surface-glass-dark px-5 sm:px-6 py-2.5` with `transition-all duration-500 ease-out`. Put desktop nav links inside a `bg-white/[0.06] p-1 rounded-full border border-white/10` capsule with a `motion.span layoutId="navCapsulePill"` active cream pill (`bg-[#F2EAE0] text-[#081424]`). Use refined wordmark typography (`font-serif text-xl tracking-tight text-[#F8F4EE]`) — NO cheesy colored square icon box!
3. **Full-Bleed Dark Editorial Hero (`min-h-[82vh]`, `.surface-abyss` or `.surface-espresso`):**
   - If `local_images` has photos, render the active photo full-bleed (`absolute inset-0 w-full h-full object-cover brightness-[0.38]`) with a rich vertical gradient scrim (`bg-gradient-to-t from-[#081424] via-[#081424]/45 to-[#081424]/55`) and a bottom-right `.surface-glass-dark rounded-3xl p-2.5` interactive thumbnail switcher dock (short 1-word labels <= 8 chars, `ring-2 ring-[#D4A373]` active state).
   - If `local_images` is empty, craft a dramatic architectural dark brushed editorial hero with oversized hairline index numbers and subtle warm studio light — ZERO broken `<img>` tags.
   - Paint the `<h1>` immediately at full contrast (no `opacity: 0` entry delay): `font-serif font-light text-4xl sm:text-6xl lg:text-[4.65rem] leading-[0.96] tracking-[-0.03em] text-[#F8F4EE]` with one crisp italic accent phrase (`<span className="italic text-[#D4A373]">...</span>`).
   - Pair with an uppercase micro-eyebrow (`text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-[#D4A373]`) and pill CTAs (`rounded-full px-7 py-3.5`).
4. **Tactile Sandstone Signal Strip (`.surface-stone py-5 border-y border-[#0B1F3A]/10`):**
   - Horizontal editorial ticker/strip displaying verified trust signals, hours, service area, and direct phone (`.tabular-nums`) separated by subtle hairlines.
5. **Split Visual Service Atelier (`.surface-linen py-20 sm:py-28`):**
   - `grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start`:
   - Left (`lg:col-span-5 lg:sticky lg:top-28`): Tall `aspect-[4/5] rounded-[2.25rem] overflow-hidden shadow-2xl` frame using `AnimatePresence mode="wait"` to crossfade the visual/caption whenever the user switches service categories, topped with a bottom `.surface-glass-dark rounded-2xl p-4 sm:p-5` caption card.
   - Right (`lg:col-span-7`): `.surface-glass rounded-[2.25rem] p-6 sm:p-10 space-y-6` featuring segmented `rounded-full` category tabs (with `motion.span layoutId="atelierTab"` spring pill) and an editorial service ledger where each service is a clean typographic row separated by dashed hairlines (`border-b border-dashed border-[#0B1F3A]/15 py-4 last:border-b-0`) with index number (`01`, `02`, `03` in `font-mono text-xs text-[#D4A373] tabular-nums`), Playfair/Jakarta title, crisp 1-line benefit, and 1-tap `Request Quote ->` pill that pre-selects that service in the Quote Atelier!
6. **Brushed Dark Heritage & Interactive Quote Atelier (`.surface-abyss py-20 sm:py-28 text-[#F8F4EE]`):**
   - Asymmetric 2-column layout (`grid-cols-1 lg:grid-cols-12 gap-10`):
   - Left (`lg:col-span-5`): Editorial brand story, verified craft standards (with hairline horizontal rules, NOT icon boxes), hours, address, and direct phone/email.
   - Right (`lg:col-span-7`): `.surface-glass-dark rounded-[2.25rem] p-6 sm:p-10` interactive Quote / Booking Composer where the visitor selects a service pill, urgency (`Today / Urgent`, `This Week`, `Planned Project`), enters name + suburb/notes, and taps a single crisp pill button that opens a pre-filled WhatsApp message (if WhatsApp/mobile exists) or `mailto:` / `tel:` confirmation summary — with zero dead forms!
7. **Editorial Footer (`.surface-abyss border-t border-white/10 pt-14 pb-28 md:pb-14 text-[#F8F4EE]/80`):**
   - Clean 3-column editorial footer with brand serif wordmark, verified contacts, and subtle credit: `Demo preview prepared by LocalAI Systems · localaisystems.co.za`.
8. **Floating Mobile Glass Dock (`fixed bottom-4 left-4 right-4 z-40 md:hidden surface-glass rounded-full p-1.5 shadow-2xl flex items-center justify-between gap-1`):**
   - 3 ergonomic `.tap-target` pill buttons: `Services`, `Get Quote`, and direct `Call` / `WhatsApp` primary accent pill.

STRICTLY BANNED (INSTANT REJECTION IF INCLUDED):
- NO top pulsing red/orange emergency announcement bar (`animate-pulse`).
- NO sticky white/gray navbar with `border-b border-gray-200` or square colored Lucide icon logo box.
- NO flat `#FFFFFF` or `#F7F7F6` section backgrounds — every section MUST use `.surface-linen`, `.surface-stone`, `.surface-abyss`, `.surface-espresso`, or `.surface-slate-brushed`.
- NO generic 3- or 4-column flat white cards with small circular/square Lucide icons above text.
- NO fake 5-star ratings, fake client quotes, Lorem Ipsum, or invented prices.
- Use the extracted brand accent hex tastefully for primary pill CTAs & focus states while keeping the uncoated linen (`#F8F4EE`), warm sandstone (`#EDE5D8`), deep abyss (`#081424`), and burnished sand (`#D4A373`) architectural hierarchy intact so contrast and craft stay museum-grade.


## 2. Extracted Brand Palette

- **Primary Ink**: `#0D111D` (primary)
- **Brand Accent**: `#D94B26` (accent)
- **Secondary Slate**: `#1E6B87` (secondary)
- **Warm Canvas**: `#F7F7F6` (surface)
- **Body Ink**: `#1F2937` (ink)

## 3. Verified Business Dossier

- **Business Name:** Dakota Plumbing
- **Category:** Plumbing
- **City:** Dakota
- **Address:** Dakota, IL, USA
- **Phone:** (815) 449-2481
- **Email:** kelly@oakleafconst.com
- **Website:** https://www.dakotaplumbing.net/
- **Hours:** Mon - Sun: 7:30 am - 3:30 pm (24/7 Emergency Services Available)
- **Tagline:** Reliable Plumbing Solutions for Every Need
- **Match Confidence:** LOW

### Verified Services

- 24/7 Emergency Plumbing Services
- Clogged Drain Cleaning
- Sewer Line Cleaning
- Sewer Line Repair
- Faucet Repair
- Garbage Disposal Installation
- Shower Repair
- Sink Repair
- Sump Pump Installation
- Toilet Repair
- Plumbing Inspections
- Tankless Water Heater Installation
- Water Heater Installation
- Water Filtration System Installation
- Water Softener Installation

### Trust Signals

- Licensed and Insured
- 3rd Generation Family Owned Plumbing Company
- Over 40 Years of Experience
- Rapid, Free, No-Obligation Estimates

## 4. Verified Local Images (`public/images/`)

- `/images/scraped-01.webp`
- `/images/scraped-02.webp`
- `/images/scraped-03.webp`

Use ONLY verified image paths above (zero broken or hallucinated URLs). Original full-res photos are in `research/snaps/`.

## 5. Non-Negotiable Engineering & Craft Rules

- **Stack:** React 19 + Vite 6 + Tailwind CSS v4 + `motion/react` + `lucide-react` (all pre-installed in `package.json`). Feel free to split into clean `src/components/*` files.
- **Zero 2024 Template Slop:** NO flat `#FFFFFF`/`#F7F7F6` sections, NO sticky white `border-gray-200` header, NO pulsing red emergency banner, NO generic 3/4-column icon-in-box cards.
- **Responsive:** Mobile-first (`375px` to `1440px`), ZERO horizontal overflow (`overflow-x-clip`, `grid-cols-1` base on every responsive grid), floating mobile glass dock at the bottom with `pb-28 md:pb-16` footer clearance.
- **Copy:** Crisp, benefit-driven English matching the verified dossier. NO AI clichés, NO fake star ratings, NO placeholder Lorem Ipsum, NO invented pricing.
- **Conversion:** Every primary CTA routes to WhatsApp (`https://wa.me/...`), direct call (`tel:...`), or an interactive quote composer using verified contacts.
- **Footer:** Include a subtle footer credit: `Demo preview prepared by LocalAI Systems · localaisystems.co.za`.

## 6. Verification & Auto-Deploy

1. Run `npm install && npm run build` and ensure zero build errors.
2. Commit and push to `main`.
3. Target Netlify URL: https://dakota-plumbing-e002.netlify.app (auto-deployed via `.github/workflows/deploy-netlify.yml` on push to `main`).
