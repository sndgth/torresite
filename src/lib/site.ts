export const site = {
	name: 'Torre',
	tagline: 'Torrents, ready to play.',
	description:
		'A native torrent cinema for Linux. Scrape the uploaders you follow, keep a real library, and stream without filling the disk.',
	version: '0.1.0',
	url: 'https://torre.app',
	repo: 'https://github.com/torre-app/torre',
	releases: 'https://github.com/torre-app/torre/releases',
	license: 'MIT',
	platform: 'Linux · x86_64',
	year: new Date().getFullYear()
};

export const nav = [
	{ label: 'Features', href: '/#features' },
	{ label: 'How it works', href: '/#how-it-works' },
	{ label: 'Docs', href: '/docs/' },
	{ label: 'Install', href: '/install/' }
];

export const sources = [
	{ name: 'jajaja', tag: 'TV · HD' },
	{ name: 'Donk0013', tag: 'Movies · 4K' },
	{ name: 'Cybotage', tag: 'Movies · HD' },
	{ name: '.BONE.', tag: 'Films · 1080p' }
];

export type Feature = {
	icon: string;
	title: string;
	body: string;
	tag: string;
};

export const features: Feature[] = [
	{
		icon: 'refresh',
		title: 'Scrape your uploaders',
		body: 'Follow jajaja, Donk0013, Cybotage and .BONE. out of the box. Torre walks their pages newest-first, politely, and keeps what it finds.',
		tag: '4 sources'
	},
	{
		icon: 'search',
		title: 'Metadata that knows the difference',
		body: 'Every release is parsed into a film or an episode: series title, season, episode, year, quality, source, codec, audio and release group.',
		tag: 'parser'
	},
	{
		icon: 'database',
		title: 'A real SQLite library',
		body: 'Magnets, sizes, seeders, upload dates and the exact time each release was scraped. Search, sort, filter and keep it all on your machine.',
		tag: 'local-first'
	},
	{
		icon: 'zap',
		title: 'Stream without filling the disk',
		body: 'The built-in anacrolix/torrent client keeps a bounded window of pieces in RAM and serves it over loopback HTTP. Old pieces are evicted, so a 20 GB release never has to land on disk.',
		tag: 'RAM cache'
	},
	{
		icon: 'play',
		title: 'A native video player',
		body: 'Full-screen, resume, volume, file switching and playback at 1.0×, 1.5× or 2.0×. GStreamer plays the original MKV or HEVC on Linux; FFmpeg handles the formats it cannot.',
		tag: 'native UI'
	},
	{
		icon: 'users',
		title: 'A downloader with the hood open',
		body: 'Progress, download and upload speed, ETA, connected seeders, peers, swarm size, pieces, per-file progress and a live peer table.',
		tag: 'full swarm'
	},
	{
		icon: 'film',
		title: 'FFmpeg when you need it',
		body: 'Auto mode picks direct play, remux or H.264 transcode. Remuxing copies the picture into HLS and re-encodes only the audio.',
		tag: 'HLS'
	},
	{
		icon: 'heart',
		title: 'Watchlist and continue watching',
		body: 'Save a release for later. Torre remembers where you stopped and puts it back under Continue watching with a resume time.',
		tag: 'resume'
	},
	{
		icon: 'settings',
		title: 'Yours to configure',
		body: 'Change the download folder, set the RAM stream cache, add uploaders, choose pages per scrape, toggle seeding and pick dark, light or system.',
		tag: 'settings'
	}
];

export const steps = [
	{
		num: '01',
		title: 'Scrape',
		body: 'Uploader pages are read newest-first and kept in SQLite with the scrape time.'
	},
	{
		num: '02',
		title: 'Index',
		body: 'The name and category become a clean film or episode record you can search.'
	},
	{
		num: '03',
		title: 'Stream',
		body: 'Pieces arrive from the swarm and a local range server feeds the player as they land.'
	},
	{
		num: '04',
		title: 'Watch',
		body: 'Play in the native player, resume later, or keep the complete download on disk.'
	}
];

