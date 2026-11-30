# v0.2.1 test plan

For A/B at 1440, 768, 390 and 320px, check logo/art loading, approved type stack, horizontal overflow, eight service cards and native disclosures, three layer controls, consultation placeholder, no Design Studio, no JavaScript errors or external network traffic. Check no-JavaScript essential rendering, original asset identity, SVG validity and local source links. Review screenshots. Formal cross-browser, accessibility and production tests remain later work.

## v0.2.2 comparison regression
Test all four combinations of card/transition styles at 1440, 768, 390 and 320px, native disclosure, diagram, enquiry, hide/show comparison, no external requests and no horizontal overflow. Verify clean preview has no review controls; inspect mobile hero artwork and confirm logo and Lines1 remain byte-identical.

## v0.5.0 motion
At 320/390/768/1440 widths test both treatments, overflow, all three layers, manual override and resume, quiz responses and reset, sample report dialog, reduced motion, no external requests or JS errors. Verify automatic layer following and no-JS fallback. Inspect screenshots and original asset identity.

## v0.5.1 architecture regression
Test exclusive disclosure, repeat-click close and reopen, keyboard controls, corresponding highlight, selection stability on scroll, no-script disclosure, reduced motion, quiz and report dialog at 320/390/768/1440px. Compare all other page content/assets against v0.5.0.

## v0.6.0
Verify initial accordion collapse, highlight/toggle behavior, exact requested content, preserved sample placeholder and art, contact navigation, required fields, optional fields, encoded mailto body, copy/select fallback, reset and stale draft clearing, no JS fallback, no external requests or storage, four viewport widths and supporting page links. Do not send a real email during testing.

## v0.7.0
Verify exact eight headings on both pages, unchanged typography tokens and artwork, responsive grid and mobile header, no overflow, direct enquiry link, existing interactions, reduced motion and no-script fallback. Preserve sample report source unchanged. Full QA scheduled for v0.8.

## v0.8.0 technical QA

- Verify original shield artwork and all four quiz responses, bold Correct. only for independent callback, answer-change/reset behavior, and domain-spoofing feedback.
- Check local page/fragment/asset resolution, JavaScript syntax, SVG safety, metadata and noindex.
- Test embedded preview at six widths, keyboard skip/disclosure, reduced motion, no-JS fallbacks, all supporting page layouts, and enquiry encoding/copy/reset.
- Attempt separate source-file HTTP and file browser navigation; record blockers explicitly.
- Sample solid palette contrast and measure uncompressed asset budgets; full WCAG, cross-browser, network performance, and production header checks remain release gates.

## v0.9.0 additions
Verify replacement image and caption, four advanced offerings, assurance/footer links, enquiry navigation, mobile layout, draft metadata, and original sample placeholder integrity. See current TestResults.md.
