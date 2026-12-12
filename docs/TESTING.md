# Testing

## Commands

```bash
npm ci
npm test
npm run typecheck
npm run format:check
npm run build
npm run dev
```

Unit tests use Node test runner through tsx: 19 unique positive service records, deduplicated totals, duration-aware closing and lead time, reservation overlaps and adjacent slots. Build static output in out/. No production API/integration tests because no server. No configured lint command.

## Responsive and end-to-end checklist

Check 320×568, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080 and short landscape. Verify no page horizontal overflow (intentional rails scroll internally), no clipped headings or covered controls, consistent section rhythm, header menu, readable cards, visual stability on scrolling/resizing, usable booking calendar on touch. Test reduced motion and keyboard focus.

1. Scroll opening forward/backward; skip; nav links; book CTA.
2. Service journey chapter controls → correct category. Search, no matches, sort, details, select/remove, add combo without duplicate; total duration and amount agree with booking.
3. Studio gallery, before/after slider, lookbook cards, movies and controls.
4. Reviews pause/resume, all excerpts accessible, mobile stream.
5. Select services and sample artist; select future allowed day/time; invalid details block Continue; valid dummy input → demo QR → simulation confirmation. Repeat same artist/date and overlapping slot is unavailable. Never use real contact data or money.
6. Check failed media use poster where supported, no blocking JS errors, no exposed secrets.

## Release gate

Record actual test execution results in RELEASE_CHECKLIST.md. Unit, typecheck, build and formatting should pass; manual browser tests must be reported as completed or pending, never assumed. Production backend/payment/availability and consent review are separate gates.