export const docsNav = [
	{
		group: 'Getting started',
		items: [
			{ id: 'overview', title: 'Overview' },
			{ id: 'requirements', title: 'Requirements' },
			{ id: 'install', title: 'Install' },
			{ id: 'first-run', title: 'First run' }
		]
	},
	{
		group: 'Using Torre',
		items: [
			{ id: 'scraping', title: 'Scraping' },
			{ id: 'streaming', title: 'Streaming & playback' },
			{ id: 'downloads', title: 'Downloads' },
			{ id: 'library', title: 'Library & metadata' },
			{ id: 'settings', title: 'Settings' },
			{ id: 'shortcuts', title: 'Keyboard shortcuts' }
		]
	},
	{
		group: 'Reference',
		items: [
			{ id: 'files', title: 'Files & paths' },
			{ id: 'troubleshooting', title: 'Troubleshooting' },
			{ id: 'architecture', title: 'Architecture' }
		]
	}
];

export const docTeasers = [
	{
		icon: 'terminal',
		title: 'Install & first run',
		body: 'One-line script, .deb, .rpm, Arch and tarball — plus what happens on launch.'
	},
	{
		icon: 'zap',
		title: 'Playback modes',
		body: 'Auto, Direct, Remux and Transcode, and when each one is the right choice.'
	},
	{
		icon: 'network',
		title: 'Troubleshooting',
		body: 'No video? No peers? Fix GStreamer, FFmpeg, missing metadata and slow swarms.'
	}
];

export const shortcuts = [
	{ keys: '⌘/Ctrl 1–5', action: 'Dashboard, Search, Downloads, Player, Watchlist' },
	{ keys: '⌘/Ctrl R', action: 'Scrape every enabled uploader' },
	{ keys: '⌘/Ctrl N', action: 'Add a magnet link' },
	{ keys: 'Space / K', action: 'Play or pause in the player' },
	{ keys: '← / →', action: 'Seek 10 seconds' },
	{ keys: 'M', action: 'Mute or unmute' },
	{ keys: '1.0× → 1.5× → 2.0×', action: 'Cycle playback speed from the player bar' },
	{ keys: 'F', action: 'Enter or leave full screen' },
	{ keys: 'Esc', action: 'Leave full screen, or stop the player' }
];

export const faqs = [
	{
		q: 'Is Torre a streaming site?',
		a: 'No. Torre is a desktop program. It reads public uploader pages, joins the BitTorrent swarm itself, and renders the video in its own native window. There is no Torre account, server or telemetry.'
	},
	{
		q: 'Why does the app need GStreamer and FFmpeg?',
		a: 'GStreamer is the system media framework that draws video on Linux. FFmpeg is optional: it remuxes MKV or AVI into HLS and converts HEVC or AV1 to H.264 for players that cannot decode them. Direct playback of many files works without FFmpeg.'
	},
	{
		q: 'Does downloading also seed?',
		a: 'Seeding is on by default and can be turned off in Settings. Streaming-only sessions do not upload. Completed downloads stay available to the swarm while Torre is open and seeding is enabled.'
	},
	{
		q: 'Does streaming fill my disk?',
		a: 'No. Playback keeps a bounded window of pieces in RAM, 512 MB by default and configurable between 64 MB and 4 GB. Pieces behind the playhead are evicted and re-downloaded if you seek back. Only Download writes media to the media folder, ~/Downloads/Torre by default.'
	},
	{
		q: 'Can I use another video player?',
		a: 'Yes. In the player, copy the stream URL and paste it into VLC. VLC can handle containers and codecs that the system player cannot, and it is the easiest fallback when a transcode is not available.'
	},
	{
		q: 'Is there a Windows or macOS build?',
		a: 'The application is built with Go and MyGo, which run on all three platforms, and the source cross-compiles for Windows and macOS. The current release ships and tests the Linux build first.'
	}
];

