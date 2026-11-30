# v0.9.0 static audit

PASS: Eight source pages: local links/fragments, image alternatives, unique IDs, H1/main, noindex, CSS URLs, SVG XML, JS syntax.
PASS: Sample report, three scripts, original Lines1.svg, and logo byte-identical to v0.8.0.
- Public source size: 791,384 bytes. JPEG: 463,429 bytes.
- All new artwork and site code are local. No new external runtime dependencies. Draft noindex retained.
- Historical contrast measurements in archive-v0.8.0/StaticAudit.md; no claim of fresh complete contrast audit.

## v0.9.0.1 exception

History feature allows image requests to the 15 original HTTPS source hosts, with no-referrer. Homepage allows same-origin frame loads. No external script, stylesheet, or form service. No remote images were downloaded or created. History HTML remains a separate file. All local file links verified; actual external media responses not verified.
