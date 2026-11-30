# v0.9.4.2 — Current release instructions (supersede earlier planned milestones)

Current baseline: v0.9.4.2. Read START-HERE.md, ROADMAP.md, design/LegalReview.md, design/DevelopmentPlaceholders.md and tests/ReleaseGates.md for the authoritative pre-publication status. No pricing or standardized commercial engagement scope will be disclosed. Contact and corporate endorsement remain placeholders; artwork clearance is deferred, not waived. The website contains draft privacy, terms, and accessibility pages, linked in the footer and in the preview. The history popup requires affirmative Show External Images (one-way for each page view) before contacting remote image providers. Preserve the approved theme, architecture, artwork and sample report. Do not publish this review package with incomplete legal particulars or unverified rights. The noindex directives are intentional, not access control.

# SecurityHealthCheck.org — Website design and production specification

**Version:** 0.9.0 · Advanced assessments and supporting artwork
**Status:** Pre-production content iteration; see tests for verified results and outstanding browser/production checks.
**Purpose:** This README is a self-contained brief for a designer, developer, or a new ChatGPT conversation. It defines the service, creative direction, content, technical requirements, production sequence and acceptance criteria. Treat explicit requirements as binding and proposed defaults as changeable pending approval.

> **v0.9.0 controlling release note:** Replace architectural lead artwork with `website/assets/artwork/UnveilingGildedMechanism.jpg` (converted from the supplied PNG retained in `design/references/`). The `--lead-supporting-image` token in `Metropolitan.css` selects the image. Update alt description and caption; archive the previous image privately. Add `advanced-assessments.html`, linked from the homepage assurance section, assurance page, and footer (except the unchanged sample report). Four offerings: ISO/IEC 27001 readiness, SOC 2 readiness, Cyber Essentials and Plus readiness, GDPR and CCPA/CPRA alignment. Advisory only, separately scoped; no certification, examination, or legal compliance claim. Corporate endorsement, commercial terms, final regulatory/privacy/terms review remain deferred. All existing approved design, base services, and local enquiry retained. Next v0.9.1.

> **v0.8.0 historical release note:** Website and Internet illustration now has an original charcoal/bronze shield with a checkmark. Fraud quiz has four options; only independent callback is correct, with “Correct.” in bold. Domain checking is useful but insufficient due to spoofing, lookalike domains, and compromised genuine accounts. QA defaults: current Chromium/Edge/Safari/Firefox target, desktop and mobile, WCAG 2.1 AA target (not certified), mobile-first performance, conservative copy, local-only enquiry and existing mailbox. Source pages have restrictive CSP and no-referrer metadata (sample placeholder excluded to preserve its exact source); preview uses a separate inline-only CSP. Metadata is draft, all pages remain noindex, and draft sitemap is private. See tests for actual coverage, outstanding checks and release gates. No hosting or domain ownership work. Next v0.9, after outstanding QA is addressed.

> **v0.7.0 historical release note:** Retain the exact existing Refined Serif and body font stacks, Metropolitan palette, immersive hero, original artwork and logo, bordered panels and distinct section transitions. Use title case for all eight assessment headings, spelling out “and”; use Oxford commas in series throughout new and revised public copy. Headings: Email Security; Website and Internet; Microsoft 365 and Identity; Cloud Infrastructure; Computers, Networks, and Ransomware Defense; People and Fraud Prevention; Data Protection and Recovery; Incident Readiness. Refined card heading alignment and breakpoints, mobile navigation, touch targets, focus styling and scroll pacing; direct header enquiry link. Preserve all architecture accordion, phishing, enquiry and sample placeholder functionality. No new assets or dependencies. Sample report remains independently developed; existing HTML unchanged. Next v0.8 technical QA.

> **v0.6.0 historical release note:** Approved wording: Cybersecurity for your business; email includes social engineering; Computers, networks & ransomware defense; business assurance includes data protection compliance and separately scoped GDPR/CCPA alignment and ISO 27001/SOC 2 readiness. All architecture narratives initially collapsed, first layer highlighted. Approved local enquiry composer and direct email link: enquiries@securityhealthcheck.org (address selected, delivery unverified). No automatic submission, external dependencies, persistence or scheduling integrations. Keep existing sample-report placeholder unchanged; actual report developed independently. Advanced assessments page deferred to v0.9. Corporate endorsement, pricing, final legal/regulatory wording deferred. Next v0.7 refinement.

> **v0.5.1 historical release note (initial state superseded):** Restore v0.4.0 Beneath the surface composition (left controls, right diagram, stacked on mobile). Native accordion uses all three v0.5.0 narrative titles as compact bold lead-ins and retains their complete descriptive text. One narrative open at a time; click again to close; keep the last selected diagram highlight even when collapsed. Public presence initially open. No scroll-driven architecture selection or pinning; remove A/B comparison and resume controls. Preserve all other v0.5.0 functionality and artwork. Next v0.6 content. No new assets or dependencies.

> **v0.5.0 historical release note (superseded for architecture):** v0.4.0 approved. Preserve Metropolitan, Refined Serif, original logo and Lines1, immersive hero, bordered cards, distinct section transitions, architectural supporting image and no photograph above layers. Scroll-driven three-layer architecture, restrained hero drift, risk chain, report roadmap, and local-only phishing scenario implemented. Default A (desktop pinned; normal flow on small/short screens); B normal flow is available in the separate comparison preview. Await user choice. Manual layer selection pauses auto-follow until Resume; reduced motion disables scroll animation and pinning. No new artwork or external dependencies. All corporate endorsement, actual contact, pricing, privacy/terms and regulatory wording remain deferred. Hosting/ownership excluded. Next v0.6 content, after motion choice.

> **v0.4.0 controlling release note:** Architectural photography B approved; theme-owned `--lead-supporting-image` in Metropolitan.css. Original Lines1.svg and logo preserved. Immersive hero B, bordered panels B, distinct transitions A. Remove office-context image above the architecture diagram and temporary A/B controls. Ten homepage sections and six supporting pages are now implemented. Eight original technical SVGs and dedicated generated architecture image replace provisional crops; report uses real HTML. Artwork provenance in design/ArtworkInventory.md. This controlling note supersedes historical proposed alternatives and descriptions below. No corporate endorsement, real contact, pricing, privacy/terms or final regulatory wording; hosting/ownership excluded. Next v0.5.0 motion.

## 1. Executive brief

Build a premium, contemporary, entirely static marketing website for the **Security Health Check**, a practical cybersecurity assessment for small and medium-sized businesses (SMBs). It is a professional service, not a self-service scanning product. Visitors should quickly understand why the assessment matters, what it covers, what they receive and how to arrange an engagement.

The experience should blend the mathematical elegance of generative art with warm, tactile editorial imagery and technically credible diagrams. Use a few memorable scroll-driven visual sequences, inspired by the pacing of Apple's product pages, but keep the service understandable, accessible and fast. Avoid the ubiquitous cyan/blue shield aesthetic, hooded hackers, green code, alarmist imagery, and a site made entirely from line art. Equally, avoid classical paintings, antique parchment or a design that looks like an art gallery portfolio.

**Primary outcome:** qualified consultation enquiries. **Secondary outcomes:** understanding the eight core assessment areas, viewing a sample deliverable, and understanding how documented security evidence may support privacy, insurer and customer assurance obligations.

### Requirements and proposed decisions

