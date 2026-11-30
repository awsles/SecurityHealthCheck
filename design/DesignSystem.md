# v0.7.0 refinement

Font stacks and palette unchanged. Eight assessment titles use title case and spelled-out “and”; Oxford commas in copy. Card grid: four above 1100px, two from 561–1100px, one below. Aligned heading areas in multi-column grids; mobile header navigation is a two-column grid at ≤560px, four at ≤900px, with 44px targets. Existing immersive hero and artwork preserved. Accordion initially collapsed; first layer highlighted.

# v0.5.1 architecture refinement

The v0.4.0 two-column architecture layout is restored: introduction and three native disclosure rows on the left, original illustrative architecture on the right (stacked at narrow widths). Narrative 14px body with bold lead-in, one open at a time, click again to close. Initial first layer open; highlight remains on collapse. No pinned or scroll-controlled selection. Other v0.5.0 features are retained. Historical descriptions below are superseded for this section.

# v0.5.0 motion update

Maintain all approved visual tokens. Motion is user-scroll-linked, not an endless loop. Architecture stage pins only above 900px width and at least 780px viewport height for A; B stays in flow. All descriptions remain in document flow, manual controls work without auto-follow, and reduced-motion removes pinning and animation. Risk and report emphasis is decorative and never hides content. Theme values remain in Metropolitan.css; motion mechanics are in Animations.css and motion.js.

# v0.4.0 controlling update

Approved immersive hero, bordered panels, distinct transitions and architectural lead. `--lead-supporting-image` in Metropolitan.css controls the lead decorative photo. No office photo above layers; eight service illustrations, live report and ten sections now implemented. Historical notes below are retained for context and are superseded where inconsistent.

# Design system — v0.2.3

Approved Metropolitan theme, see `../website/css/Metropolitan.css`. The remaining stylesheets govern structure, components, motion and responsive behavior.

| Token | Value |
|---|---|
| Charcoal | #242321 |
| Alabaster | #F5F0E7 |
| Walnut | #806047 |
| Bronze | #C29A65 |
| Warm grey | #AAA69B |
| Cordovan | #79443C |
| Light text accent | #775338 |

Heading font: Baskerville, Palatino Linotype, Book Antiqua, Palatino, Times New Roman, serif (the original Refined Serif option). Arial/Helvetica body. Actual installed font varies. Supplied mark retains original colors. 1320px max content width, adaptive padding, 4/2/1-column assessment grid. Light and dark surface tokens. Use visible text with risk colors. Keyboard focus, readable text over imagery, reduced-motion support. Approved immersive hero with dark gradient; artwork below copy on mobile. No split variant in active site.

## Type and component tokens

- H1: 54–82px desktop; 44–56px narrow mobile (responsive overrides); H2: 37–60px; H3 service headings: 23–28px, Refined Serif. Body: Arial/Helvetica 16px/1.65; service body 15px/1.6; navigation and buttons 14px; service disclosure 13px.
- Heading line-height 1.08; tracking −0.045em (service headings −0.035em). Section spacing 72–120px; introductory and assessment sections have smaller adjacent padding. Max width 1320px. Assessment grid 4/2/1 columns (single at ≤560px).
- Buttons ≥48px height, 3px radius; diagram/disclosure controls ≥44px; visible keyboard focus.
- A editorial cards: transparent, top rule and open gaps. B panels: light fill #FAF6EF, fine border and 4px corners. B is approved for cards. 
- A distinct transitions: abrupt surface boundary. B graduated: 42px blend from previous background into next, with text outside transition. A is approved for section transitions.
- Theme tokens and treatments in Metropolitan.css; structural layout, component styles and breakpoints in their own CSS. Risk text accompanies color. System font stack retained; no font files redistributed. Comparison uses local controls only; no data collection. Production art and motion remain deferred.

Supporting artwork: warm bronze/graphite dimensional sculpture, architectural photographic-style metaphors, office context and report still life. A/B placement is provisional, not a new theme.

## v0.6.0
All architecture narratives start collapsed; the first layer is highlighted. Contact uses the Metropolitan two-column local enquiry panel (single column on small screens), validated inputs, optional organization size/interests/message, direct mailto, prepared draft, copy/select fallback and reset. No new artwork.

## v0.9.0
Lead artwork uses `--lead-supporting-image` to select `UnveilingGildedMechanism.jpg`. Advanced cards use existing bordered panels, serif headings, and theme tokens. Two-column grid collapses to one at 720px.
