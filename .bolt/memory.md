# Project memory

## Product intent & audience

- **SkillSwap**: a marketplace for bartering and selling services between freelancers.
- Two transaction modes: **Troc** (skill swap) and **Payant** (classic paid service).
- Target users: freelancers offering services in Dev, Design, Marketing, Rédaction.
- Routes: `/` (landing), `/services` (catalogue), `/services/:id` (offer detail), `/messagerie`, `/dashboard`, `/connexion`.
- First 4 routes are built; messaging, dashboard, and login are placeholder "à venir" pages.

## Brand personality & voice

- UI language: **French**.
- Tone: professional yet approachable, freelancer-oriented.
- Calls-to-action in French (e.g. "Contacter", "Connexion").

## Visual design & UX direction

- Dark theme: **slate-950** base with **indigo/violet** gradient accents.
- Lucide React icons used throughout (including logos).
- Fully responsive: mobile menu in navbar, mobile-to-desktop layout.
- Catalogue UX: keyword search + dual filter groups (Category: Dev/Design/Marketing/Rédaction; Mode: Troc/Payant).
- Offer detail page shows freelancer profile card + "Contacter" button that opens a message modal.
- Landing page features hero explaining troc + paid models and spotlight/featured listings.

## Decisions, constraints & rationale

- **react-router-dom** installed for routing (explicitly requested).
- 6 pre-filled offers persisted in **localStorage** for catalogue data.
- Path alias `@/` used for all project module imports (per global prompt).
- TypeScript enabled; project passes type-checking and compiles without errors.
- French apostrophes require care in JSX string literals (corrected during build).

## Open questions & assumptions

- Placeholder pages (Messagerie, Dashboard, Connexion) may need full implementation later — user was prompted to confirm.
- No backend assumed; localStorage is the current data layer.
- Auth flow not yet built; Connexion is a placeholder.