| Item | Status | Direction |
|---|---|---|
| Domain | Intended, unverified | `SecurityHealthCheck.org` (intended address); ownership and hosting are outside scope. |
| Audience | Required | Non-technical owners, directors, operations/finance leaders at smaller businesses. Design-conscious high-end art galleries are an important segment, not the sole target. |
| Service | Required | Base Security Health Check; advanced readiness and testing mentioned discreetly, not a competing product catalogue. |
| Runtime | Required | Client-side only: static HTML/CSS/JS/assets; no application server, database, serverless functions, live scans, or account login. Static HTTPS hosting is expected. |
| Visual preferences | Required | User likes `Lines1.svg` for lead-in artwork and the warmth/feel of the supplied gallery reference. Mix generative art with depth and texture, photography and technical illustration. |
| Theme | Approved | **Metropolitan**; Refined Serif; original Lines1.svg. Other themes are archived. |
| Headline | Proposed | “Clarity in a connected world.” Hero subtitle: “Cybersecurity for your business.” |
| Branding | Approved visual mark | Supplied SVG symbol with Security Health Check wordmark. Corporate endorsement deferred until v0.9. Do not imply nonprofit status from `.org`. |
| Pricing | Proposed | No published pricing initially; scope/quote through consultation. Do not invent prices, turnaround times or guarantees. |
| Contact | Approved | Local enquiry composer and direct email to enquiries@securityhealthcheck.org; mailbox delivery verification remains pending. |
| Locale | Proposed | International English, consistent spelling and jurisdiction-aware privacy copy. No localization at launch. |

## 2. Audience, positioning and voice

- Owners and managing directors who need a clear view of risk without jargon.
- Operations and finance leaders concerned about fraud, downtime, and client confidentiality.
- Small businesses with an existing MSP or outsourced IT department; the assessment can complement that relationship.
- Organizations seeking evidence of appropriate security measures for GDPR, CCPA/CPRA (where applicable), cyber insurance, contractual or customer requirements.
- Galleries, professional services, design firms, luxury businesses and other SMEs. Illustrations should not be exclusively gallery interiors, artworks, or art-related scenarios.

Voice: clear, measured, confident and plain-spoken. Lead with outcomes (protect customer information, avoid fraudulent payments, remain operational), then offer expandable technical details. No unsupported claims of independence, certification, comprehensive protection, testimonials, logos, awards or actual client results. Avoid fear marketing and blanket compliance promises. Do not promote the assessment's internal automation as a customer-facing feature. Describe the engagement truthfully as evidence-based and scoped, with appropriate specialist review.

Suggested proposition: **Understand your risks. Strengthen your security. Protect what matters.**

## 3. Service definition and content model

The public site markets the base assessment, not the underlying tooling. All scope is agreed with the client. Reviews are read-only where practical; active probes and phishing require explicit authorization. Findings are a point-in-time assessment, subject to evidence, access, licenses, and agreed limits. Report not applicable and not verified separately; do not assume absence of evidence is proof of failure or security.

| ID / customer heading | Plain-language copy | Expandable technical details | Artwork direction |
|---|---|---|---|
| `email` — Email security | Assess protection against impersonation, fraudulent email and malicious messages. | SPF, DKIM, DMARC, mail transport encryption, DNS, reputation and relevant email protection configuration; Microsoft 365 mail policies coordinated with identity assessment. | Layered translucent envelopes and a subtle contrasting detail. |
| `web` — Website & internet security | Identify weaknesses in your websites, domains and public-facing services. | HTTPS/TLS, certificates, security headers, DNS/domain configuration, basic internet exposure; no full application pentest. | Warm-lit glass façade or architectural boundary, paired with a simple connection diagram. |
| `identity` — Microsoft 365 & identity | Assess protection of employee accounts, email, documents and collaboration. | MFA, conditional access, admin roles, app permissions, Exchange, Teams, SharePoint, OneDrive, sharing, auditing, Secure Score as evidence where relevant. | Interconnected rooms/doors or layered permissions diagram. |
| `cloud` — Cloud infrastructure | Review safeguards protecting cloud-hosted systems, applications and data. | Standard Azure security posture, network exposure, storage, permissions, encryption, logging and Defender for Cloud where available; other environments by agreement. | Sculptural modular forms, depth and transparent layers. |
| `devices` — Computers & networks | Assess safeguards against malware, ransomware and unauthorized access. | Device management, updates, protection coverage, encryption, firewall, wireless, remote access; evidence sampling, no full device vulnerability scan. | Real devices, tactile desk materials, restrained diagram. |
| `people` — Employee awareness & fraud prevention | Evaluate susceptibility to fraudulent email and the processes that help prevent financial fraud. | One authorized baseline phishing simulation, awareness/reporting, payment verification and onboarding/offboarding review. | Recognizable correspondence or documents with a small discrepancy. |
| `data` — Data protection, backup & recovery | Evaluate how information is safeguarded and whether critical data can be recovered. | Sharing/access, encryption, backup coverage, retention, isolation and existing restore evidence; no live restoration by default. | Layers of archival material, physical and digital storage, depth. |
| `readiness` — Security management & incident readiness | Review preparedness to manage and respond to cybersecurity incidents. | Essential procedures, responsibilities, escalation, monitoring, continuity and incident contacts. | Balanced sculptural components and a readable action sequence. |

### Deliverables

1. Executive security report with an accessible eight-area scorecard, strengths, significant risks and limitations.
2. Detailed technical findings with evidence references, severity, impact and actionable remediation guidance for the client's IT team.
3. Prioritized risk register linking findings to business impacts and proposed actions/owners.
4. Practical 90-day security improvement plan with urgent actions, quick wins, effort and dependencies; deadlines are recommendations, not guaranteed completion.
5. Management review session to explain findings and agree priorities.

The scorecard is part of the executive report, not an arbitrary percentage or certification grade. Use descriptive labels (Good, Needs improvement, High concern, Not verified, Not applicable). Display status in text as well as color. Report urgent issues promptly during real engagements; the site does not offer emergency incident response unless separately confirmed.

### Boundaries and optional services

The base service is not a comprehensive vulnerability scan, penetration test, forensic investigation, legal compliance audit, certification, remediation implementation or guaranteed disaster recovery test. Standard Azure/endpoint/etc. coverage depends on applicable systems and scope. Examples of separately scoped work: ISO 27001 readiness, SOC 2 readiness, UK Cyber Essentials / Plus readiness, detailed privacy readiness, penetration testing, advanced cloud security, restore validation, incident tabletop exercises, remediation verification, ongoing monitoring/vCISO. Mention these in one short section or FAQ; do not build sales pages for all at launch.

### Privacy and assurance copy

Suggested heading: **Protect your customers’ information. Demonstrate your diligence.**

Suggested copy: “A Security Health Check helps you identify and document safeguards relevant to protecting personal information, meeting customer security expectations and understanding cyber insurance requirements.”

GDPR/UK GDPR where applicable, CCPA as amended by CPRA where applicable, customer assurance and insurance are separate concerns. The assessment supplies security-related evidence; it does not establish all legal obligations, regulatory applicability, compliance, insurer acceptance or formal certification. No badges that imply regulator approval. Keep legal copy proportionate and have it reviewed for the actual operator and target markets before launch.

## 4. Brand and visual identity

### Creative direction

**Contemporary Intelligence** is the umbrella art direction. The recommended starting variant combines Metropolitan warmth with Mineral precision. It should feel like a premium contemporary design agency, not an off-the-shelf cybersecurity template.

- Signature art: flowing generative forms, fine metallic threads, mathematically inspired ribbons, organic surfaces and selective particles; reserve line motifs for the hero and occasional connective transitions.
- Depth: layered surfaces, subtle material gradients, occlusion, reflected warm light, realistic shadows, polished graphite/metal and smoked glass. Prefer natural warmth to neon/glow.
- Editorial imagery: photographed objects and credible workspaces, walnut, stone, neutral glass, paper and brushed metal. Use people or everyday objects to humanize the service.
- Technical art: crisp semantic diagrams with labels, connections and realistic examples. Use graphic clarity rather than decorative pseudo-code. Never communicate information solely by color.
- Avoid shields/padlocks as decorative motifs, overuse of copper/bronze, excessive gradients, identical art for every panel, stereotypical cyber imagery, generic stock office photos, faux-antique designs, or repeated gallery portraits.
- Proposed artwork mix (not a quota): 35% sculptural/conceptual photography, 25% generative art, 20% architectural/technical diagrams, 20% editorial photography/mixed media.
- Use warm light and atmosphere from the gallery reference, not its layout, imagery, logo, text or identity. Do not reproduce the source artwork on the production website without permission.

### Source references and editable candidates

