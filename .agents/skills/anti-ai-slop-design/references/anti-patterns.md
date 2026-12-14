# Contextual anti-patterns

Use this catalog to find unchosen defaults. A pattern is a problem when it is reflexive, repeated, irrelevant to the subject, unsupported by the design contract, or harmful to hierarchy and trust. A purposeful convention is not a failure merely because it appears here.

## Rule tiers, waivers, and audit severity

Classify rules by waivability during builds and reviews:

- **Floor — non-waivable by the agent:** accessibility minimums, functional correctness, semantic controls, factual honesty (no fabricated proof, no fake form sends), and locked project contracts. Only the user can explicitly waive a floor rule for the current task; always report it.
- **Reflex — waivable with recorded reason:** AI-default patterns in typography, color, layout, chrome, motion, copy, and imagery. A Reflex rule yields to `DESIGN.md`, existing repository tokens, or a written waiver citing concrete evidence and a reason specific to this page.
- **Finish — non-blocking polish:** fine optical, spacing, wrapping, and surface details. Report unfinished items without blocking handoff on their own.

Record every Reflex waiver as `Rule | Evidence | Page-specific reason`. Repeating the same waiver across three builds indicates a house style: propose promoting it into `DESIGN.md` rather than re-waiving ad hoc (never edit `DESIGN.md` without approval).

In audits, prioritize findings by impact:

- **P0 — floor breach, contract violation, or dominant template fingerprint:** accessibility/truth failure, broken project rule, or a generated-page cliché dominating the surface.
- **P1 — structural or interaction weakness:** unwaived Reflex cluster, repetition, weak hierarchy, incomplete states, or poor product fit impairing use or trust.
- **P2 — craft gap:** Finish details in rhythm, copy, crop, motion, or browser-surface polish.

Label each finding as `code-certain`, `rendered`, or `inferred`. Without a render, palette dominance, spacing rhythm, visual hierarchy, crop, and motion remain inferred.

## Typography

- One unexamined default font for every role.
- A novelty serif, italic, or monospace added only as an AI-design costume.
- Monospace applied to dates, prices, eyebrows, counters, or UI labels rather than code, technical IDs, or terminal output (use `tabular-nums` on proportional type to align figures).
- One word inside a heading set off by accent color, weight jump, gradient, underline, or pill highlight.
- A single italic word dropped into an upright heading for manufactured poise.
- Small eyebrow or meta labels set in wide-tracked all-caps across every section.
- Display type repeated at hero scale throughout the page.
- Arbitrary sizes, weights, tracking, or hard line breaks without a role system.
- Uncomfortable measure, weak line height, clipped glyphs, or brittle localization.

Correct by following the project contract, defining the fewest roles that create real hierarchy, and using scale, weight, measure, rhythm, placement, and spacing before adding families or inline emphasis tricks.

## Color and material

- An unchosen purple-to-blue gradient, gradient headline, aurora blob, or generic neon glow.
- The "named tasteful look" applied by reflex: warm cream paper, a high-contrast editorial serif, and a terracotta or rust accent on a subject with no material tie to them.
- Unchosen pure `#000` and `#fff` defaults where calibrated ink/surface tokens belong (unless mandated by `DESIGN.md` or high-contrast theme rules).
- Raw framework palette stops used directly as brand tokens (such as untouched Tailwind `indigo-500`, `blue-600`, or `slate-900`).
- An accent hue covering more than roughly 5% of the viewport, flooding bands or cards until it stops functioning as an accent or action signal.
- One-off colors added per component instead of semantic reuse.
- Equal amounts of many timid accents with no dominant relationship.
- Glass, blur, shadow, grain, or texture without a material or layering reason.
- Decorative color competing with the primary action or semantic state signal.
- Insufficient contrast in text, borders, controls, or focus feedback.

Correct by mapping a small palette to stable roles: canvas, surface, primary and secondary text, rule, action, focus, and semantic states. Each material effect must encode grouping, hierarchy, state, or atmosphere.

## Structure and layout

- Centered hero → three equal feature cards → stats → testimonials → CTA → multi-column footer.
- A row of three or four big figures each stacked over a one-word label.
- The stock close: ending a page with an email or newsletter sign-up band when mailing lists are not the page's job.
- Three cards created because the brief happened to contain three bullets.
- Every section wrapped in the same rounded rectangle.
- Cards nested inside cards or used to compensate for weak grouping.
- Alternating left/right split sections with no narrative reason.
- Big-number heroes, metric strips, pricing trios, or social proof unsupported by real content.
- Decorative eyebrows, section numbers, or labels that encode no genuine order.
- Centering everything when reading or task priority calls for alignment.
- Large empty areas or timid, undersized elements stranded on a wide canvas that create neither focus nor transition.
- Desktop composition merely shrunk or stacked on mobile.

Correct by choosing a macrostructure and closing action matched to the visitor's actual job, and varying alignment, scale, density, media ratio, containment, and section rhythm by region.

## Components and chrome

