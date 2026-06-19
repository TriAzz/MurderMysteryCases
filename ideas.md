# Mystery Cases — Design Brainstorm

## Three Stylistic Approaches

### 1. Noir Dossier
A dark, smoky detective-office aesthetic. Yellowed paper textures, typewriter fonts, and manila-folder UI cards. Feels like you're leafing through a real case file.
**Probability:** 0.07

### 2. Cold-Case Digital
A modern forensic-lab interface. Dark background, clinical monospace type, glowing amber evidence tags, and sharp grid layouts. Feels like a crime-scene database.
**Probability:** 0.04

### 3. Hardboiled Broadsheet
A newspaper-inspired layout with heavy serif headlines, ink-stain accents, and a muted sepia-and-charcoal palette. Feels like a front-page story you're unravelling yourself.
**Probability:** 0.02

---

## Selected Approach: **Noir Dossier**

### Design Movement
Neo-noir print ephemera — the visual language of 1940s detective pulp fiction filtered through a modern digital lens.

### Core Principles
1. Everything feels like a physical artifact: paper, ink, stamps, handwriting.
2. Information hierarchy is achieved through texture and weight, not color.
3. Darkness and shadow create tension; light is used sparingly for emphasis.
4. Navigation feels like opening folders and turning pages.

### Color Philosophy
A near-monochrome palette of deep charcoal, aged parchment, and faded sepia. A single accent — a muted amber/gold — is used only for interactive highlights and critical clues. The restraint of color makes the amber feel urgent when it appears.

- Background: `oklch(0.13 0.01 60)` — near-black charcoal
- Surface: `oklch(0.18 0.015 65)` — dark card surface
- Parchment: `oklch(0.88 0.04 80)` — aged paper for content areas
- Ink: `oklch(0.22 0.01 60)` — dark ink text on parchment
- Accent: `oklch(0.72 0.12 75)` — amber gold for highlights
- Muted: `oklch(0.55 0.03 70)` — faded mid-tone for secondary text

### Layout Paradigm
Asymmetric, document-first layout. The case page is structured like a physical dossier: a narrow left column for navigation/metadata and a wide right column for the main content. The homepage is a "case board" with pinned case cards at slight angles.

### Signature Elements
1. **Stamped labels** — "CLASSIFIED", "EVIDENCE", "TESTIMONY" in bold uppercase with a slightly rotated stamp effect.
2. **Torn paper edges** — SVG-based irregular bottom edges on section dividers.
3. **Typewriter text** — Monospace font for evidence descriptions and testimony transcripts.

### Interaction Philosophy
Interactions feel deliberate and weighty. Tabs "flip" like physical folder dividers. The accusation form feels like filling out an official police report. Hover states reveal subtle paper-grain texture shifts.

### Animation
- Tab transitions: 200ms ease-out with a slight vertical slide (8px) — like pulling a folder forward.
- Page entrance: staggered fade-in at 60ms intervals, starting from top.
- Accusation submit: a "stamp" animation — scale from 0.9 to 1.05 to 1.0 over 300ms.
- All motion gated behind `prefers-reduced-motion`.

### Typography System
- **Display / Headlines:** `Playfair Display` — dramatic, high-contrast serif for case titles and section headers.
- **Body / Narrative:** `Lora` — readable, warm serif for story prose.
- **Evidence / Testimony:** `Courier Prime` — monospace typewriter feel for transcripts and evidence descriptions.
- **UI Labels:** `Playfair Display SC` (small caps) or uppercase tracking for stamps and badges.

### Brand Essence
*The only detective agency that makes you do the work.* — Curious, Atmospheric, Uncompromising.

### Brand Voice
Headlines are terse and declarative. CTAs are imperative and slightly ominous. No filler.
- Example headline: *"The hallway was a dead end. So was the truth."*
- Example CTA: *"Open the Case File"*

### Wordmark & Logo
A magnifying glass whose lens contains a single fingerprint whorl. Rendered as a minimal line-art icon in amber on dark.

### Signature Brand Color
Amber gold — `oklch(0.72 0.12 75)` — the color of a desk lamp in a dark room.
