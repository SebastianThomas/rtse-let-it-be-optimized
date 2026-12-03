# Let It Be Optimized

An interactive Slidev deck for *Research Topics in Software Engineering* at ETH Zürich. The cover follows the supplied reference, and the Zürich Opera House photograph occupies the entire second slide. The running-time example connects the paper’s stateful and continuation-based evaluators. The AI disclosure is reserved for the presenter. See [HANDOVER.md](HANDOVER.md) for the current route and open decisions.

## Run locally

Use Node.js 22.22 or newer. Install dependencies and Chromium once on the presentation computer while online.

```sh
npm ci
npx --no-install playwright-core install chromium
npm run dev
```

Open [the audience view](http://localhost:3030/1) on the projector and [the presenter console](http://localhost:3030/presenter/1) in another window of the **same browser profile and origin**. Slidev synchronizes slide numbers and click positions. The terminal prints the actual port if 3030 is occupied. Fonts, diagrams, Shiki tokens and both images are local. Source links on the references slide are ordinary outbound links.

| Command | Result |
| --- | --- |
| `npm run dev` | Start Slidev with live editing on localhost |
| `npm run check` | Type-check the project’s Vue and TypeScript |
| `npm run build` | Compile the audience view, presenter console and overview into `dist/` |
| `npm run build:public` | Compile the public edition with the presenter console, notes and internal slides excluded |
| `npm run present` | Serve the existing build locally and open the presenter console |
| `npm run preview` | Serve the existing build locally without opening a browser |
| `npm run export` | Write `exports/seminar.pdf`, one page per numbered slide |
| `npm run export:steps` | Write `exports/seminar-steps.pdf`, one page per click state |

For the talk, run `npm run build` followed by `npm run present`. Open `/1` on the same address as the console. The build also works when served by another local static server with an HTML history fallback. An install or Chromium download on a fresh machine needs internet access.

## GitHub Actions and homelab deployment

One Kubernetes Deployment runs one nginx image containing two static builds of the same commit. [The public deck](https://let-it-be-optimized.sthomas.ch/) serves slides for independent browsing on port 8080. [The presenter console](https://libo-presenter.sthomas.ch/presenter/1) serves the full edition on port 8081 behind HTTPS and a username and password. Use `/1` and `/presenter/1` on the presenter host in the same browser profile when you need both windows to sync. Live audience follow-along would use a separate session service.

- **Build** runs on branch pushes and pull requests. It type-checks the project, builds the image and checks both editions, including a direct slide URL and the presenter login.
- **Build and deploy** runs on `v*` tags or manual dispatch. The selected commit must be in the default branch history. The workflow publishes `ghcr.io/<owner>/<repository>-presenter-private-v3:sha-<commit>` for `linux/amd64` and `linux/arm64` using the package owner's publish token. It replaces the single pod so both editions move to the new revision together, then checks the public HTTPS route, redirect and presenter authentication. Expect a brief interruption during a rollout.
- [`deploy/`](deploy/) owns the namespace, Deployment, Service and HTTPRoutes. The workflow uses the existing `homelab-actions` Headscale and K3s deploy actions. The routes join the shared `traefik-gateway` in `kube-system`. `libo.sthomas.ch` issues an HTTP 301 to `let-it-be-optimized.sthomas.ch`, preserving the path and query string.

### First release

1. In the GitHub repo, configure the `production` environment with the same homelab values as the other apps. Use the shared `app-deployer` credentials for `KUBE_CA` and `KUBE_TOKEN`.

   | Secret | Value |
   | --- | --- |
   | `HEADSCALE_URL` | Headscale control server URL |
   | `TS_AUTHKEY` | Reusable, ephemeral Headscale key for CI |
   | `KUBE_API` | Kubernetes API URL reachable over the tailnet |
   | `KUBE_CA` | Base64 cluster CA as stored in the deployer token Secret |
   | `KUBE_TOKEN` | Decoded deployer token |
   | `GHCR_PUSH_TOKEN` | Package owner's GitHub PAT (classic) with `write:packages` for the release job |
   | `GHCR_PULL_TOKEN` | GitHub PAT (classic) with `read:packages` for the private presenter image |
   | `PRESENTER_HTPASSWD` | Complete `presenter:hash` line from `htpasswd -nB presenter`, which prompts for the browser login password |

   Set `GHCR_PULL_USERNAME` to the GitHub login that owns the pull token. The workflow accepts an environment secret or variable and prefers the secret when both are set. It creates the cluster pull secret and mounts the password hash into nginx. Use a distinct password for the presenter site.

2. Set up the private GHCR package once, using the procedure below.
3. Point `let-it-be-optimized.sthomas.ch`, `libo.sthomas.ch` and `libo-presenter.sthomas.ch` at the homelab’s public Traefik endpoint. The shared `*.sthomas.ch` wildcard certificate covers all three.
4. Run **Build and deploy** with `publish_only` cleared, or release a `v*` tag from the default branch. Open the presenter console and sign in after rollout.

### Set up the private GHCR package

First publish a marker image from your machine. It has no files or deck content and creates the package independently of the public GitHub repository. Use a GitHub PAT (classic) with `write:packages` at the Docker login prompt. The existing read-only token is for the cluster. [GitHub Container Registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry)

```sh
docker login ghcr.io -u sebastianthomas
docker buildx build --push --provenance=false \
  -t ghcr.io/sebastianthomas/rtse-let-it-be-optimized-presenter-private-v3:privacy-check - <<'DOCKERFILE'
FROM scratch
LABEL org.opencontainers.image.description="Empty marker for verifying presenter package access"
DOCKERFILE
```

In the new package's **Package settings**, confirm **Private** visibility and keep permissions independent of the public source repository. If the cluster pull-token owner is a separate account, grant that account **Read** access. Save the write token as `GHCR_PUSH_TOKEN` in the `production` GitHub Actions environment. Restrict that environment to the default branch and `v*` release tags. [GitHub package permissions](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility)

Keep the `privacy-check` tag. Before pushing the slides, CI checks that authenticated access to this tag succeeds and anonymous access is denied. CI repeats the check on the released digest before deployment. Run with `publish_only` to verify a release without changing the cluster. The browser login protects deployed notes. Notes in the public Git source remain visible there.

To try the public edition locally, run `docker build -t rtse-slides:local .` and `docker run --rm -p 127.0.0.1:8080:8080 rtse-slides:local`. To test the presenter edition, also publish port 8081 on localhost and mount a directory containing `htpasswd` at `/etc/nginx/presenter-auth` read-only. Inspect the manifests offline with `kubectl kustomize deploy`.

## Navigation and timing

- **Right, Space, Page Down** advance one click. **Left, Shift+Space, Page Up** step back. A remote that sends these keys follows the same path.
- **Down / Up** or **Shift+Right / Shift+Left** move by whole slides.
- Press **G**, enter a slide number and press **Enter** to jump. Press **O** to open the overview and select a thumbnail. Direct addresses such as `/13` and `/presenter/13` work.
- The presenter toolbar has a **Full mode / Short mode** button. Short is the initial setting. Short skips every consecutive `optional: true` slide in either direction on sequential keyboard navigation. Short also adds its own **← / →** buttons to the presenter toolbar. The setting is remembered for that origin and shared between tabs of the same profile.
- The standard route goes from 4 to 7 and from 17 to 19. In the optimization section it goes from 26 to 28 (Code Cache), 29 (CSE), 31 (dead-code elimination) and 36. Use **G** for an optional detail. Use the presenter’s **Jump to…** menu to move directly to a chapter, including the optimization buffer.
- Full mode includes all 42 numbered slides. Short mode includes 31 and ends at Summary on 40. The presenter’s **Backup** jump opens References on 41, followed by Functional Pearl on 42. Transformations retain their parent number while the continuation signatures and bodies change.

**Short-mode boundary.** Slidev 53 exposes shortcut customization, navigation methods and a custom presenter-toolbar slot. Its stock toolbar arrows, next-slide preview, slide-surface click navigation and swipes use the physical slide order. For a short talk, use the keyboard, a key-emitting remote, or the short-mode arrows. Overview clicks and direct jumps deliberately retain the physical numbering. Both modes use Slidev’s own synchronization and export. [Shortcut hooks](https://sli.dev/custom/config-shortcuts) · [Global navigation](https://sli.dev/guide/global-context) · [Toolbar and slide layers](https://sli.dev/features/global-layers)

## Edit the deck

`slides.md` contains the global configuration and ordered page imports. Edit the corresponding file under `pages/` for slide text, speaker notes and layout selection. For example, add a new Markdown file and insert an import at the desired point in `slides.md`.

```md
---
src: ./pages/my-slide.md
---
```

A page can contain Markdown, KaTeX, Shiki code fences, HTML, inline SVG and Vue components. A final HTML comment holds speaker notes. Use the following frontmatter as needed.

```yaml
---
layout: content
section: Implementation
optional: true
footer: false
---
```

For a presenter-only slide, add `presenterOnly: true` to its page or to the `src` entry in `slides.md`. Place internal slides after the public slides to keep public numbers stable. Keep internal files out of `public/`, which both builds copy in full. Use notes or presenter-only slides for internal material and keep the source repo private when the source itself is sensitive.

| Layout | Content |
| --- | --- |
| `title` | Title in Markdown, authors, venue, presenter, event and local logo in frontmatter |
| `reading` | Research slides with source labels, Scala listings and tables |
| `content` | Heading and arbitrary prose, lists, code or components |
| `statement` | One large question or central idea |
| `section` | Full blue chapter transition, optional `chapter` label |
| `split` | Shared heading with `::left::` and `::right::` slots |
| `code` | Large Shiki code, Magic Move and optional annotations |
| `formalism` | KaTeX blocks, definitions or successive derivation steps |
| `visualization` | Full-width content area for a diagram or Vue component |
| `conclusion` | Takeaways and closing text |
| `references` | Bibliographic entries and image credits |
| `ai-disclosure` | Editable disclosure using a two-column definition list |
| `appendix` | Supplementary material with normal slide numbering |
| `none` | Native Slidev canvas for freely composed or full-bleed slides |

Use `styles/tokens.css` for palette, fonts, scale and margins. The title uses locally packaged Carlito to approximate the reference. The content layouts share `SlideFrame.vue` and `styles/slides.css`. Global footer styling is independent of page layout. Hide it with `footer: false`, as on the first two reference slides.

## Animation examples

The live title opens on white. On the first advance, the white background and lettering fade together to reveal a closed burgundy curtain, which then opens onto the opera photograph. This uses one normal slide advance. A second forward press while the curtain moves hurries it to its end in both windows instead of leaving the slide. Going back is a plain fade. The hem lifts across the stage before the two sides gather at slightly different speeds. `components/OperaCurtain.vue` draws the folds on a canvas using the native slide transition clock. Adjust `--curtain-duration` in `styles/tokens.css` to change the timing. Reduced-motion playback uses a quick fade. PDF handouts retain the blue-and-white reference cover.

Slides 3–4 cover staging and ANF. Slides 5–6 are optional prior work, followed by Paper Contributions on 7. Slides 8–9 introduce λ₂ expressions, lifting, stages and values. Slides 10–12 give the running order and the calculator in Rust, Python and λ₂, including its Scala constructor form. Stateful evaluation begins on slide 13.

Slides 15 and 20 cycle through function bodies, keeping completed functions as `def … = ...` headers. Slide 16 follows the unannotated WadlerFest cases with the staged pairs in order: `BinOp`, `App`, `Cond`. Slide 21 uses the 1-CPS `reflect` listing to motivate 2-CPS and introduces its continuation types. Slides 22–25 use Shiki Magic Move to transform each §3.1 operation into its §3.2 counterpart, one function per slide. A click changes a semantic unit, such as the whole lift function. The standard PDF uses the complete λ₂/Scala comparison on slide 12 and the completed highlighting on slide 8. Use the steps PDF to read every function body. Earlier arithmetic template examples are still available under `pages/` and are outside the active manifest.

## Student example synchronization

Edit the references, Scala program and generated output in the sibling `instar-lang-example` project. Run `python3 scripts/sync-theatre.py` to refresh the offline copies, or `python3 scripts/sync-theatre.py --check` to detect drift. An alternate checkout path can be passed as a positional argument. Slidev reads those local excerpts at build time. The authors’ paper listings are maintained separately with figure and section labels.

## PDF handouts

The full handout includes the optional chapters and the Functional Pearl backup. The step handout captures the intermediate code edits. For the transformation sequence alone:

```sh
npx --no-install slidev export --with-clicks --range 22 --output exports/examples.pdf
```

The generated PDFs use 16:9 pages, selectable text and embedded Carlito, IBM Plex Mono and KaTeX fonts. Browser UI and live controls are excluded. Output directories and dependencies are ignored by Git. [Slidev export options](https://sli.dev/guide/exporting)

## Image sources and editorial ownership

The presenter supplied the two sources below. The opera image is a local JPEG of the supplied second-slide image. The title is editable HTML with a separate local logo. The expression tree is drawn directly from the toy arithmetic example.

| Asset | Source |
| --- | --- |
| `public/images/tufts-university.png` | [Tufts University logo via College AIM](https://collegeaim.org/wp-content/uploads/2021/09/tufts-university-logo.png) |
| `public/images/opernhaus-zuerich.jpg` | [Opernhaus Zürich photograph via Kulturzüri](https://kulturzueri.ch/site/assets/files/1104/opernhaus_pressefotos_dominic_bttner_3.jpg) |

For each new image from outside the paper, ask the presenter to supply its source before insertion. Record it here and in the slide credits. The presenter chooses the research narrative, evidence and final disclosure.

## Verification

The check results for the current manuscript are recorded in [HANDOVER.md](HANDOVER.md).

The locked Slidev toolchain currently receives npm advisories through its optional Monaco and PowerPoint dependency chains. The included talk uses Shiki and PDF export. Review the lockfile and rerun the navigation and export checks when upgrading Slidev.
