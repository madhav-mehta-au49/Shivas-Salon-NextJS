# Data model

## Current: no database

Demo uses in-memory typed catalogue and local browser storage key `shivas-demo-reservations-v2`. Records are isolated by origin/browser, not synchronized. No account or personal information stored.

| Entity          | Fields                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------- |
| Service         | id, name, category, price (integer INR), minutes (positive integer), desc                               |
| Stylist         | id, name, role, img; Any available is a selector, not an actual artist                                  |
| DemoReservation | id (SHV prefix), date (YYYY-MM-DD), slot (start minutes as string), stylist, minutes, total, services[] |
| Form state      | name, phone, optional email; transient only, not persisted                                              |

Constraints: unique service IDs, no duplicate IDs in totals, duration fits opening interval, no same-artist overlap on same date in browser. Adjacent bookings allowed. Sample hours 10:00–20:00 and 14-day window are demo rules; actual hours unknown. No audit logs, migrations, indexes, deletion API or shared DB in demo. Browser users can clear local data.

## Proposed production schema (not implemented)

PostgreSQL or equivalent after approval; tables `services`, `stylists`, `stylist_services`, `availability`, `customers`, `appointments`, `appointment_items`, `payments`, `audit_events`. UUID primary keys, snake_case, UTC timestamps with Asia/Kolkata display, integer paise for production payment amounts. Appointments reference customer and stylist; items reference service and server-priced snapshots; payments reference appointment, unique provider transaction ID and idempotency key. Index date/stylist and appointment/payment state. Enforce atomic slot reservation (transaction/exclusion constraint), FK integrity, server validation and authorization. Specify retention, deletion, audit and migrations with salon owner before storing any PII. Seed only fictional data; never use demo localStorage as a production DB.
