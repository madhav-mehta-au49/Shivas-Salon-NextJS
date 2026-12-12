# Product Requirements

## Product overview

**The Shivas Salon — The Ladies’ Edit.** Responsive, cinematic marketing and appointment demonstration for a ladies' hair and beauty salon in Bhavnagar, Gujarat. Audience: prospective clients, business owner and developer. Demo goal: communicate premium positioning and let visitors explore and simulate booking without collecting payment.

## Problem and goals

A local salon needs a branded digital experience that communicates craft, prices, gallery results and appointment steps in one place. Existing alternatives include calling the salon, messaging or generic salon websites. Primary goal: an engaging, easy-to-navigate demo; secondary goals: accessible mobile experience, easy content replacement, reusable motion system and maintainable code.

## User stories and flows

- Visitor can skip the cinematic intro, browse services and select categories/search/sort.
- Visitor can inspect salon work and compare illustrative transformations, then view service details.
- Visitor can select multiple services or proposed combinations and see consistent estimated price and total duration.
- Visitor can select a sample stylist, choose an available date/time, fill details and simulate a QR checkout with confirmation.
- Developer can replace assets and catalogue content, validate and deploy from one Git repository.

## Core features and acceptance

| Feature                | Acceptance                                                                                                                                                             |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cinematic introduction | Scroll forward/backward seeks actual golden-thread video; skip and booking CTAs work; static reduced-motion fallback.                                                  |
| Service journey        | Four sticky chapters, clean photo transitions, layered typography; correct category opens; no discarded wire-ring or scissors.                                         |
| Catalogue              | All 19 sample services, five service categories plus All; search/sort/details and package selection update one shared selection without duplicates.                    |
| Gallery                | Studio lightbox, before/after range, perspective lookbook, expanding film and film dialog; concept media labeled.                                                      |
| Reviews                | Supplied 4.9/95 snapshot, six supplied excerpts, initial avatars, pause/resume and reduced motion.                                                                     |
| Booking                | Services → artist → date/time → details → demo QR → confirmation; duration-aware, blocks overlapping reservations on same browser, avoids past slots; no real payment. |
| Responsive             | Preserve visual identity and content at mobile/tablet/desktop; no page-level horizontal overflow, readable text, tappable controls, logical spacing.                   |
| Contact                | Supplied phone, address and Google Maps/WhatsApp links.                                                                                                                |

## Scope

Must have: all above. Demo-only: local reservation simulation, placeholder artists, indicative service prices, concept footage. Future: real client media, verified catalogue, accessible live booking and authorized payment gateway, admin controls and secure backend. Non-goals: ecommerce, production customer accounts, real payment collection or public claims of availability.

## Success criteria

Build/type/unit checks pass; catalogue totals agree with booking; one consistent responsive brand; no fabricated reviews; demo status clearly visible. Production metrics are not yet measured; suggested future metrics include booking funnel completion, performance and confirmed enquiry rate.

## Constraints and assumptions

Free/open tooling preferred; existing Next.js static export; no production backend or merchant account. Ladies-only positioning is a requested design assumption despite logo wording. Supplied location/phone/review snapshot not independently verified. Owner must confirm services, prices, staff, hours, review usage and media rights before release.