| Asset | Role | Usage |
|---|---|---|
| [`references/Lines1.svg`](design/references/Lines1.svg) | User-supplied preferred lead-in | Original 340×200 viewBox, 65 paths; warm muted lines with a copper accent band. Transparent background. Preserve unmodified. Preview on charcoal. |
| [`references/gallery-mood-reference.png`](design/references/gallery-mood-reference.png) | User-supplied reference for warmth, lighting and editorial atmosphere | Converted from the supplied WebP-encoded file (named `.png`) to actual PNG; same 680×408 pixels, no retouching. Reference only, never publish as site content without rights. |
| [`candidates/lines-metropolitan.svg`](design/candidates/lines-metropolitan.svg) | Editable recoloring of Lines1 | Bronze/stone line palette; transparent, use on dark background. Candidate only. |
| [`candidates/lines-mineral.svg`](design/candidates/lines-mineral.svg) | Editable recoloring of Lines1 | Titanium/limestone/copper palette; transparent, use on dark background. Candidate only. |
| [`candidates/folded-ribbon-study.svg`](design/candidates/folded-ribbon-study.svg) | Original vector composition study | Broad layered ribbons, contrasting with fine lines; prototype depth/materiality, not photorealistic final art. Named SVG paths for animation. |

Preview the SVGs against their intended backgrounds in a browser; transparent SVGs may appear faint on white in Markdown viewers. SVG candidates contain geometry and gradients, not external dependencies or executable scripts.

![Warmth and lighting reference (not for publication)](design/references/gallery-mood-reference.png)

![Original lead-in line study (transparent; view on charcoal)](design/references/Lines1.svg)

![Folded ribbon composition study](design/candidates/folded-ribbon-study.svg)

### Palette alternatives

| Theme | Dark | Light | Material / neutral | Accent | Supporting | Secondary |
|---|---|---|---|---|---|---|
| Metropolitan | `#242321` | `#F5F0E7` | `#806047` Walnut | `#C29A65` Champagne bronze | `#AAA69B` Warm grey | `#79443C` Cordovan |
| Mineral | `#222426` | `#EDECE8` | `#A6A8A6` Titanium | `#B58D61` Copper | `#6B7074` Slate | `#C9C0B4` Limestone |
| Botanical intelligence | `#203A31` | `#F1EFE5` | `#87917D` Sage | `#B9A477` Brass | `#292E2A` Carbon | `#BF7659` Terracotta |
| Modern editorial | `#282627` | `#F6F3ED` | `#B7AA95` Sandstone | `#652D3B` Burgundy | `#AE7B75` Dusty rose | `#DAD6CF` Silver grey |

### Working design tokens (Metropolitan × Mineral)

Use a single set of semantic CSS variables, not hard-coded colors in components. These are proposed initial tokens; test all actual text/background, link, focus, and status combinations for WCAG contrast. Bronze on ivory is decorative, not small text. Reserve stronger reds/ambers/greens for risk indicators distinct from the brand palette.

```css
:root {
  --bg-dark: #242321;
  --bg-light: #F5F0E7;
  --bg-alt: #EDECE8;
  --surface-dark: #32312F;
  --text-dark: #242321;
  --text-light: #F5F0E7;
  --text-muted-light: #D1C8BA;
  --text-muted-dark: #635B53;
  --accent-bronze: #C29A65;
  --accent-copper: #B58D61;
  --accent-cordovan: #79443C;
  --material-walnut: #806047;
  --material-titanium: #A6A8A6;
  --border-light: #D0C8BD;
  --border-dark: #625E57;
  --risk-critical: #701D29;
  --risk-high: #982323;
  --risk-medium: #8A4B00;
  --risk-low: #226747;
  --risk-unknown: #565C63;
  --font-display: 'Newsreader', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --space-section: clamp(64px, 9vw, 144px);
  --content-max: 1320px;
  --text-max: 68ch;
  --gutter: clamp(20px, 5vw, 80px);
  --radius: 6px;
  --ease: cubic-bezier(.22,.61,.36,1);
}
```

Typography: candidate Newsreader (editorial serif) and Inter (clear sans-serif), alternatives Bodoni Moda/Playfair Display and Manrope. Self-host licensed WOFF2 subsets and retain their licenses; do not rely on remote font calls. Use a modern serif only for large editorial headlines, not controls or dense tables. Proposed type scale: hero clamp(3rem, 7vw, 6rem), H2 clamp(2.25rem, 4.5vw, 4rem), body 17–19px / 1.55–1.7, small labels 13–15px. Responsive wrapping must avoid clipping. Strong hierarchy, restrained uppercase eyebrow labels, spacious layout, understated buttons. No gratuitous glassmorphism.

Logo: typographic wordmark initially; explore a restrained custom abstract mark only if useful. No shield. Use real HTML text for headings and calls to action, never baked into an image. No fake certification or partner logos.

## 5. Information architecture and navigation

Homepage-first: the visitor should not need to visit another page to understand the core offering. Supporting pages supply depth, credibility and search visibility. Prefer a small, fully functioning site to an extensive menu of incomplete pages.

| Path | Purpose | Launch priority |
|---|---|---|
| `/index.html` | Complete sales narrative, eight core areas, assurance, deliverables, process, FAQ, enquiry CTA | P0 |
| `/assessment.html` | Detailed service coverage, evidence, scope boundaries, optional specialist services | P0 |
| `/deliverables.html` | Executive report, technical findings, risk register, roadmap and review | P0 |
| `/sample-report.html` | Accessible fictitious report with evidence, risks and sample actions; print-friendly | P0 |
| `/compliance.html` | Security safeguards and evidence relevant to privacy, insurance and customer assurance; limits | P0 |
| `/about.html` | Verified service provider, expertise, principles, relationship with IT providers | P0 |
| `/contact.html` | Verified email and local-only enquiry builder; scope expectations | P0 |
| `/privacy.html` | Actual website data processing, contact and hosting practices | P0 |
| `/terms.html` | Actual website terms, illustrative materials, service agreement distinction | P0, if approved/applicable |
| `/404.html` | Friendly error page with return navigation | P0 |
| `/resources.html` | Guides and optional standalone readiness questionnaire | P1 / after launch |

Canonical production URLs must match the chosen static hosting convention (`/assessment.html` versus `/assessment/`); choose one, redirect duplicates where possible, and update links and sitemap. Primary nav: What we assess · What you receive · Compliance · About · **Arrange a consultation**. Logo returns home. FAQ and How it works are homepage anchors. A mobile menu must support keyboard interaction, visible focus and Escape, restore focus on close, and close after navigation. Use accessible native links; current-page `aria-current`. Header is sticky but not so tall that it obscures anchors (set scroll-margin-top); use a skip link. Footer includes operator identity, contact, privacy, terms as applicable, and sample report link. No decorative controls that cannot be used.

## 6. Homepage wireframe and content storyboard

### Desktop composition (schematic, not literal proportions)

