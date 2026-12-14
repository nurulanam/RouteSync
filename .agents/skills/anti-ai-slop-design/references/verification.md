# Verification and handoff

Verify the built result, not the intention. Keep the process bounded: one batched inspection, one batched correction, one confirmation.

## Evidence ladder

Use the strongest practical evidence:

1. UI/UX review of hierarchy, task flow, copy, states, density, product fit, and design-contract fidelity.
2. Static inspection of semantics, styles, source paths, tokens, and component contracts.
3. Existing project checks such as typecheck, lint, unit tests, and build.
4. Rendered inspection (and optional automated DOM/computed-style lint) at representative states and viewports.
5. Existing browser or end-to-end tests when the project owns them or the task requires them.
6. Reasoned inference, explicitly labeled unverified.

Never claim a viewport, contrast, keyboard, performance, screen-reader, or interaction pass from prose or source review alone.

## Batched visual review

Inspect at minimum:

- one narrow mobile viewport with long real content;
- one desktop viewport (including a `1280×800` first-viewport check);
- the primary path and the most consequential alternate state.

Add tablet, breakpoint-adjacent, short-height, landscape, zoom, localization, dark theme, reduced motion, or data-extreme states only when risk justifies them. Review mobile and desktop together before editing so corrections address the system.

**Optional fresh-agent review:** because the thread that built a page is its weakest reviewer, substantial greenfield or redesign tasks may run one short, read-only blind check in a fresh subagent (supplying only the rendered output/files and `DESIGN.md`, without the builder's rationale). Fold its findings into the single correction batch rather than adding extra polish loops.

## Design-system fidelity

- An existing `DESIGN.md` remains unchanged unless explicitly in scope.
- Any value changed because the contract would break the accessibility floor is listed with its ratio and a suggested amendment.
- Fonts, colors, spacing, borders, shape, motion, and copy follow the authoritative system.
- No parallel token system or one-off palette has appeared.
- Every new surface, line, radius, effect, and animation has a reason.
- Every waived Reflex rule has a recorded `Rule | Evidence | Page-specific reason` entry, and any waiver repeated across three builds is flagged as a candidate for `DESIGN.md`.
- A refinement remains recognizably the same product.

## Accessibility and input

- Semantic structure and heading order match the reading route.
- Controls have accessible names, states, and relationships.
- Keyboard order matches visual order; no traps exist.
- Focus-visible feedback is immediate, unclipped, distinct, and at least 3:1 against adjacent colors; nothing removes it with `outline: none`.
- Computed contrast meets the target for every color pair actually used, in every state and theme: text 4.5:1, large text (≥24px, or ≥18.66px bold) 3:1, component boundaries and meaningful non-text marks 3:1. Disabled controls, logos, and pure decoration are exempt. List the pairs and ratios in the completion report; do not round.
- Touch targets are at least 24×24 CSS pixels (WCAG 2.5.8) or meet a larger project minimum; prefer about 44×44 when space allows, enlarging the hit area with padding.
- Content survives zoom and text resizing without loss or overlap.
- Reduced-motion users retain state feedback and hierarchy.
- Color is not the only carrier of meaning.
- Errors identify the problem and recovery; focus management is intentional.

## Measurable layout and responsive checks

`DESIGN.md` and existing project tokens always override these baseline numbers. Where the contract leaves them open, check:

- **Measure:** reading paragraphs stay within `45–75` characters in Latin text (roughly `35–45` characters in Japanese/CJK).
- **Body type:** body copy is `16px` or larger with `line-height` around `1.5–1.65` (`~1.65–1.8` for CJK prose).
- **Section rhythm:** on long-scroll public or editorial pages at `1440px` width, major section gaps are at least `120px` and vary purposefully rather than repeating one identical gap everywhere; headings have at least `2×` more space above than below.
- **Container cap:** main content containers cap around `1360–1520px` on a `1920px`-wide viewport unless the surface is an intentional full-bleed canvas or multi-pane workspace.
- **First-viewport fit:** at `1280×800`, the hero headline, its supporting sentence (when present), and the primary action are all visible without scrolling.
- **Viewport and grid resilience:** use `dvh` or `svh` instead of raw `vh` for viewport-sized regions, and `minmax(0, 1fr)` on CSS Grid tracks holding images, code, or truncatable content.
- **Overflow and sticky safety:** no unintended horizontal overflow exists; long Japanese and English text wraps cleanly; fixed/sticky bars do not cover anchors, headings, fields, errors, or focused controls; bounded surfaces keep their inset and real images preserve focal subjects under actual crops.
- **Scroll freedom:** scroll snapping, if used, never traps keyboard, touch, trackpad, or reduced-motion users.

**Optional DOM/CSS lint:** when verifying in a headless or live browser, a single read-only script may check computed font sizes, line lengths, contrast pairs, `1280×800` hero bounds, `1440px` section gaps, raw `100vh` rules, dead `#` links, unbacked forms, and `[data-assumed]` nodes in one pass.

## Functional integrity and honesty

- Routes, exports, props, state, data fetching, analytics, and content meaning remain compatible.
- Primary controls work and relevant loading, empty, error, disabled, success, and recovery paths are reachable.
- **No fake send:** forms and sign-up inputs never claim "Sent" or "You're on the list" without a real handler, endpoint, or explicit prototype disclosure.
- **No echo or silent invention:** no single fact is echoed across four or more sections to pad length; no fabricated testimonials, logos, ratings, or metrics appear; any temporary assumed facts carry `data-assumed="true"` and are listed at handoff.
- No new dependency was added without necessity.
- Project checks pass, or introduced failures are separated from pre-existing ones.

## Scored self-review

After the anti-pattern scan, score six axes from `1` to `5`:

1. **Philosophy (`P`):** every major choice traces to the subject, user job, design contract, or real content.
2. **Hierarchy (`H`):** primary focal point, reading route, and typographic/spatial contrast are unmistakable.
3. **Execution (`E`):** states, semantics, contrast, responsive behavior, and details are complete.
4. **Specificity (`S`):** the surface still belongs to this subject if the logo disappears.
5. **Restraint (`R`):** one memorable move is supported quietly rather than drowned by competing tricks.
6. **Variety (`V`):** macrostructure, section cadence, and page ending fit the visitor's job without template repetition.

Revise any axis scoring below `3` before handoff. Record the compact score line, the weakest axis, and the fix or constraint (for example `P5 H4 E5 S3 R5 V4 — weakest: Specificity; replaced stock cards with live CLI output`).

## Completion report

Report concisely:

- files and meaningful design changes;
- how `DESIGN.md` was preserved (plus any accessibility-floor adjustments or recorded Reflex waivers);
- self-review score (`P_ H_ E_ S_ R_ V_`), weakest axis, and what addressed it;
- checks run and their results;
- rendered viewports, contrast pairs/ratios, and states inspected;
- any `[data-assumed]` facts and remaining unverified risk.

Do not hide skipped checks behind "looks good."