- Untouched component-library styling presented as a brand.
- Stock AI navigation and footer chrome: a floating translucent pill bar paired with a four-column boilerplate footer (`Product / Company / Resources / Legal`) full of dead `#` links.
- Template punctuation and status theater: `A · B · C` middot triplets and decorative pulsing "live / operational" dots backed by no real state.
- Decoration text: "Scroll to explore" cues, fake `v2.0` or `BETA` pills, ambient clock/weather/coordinate strips, and `01 / 04` slide or section counters.
- Fake send (Floor breach): a form or subscribe box returning "Sent" or "You're on the list" with no real submission handler, endpoint, or honest prototype label behind it.
- The same large radius and soft shadow on every surface.
- Repeated icon-in-rounded-square feature tiles or colored side-stripe cards.
- Fake browser, phone, terminal, IDE, or macOS traffic-light chrome.
- Emoji or unrelated glyphs standing in for a coherent icon system (unless `DESIGN.md` explicitly defines a single symbolic mark).
- Raw arrows appended to every link and button.
- A modal used for a task that needs neither interruption nor protected focus.
- Missing hover, focus-visible, active, disabled, loading, empty, error, success, or recovery states.

Correct by inheriting project primitives, removing non-functional chrome, wiring controls honestly, and implementing the actual interaction contract.

## Motion

- The same fade-up reveal on every section.
- `transition: all` or universal hover scaling.
- Endless ambient motion that competes with reading or input.
- Bounce, overshoot, cursor followers, particles, or glow loops substituting for a central idea.
- Reduced-motion handling that removes essential state feedback.

Correct by choosing one authored motion idea and at most two quiet support layers. Use motion for state, hierarchy, causality, or spatial relationship and provide a direct reduced alternative.

## Copy and content

- Brand-agnostic headlines such as "Elevate your workflow," "Seamless," "Unleash," or "Next generation."
- Self-awarded virtue words ("honest," "calm," "thoughtful," "carefully," "quietly," "intentional") announcing restraint instead of showing it.
- Invented atmospheric specifics used as decoration ("6:12 a.m., Room 9," "Batch No. 047," "47.6° N") when not drawn from real records.
- Stock heading and contrast formulas: clipped two-word periods ("Simple. Fast."), cute number pairs, and "Not X, but Y" / "rather than" / "instead of" constructions.
- A dry closer or knowing quip appended to the end of every paragraph.
- Boilerplate origin-story paragraphs and poetic footer sign-offs ("Built with care in…").
- The default fictional cast and brand names (such as Priya, Daniel Okafor, Kestrel, Halcyon, Northstar, Atelier) or filler testimonials, fabricated logos, invented metrics, fake urgency, and round proof numbers.
- Perfect mechanical evenness: every card title, blurb, and paragraph trimmed to the exact same line count and rhythm.
- The echo: repeating the same single fact or claim across four or more sections to pad a page.
- Silently invented operational facts (hours, prices, addresses, specs); if temporary draft values are unavoidable, mark them with `data-assumed="true"` and disclose them.
- UI copy that describes the prompt, hero, layout, or generation process, or "Submit" / "Get started" where a concrete action verb exists.

Copy tells mutate with every model generation, and banning one reflex often breeds a quieter substitute:

| Suppressed tell | Common substitute tell to watch |
|---|---|
| Hype verbs ("Unleash," "Revolutionary") | Whispered self-praise ("quietly," "steady," "calm," "without the noise") |
| Vague claims ("World-class quality") | Made-up hyper-specifics ("Batch No. 047," "6:12 a.m., Bench 4") |
| Exclamation marks and sales urgency | A dry, world-weary one-line quip closing every paragraph |
| Corporate buzzwords ("Synergy," "Solutions") | Antithesis clichés ("Not a tool, a practice"; "X, rather than Y") |

Correct with real product language, concrete verbs, uneven natural lengths dictated by actual facts, minimal copy, and honest labels for placeholders.

## Imagery and visual carrier

- A gradient blob or empty gradient slot standing in for a real product, person, place, object, output, or process.
- A drawn or vector spot illustration standing in for a real physical object, dish, venue, garment, or product that visitors need to inspect.
- A hand-built HTML/CSS toy mock of a product UI when a real product screenshot or genuine interactive state can be shown (distinct from a code-native diagram explaining an abstract mechanism).
- A wireframe page of empty dashed or tinted placeholder slots presented as a finished design.
- A row of identical counting marks (star strips, dot tallies, repeated geometric ticks) used as decorative proof.
- An uncurated photo wall or equal-tile image dump with no focal hierarchy or caption purpose.
- Generic team-at-a-laptop stock photography or plastic abstract 3D forms unrelated to the subject.
- Tiny product mockups floating inside several nested frames, or crops that cut off faces, details, text, or critical silhouettes.

Prefer supplied authentic assets, real screenshots or data, appropriate sourced or generated media, and code-native diagrams of actual mechanisms. If the right asset is unavailable, recompose around truthful typography/data or keep a single honest media-ready frame and state the limitation.

## Audit format

```text
[P0/P1/P2] Finding (Floor | Reflex | Finish)
Location: file:line, component, or rendered region
Evidence: code-certain | rendered | inferred
Why: impact on product fit, hierarchy, behavior, or trust
Contract: relevant user, DESIGN.md, or implementation constraint
Fix: smallest concrete correction (or recorded Reflex waiver)
```

A clean catalog pass does not prove good design. Also test specificity, coherence, restraint, factual integrity, and faithfulness to the product.