```text
┌──────────────────────────────────────────────────────────────────┐
│ WORDMARK        What we assess · Deliverables · Compliance · About │
│                                           [Arrange consultation] │
├──────────────────────────────────────────────────────────────────┤
│ 01 / HERO  — charcoal, warm directional light                     │
│  CYBERSECURITY FOR SMALL AND MEDIUM-SIZED BUSINESSES               │
│  Clarity in a connected world.       ┌─────────────────────────┐ │
│  Clear service proposition           │ Generative lead-in art  │ │
│  [Explore the Health Check]          │ Lines1 / dimensional    │ │
│  [Arrange consultation]              │ ribbon forms            │ │
│                                       └─────────────────────────┘ │
├──────────────────────────────────────────────────────────────────┤
│ 02 / WHY IT MATTERS  — ivory                                       │
│  A small business doesn't mean a small risk.                      │
│  [Fraud image] [Confidentiality image] [Disruption image] [Trust] │
├──────────────────────────────────────────────────────────────────┤
│ 03 / SIGNATURE SCROLL EXPERIENCE — graphite / stone                │
│  Your business is more connected than you think.                  │
│  [Sticky changing layered business illustration]  [Step 1–5]    │
│  Business → external systems → cloud → identity → data → people │
├──────────────────────────────────────────────────────────────────┤
│ 04 / WHAT WE ASSESS — ivory                                       │
│  Eight areas of security. One assessment.                        │
│  [Email]       [Website]       [Identity]       [Cloud]          │
│  [Devices]     [People]        [Data/recovery]  [Readiness]      │
│  [Explore coverage]                                              │
├──────────────────────────────────────────────────────────────────┤
│ 05 / INTERACTIVE SCENARIO — warm stone                            │
│  Would you recognize a fraudulent email?                         │
│  [Illustrative payment email]   [Choices + local feedback]       │
├──────────────────────────────────────────────────────────────────┤
│ 06 / DATA PROTECTION & ASSURANCE — ivory or graphite              │
│  Protect information. Demonstrate diligence.                     │
│  [Evidence → security safeguards → obligations]                   │
│  GDPR · CCPA/CPRA · Insurance · Customer assurance               │
├──────────────────────────────────────────────────────────────────┤
│ 07 / WHAT YOU RECEIVE — light report against dark surroundings    │
│  Not just a report. A plan for improvement.                       │
│  [Report preview] [Findings → risks → roadmap]                   │
│  [View sample report]                                            │
├──────────────────────────────────────────────────────────────────┤
│ 08 / HOW IT WORKS — ivory                                         │
│  01 Discuss → 02 Assess → 03 Prioritize → 04 Review              │
├──────────────────────────────────────────────────────────────────┤
│ 09 / FAQ — ivory                                                  │
│  [Native expandable questions]                                   │
├──────────────────────────────────────────────────────────────────┤
│ 10 / CLOSE — charcoal                                             │
│  Know where you stand.                [Restrained closing art]    │
│  [Arrange a consultation]                                        │
├──────────────────────────────────────────────────────────────────┤
│ FOOTER · Operator · Contact · Privacy · Terms · Copyright        │
└──────────────────────────────────────────────────────────────────┘
```

### Mobile layout

```text
[Wordmark] [Menu]
[Hero headline + proposition]
[Primary and secondary CTA]
[Lead-in art, portrait crop or uncropped SVG]
[Business risk stories — 1/2 columns]
[Layered architecture — 5 sequential figures with captions]
[Eight service panels — 1/2 columns]
[Email demonstration]
[Assurance evidence and disclaimer]
[Sample report, stacked findings]
[Four steps]
[FAQ]
[Final CTA + footer]
```

Use natural vertical scrolling; avoid pinned animation on small screens or reduced-motion settings. Recompose artwork rather than cutting off important visual details. Make essential text and links visible before a user needs to scroll an animation into view. On wide screens, the hero may be asymmetric with text left and art right or a full-bleed art field with a controlled text-safe gradient. Maintain comfortable reading width and never place important text over busy art. Header/hero should fit a reasonable viewport without requiring exactly `100vh`; use `svh` with fallback. Proposed layout breakpoints: 640px, 960px, 1280px; adjust based on actual content, not device labels. 12-column grid desktop, 6 tablet, 4 mobile. Body text width 45–68 characters. Page gutters use design tokens.

### Detailed section brief

| Section / anchor | Message and draft content | Visuals and interaction | CTA / outcome |
|---|---|---|---|
| 01 `#home` | Eyebrow: Cybersecurity for small and medium-sized businesses. H1: **Clarity in a connected world.** Subhead: “Our Security Health Check reveals weaknesses in your technology and business practices, explains what they mean, and gives you a practical plan to address them.” | Original Lines1 is the starting visual. Prototype original and both palette variants; explore transition to sculptural ribbons/surfaces. Quiet, no looping distraction. | Explore the Health Check → `#assessment`; Arrange a consultation → contact. |
| 02 `#why` | **A small business doesn't mean a small risk.** Illustrate fraudulent payments, exposure of confidential information, business disruption and loss of trust. | Four editorial images; tangible objects/credible human contexts. Short captions. No invented statistics or dramatic disaster imagery. | Visitor recognizes business relevance. |
| 03 `#connected` | **Your business is more connected than you think.** A weakness in one area can affect others. | Main scroll scene: layered physical/digital business visualization, with five clearly annotated layers. See motion spec below. | “See what we assess” link. |
| 04 `#assessment` | **Eight areas of security. One assessment.** Use service definitions in §3. | Illustrated service gallery; accessible disclosure for technical detail or links to matching anchors on assessment page. Each artwork different but coherently lit/colored. | Explore full assessment scope. |
| 05 `#fraud-demo` | **Would you recognize a fraudulent email?** Explain that technical controls and business procedures work together. | Fictional email and three choices, with immediate explanation. Entirely local; no actual email or tracking. | Relate to authorized baseline phishing assessment. |
| 06 `#assurance` | **Protect information. Demonstrate diligence.** Four assurance drivers and limits. | Evidence document → verified safeguards → assurance questions. Use readable text, not misleading certification icons. | Learn how findings support assurance → compliance page. |
| 07 `#deliverables` | **Not just a report. A plan for improvement.** Executive summary, findings, risk register, 90-day roadmap, review. | Stacked report sheets or a realistic HTML report that unfolds. Show a small example with two or three concrete priorities. | View sample report; full deliverables page. |
| 08 `#process` | **Four straightforward steps.** Understand business, assess safeguards, prioritize improvements, review together. Work alongside existing IT provider. | Numbered steps and warm editorial detail, no heavy animation. | Arrange consultation. |
| 09 `#faq` | Answer likely objections, scope, privacy, cost and compliance. | Native `<details>`/`<summary>` with all content in HTML, accessible even without JS. | Contact link after FAQ. |
| 10 `#contact-cta` | **Know where you stand.** “Understand your risks before they become incidents.” | Warm dark section; restrained echo of lead-in art, not a second spectacle. | Arrange consultation. |

### Example FAQ content (review before publication)

| Question | Answer |
|---|---|
| Who is this for? | Smaller businesses, especially those using cloud services and Microsoft 365, seeking a practical understanding of their cybersecurity risks. |
| We already have IT support. Is this useful? | Yes, it can complement existing IT support. We review safeguards, identify potential gaps and discuss findings with management and IT representatives. |
| Will it disrupt operations? | Designed to minimize disruption. Configuration reviews are read-only where possible; any active testing is agreed in advance. |
| Does it certify GDPR or CCPA compliance? | No. It provides security-related findings and evidence that may support applicable obligations. Legal compliance covers additional requirements. |
| Is it a penetration test? | No. The base assessment reviews security configurations and practices; deeper testing can be separately scoped. |
| Are improvements included? | Recommendations and a prioritized plan are included. Implementation and retesting are separately agreed or performed by your IT provider. |
| How much does it cost? | Scope depends on the size and complexity of the business. A consultation is used to establish the scope and quote. |
| How do you handle information? | Access, authorization, evidence handling and confidentiality arrangements are agreed before work begins; unnecessary sensitive data is avoided. |

## 7. Signature motion experience and asset production

Use motion to explain relationships, not as decoration. Do not duplicate Apple's page, code, images or animations. The reference is for pacing and craft. Prioritize two substantial sequences: layered architecture and findings-to-roadmap; hero motion may be subtle.

### Sequence A — Lead-in artwork

- Frame A: dark graphite background, line-based art as in Lines1, restrained accent band. H1 and CTA visible immediately.
- Frame B: on early scroll, gently shift perspective/scale and introduce broad translucent/metallic surfaces that share the curve direction; the line field should not simply fill the page forever.
- Frame C: art recedes to establish transition to a warm, recognizable real-world business image. Do not hide hero text or require motion for comprehension.
- Prototype two or three artwork treatments with identical copy, typography and layout for objective comparison. Keep `Lines1.svg` original in reference pack. Candidate files are explorations; choose and polish only after review. If using original paths inline, namespace SVG IDs and make decorative artwork `aria-hidden="true"`/non-focusable; when used as an informative image, provide meaningful alt text. Avoid animating dozens of complex path morphs on every scroll tick.

