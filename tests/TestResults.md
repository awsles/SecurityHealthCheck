# v0.4.0 test results

Chromium embedded-document tests. Direct file navigation was blocked by administrator policy; multi-file execution is not verified. Supporting pages rendered with inline styles, not actual external assets.

- HTML links/assets and anchor targets verified; all SVG XML parsed; supplied logo and Lines1 unchanged; office photo absent.
- standalone 320px: interactions, no horizontal overflow, no runtime errors, no external requests.
- standalone 390px: interactions, no horizontal overflow, no runtime errors, no external requests.
- standalone 768px: interactions, no horizontal overflow, no runtime errors, no external requests.
- standalone 1440px: interactions, no horizontal overflow, no runtime errors, no external requests.
- sample-report.html: embedded style rendering at 390 and 1440px, no overflow or JS errors.
- assurance.html: embedded style rendering at 390 and 1440px, no overflow or JS errors.
- about.html: embedded style rendering at 390 and 1440px, no overflow or JS errors.
- contact.html: embedded style rendering at 390 and 1440px, no overflow or JS errors.
- deliverables.html: embedded style rendering at 390 and 1440px, no overflow or JS errors.
- assessment.html: embedded style rendering at 390 and 1440px, no overflow or JS errors.

Not performed: Firefox/Safari, formal WCAG audit, full performance profiling, production rights clearance, and live enquiry testing.
