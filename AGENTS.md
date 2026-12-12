# Shiva's Salon — Agent instructions

This is the single maintained Next.js project for a private client demonstration. Read the relevant files in `docs/` before meaningful edits. The salon is currently positioned as ladies-only. Do not infer actual pricing, availability, customer endorsements, staff, business hours or service offerings from sample content.

## Source of truth

- [PRD](docs/PRD.md), [UX flows](docs/UX_FLOWS.md), [Design system](docs/DESIGN_SYSTEM.md)
- [Architecture](docs/ARCHITECTURE.md), [Data](docs/DATABASE.md), [API](docs/API.md), [Security](docs/SECURITY.md)
- [Code style](docs/CODE_STYLE.md), [Testing](docs/TESTING.md), [Deployment](docs/DEPLOYMENT.md), [Content](docs/CONTENT.md)

## Working agreement

1. Inspect the current checkout and requested scope; plan affected files, responsive constraints and checks.
2. Preserve the original logo, black/gold editorial design, golden-thread opening, service journey, reviews, booking and approved interactions unless explicitly asked to change them.
3. Use `components/catalog.ts` as demo service source and `lib/booking.ts` for shared booking calculations. Never invent real discounts, payments, customers or backend availability.
4. Prefer existing components and Tailwind/CSS tokens; avoid dependencies and paid services unless approved. Use GSAP with cleanup and reduced-motion fallbacks.
5. No secrets or customer personal data in commits, console logs, screenshots or demo localStorage. QR is intentionally non-payment.
6. Run `npm test`, `npm run typecheck`, `npm run build` and relevant responsive/browser checks. Run format check on changed files. Report unrun checks honestly.
7. Update documentation when a decision or behavior changes. Keep the private preview audience unchanged. Do not deploy to an external Git provider or Vercel without the owner's explicit authorization.
8. If requirements conflict or require production infrastructure, identify the conflict and ask for approval. Completion requires verified code, appropriate tests, docs and clear limitations.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