### Sequence B — A connected business (primary scroll narrative)

Desktop: a sticky illustration in approximately 55–60% width, paired with five normal-flow text steps. An active layer highlights with clear labels, opacity, translation and depth. The scene can use layered SVG, pre-rendered transparent image layers, or a restrained hybrid. Avoid simulated fake 3D when a useful diagram is clearer.

| Step | Visual state | Text takeaway |
|---|---|---|
| Opening | Recognizable contemporary small business; architectural miniature/photography | Everyday operations rely on connected digital services. |
| 1 | Public domain, website, email paths separate | Can someone impersonate your business or discover exposed services? |
| 2 | Cloud modules emerge | Are your applications and cloud infrastructure securely configured? |
| 3 | Identity and permission relationships reveal | Are accounts protected and permissions appropriate? |
| 4 | Devices, documents and backup layers reveal | Are information and systems protected and recoverable? |
| 5 | People, payment and incident response layer | Can people recognize fraud and respond to an incident? |
| Closing | Layers reassemble, one illustrative weakness remains annotated | We examine connections as well as individual controls. |

Use text flow as the source of truth: sticky art may change via Intersection Observer; for continuous progression use feature-detected CSS scroll timeline or a passive scroll listener coalesced into `requestAnimationFrame`. No scroll hijacking, mandatory snap, wheel interception or forcing visitors to remain inside the scene. Scrolling backwards reverses states predictably. Sticky containers must not inadvertently use overflow that prevents sticky positioning. Mobile and reduced-motion visitors get five static stacked scenes with the same captions. If animation assets fail, preserve an informative diagram and all text.

### Sequence C — Findings to action

Report cover → executive scorecard → specific technical observation and business impact → linked risk → 30/60/90-day roadmap. Use real HTML text and CSS transforms wherever possible, not tiny text embedded in screenshots. On mobile stack the sequence. A static sample report provides the same content.

### Motion engineering rules

- Progressive enhancement: HTML visible by default. Add enhancement classes only after initialization succeeds. Never hide critical sections pending JS or an animation event.
- Use `prefers-reduced-motion` in CSS and JS; respond to preference changes; stop optional continuous motion and remove sticky scene dependence when reduced motion is requested. Any nonessential automatic motion lasting over five seconds must meet applicable pause/stop/hide requirements; prefer no continuous autoplay.
- Use transform/opacity first; avoid heavy filters, per-frame SVG DOM reconstruction, layout thrashing and long main-thread tasks. Pause scenes outside the viewport and when the document is hidden. Avoid flashing.
- Browser support: feature-detect scroll animation support and use static/observer fallback. Vanilla JS baseline; self-host a pinned, licensed animation library (e.g. GSAP/ScrollTrigger) only if the prototype establishes a real need. No runtime CDN dependency.
- Test real mobile hardware, touch scrolling, keyboard navigation, orientation changes, 200% zoom, low-power mode, reduced motion and JS disabled.

### Visual asset inventory and production prompts

Every production asset must have a documented origin/license, intended placement, crop, alt decision, dimensions and approval status. Keep master source files in private repository/artwork storage, export only public assets. Reference imagery must not be accidentally copied to deployment. No text, brand marks, or third-party copyrighted artwork inside commissioned or generated visual assets unless authorized.

| Asset ID | Format / suggested composition | Creative brief |
|---|---|---|
| `hero-lines` | SVG, scalable; original 340×200 ratio | Flowing mathematical curves, depth, restrained copper disruption band. Start from Lines1. |
| `hero-ribbons` | SVG or high-quality AVIF/WebP; 16:9 plus mobile crop | Sculptural overlapping broad titanium/stone surfaces and fine bronze strands; museum-quality warm studio light, graphite background, no shields. |
| `risk-payment` | AVIF/WebP, 4:3 | Two similar pieces of business correspondence, subtle discrepancy, walnut/paper/stone, natural light. |
| `risk-confidentiality` | AVIF/WebP, 4:3 | Translucent layered documents or glass surfaces, selective exposure. |
| `risk-disruption` | AVIF/WebP, 4:3 | Credible workplace interruption or interrupted physical sequence, no distressed stock posing. |
| `risk-trust` | AVIF/WebP, 4:3 | Human-scale professional meeting, restrained editorial composition. |
| `connected-business` + layers 1–5 | Layered SVG or raster layers with transparency; separate mobile exports if needed | Contemporary architectural model of a business, physically recognizable workspace, increasingly visible digital systems, neutral materials and legible labels. No gallery-specific requirement. |
| `service-01..08` | SVG / AVIF/WebP, consistent 4:3 framing | Eight metaphors in §3, alternating recognizable objects, sculpture, selective diagram overlays. Not eight variations of line art. |
| `assurance-evidence` | SVG + HTML labels | Evidence → safeguard → assurance objective, with privacy disclaimer outside image. |
| `report-preview` | HTML/CSS plus optional AVIF still life | Fictitious report with accessible selectable text, editorial document mockup. |
| `closing-art` | SVG or optimized still | Echo of hero, ordered layered forms and warm light, understated. |
| `og-image` | PNG/JPEG 1200×630 | Wordmark, hero art and concise headline; crop for social previews. |
| `favicon` | SVG + PNG/ICO fallback | Approved wordmark-derived mark; no generic shield. |

For an image-generation workflow, keep palette/material/light prompts consistent but vary subject and medium. Generate comparable hero treatments first, choose a direction, then commission/generate remaining assets; do not bulk-create all art before hero approval. Use a real illustration or vector for technical diagrams when accuracy matters; do not accept AI-generated illegible labels. Keep headings and diagram labels as HTML/SVG text. Suggested hero exports: 640, 960, 1440, 1920 px widths where raster, `<picture>` with AVIF/WebP/fallback; below-fold imagery lazy-loaded. Specify intrinsic dimensions to prevent layout shifts.

## 8. Sample report and interactive content

### Fictitious sample report

Create a complete, readable sample for “Example Company” with assessment date explicitly illustrative. No real customer details, employee identities, credentials, public IPs, exploitable endpoints or evidence from actual engagements. Use reserved example domains when necessary. Mark every page/sample “Illustrative — not a real customer assessment.”

Suggested sample scorecard (status labels, not composite percentage): Email Good; Website Good; Identity High concern; Cloud Good; Devices Needs improvement; Fraud prevention High concern; Data recovery Not verified; Incident readiness Needs improvement. Include a statement of sample scope, not-applicable and not-verified treatment, and limitations. Show two or three linked findings:

| Finding | Evidence example | Business impact | Recommended action / proposed priority |
|---|---|---|---|
| F-001 | Illustrative configuration summary: incomplete MFA coverage | Unauthorized account access | Review account protection and enforce appropriate MFA; high, 0–30 days |
| F-002 | Illustrative interview: bank-detail changes not independently verified | Fraudulent payment | Introduce independent verification and appropriate approvals; high, 0–30 days |
| F-003 | Illustrative backup review: no recent restore evidence | Uncertain recovery capability | Obtain or arrange recovery validation; review/verification, 31–60 days |

Make risk register IDs refer to finding IDs and roadmap actions; no invented actual testing. Clarify that urgency depends on verified facts. Show 0–30 immediate priorities, 31–60 control improvements, 61–90 preparedness; the example is not a promise of remediation. Printable report via `@media print`; optional approved downloadable PDF generated separately. Report should demonstrate value but not expose confidential practitioner methodology. If numeric totals are used, make counts consistent with underlying sample controls; prefer no totals until a complete sample dataset exists.

### Phishing awareness demonstration (P0)

Use a fictional payment-change email from `accounts@supplier.example` with no live links, attachment, executable payload, actual bank details, credential collection or sending capability. Prompt “What would you do?” with (a) update details/pay, (b) reply for confirmation, (c) independently contact supplier using a trusted number. Provide feedback explaining why independent verification is appropriate even when an email appears legitimate. Reset button; feedback announced via `aria-live="polite"`; native radio or button group; keyboard operable. No answers transmitted, no storage, no analytics, no individual scoring. Provide static explanatory content even when JS is disabled. This is distinct from the real engagement's separately authorized simulation.

