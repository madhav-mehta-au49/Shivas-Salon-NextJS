# Security

## Current boundaries

Static private demo: no application authentication/authorization server, no account database, API endpoints, payment credentials, uploads or analytics. Site platform sign-in for private preview does not protect a separate Vercel public demo. Do not enter real customer details into a public demo; mark simulation prominently. Contact fields are transient; localStorage stores only reservation metadata; any browser user can inspect/alter it.

## Data and secrets

Do not commit API keys, tokens, merchant credentials, private contact records, .env files, generated build artifacts or private Site identity in the portable export. No secrets needed for demo. Use environment variables and server-only secrets for future APIs; no NEXT_PUBLIC credentials. Render text as React content, not unsanitized HTML. Avoid logging payment/contact data. Use HTTPS and verified links. Obtain consent for real client videos and testimonials, preserve image/video watermarks and font licenses.

## Future production requirements

Owner/admin and customer permissions enforced server-side; auth provider TBD. Server validation and rate limits; same-origin API policy, allowlisted CORS if needed. Atomic reservations, payment gateway signed webhook verification and idempotency, confirmed server-calculated amount, browser QR never proof of payment. Encrypt transport/storage, minimize PII, define retention and deletion policy, admin audit events, recoverable backups. File uploads require MIME/content/size validation and authorized storage. Security/dependency review before launch.

Checklist: no real payment/no secrets/no persisted PII by design; production authentication, authorization, server validation, logging, rate limit, uploads and payment gateway are not implemented. Demo must not be represented as production booking.
