# Architecture

## Current demo

Static Next.js App Router export, React + TypeScript, Tailwind 4, CSS, GSAP ScrollTrigger, Lenis, shadcn-compatible Radix components, DayPicker/date-fns, QRCode. No backend, database, authentication in application, analytics or payment integration. Private hosted preview uses platform access control; it is separate from app authentication. Future Vercel demo can use normal Next.js static build.

```text
Browser -> static Next.js application
        -> Salon (shared service selection)
        -> ServiceMenu / Booking / ServiceJourney / MotionShowcases
        -> catalog.ts + lib/booking.ts
        -> browser localStorage (demo reservations only)
        -> local media & fonts
```

## Responsibilities and folders

- `app/`: metadata, entry route, global and responsive styles.
- `components/Salon.tsx`: landing composition, navigation, shared booking/cart state and gallery/film dialogs.
- `CinematicOpening.tsx`: video blob seek, GSAP progress; `ServiceJourney.tsx`: four chapters.
- `ServiceMenu.tsx`: category, search, sorting, detail dialog, editorial list and combinations.
- `MotionShowcases.tsx`: expanding film and lookbook.
- `Booking.tsx`: booking wizard, validation, simulated checkout, reservation persistence.
- `components/ui/`: reusable calendar, avatar, review slider, scroll area and testimonials.
- `components/catalog.ts`: single sample service and stylist catalogue; `lib/booking.ts`: pure totals, slots and overlap logic.
- `public/media/` and `public/fonts/`: locally served assets and open font licenses.
- `scripts/`, `tests/`, `docs/`: tooling, verification, shared decisions.

## Data flow and decisions

Select service IDs → compute totals from catalogue → booking step validates input → determine available sample artist and eligible date/time → simulation creates local reservation → confirmation reference. No contact data stored or transmitted by application. External phone/WhatsApp/Maps navigation is explicit. Static output keeps deployment inexpensive and avoids premature backend design.

## Performance/failure

Optimized WebP/media, poster fallback, short keyframe interval for opening video, bounded seek queue, scroll-trigger cleanup, lazy gallery media. If video loading fails use poster/skip. If storage fails show demo warning. Existing placeholders are not real availability. Future server-backed system must enforce reservation atomicity, server pricing, payment verification, rate limiting and tenant/owner access; do not implement until requirements confirmed.