### Optional self-assessment (P1)

Seven questions: MFA, independent payment verification, updates, restore tests, sensitive information access, reporting suspicious email, emergency contacts. Yes/No/Not sure. Show counts of reported controls, potential gaps, and needs verification. Never label this a technical scan, risk percentage or compliance determination. Keep answers ephemeral in browser memory. No analytics, submission or storage. Optional only after core site is approved.

### Enquiry flow (P0)

Display enquiries@securityhealthcheck.org as text and direct `mailto:` link; delivery verification remains pending. Approved local-only enquiry composer: name, business, email, size band, interests, short message (all non-sensitive; minimize required fields). Generate a mail draft using `encodeURIComponent`, offer a copy-to-clipboard or selectable-text fallback, and explicitly say the visitor must send it using their email application. No false “submitted” confirmation. No real data leaves the page unless the visitor chooses to send/copy it; do not save in localStorage or append to page URLs. Warn against including credentials, client data or confidential technical findings. Test long and Unicode messages; provide plain email fallback. The site cannot independently receive submissions, deliver emails, book meetings or store leads without a backend or external service. The approved route is the local composer and direct email only. Verify delivery to enquiries@securityhealthcheck.org before launch.

## 9. Front-end architecture and repository

Runtime must be static. No Node/PHP/Python/.NET server-side application, serverless API, database, authentication service, CMS runtime, server-rendering requirement, live scanning, domain lookup API, or secret in the browser. A build-time script, local static file preview server and CI checks are allowed because production serves only prebuilt static files. Prefer no runtime framework, no package install required to open the site via a local HTTP preview. Maintain semantic page HTML and shared styling; if duplicated headers become burdensome, an optional build-time partial generator is acceptable provided it emits standalone static HTML. No JS-injected essential navigation/content. No third-party scripts, tracking, or external font loads by default.

```text
SecurityHealthCheck/
├── README.md                     # this specification, maintained in Git
├── design/                       # private design notes, references, candidates
│   ├── references/
│   ├── candidates/
│   └── asset-register.md
├── site/                         # ONLY this directory deployed
│   ├── index.html
│   ├── assessment.html
│   ├── deliverables.html
│   ├── sample-report.html
│   ├── compliance.html
│   ├── about.html
│   ├── contact.html
│   ├── privacy.html
│   ├── terms.html                # if applicable / approved
│   ├── 404.html
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── css/
│   │   ├── tokens.css
│   │   ├── main.css              # reset, base, layout
│   │   ├── components.css
│   │   ├── animations.css
│   │   ├── responsive.css
│   │   └── print.css
│   ├── js/
│   │   ├── main.js               # navigation, common enhancement
│   │   ├── scroll-effects.js     # observer, feature detection
│   │   ├── security-layers.js    # scene controller
│   │   ├── phishing-demo.js
│   │   └── contact.js
│   ├── assets/
│   │   ├── branding/
│   │   ├── fonts/                # licensed WOFF2 + notices
│   │   ├── icons/
│   │   ├── images/
│   │   ├── illustrations/
│   │   └── animations/
│   └── downloads/               # approved public sample documents only
├── tests/                        # link, accessibility, UI smoke tests
├── scripts/                      # optional local/CI QA tools
├── .gitignore
└── CHANGELOG.md
```

Recommended implementation: semantic HTML5, CSS Grid/Flexbox, variables, vanilla JS with `defer` or ES modules, SVG, local image assets. Use a clear naming convention (e.g. `section-hero`, `service-card`, `data-scene`, `is-active`); separate content, presentation and motion. Use relative links that work from the deployed directory and local preview; canonical metadata uses confirmed absolute production URLs. Use `textContent` rather than injecting untrusted HTML. `addEventListener` rather than inline JS handlers. No third-party resources without approval. Inline critical SVG may be used if sanitized, with unique IDs; no embedded scripts, external references, event attributes or remote fonts in SVG. Provide `noscript` fallbacks if needed, but default HTML should already be useful. If a font fails, system fallback must not cause broken layout.

### Local development and packaging

After actual implementation exists, from repository root:

```powershell
# Windows, macOS or Linux with Python installed; local preview only
python -m http.server 8080 --directory site --bind 127.0.0.1
# Open http://127.0.0.1:8080/ in a browser
```

On systems with `python3` rather than `python`, substitute `python3`. Static preview is not a production app server and does not test production response headers. Use browser devtools to check network, console, layout, reduced motion and responsive views. No build command is required for baseline static implementation. If optional build tooling is added, document exact versions, install, build, test and deployment commands, lock dependencies and keep generated output reproducible. Do not deploy the design pack, references, source drafts, tests or private notes.

## 10. Accessibility, responsive behavior and performance

Target WCAG 2.2 AA; do not claim conformance until verified. Use semantic landmarks (`header`, `nav`, `main`, `footer`), single logical H1 per page, ordered headings, native controls, labeled fields and accessible error messages, visible focus, skip link, descriptive link text, correct reading order, and appropriate image alternatives. Decorative images use empty alt; informative diagrams need text equivalents. Contrast: at least 4.5:1 normal text and 3:1 large text, plus relevant non-text contrast requirements; test actual palette combinations, focus indicators and statuses. Use generous touch targets (44×44 CSS px design target where practical), never rely on hover alone. Verify at 320 CSS px, 200% zoom, keyboard-only and screen reader. Respect reduced motion and allow stopping any required long-running automatic motion. Test high contrast/forced colors if supported. Keep native scrolling and focus visible.

Performance budgets (proposed targets, measure rather than claim):

| Metric | Target |
|---|---|
| LCP | ≤2.5 s at 75th percentile when field data exists |
| INP | ≤200 ms at 75th percentile when field data exists |
| CLS | ≤0.1 at 75th percentile when field data exists |
| First-view transfer | Aim ≤750 KB compressed, including hero and fonts; document approved exceptions |
| Initial JS | Aim ≤100 KB compressed without optional libraries |
| Initial CSS | Aim ≤50 KB compressed |
| Fonts | Aim ≤180 KB total first-view font transfer, use minimal subsets |
| Mobile animation | Smooth and responsive on representative mid-range hardware; static fallback if expensive |

Use lab audits before launch (Lighthouse or equivalent), then distinguish lab metrics from field data; INP cannot be established from a single Lighthouse score. No claim of real-user metrics without measurements. Prioritize hero asset, do not lazy-load LCP image, reserve dimensions, lazy-load below-fold imagery, minimize font requests, avoid heavy WebGL/video unless prototype meets budget. If raster animation is needed, load on approach only; do not preload a large frame sequence on mobile. Test slow connections and failed images/fonts. Avoid unnecessary preloads. Compress text (Brotli/gzip if host supports it) and use cache control with versioned asset names. Avoid service worker initially to simplify updates and prevent stale content.

## 11. Security, privacy and hosting

Use reputable static HTTPS hosting capable of custom security response headers, domain/TLS management, redirects, rollback and logging controls. Host not selected. Verify actual support before choosing; a meta CSP is not equivalent to complete HTTP headers. The public site itself should model good cybersecurity hygiene.

