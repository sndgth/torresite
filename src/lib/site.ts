export const site = {
	name: 'Torre',
	tagline: 'Torrents, ready to play.',
	description:
		'A native torrent cinema for Linux, macOS and Windows. Scrape the uploaders you follow, search The Pirate Bay itself, keep a real library, and stream without filling the disk.',
	version: '0.3.0',
	url: 'https://torresite.vercel.app',
	repo: 'https://github.com/sndgth/torre',
	releases: 'https://github.com/sndgth/torre/releases',
	license: 'MIT',
	platform: 'Linux · macOS · Windows',
	year: new Date().getFullYear()
};


// Direct links to the installers published with the current GitHub release.
export function releaseAsset(name: string) {
	return `${site.releases}/download/v${site.version}/${name}`;
}

export const downloads = [
	{
		label: 'macOS · Universal',
		detail: 'Disk image · Apple silicon + Intel',
		file: `torre-${site.version}.dmg`,
		icon: 'monitor'
	},
	{
		label: 'Windows · x64',
		detail: 'Setup program · Windows 10/11',
		file: `torre-setup-${site.version}-amd64.exe`,
		icon: 'monitor'
	},
	{
		label: 'Linux · amd64',
		detail: 'Debian / Ubuntu · .deb package',
		file: `torre_${site.version}_amd64.deb`,
		icon: 'linux'
	},
	{
		label: 'Linux · arm64',
		detail: 'Debian / Ubuntu · .deb package',
		file: `torre_${site.version}_arm64.deb`,
		icon: 'linux'
	},
	{
		label: 'Linux · RPM',
		detail: 'Fedora / openSUSE · x86_64',
		file: `torre-${site.version}-1.x86_64.rpm`,
		icon: 'package'
	},
	{
		label: 'Linux · tarball',
		detail: 'Any distribution · no root',
		file: `torre-${site.version}-linux-amd64.tar.gz`,
		icon: 'box'
	}
];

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
	{ name: '.BONE.', tag: 'Films · 1080p' },
	{ name: 'UIndex', tag: 'ext.to · TV' }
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
		body: 'Follow jajaja, Donk0013, Cybotage and .BONE. on The Pirate Bay, plus UIndex on ext.to, out of the box. Torre walks their pages newest-first, politely, and keeps what it finds.',
		tag: '5 sources'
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
		body: 'Magnets, sizes, seeders, upload dates and the exact time each release was scraped. A full-text index makes searching tens of thousands of releases instant.',
		tag: 'local-first'
	},
	{
		icon: 'search',
		title: 'Search while you type',
		body: 'SQLite FTS5 indexes titles, series, episodes, groups, qualities, codecs, uploaders and categories. Prefix matching ranks results by relevance and pages them in as you scroll.',
		tag: 'FTS5'
	},
	{
		icon: 'globe',
		title: 'Discover beyond your sources',
		body: 'Search The Pirate Bay itself for releases no scrape ever indexed. Filter to films or TV, order by seeders, newest, oldest or size, and page through the site results.',
		tag: 'Discover'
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
		body: 'Full-screen with controls that hide while you watch, resume, file switching and a keep-awake lock. GStreamer plays the original MKV or HEVC on Linux; FFmpeg handles the formats it cannot.',
		tag: 'native UI'
	},
	{
		icon: 'captions',
		title: 'Subtitles, in the player',
		body: 'The CC menu finds subtitle files in the torrent, reads text tracks embedded in the video and imports .srt, .vtt, .ass, .ssa or .sub files. Toggle with C, nudge the delay, resize the text.',
		tag: 'CC'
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
		body: 'Remux is the default: the picture is copied into HLS and only the audio is re-encoded. Auto, Direct and Transcode are there when the extra FFmpeg pass is too heavy.',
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
		body: 'Change the download folder, set the RAM stream cache, add uploaders and feeds, schedule scrapes, toggle seeding and pick dark, light or system with one of nine accents.',
		tag: 'settings'
	}
];

