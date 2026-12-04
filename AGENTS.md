# Working on this seminar deck

Read [HANDOVER.md](HANDOVER.md) at the start of a work session. Update it after changes to content, slide order, verification, or open decisions.

## Ownership

- Leave every change uncommitted. Never create Git commits or push. After completing and verifying an implementation, suggest a concise commit message.
- Use short fragments, abbreviations and bullets by default. Introduce unfamiliar abbreviations on first use. Favor declarative slide titles. Keep deliberate questions, such as the running-time opener. The talk follows Sebastian’s narrative rather than a fixed seminar outline.
- Start with the full published listing. Preserve the authors’ own omissions and distinguish printed code, runnable artifact code, and intermediate transformation frames. Label each script with its language, using the shared label style. Preserve the spelling λ₂, including in headings. Use the kicker only for a paper section or source filename. Put contextual labels and rehearsal reminders in speaker notes. Introduce small staged programs with the verified surface notation before showing Scala. For a listing that gains a definition, reserve its space and reveal or highlight lines in place. On grouped evaluator slides, keep previously introduced contracts visible, use final binder names from the start, and animate related changes together. Ask Sebastian before simplifying, shortening, or choosing new code edits.
- Sebastian decides the research content, narrative and visual direction. Ask before adding claims, selecting paper examples, choosing a metaphor or changing the supplied reference compositions.
- For every image from outside the paper, ask Sebastian for its source before inserting it. A source supplied with that image in the current request satisfies this step. Store the asset locally, add meaningful alt text, and record its provenance in the README and references. Credit external images, tables and listings on the same slide with a frontmatter `credits` list of `label` and `url` entries. Name the relevant figure, section or artifact file. For credits over a full-bleed photo, set `creditOnImage: true`.
- Leave the “Use of AI” prompts editable. Only turn a prompt into a factual disclosure with Sebastian’s input.

## Where to work

- `slides.md` owns global Slidev configuration and order. Each `pages/*.md` file owns one slide or a deliberately shared composition. Use named page files and `chapterJump: true` at presenter jump destinations. Sync imported theatre snippets with `scripts/sync-theatre.py`.
- `layouts/` exposes Slidev layout names. Use `components/SlideFrame.vue` for common framing. `slide-top.vue` reads the slide-local context for the footer, including in overview thumbnails and multi-page export.
- `styles/tokens.css` defines local fonts, type sizes, colors and spacing. `styles/slides.css` defines shared composition. Keep example-specific styling scoped to its component.
- `components/examples/` contains the removable demonstration. `composables/` contains reusable navigation and timeline behavior. `setup/` uses Slidev’s public extension points. `custom-nav-controls.vue` is the presenter-only toolbar extension.

## Adding a slide

1. Put its text, local frontmatter and final speaker-note comment in `pages/`. Import it in sequence in `slides.md`.
2. Choose a named layout from the README or use `layout: none` for free composition. Derive colors from the cover, use flat surfaces, and leave ample space for projected text.
3. Give a major change such as a new comparison column its own numbered slide. Use click steps for transformations within the same idea. Let Slidev calculate page numbers. `section` adds a footer label and `footer: false` hides the footer.
4. Mark extra material with boolean `optional: true`. Keep it in the manifest so its direct route, overview entry and PDF page remain available. Stock navigation limitations are documented in the README.
5. Use `presenterOnly: true` for internal slides and append them after the public sequence. The public build excludes those slides, speaker notes and the presenter console. Keep internal assets out of `public/` and publish the combined image only to the private presenter package.

## Interaction and print

- Prefer native `v-click`, KaTeX, Shiki Magic Move and slide transitions. Use `step-fade` for click-driven content that appears or changes in place. For a moving focus across an existing list or table, put `v-click.fade` points inside `focus-steps`. The first point uses `['+0', 1]`, the following ranges end at the next point, and the last point uses its starting click as a single value. Give a label and its example the same click range. A shared-element transition uses the same unique CSS name on two adjacent slides.
- Read slide-local click values via `useSlideContext()`. Declare the click count for interactive controls. Route live choices through `useNav().go(page, click)` so the presenter and audience see the same state.
- For GSAP, use a paused timeline and map each step to an absolute time. Release animations on unmount, snap to the initial state on mount, and respect reduced motion. Scope targets to the component instance since the presenter, overview and print can mount several copies.
- Supply a static handout state for each interactive visual. In the click export, render the requested state for each page. Use `isPrintMode` and `isPrintWithClicks` through the public client API.
- Preserve local fonts and assets. Check `npm run check` and `npm run build`. For navigation or interactive changes, rehearse forward, backward, direct jumps and revisits with both windows open. Export both PDFs, inspect changed pages at 16:9, and check optional slides, numbering and legibility.