- Domain: verify ownership and legal brand use. Select canonical apex or `www` (proposed apex `https://securityhealthcheck.org/`), redirect HTTP and alternate hostname, provision TLS and renewal. Enable registrar MFA, lock, least privilege and DNSSEC where supported/appropriate; verify DNS and certificate renewal. If email is used, configure and validate SPF, DKIM and DMARC according to actual sending systems; do not publish untested enforcement settings.
- Enforce TLS 1.2+ and secure HTTPS configuration; validate using authorized checks and external scanners. HSTS only after HTTPS, all intended hostnames and redirects are proven stable; consider `includeSubDomains`/preload separately, never blindly apply.
- HTTP headers: Content Security Policy, X-Content-Type-Options: nosniff, Referrer-Policy, Permissions-Policy, frame restrictions, HSTS when ready. Configure cache policies, correct MIME types, compression and directory listing restrictions. Example below is starting policy, validate against actual features. No `unsafe-eval`; no unnecessary `unsafe-inline`. Do not enable broad origins to fix a CSP issue; remove unnecessary code or narrowly authorize it.
- Minimize external dependencies and vendor scripts, inspect SVG/assets, pin dependency versions, record licenses, review updates, no exposed API keys or customer data. Avoid third-party embedded maps, video, forms, web fonts and trackers by default. No cookies/local storage needed for core features. Static hosting access logs may process IP addresses; review actual provider retention, region and contracts and accurately describe in privacy notice. Contact emails are processed outside the static site after visitor sends them. Do not claim “no personal data collected” if hosting or contact handling contradicts that.
- Treat design reference images and working papers as private development material; only approved assets and fictitious sample reports in deployment. Review source map exposure and repository content before publishing. If public repository, omit reference assets with unconfirmed redistribution rights.
- Configure deployment permissions, branch protection/review, least-privilege CI credentials, MFA, backups/rollback, and keep staging non-indexed (noindex, and access protection if confidential; robots.txt is not access control). Production should not inherit staging noindex. Review third-party licensing and privacy before any change.

Example response headers (adapt to host; not a deployable host-specific config):

```http
Content-Security-Policy: default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; media-src 'self'; frame-src 'none'; form-action 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
X-Frame-Options: DENY
```

Policy assumes self-hosted assets, external CSS and JS, no fetch/XHR, no HTML form submission (local composer uses buttons). If implementation uses runtime JSON fetch or local media data URIs, deliberately revise relevant directives after review. A JS-controlled mailto link is not form submission. Confirm actual browser behavior. Use CSP report-only on staging when host supports it, then enforce and test. HSTS candidate after verification: `Strict-Transport-Security: max-age=31536000` (evaluate subdomains separately). Security tools can flag findings; results depend on configuration, not promises.

## 12. Search, content integrity and analytics

Use real pre-rendered HTML content, unique title and description per page, canonical absolute URL, correct language, Open Graph metadata, approved social card, favicon, descriptive anchor text, heading hierarchy, sitemap with only canonical public URLs, sensible robots.txt and friendly 404. Example homepage title: `Security Health Check for Small Businesses | SecurityHealthCheck.org`. Example description: `Understand your cybersecurity risks, assess your email, websites, Microsoft 365 and cloud security, and get a practical improvement plan.` Avoid claiming accreditation or official affiliation. Structured data: truthful Organization and Service schema only after legal operator and details verified; no fake reviews, ratings or rich-result promises. If JSON-LD is inline, test with the enforced CSP and choose a compliant implementation. Use search console verification only if approved.

No analytics at launch by default. If analytics becomes necessary, define purpose, data collection, consent requirements, retention and third-party terms; avoid tracking demo answers or enquiry content. Success initially can be measured through actual consultation enquiries and voluntary feedback, rather than covert tracking. No fabricated case studies or customer logos. Confirm every public assertion and every link before launch.

## 13. Production roadmap — from concept to launch

Work in gated increments. The homepage and its artwork should be approved before developing the entire site. The milestones below are deliverable-based rather than estimates; no budget, team, hosting platform or launch date has been agreed.

| Phase | Work | Outputs / approval gate |
|---|---|---|
| 0. Project setup | Verify brand/domain/operator, contact method, core scope, delivery assumptions, target markets; establish repository and decision log. | Agreed brief, list of unresolved inputs, ownership and private asset register. |
| 1. Art-direction selection | Produce 2–3 comparable desktop/mobile hero mockups: original Lines1, Metropolitan/Mineral variant and dimensional ribbon option. Include warm editorial imagery elsewhere, type samples and contrast-tested palettes. | Approve one theme, hero concept, typography, wordmark direction and art mix; do not commission remaining art before gate. |
| 2. UX and content design | Refine homepage wireframe, supporting page layouts, copy, navigation, CTA, FAQ, compliance language and report example. | Approved desktop/mobile wireframes and content model; legal/commercial claims identified for review. |
| 3. Motion proof of concept | Implement hero and one connected-business scene using static HTML/CSS/JS and editable artwork. Test sticky behavior, static fallback, motion preferences and mobile performance. | Working prototype; decide on SVG vs image layers and whether a library is justified. If too expensive, simplify motion without changing core content. |
| 4. Asset production | Create approved hero, risk images, layered technical scene, service art, report visual and social card; export responsive assets and license register. | Final approved visual set with source files, alt/crop decisions, optimized exports. |
| 5. Homepage implementation | Implement design tokens, navigation/footer, semantic page sections, responsive layouts, approved assets, scroll transitions and demo. | Functional homepage, local preview, screenshots at desktop/tablet/mobile widths. Content readable without JS. |
| 6. Supporting pages and interactions | Build all P0 pages, disclosures and email enquiry flow; retain the existing sample report placeholder until the independently developed report is supplied. Add metadata, sitemap, favicon, approved contact/legal text. | Complete integrated static website; no dead links, placeholders or nonfunctional CTAs. Optional questionnaire deferred unless requested. |
| 7. QA and staging | Run automated checks and manual browser/device tests, security and privacy review, performance audit, legal/content verification and user review. Configure staging headers and deployment. | Staging review link (if hosting available), test report, issue register; fix launch-blocking issues. |
| 8. Production deployment | Confirm DNS, TLS, redirect/canonical setup, response headers, logging, rollback, deploy only `site/`, smoke-test live site and contact channel. | Approved versioned production release, release notes, deployment/rollback record. |
| 9. Maintenance | Review enquiries and feedback; periodically test links, security headers, TLS, dependency updates, accessibility and content accuracy. | Changelog, ownership, documented review cadence; any new tracking or backend requires explicit approval. |

Recommended next deliverable: **v0.7.0 design refinement**.

## 14. Definition of done and test plan

A new implementation is not production-ready merely because it renders in one browser. Record test date, environment/browser/version, result, evidence and any exception. Automated checks supplement manual testing. Fail the release if an essential visitor journey, privacy claim, contact method, security control or accessibility requirement is broken.

### Functional and content acceptance

- [ ] Homepage explains that this is a cybersecurity assessment for smaller businesses above the fold.
- [ ] All eight core services, five deliverable categories, assurance limits and engagement steps are present and consistent across pages.
- [ ] Every navigation item, CTA, anchor, FAQ, sample report link and enquiry action works. No placeholder `#` links, empty buttons or dead assets. 404 page works.
- [ ] Contact email is verified, local draft builder does not claim submission, copy/direct email fallbacks work, and a real test enquiry reaches the operator via an authorized sending method.
- [ ] Demo correct and incorrect choices, reset, keyboard and JS-disabled fallback work. No submissions or answer telemetry.
- [ ] Sample data is fictitious, status totals/IDs internally consistent, findings map to actions; print layout readable, no confidential evidence.
- [ ] No fabricated reviews, accreditations, insurance guarantees, misleading compliance claims or unapproved brand use. Scope and exclusions clear.
- [ ] All final assets approved and licensed; reference files remain outside deployment. No temporary text or unverified commercial details.

### Browser, responsive and motion checks

- [ ] Current Chrome, Edge, Firefox and Safari desktop; iOS Safari and Android Chrome on representative devices. Record versions actually tested, not assumed.
- [ ] Widths 320, 375, 768, 1024, 1440 and 1920 CSS pixels; portrait/landscape, large text and 200% zoom. No unintended horizontal overflow or inaccessible content.
- [ ] Keyboard-only, skip link, visible focus, logical tab sequence, accessible mobile menu/disclosures and form controls. Screen reader spot checks (e.g. NVDA/VoiceOver). Check contrast and non-color indicators.
- [ ] Reduced-motion mode, JS disabled, missing image/font, slow network and browser back/forward: all essential content and navigation work.
- [ ] Sticky animations are reversible and do not capture scroll, break keyboard focus, overlap text or cause major layout shift. Static mobile fallback retains all information.
- [ ] WCAG 2.2 AA assessment including manual checks; no claim of compliance until substantiated. Record accessibility defects and corrections.