export const steps = [
	{
		num: '01',
		title: 'Scrape',
		body: 'Uploader pages, feeds and ext.to browse pages are read newest-first and kept in SQLite with the scrape time.'
	},
	{
		num: '02',
		title: 'Index',
		body: 'The name and category become a clean film or episode record, indexed for instant full-text search.'
	},
	{
		num: '03',
		title: 'Stream',
		body: 'Pieces arrive from the swarm and a local range server feeds the player as they land.'
	},
	{
		num: '04',
		title: 'Watch',
		body: 'Play in the native player with subtitles, resume later, or keep the complete download on disk.'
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
			{ id: 'scraping', title: 'Scraping & sources' },
			{ id: 'discover', title: 'Discover' },
			{ id: 'streaming', title: 'Streaming & playback' },
			{ id: 'subtitles', title: 'Subtitles' },
			{ id: 'downloads', title: 'Downloads' },
			{ id: 'library', title: 'Library & search' },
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
		body: 'Remux by default, plus Auto, Direct and Transcode, and when each one is the right choice.'
	},
	{
		icon: 'network',
		title: 'Troubleshooting',
		body: 'No video? No peers? Fix GStreamer, FFmpeg, missing metadata and slow swarms.'
	}
];

export const shortcuts = [
	{ keys: '⌘/Ctrl 1–8', action: 'Dashboard, Search, Downloads, Player, Watchlist, Stream, Sources, Discover' },
	{ keys: '⌘/Ctrl R', action: 'Scrape every enabled source' },
	{ keys: '⌘/Ctrl N', action: 'Open a torrent from a magnet link or info hash' },
	{ keys: 'Space / K', action: 'Play or pause in the player' },
	{ keys: '← / →', action: 'Rewind or fast forward 15 seconds' },
	{ keys: 'M', action: 'Mute or unmute' },
	{ keys: 'C', action: 'Turn subtitles on or off' },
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
		a: 'GStreamer is the system media framework that draws video on Linux. FFmpeg is optional: Remux copies the picture into HLS, Transcode converts HEVC or AV1 to H.264, and it extracts embedded subtitles. Direct playback of many files works without FFmpeg.'
	},
	{
		q: 'Can I find releases my uploaders never scraped?',
		a: 'Yes. Discover searches The Pirate Bay itself, beyond the sources you follow. Results are filtered to films or TV, ordered by seeders, newest, oldest or size, and paged through the site results. They stay out of your library until you play, download, watchlist or explicitly add one.'
	},
	{
		q: 'Does Torre show subtitles?',
		a: 'Yes. The player finds sidecar subtitle files in the torrent, reads text tracks embedded in the video with FFprobe or FFmpeg, and imports .srt, .vtt, .ass, .ssa and text .sub files from disk. Press C to toggle captions, and use the CC menu to change the delay or text size. Bitmap tracks such as PGS and VobSub cannot be shown as text.'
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
		a: 'Yes. Torre is built with Go and MyGo, and releases ship Linux amd64 and arm64 packages, a universal macOS disk image and a Windows setup program. Linux is the primary target and the one the install page covers in detail.'
	}
];

