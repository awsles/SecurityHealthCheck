# v0.8.0 test results

Browser: Chromium 144.0.7559.96 (headless). Source CSP enforcement under HTTP/file navigation remains unverified due to environment restrictions. This is not a full WCAG conformance audit.

- Existing sample-report.html and every website asset except the shield illustration are byte-identical to v0.7.0.
- Local HTML asset and page links resolve.
- Exact eight title-case headings match on both pages; Metropolitan.css (including typefaces) is byte-identical to v0.7.0.
- 320px standalone: collapse/highlight, all four phishing answers and reset, report, enquiry validation/encoding/copy fallback/reset, no horizontal overflow, no external HTTP requests or JS errors passed.
- 390px standalone: collapse/highlight, all four phishing answers and reset, report, enquiry validation/encoding/copy fallback/reset, no horizontal overflow, no external HTTP requests or JS errors passed.
- 768px standalone: collapse/highlight, all four phishing answers and reset, report, enquiry validation/encoding/copy fallback/reset, no horizontal overflow, no external HTTP requests or JS errors passed.
- 1024px standalone: collapse/highlight, all four phishing answers and reset, report, enquiry validation/encoding/copy fallback/reset, no horizontal overflow, no external HTTP requests or JS errors passed.
- 1101px standalone: collapse/highlight, all four phishing answers and reset, report, enquiry validation/encoding/copy fallback/reset, no horizontal overflow, no external HTTP requests or JS errors passed.
- 1440px standalone: collapse/highlight, all four phishing answers and reset, report, enquiry validation/encoding/copy fallback/reset, no horizontal overflow, no external HTTP requests or JS errors passed.
- Multi-file browser navigation blocked or unavailable: Page.goto: net::ERR_BLOCKED_BY_ADMINISTRATOR at https://shc-preview.invalid/index.html
- Contact source page tested independently with local CSS and JS embedded.
- No-JavaScript contact: direct mailto and explanatory fallback visible; composer hidden.

Not performed: actual mail-client launch/delivery, direct file:// browser execution, Safari/Firefox, formal accessibility or production performance audit.

## Additional checks

- BLOCKED/failed http navigation: Page.goto: net::ERR_BLOCKED_BY_ADMINISTRATOR at http://127.0.0.1:35757/index.html
- BLOCKED/failed file navigation: Page.goto: net::ERR_BLOCKED_BY_ADMINISTRATOR at file:///mnt/data/SecurityHealthCheck-v0.8.0/website/index.html
- PASS keyboard skip target and native layer activation; reduced-motion mode disables motion class.
- PASS no-JS homepage reveals quiz guidance and native service disclosures.
- PASS independently embedded source sample-report.html, 320/1440px layout.
- PASS independently embedded source assurance.html, 320/1440px layout.
- PASS independently embedded source about.html, 320/1440px layout.
- PASS independently embedded source index.html, 320/1440px layout.
- PASS independently embedded source contact.html, 320/1440px layout.
- PASS independently embedded source deliverables.html, 320/1440px layout.
- PASS independently embedded source assessment.html, 320/1440px layout.

See StaticAudit.md for link, SVG, JS, contrast and asset size checks; see ReleaseGates.md for remaining release requirements.
