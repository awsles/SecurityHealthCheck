# v0.7.0 test results

- Existing sample-report.html and every website asset are byte-identical to v0.6.0.
- Local HTML asset and page links resolve.
- Exact eight title-case headings match on both pages; Metropolitan.css (including typefaces) is byte-identical to v0.6.0.
- 320px standalone: collapse/highlight, phishing, report, enquiry validation/encoding/copy fallback/reset, no horizontal overflow, no external HTTP requests or JS errors passed.
- 390px standalone: collapse/highlight, phishing, report, enquiry validation/encoding/copy fallback/reset, no horizontal overflow, no external HTTP requests or JS errors passed.
- 768px standalone: collapse/highlight, phishing, report, enquiry validation/encoding/copy fallback/reset, no horizontal overflow, no external HTTP requests or JS errors passed.
- 1024px standalone: collapse/highlight, phishing, report, enquiry validation/encoding/copy fallback/reset, no horizontal overflow, no external HTTP requests or JS errors passed.
- 1101px standalone: collapse/highlight, phishing, report, enquiry validation/encoding/copy fallback/reset, no horizontal overflow, no external HTTP requests or JS errors passed.
- 1440px standalone: collapse/highlight, phishing, report, enquiry validation/encoding/copy fallback/reset, no horizontal overflow, no external HTTP requests or JS errors passed.
- Multi-file browser navigation blocked or unavailable: Page.goto: net::ERR_BLOCKED_BY_ADMINISTRATOR at https://shc-preview.invalid/index.html
- Contact source page tested independently with local CSS and JS embedded.
- No-JavaScript contact: direct mailto and explanatory fallback visible; composer hidden.

Not performed: actual mail-client launch/delivery, direct file:// browser execution, Safari/Firefox, formal accessibility or production performance audit.
