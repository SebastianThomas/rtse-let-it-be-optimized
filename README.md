# Let It Be Optimized

A Slidev seminar deck for *Research Topics in Software Engineering* at ETH Zürich.

## Run locally

Node.js 22.22 or newer. Install dependencies and Chromium while online.

```sh
npm ci
npx --no-install playwright-core install chromium
npm run dev
```

Open [slides](http://localhost:3030/1) and the [presenter console](http://localhost:3030/presenter/1) in the same browser profile and on the same origin to sync them. Use **G** to jump to a slide and **O** for the overview. **Short** mode skips optional slides when using the keyboard, a remote, or the short-mode arrows.

| Command | Result |
| --- | --- |
| `npm run check` | Check Vue and TypeScript |
| `npm run build` | Build the full deck into `dist/` |
| `npm run build:public` | Build the audience edition without presenter content |
| `npm run present` | Serve the build and open the presenter console |
| `npm run preview` | Serve the build locally |
| `npm run export` | Export all numbered slides to `exports/seminar.pdf` |
| `npm run export:steps` | Export click states to `exports/seminar-steps.pdf` |

For static hosting, serve the build with an HTML history fallback. For one container with both editions, see the [deployment setup](deploy/README.md).

## Edit the deck

Slide order is in [slides.md](slides.md). Edit individual files in [pages/](pages/) and pick a [layout](layouts/) as needed. Speaker notes go in the final HTML comment. Run `python3 scripts/sync-theatre.py` after updating the sibling `instar-lang-example` checkout.

See [AGENTS.md](AGENTS.md) for editing conventions and [HANDOVER.md](HANDOVER.md) for the rehearsal route and current state.

## Image credits

- [Tufts University logo via College AIM](https://collegeaim.org/wp-content/uploads/2021/09/tufts-university-logo.png)
- [Opernhaus Zürich photograph via Kulturzüri](https://kulturzueri.ch/site/assets/files/1104/opernhaus_pressefotos_dominic_bttner_3.jpg)
