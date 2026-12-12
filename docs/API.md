# API contracts

## Implemented

No application HTTP API: all catalogue and simulation behavior runs on client after static export. Static media GET /media/* and fonts GET /fonts/*; browser-native phone/WhatsApp/Maps links. No API keys or server auth. QR is plain demo text, not UPI or payment endpoint. No personal details are sent.

## Proposed production contracts (not implemented; owner approval required)

| Endpoint                                        | Purpose                              | Preconditions                                                            |
| ----------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------ |
| GET /api/services                               | Verified catalogue and current price | Public read, cache/rate limits                                           |
| GET /api/availability?stylistId&date&serviceIds | Eligible slots                       | Validate IDs/date/duration; server timezone                              |
| POST /api/appointments                          | Create temporary hold                | Validated details, server amount, atomic conflict check, idempotency key |
| POST /api/payments/order                        | Create provider order                | Authorized appointment hold, amount from server                          |
| POST /api/payments/webhook                      | Verified provider event              | Signature validation, idempotency, no trust in browser                   |
| GET /api/appointments/:id                       | Appointment status                   | Customer ownership or authorized admin                                   |

Example error shape: { "error": { "code": "SLOT_UNAVAILABLE", "message": "Choose another time" } }. Proposed 400 invalid, 401 unauthenticated, 403 forbidden, 404 missing, 409 conflict, 429 rate limit, 500 internal. Final schemas, endpoint auth, payment provider, expiry and retry semantics TBD. Do not implement these routes in demo or claim real processing.
