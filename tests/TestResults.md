# v0.9.4.2 — Targeted regression

Static and embedded Chromium checks passed at 320, 390, 768, and 1440 px. See v0.9.4.2-Checks.txt and Check-v0.9.4.2.py. Image responses simulated; actual remote delivery, direct multi-file navigation, and cross-browser testing remain unverified.

# v0.9.4.1 — Targeted regression

PASS: Embedded Chromium at 320, 390, 768, and 1440 px: white background, monospace stack, preserved line breaks, no horizontal overflow inside email, correct-answer feedback and reset. Source and preview use identical markup and CSS rule. Direct multi-file and cross-browser testing not repeated. Previous production gates remain open.

# v0.9.0 test results

PASS: Eight source pages: local links/fragments, image alternatives, unique IDs, H1/main, noindex, CSS URLs, SVG XML, JS syntax.
PASS: Sample report, three scripts, original Lines1.svg, and logo byte-identical to v0.8.0.
PASS: Embedded Chromium: new image, advanced-page dialog, four cards, enquiry flow, dialog close and no horizontal overflow at 320, 390, 768, 1024, 1440px.

Direct local HTTP and intercepted HTTP navigation blocked by browser administrative policy; tests executed using the self-contained HTML loaded in Chromium. Full cross-browser and WCAG 2.1 AA verification, actual email delivery, rights clearance, and production performance remain outstanding. No deployment. Historical v0.8.0 results are archived separately; existing JS and sample report verified byte-identical.

## v0.9.0.1

Static validation: exact 15 supplied URLs, all 15 entries and all narrative italics preserved; local links verified. Only these public files added or modified: `css/History.css`, `index.html`, `js/history-images.js`, `js/history-popup.js`, `moments-in-history.html`. No sample-report changes.

Chromium: 320, 390, 768, 1024, and 1440px pass with an iframe srcdoc test fixture. Verified open/close, Escape from child frame, focus restoration, fallback links, and no horizontal overflow. Actual local/HTTP file navigation remains blocked. Remote image display not verified; supplied URLs are source pages. See v0.9.0.1-Checks.txt.

## v0.9.4

See v0.9.4-Checks.txt for actual test outputs. Static link, noindex, legal footer and image-src checks passed. Existing deployed assets byte-identical. Embedded Chromium main/legal/enquiry and history opt-in/disable tests passed at 320, 390, 768, and 1440px; remote images blocked during tests, actual image retrieval unverified. Direct file and virtual-origin multi-file navigation blocked by administrator policy. Cross-browser, full accessibility, real email and production performance tests outstanding.
