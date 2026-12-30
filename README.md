# Torre marketing site

A SvelteKit marketing site for [Torre](../torre), the native torrent cinema.
It has a landing page, documentation and an install page with a downloadable
user-local installer.

## Develop

```sh
npm install
npm run dev
```

## Check and build

```sh
npm run check
npm run build
```

The site is fully prerendered by `@sveltejs/adapter-static` into `build/`.
Serve it with any static host:

```sh
npm run preview
# or
python3 -m http.server 4173 -d build
```

Routes:

- `/` — features, how it works, screenshots, FAQ
- `/docs/` — requirements, install, scraping and sources, Discover, streaming,
  subtitles, downloads, library and search, settings, shortcuts, files,
  troubleshooting and architecture
- `/install/` — per-distro commands, the full `install.sh`, uninstall, other
  platforms and source builds
- `/install.sh` — the downloadable installer served from `static/`

The installer is a single POSIX `sh` script. It installs to `~/.local/torre.app`,
links `~/.local/bin/torre`, writes a desktop entry, verifies the archive, checks
for GTK 4, GStreamer and FFmpeg, and leaves the SQLite library and media folder
in place on upgrade and uninstall.

```sh
sh static/install.sh --file /path/to/torre-0.3.0-linux-amd64.tar.gz --prefix /tmp/torre-test
sh static/install.sh --prefix /tmp/torre-test --uninstall
```

## Deploy

The site is a fully static build, so it deploys anywhere. On Vercel it uses the
repo-root `vercel.json`:

| Setting | Value |
| --- | --- |
| Framework preset | Other (set by `vercel.json` → `framework: null`) |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `build` |
| Node.js | `>=22.12.0` (`engines` in `package.json`) |

`vercel.json` deliberately disables the SvelteKit preset: `adapter-static` writes
plain HTML to `build/`, not Vercel's `.vercel/output` Build Output API, so the
SvelteKit preset would fail with a missing output directory.

Deploy from the CLI:

```sh
npm i -g vercel
vercel            # preview deployment
vercel --prod     # production deployment
```

Or import `sndgth/torresite` at [vercel.com/new](https://vercel.com/new) and keep
the settings above. If an older Vercel project already exists, delete the
SvelteKit framework preset in **Settings → Build & Development Settings** and
redeploy — the `vercel.json` values take precedence once it is committed.

Canonical and Open Graph URLs come from `site.url` in `src/lib/site.ts`. Change
that one value when the production domain differs from `https://torresite.vercel.app`, and
update `static/sitemap.xml` and `static/robots.txt` to match.

## Notes

- `site.version` in `src/lib/site.ts` and `VERSION` in `static/install.sh` are
  the release the site advertises. Update both when the app changes version.
- The docs and landing copy track the app's `README.md`, `CHANGELOG.md` and
  current pages in `../torre`; keep them in sync when a feature lands.
- `static/screenshot.png` is the app screenshot used in the hero.
- The install script defaults to the GitHub release for `sndgth/torre`; set
  `TORRE_BASE_URL` or pass `--file` to install from somewhere else.
- The site is dark by design. It uses no external fonts, images or analytics.