export const installOptions = [
	{
		id: 'script',
		label: 'Install script',
		blurb: 'Installs for your user, without root. Works on most glibc distributions.',
		code: `curl -fsSL https://torre.app/install.sh | sh

# inspect it first, if you prefer
curl -fsSL https://torre.app/install.sh -o install.sh
less install.sh
sh install.sh`,
		note: 'The script installs into ~/.local, adds the desktop entry, and can be undone with sh install.sh --uninstall.'
	},
	{
		id: 'debian',
		label: 'Debian / Ubuntu',
		blurb: 'The package pulls GTK 3 and the GStreamer plugins Torre needs.',
		code: `curl -fLO https://github.com/torre-app/torre/releases/download/v0.1.0/torre_0.1.0_amd64.deb
sudo apt install ./torre_0.1.0_amd64.deb
torre`,
		note: 'If your distribution uses the t64 transition, apt resolves libgtk-3-0t64 automatically.'
	},
	{
		id: 'fedora',
		label: 'Fedora / openSUSE',
		blurb: 'Use the RPM package, then launch Torre from your applications menu or terminal.',
		code: `curl -fLO https://github.com/torre-app/torre/releases/download/v0.1.0/torre-0.1.0-1.x86_64.rpm
sudo dnf install ./torre-0.1.0-1.x86_64.rpm
torre`,
		note: 'On openSUSE, replace dnf with zypper install.'
	},
	{
		id: 'arch',
		label: 'Arch Linux',
		blurb: 'Build and install from the generated PKGBUILD in the release archive.',
		code: `curl -fLO https://github.com/torre-app/torre/releases/download/v0.1.0/torre-0.1.0-linux-amd64.tar.gz
tar xzf torre-0.1.0-linux-amd64.tar.gz
cd torre && makepkg -si`,
		note: 'The PKGBUILD depends on gtk3, gst-plugins-base, gst-plugins-good and gst-libav.'
	},
	{
		id: 'tarball',
		label: 'Tarball',
		blurb: 'No package manager. Put the app anywhere and run it in place.',
		code: `curl -fLO https://github.com/torre-app/torre/releases/download/v0.1.0/torre-0.1.0-linux-amd64.tar.gz
tar xzf torre-0.1.0-linux-amd64.tar.gz
./torre/torre`,
		note: 'Keep libSqlitecore.so next to the torre binary — the tarball already does.'
	}
];

export const installSteps = [
	{
		title: 'Check the requirements',
		body: 'Torre needs GTK 3 at run time and GStreamer with the base, good and libav plugins for playback. FFmpeg is optional but recommended for difficult formats.'
	},
	{
		title: 'Choose a package',
		body: 'The .deb and .rpm pull their media dependencies. The install script stays user-local, needs no sudo, and creates a desktop entry in ~/.local/share/applications.'
	},
	{
		title: 'Launch and scrape',
		body: 'Start Torre. The first launch begins scraping the four built-in uploaders immediately; the sidebar shows the pages as they are read.'
	},
	{
		title: 'Pick a release and press Play',
		body: 'Metadata, peers and pieces are fetched on demand. Play streams the selected file; Download fetches the whole torrent and opens the download manager.'
	}
];

export const architecture = [
	{ label: 'UI', value: 'MyGo native UI — Go only, GPU-rendered, no webview' },
	{ label: 'Torrent', value: 'anacrolix/torrent — DHT, trackers, PEX, seeding, piece priorities' },
	{ label: 'Library', value: 'SQLite through MyGo’s native plugin' },
	{ label: 'Streaming', value: 'Bounded RAM piece cache + loopback HTTP range server' },
	{ label: 'Conversion', value: 'FFmpeg → HLS, optional and only when the player needs it' },
	{ label: 'Platform', value: 'Linux x86_64 · Windows and macOS cross-compile' }
];

export function sh(command: string) {
	return command;
}
