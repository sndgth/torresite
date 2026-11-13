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
- `/docs/` — requirements, install, scraping, playback, downloads, settings,
  shortcuts, files, troubleshooting and architecture
- `/install/` — per-distro commands, the full `install.sh`, uninstall and source
  builds
- `/install.sh` — the downloadable installer served from `static/`

The installer is a single POSIX `sh` script. It installs to `~/.local/torre.app`,
links `~/.local/bin/torre`, writes a desktop entry, verifies the archive, and
leaves the SQLite library and media folder in place on upgrade and uninstall.

```sh
sh static/install.sh --file /path/to/torre-0.1.0-linux-amd64.tar.gz --prefix /tmp/torre-test
sh static/install.sh --prefix /tmp/torre-test --uninstall
```

## Notes

- `static/screenshot.png` is the app screenshot used in the hero.
- The install script defaults to the GitHub release for `torre-app/torre`; set
  `TORRE_BASE_URL` or pass `--file` to install from somewhere else.
- The site is dark by design. It uses no external fonts, images or analytics.
