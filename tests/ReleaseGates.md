# Release gates — v0.9.4

- Resolve all applicable fields in design/LegalReview.md and design/DevelopmentPlaceholders.md. Obtain approval of legal and privacy copy and actual processing practices; confirm operator, contact/rights channels, retention, processors, transfers and applicability.
- Verify remote image providers' privacy practices, consent requirements and publication rights; clearance deferred, not waived. Remove or disable any uncleared content before public publication.
- Confirm mailbox delivery; no real enquiry sent during testing.
- Complete current Chrome, Edge, Safari (including iOS), Firefox, desktop/tablet/mobile testing of source pages via static HTTP(S), including keyboard/screen-reader, full WCAG 2.1 AA review, zoom, touch, clipboard and reduced motion. No claim of conformance.
- Check actual production network and performance, including cache, logs, third-party requests, cookies, CSP, headers and real device metrics. Hosting configuration is outside scope.
- Confirm sample report decision, claims, corporate identity/contact, artwork, SEO, canonical URLs, sitemap and final effective dates; remove noindex only on authorized release.
- Serve only website/ in production. Standalone preview and archives contain draft content and are not public files.

## Header configuration guidance only
Retain page-specific CSP. Homepage requires same-origin framing for history popup; allow only designated image providers on history page and same-origin framing of that page. Do not apply a conflicting blanket X-Frame-Options DENY to history page; SAMEORIGIN there, DENY elsewhere if appropriate. Set frame-ancestors via HTTP headers, not meta. Retain no-referrer, nosniff, restrictive permissions policy, and appropriate HTTPS/HSTS following actual configuration validation. No deployment assertions.

## v0.9.4.2 additional review

- Confirm whether image-loading consent and a withdrawal mechanism are legally required; the requested one-way activation is not a determination of consent compliance. The Wikipedia fair-use credit is not permission for commercial reuse.
