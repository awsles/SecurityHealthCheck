# Release gates — v0.9.0

## Scope
WCAG 2.1 AA is the target, not a certification. Current Chrome, Edge, Firefox, Safari (including iOS), desktop/tablet/mobile are target environments. No hosting or domain ownership work.

## Remaining checks before v1.0
- Verify actual latest Chrome/Edge, Firefox, Safari and iOS/Android browser/device behavior, including zoom, touch, reduced motion, and email client launch.
- Full WCAG 2.1 AA manual and automated review, including screen readers, focus order, contrast over artwork, zoom/reflow, and text spacing. Reference: https://www.w3.org/TR/WCAG21/
- Production network performance (mobile throttling, LCP, INP, CLS, real-world device measurements); static sizes are not field metrics.
- Confirm mailbox delivery, copy fallback in actual browsers, privacy and legal statements, all claims and rights for supplied assets, including the new image and any artwork depicted in it.
- Retain sample-report placeholder until independent work is provided. Advanced assessments page implemented; complete commercial/legal review in v0.9.
- At authorized release, approve metadata, canonical URLs, public sitemap and social image; remove noindex only when appropriate. Current robots.txt permits crawlers to see noindex; it is not access control.

## HTTP response-header requirements (configuration guidance only)
These require static host configuration and are NOT asserted as deployed. No hosting work performed.
- Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; worker-src 'none'; frame-ancestors 'none'
- X-Content-Type-Options: nosniff
- Referrer-Policy: no-referrer
- X-Frame-Options: DENY (fallback)
- Permissions-Policy: camera=(), microphone=(), geolocation=()
- HSTS only after validating HTTPS and subdomain implications; not set in HTML.
Apply to all production source pages, including the preserved sample report. Meta CSP cannot enforce frame-ancestors. Standalone embedded preview is a private review aid, not a production file; it intentionally permits inline JS/CSS and data images. Serve only website/ in production, never the design archive, preview or tests.

## v0.9.0.1 exception — historical feature
- Verify rights for each actual image before publishing and replace provisional source-page URLs with approved direct image URLs if desired. Confirm privacy implications of external image requests; no-referrer is set.
- Homepage CSP now allows same-origin frames for the history modal; other existing directives stay intact. History page requires `img-src` limited to the supplied HTTPS hosts and same-origin framing (`frame-ancestors 'self'`, X-Frame-Options SAMEORIGIN instead of DENY on that page only). Do not apply a conflicting global policy that blocks this iframe. Private preview also allows local file frames.