export const installOptions = [
	{
		id: 'script',
		label: 'Install script',
		blurb: 'Installs for your user, without root. Works on most glibc distributions.',
		code: `curl -fsSL ${site.url}/install.sh | sh

# inspect it first, if you prefer
curl -fsSL ${site.url}/install.sh -o install.sh
less install.sh
sh install.sh`,
		note: 'The script installs into ~/.local, adds the desktop entry, and can be undone with sh install.sh --uninstall.'
	},
	{
		id: 'debian',
		label: 'Debian / Ubuntu',
		blurb: 'The package pulls GTK 4.14 and the GStreamer plugins Torre needs.',
		code: `curl -fLO ${site.releases}/download/v${site.version}/torre_${site.version}_amd64.deb
sudo apt install ./torre_${site.version}_amd64.deb
torre`,
		note: 'Use the arm64 package on aarch64. If your distribution uses the t64 transition, apt resolves GTK 4 package names automatically.'
	},
	{
		id: 'fedora',
		label: 'Fedora / openSUSE',
		blurb: 'Use the RPM package, then launch Torre from your applications menu or terminal.',
		code: `curl -fLO ${site.releases}/download/v${site.version}/torre-${site.version}-1.x86_64.rpm
sudo dnf install ./torre-${site.version}-1.x86_64.rpm
torre`,
		note: 'Use the aarch64 RPM on arm64. On openSUSE, replace dnf with zypper install.'
	},
	{
		id: 'arch',
		label: 'Arch Linux',
		blurb: 'Build and install from the generated PKGBUILD in the release archive.',
		code: `curl -fLO ${site.releases}/download/v${site.version}/PKGBUILD-x86_64
curl -fLO ${site.releases}/download/v${site.version}/torre-${site.version}-linux-amd64.tar.gz
mkdir torre && mv PKGBUILD-x86_64 torre/PKGBUILD
makepkg -si`,
		note: 'Use PKGBUILD-aarch64 and the arm64 archive on aarch64. The PKGBUILD depends on gtk4, gst-plugins-base, gst-plugins-good and gst-libav.'
	},
	{
		id: 'tarball',
		label: 'Tarball',
		blurb: 'No package manager. Put the app anywhere and run it in place.',
		code: `curl -fLO ${site.releases}/download/v${site.version}/torre-${site.version}-linux-amd64.tar.gz
tar xzf torre-${site.version}-linux-amd64.tar.gz
sh torre/install.sh`,
		note: 'The archive installs for your user. Keep libSqlitecore.so next to the torre binary if you run it in place; the tarball already does.'
	}
];

export const installSteps = [
	{
		title: 'Check the requirements',
		body: 'Torre needs GTK 4.14 at run time and GStreamer with the base, good and libav plugins for playback. FFmpeg and FFprobe are optional but recommended for remuxing, conversion and embedded subtitles.'
	},
	{
		title: 'Choose a package',
		body: 'The .deb and .rpm pull their media dependencies. The install script stays user-local, needs no sudo, and creates a desktop entry in ~/.local/share/applications.'
	},
	{
		title: 'Launch and scrape',
		body: 'Start Torre. The first launch begins scraping the five built-in sources immediately; the sidebar shows the pages as they are read. A repeat schedule is optional in Settings.'
	},
	{
		title: 'Pick a release and press Play',
		body: 'Metadata, peers and pieces are fetched on demand. Play streams the selected file; Download fetches the whole torrent and opens the download manager.'
	}
];

export const architecture = [
	{ label: 'UI', value: 'MyGo 1.0 native UI — Go only, GTK 4.14 on Linux, no webview' },
	{ label: 'Torrent', value: 'anacrolix/torrent — DHT, trackers, PEX, seeding, piece priorities' },
	{ label: 'Library', value: 'SQLite through MyGo’s native plugin, with an FTS5 search index' },
	{ label: 'Sources', value: 'Pirate Bay mirrors, ext.to, RSS/Atom feeds and magnet pages' },
	{ label: 'Discover', value: 'The Pirate Bay search pages, parsed on demand and kept out of the library until used' },
	{ label: 'Streaming', value: 'Bounded RAM piece cache + loopback HTTP range server' },
	{ label: 'Subtitles', value: 'Sidecar and imported text files, or embedded tracks read with FFprobe/FFmpeg' },
	{ label: 'Conversion', value: 'FFmpeg → HLS, optional and only when the player needs it' },
	{ label: 'Platform', value: 'Linux amd64/arm64 · universal macOS · Windows amd64' }
];

export function sh(command: string) {
	return command;
}