### Technical, security and performance checks

- [ ] HTML/CSS/JS validation or lint, no unexpected console errors; automated internal link check and external reference spot-check.
- [ ] Devtools network confirms only approved static resource requests, no tracking, no external form POST, no hidden API endpoints, no secrets or private files.
- [ ] Lighthouse/equivalent lab reports and measured asset budgets recorded; meaningful performance test on mobile. Document any budget exceptions. Do not substitute audit scores for actual accessibility/security verification.
- [ ] Verify staging/production CSP, MIME types, security headers, redirects, TLS and HSTS policy using live HTTP responses; no unexpected CSP violations or mixed content. Test domain DNS, email configuration and certificate setup.
- [ ] Check robots.txt, canonical URLs, sitemap, social preview, no unintended indexing of staging or accidental production noindex.
- [ ] Verify privacy notice against actual hosting/logging, email handling and any third parties; terms and operator details approved.
- [ ] Confirm deployment is only approved public files, least-privilege access, reproducible release, backup and rollback tested. Record release tag and checksum for distributed ZIP.

Suggested QA tools (not mandatory runtime dependencies): W3C HTML validator, axe-core or browser accessibility tools, Lighthouse, Playwright for scripted navigation/viewport smoke tests, browser devtools, SSL Labs and Security Headers. Use scans only for owned or authorized systems; tests in local preview do not establish production header/TLS quality.

## 15. Outstanding decisions and assumptions

| Decision | When needed | Proposed action |
|---|---|---|
| Confirm intended domain and ownership | Before public staging/deployment | Use corrected spelling `SecurityHealthCheck.org` provisionally. No domain check performed. |
| Final creative direction | Phase 1 | Compare Metropolitan × Mineral with original Lines1 and alternate dimensional lead-in; choose based on mockups, not labels. |
| Logo, font choices and accent palette | Phase 1 | Wordmark and Newsreader/Inter starting point. Test final contrast and license. |
| Operator/endorsement, region and approved expertise | Before final copy | Confirm legal identity, relationship to service provider and actual credentials. Do not invent. |
| Contact address and enquiry route | Before launch | Use enquiries@securityhealthcheck.org and the approved local composer; verify mailbox delivery before release. |
| Commercial limits, engagement scope, turnaround and pricing | Before final copy/SOW | Keep website scope-based; confirm actual offer with service owner. |
| Legal privacy/terms and regulatory copy | Before launch | Review against actual jurisdiction, operator and processing. No certification claim. |
| Sample report | Phase 2/6 | Keep existing placeholder until the independently developed report is supplied and approved. |
| Hosting/DNS/headers and deployment | Phase 7 | Choose host supporting required response headers and rollback. |
| Artwork rights and final assets | Phase 4 | Keep supplied gallery PNG private, confirm rights of all final assets, document origins. |
| Analytics and questionnaire | Post-launch / optional | None by default; explicit approval required. |

## 16. References and handoff instructions

### Design references

- [Apple — MacBook Pro product page](https://www.apple.com/macbook-pro/proled-xdr-display/) — user-supplied example of immersive product storytelling. Refer to the pacing, large-scale artwork and progressive detail, not Apple-specific visuals or source code.
- Local reference artwork: `references/Lines1.svg` and `references/gallery-mood-reference.png` (see §4). These are the most important art-direction references. Candidate SVGs in `candidates/` are original/recolored exploratory vector source files, not approved production artwork.

### Technical and assurance references

- [MDN: CSS scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) — feature detection and scroll/view timeline design.
- [MDN: Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) and [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) — browser enhancement and user preferences.
- [W3C: WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/) — accessibility criteria and techniques.
- [web.dev: Web Vitals](https://web.dev/articles/vitals) — performance metrics and field/lab distinction.
- [OWASP: HTTP Headers Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html) — header guidance.
- [SSL Labs server test](https://www.ssllabs.com/ssltest/) and [Security Headers](https://securityheaders.com/) — authorized public site verification after deployment.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework) — reference for proportional cybersecurity risk management.
- [EU GDPR text, EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj) — Article 32 security of processing; not an exhaustive legal assessment.
- [California Privacy Protection Agency](https://cppa.ca.gov/) — jurisdiction-specific privacy resources; verify applicability and current requirements before finalizing claims.
- [Microsoft Learn security documentation](https://learn.microsoft.com/en-us/security/) — technical background for Microsoft-centric assessment, not a claim of endorsement.

Apple, MDN scroll guide, WCAG quick reference and Web Vitals pages were checked during preparation of this brief. Other links are reference destinations for the implementer to confirm before relying on them; no full regulatory or browser-compatibility review was conducted.

### How to use this pack in a new ChatGPT conversation

Upload the complete `SecurityHealthCheck-DesignPack.zip` (recommended), or the README plus reference and candidate assets. The README alone contains the requirements, but relative artwork links require the accompanying files. Optionally supply updated business/legal/contact decisions. Keep the pack private if reference-image rights are uncertain. Ask for a prototype first, then refine through the gates in §13.

Suggested initial prompt:

> Create a client-side-only, static website for SecurityHealthCheck.org using the attached README.md as the authoritative design and implementation specification. Review the actual supplied SVG and gallery mood-reference files. Implement Phase 1 and the initial Phase 3 proof of concept first: produce two or three comparable desktop/mobile hero treatments using identical content, with the original Lines1.svg prominent in at least one, and one working scroll-driven connected-business demonstration. Use the proposed Metropolitan × Mineral design tokens, warm contemporary editorial typography and a mix of generative depth and tangible imagery. Do not use stock cybersecurity shields, cyan neon, or exclusively line artwork. Use semantic HTML, CSS and vanilla JavaScript; no server-side runtime, external dependencies, analytics or live scanning. Keep draft-only contact/legal placeholders clearly marked and do not invent business claims. Include static fallbacks and reduced-motion support. Return a ZIP containing all working source files, local preview instructions, an implementation note identifying deviations/assumptions, and screenshots or other verifiable preview evidence where possible. Do not label the prototype production-ready. Await my choice of art direction before expanding the rest of the site.

After approval, use this follow-up prompt:

> Continue from the approved prototype and implement the remaining launch-priority sections and pages specified in README.md. Keep the chosen theme and existing approved visual assets. Deliver a complete, responsive, static `site/` directory, source files, versioned ZIP, update to README/CHANGELOG, and a test report against §14. Clearly identify unresolved launch blockers and any deviations. Do not claim tests or deployment you did not perform.

### Maintenance of this specification

Treat this README as the design source of truth until superseded by explicit user decisions. Record changes in `CHANGELOG.md` and update relevant requirements, design tokens, sitemap, assets and tests together. Version each release and preserve original artwork references. Do not silently substitute a different framework, theme, logo, service scope or data collection method. Keep internal assessment methods and automation architecture out of public copy. The scope of this pack is a design and implementation specification plus candidate artwork, a working visual prototype, **not** a production release.

## v0.4.0 implementation notes

Open `START-HERE.md`. See `design/ArtworkInventory.md` for sources and rights. The single-file preview opens supporting pages in a dialog; the multi-file site uses conventional links. No server-side runtime.

## v0.9.0.1: The Art of Looking Closer

Link below the Business Challenge narrative opens `website/moments-in-history.html` in a modal. Source: `design/references/MomentsInHistory.md`. The private preview uses its separate companion `MomentsInHistory.html` (keep beside `SecurityHealthCheck-Preview.html`). Fifteen exact external image URLs are allowed only by the history page CSP; they point to source pages and may not display. Click source links instead. No local thumbnails generated. Publication requires a rights and privacy review. The existing hero, report, enquiry, and all other functionality are unchanged. Next planned milestone remains v0.9.1.


## v0.9.0.2 — Historical image correction

Direct remote image URLs for all 15 entries, original source pages retained as image click targets, plain captions, documented alternate sources and licensing, no new downloaded/generated thumbnails. The history HTML remains separate. Internet access is required; source providers may restrict display. Rights clearance remains a release gate.
