<script lang="ts">
	import { onMount } from 'svelte';
	import CodeBlock from '#lib/CodeBlock.svelte';
	import Icon from '#lib/Icon.svelte';
	import { architecture, docsNav, shortcuts, site } from '#lib/site';

	const script = `curl -fsSL ${site.url}/install.sh | sh`;
	const deb = `sudo apt install ./torre_0.3.0_amd64.deb
torre`;
	const rpm = `sudo dnf install ./torre-0.3.0-1.x86_64.rpm
torre`;
	const tar = `tar xzf torre-0.3.0-linux-amd64.tar.gz
sh torre/install.sh`;

	let active = $state('overview');

	onMount(() => {
		const sections = Array.from(document.querySelectorAll<HTMLElement>('.doc-section'));
		if (!sections.length) return;
		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
				if (visible[0]?.target.id) active = visible[0].target.id;
			},
			{ rootMargin: '-110px 0px -62% 0px', threshold: [0, 0.2, 0.6] }
		);
		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	});
</script>

<svelte:head>
	<title>Documentation — {site.name}</title>
	<meta
		name="description"
		content="Install Torre, understand its playback modes, scrape uploaders, manage downloads and fix problems."
	/>
</svelte:head>

<section class="docs-hero">
	<div class="container">
		<div class="crumbs"><span>Torre</span><span>/</span><span>Documentation</span><span class="pill pink">v{site.version}</span></div>
		<h1>Documentation</h1>
		<p>
			Everything you need to install Torre, understand the library, and get a stubborn release to
			play. Short, specific, and written for Linux, macOS and Windows.
		</p>
	</div>
</section>

<div class="container docs-layout">
	<aside class="docs-sidebar">
		{#each docsNav as group}
			<div class="docs-sidebar-group">
				<span class="title">{group.group}</span>
				{#each group.items as item}
					<a href={`#${item.id}`} class:active={active === item.id}>{item.title}</a>
				{/each}
			</div>
		{/each}
		<div class="sep"></div>
		<a href="/install/"><Icon name="download" size={12} /> Install page</a>
		<a href={site.repo} target="_blank" rel="noreferrer"><Icon name="github" size={12} /> GitHub</a>
	</aside>

	<div class="docs-content">
		<section class="doc-section" id="overview">
			<h2>Overview <a class="anchor" href="#overview">#</a></h2>
			<p>
				Torre is a native torrent cinema for Linux, macOS and Windows. It reads the uploader pages
				and feeds you follow, searches The Pirate Bay itself, keeps the releases in a local SQLite
				library, and plays them with a built-in BitTorrent client and a native video player. It is
				one Go program drawn with
				<a href="https://mygo.run" target="_blank" rel="noreferrer">MyGo</a>: no webview, no account,
				no telemetry and no remote service.
			</p>
			<div class="callout">
				<Icon name="info" size={16} />
				<span>
					<strong>Torre does not host or index content itself.</strong> It reads public uploader pages
					and joins the BitTorrent swarm. Use it only for media you have the right to access where
					you live.
				</span>
			</div>
			<h3>What is in the app</h3>
			<ul>
				<li><strong>Dashboard</strong> — the scraped library, with stats, Continue watching, a “Fresh from the scrape” strip, filters, sorting and a release detail panel.</li>
				<li><strong>Search</strong> — full-text search over the whole library, ranked by relevance.</li>
				<li><strong>Discover</strong> — a search page for The Pirate Bay itself, beyond the sources you follow.</li>
				<li><strong>Stream</strong> — start a torrent from a magnet link or info hash without waiting for a scrape.</li>
				<li><strong>Sources</strong> — uploaders and feeds from The Pirate Bay, ext.to, RSS/Atom and magnet pages.</li>
				<li><strong>Downloads</strong> — every active and completed torrent, with peers, files and pieces.</li>
				<li><strong>Player</strong> — the native video page, with resume, subtitles, full screen and file switching.</li>
				<li><strong>Watchlist</strong> — releases saved for later.</li>
				<li><strong>Settings</strong> — media folder, playback, torrent client, scraping, appearance and data.</li>
			</ul>
		</section>

		<section class="doc-section" id="requirements">
			<h2>Requirements <a class="anchor" href="#requirements">#</a></h2>
			<p>Torre runs on Linux amd64 and arm64, macOS and Windows. The release is a self-contained Go binary; the media stack comes from the system.</p>
			<table class="doc-table">
				<thead><tr><th>Needed</th><th>Why</th></tr></thead>
				<tbody>
					<tr><td>GTK 4.14</td><td>The native window, menus and file dialogs on Linux.</td></tr>
					<tr><td>GStreamer base + good</td><td>Plays video and audio in the native window.</td></tr>
					<tr><td>GStreamer libav</td><td>Decodes H.264 and other common codecs on many distributions.</td></tr>
					<tr><td>FFmpeg + FFprobe <span class="faint">(optional)</span></td><td>Remuxes to HLS, converts HEVC/AV1, and lists or extracts embedded subtitles.</td></tr>
				</tbody>
			</table>
			<p>On Debian and Ubuntu the package pulls the media dependencies. If you run the tarball or the install script, install them yourself:</p>
			<CodeBlock
				code={`sudo apt install libgtk-4-1 gstreamer1.0-plugins-base \\
  gstreamer1.0-plugins-good gstreamer1.0-libav ffmpeg`}
				label="Debian / Ubuntu"
			/>
			<div class="callout warn">
				<Icon name="alert" size={16} />
				<span>
					Releases ship <strong>linux/amd64</strong> and <strong>linux/arm64</strong>. On Linux, Torre
					starts on the CPU renderer by default; set <code class="inline-code">MYGO_GPU=1</code> to opt
					into the Vulkan renderer.
				</span>
			</div>
		</section>

		<section class="doc-section" id="install">
			<h2>Install <a class="anchor" href="#install">#</a></h2>
			<p>
				The fastest route is the user-local install script. It needs no root, installs the app in
				<code class="inline-code">~/.local/torre.app</code>, links
				<code class="inline-code">~/.local/bin/torre</code> and adds a desktop entry in
				<code class="inline-code">~/.local/share/applications</code>.
			</p>
			<CodeBlock code={script} label="install script" source="inspect it first if you prefer" />
			<p>Prefer your package manager? Use the Debian package:</p>
			<CodeBlock code={deb} label="Debian / Ubuntu" />
			<p>Or the RPM:</p>
			<CodeBlock code={rpm} label="Fedora / openSUSE" />
			<p>Or install from the tarball for your user:</p>
			<CodeBlock code={tar} label="tarball" />
			<p>
				Every release also ships <code class="inline-code">linux/arm64</code> packages, a universal
				macOS disk image, a Windows setup, Arch PKGBUILDs and a
				<code class="inline-code">SHA256SUMS</code> file. The full install page has every option,
				including Arch Linux and <a href="/install/">manual uninstall instructions</a>.
			</p>
		</section>

		<section class="doc-section" id="first-run">
			<h2>First run <a class="anchor" href="#first-run">#</a></h2>
			<p>
				Start Torre with <code class="inline-code">torre</code> from a terminal or from your
				applications menu. On first launch it opens an empty dashboard and starts scraping the five
				built-in sources immediately when <strong>Scrape at startup</strong> is on, which is the default.
			</p>
			<ul>
				<li>The sidebar shows which source and which page is being read.</li>
				<li>Five pages per Pirate Bay uploader are read by default: about 600 releases on a complete first scrape.</li>
				<li>Each page is stored as it arrives; the list refreshes while the scrape runs.</li>
				<li>The launch scrape can be turned off in <strong>Settings → Scraping</strong>. A repeat schedule is optional and off by default.</li>
			</ul>
			<p>
				Press <kbd class="inline-code">⌘/Ctrl R</kbd> or the <strong>Scrape now</strong> button at any
				time. <strong>Stop</strong> cancels the current run and keeps everything saved so far.
			</p>
			<p>
				The dashboard opens sorted by <strong>upload time</strong>, newest first. A release without an
				upload date is ordered by when Torre first saw it, so fresh finds do not sink to the bottom.
				Switch to <strong>Recently scraped</strong> or <strong>New to Torre</strong> from the top bar if
				you want the order in which Torre indexed things.
			</p>
			<div class="callout">
				<Icon name="sparkles" size={16} />
				<span>
					On a fresh install, give the first scrape a moment. The dashboard fills as pages arrive;
					you can already open the install-created data folder from Settings.
				</span>
			</div>
		</section>

		<section class="doc-section" id="scraping">
			<h2>Scraping &amp; sources <a class="anchor" href="#scraping">#</a></h2>
			<p>
				Torre reads the newest-first uploader pages at
				<code class="inline-code">piratebay.party/user/&lt;name&gt;/&lt;page&gt;</code>. The five
				sources that ship with the app are:
			</p>
			<ul>
				<li><a href="https://piratebay.party/user/jajaja/" target="_blank" rel="noreferrer">jajaja</a> — episodes and seasons, often HEVC.</li>
				<li><a href="https://piratebay.party/user/Donk0013/" target="_blank" rel="noreferrer">Donk0013</a> — films, including 4K and HDR.</li>
				<li><a href="https://piratebay.party/user/Cybotage/" target="_blank" rel="noreferrer">Cybotage</a> — films and series.</li>
				<li><a href="https://piratebay.party/user/.BONE./" target="_blank" rel="noreferrer">.BONE.</a> — 1080p films.</li>
				<li><a href="https://extto.org/browse/?filter=u=uindex&amp;user_nick=uindex&amp;with_adult=1" target="_blank" rel="noreferrer">UIndex (ext.to)</a> — films and series from the ext.to browse page.</li>
			</ul>
			<h3>The Sources page</h3>
			<p>
				<strong>Sources</strong> manages every uploader and feed independently of Settings. Add, edit,
				enable, disable, delete or open a source in the browser, or scrape one source on its own. Four
				kinds are supported:
			</p>
			<ul>
				<li><strong>Pirate Bay uploader</strong> — a username, plus an optional mirror domain. Any site with the same uploader-page layout works.</li>
				<li><strong>ext.to uploader</strong> — an ext.to browse page, read row by row for films and series.</li>
				<li><strong>RSS / Atom feed</strong> — a feed whose items carry magnet links, or <code class="inline-code">.torrent</code> enclosures whose info hash becomes a magnet.</li>
				<li><strong>Magnet page</strong> — any web page that lists magnet links.</li>
			</ul>
			<p>
				Torre keeps films and series only. Audiobooks, music, games, software, sports and adult releases
				are skipped, and a non-English release is kept only when it also carries an English, dual-audio
				or subtitle marker.
			</p>
			<h3>Pages per uploader</h3>
			<p>
				The default is 5. Each page holds up to 30 releases, so 4 Pirate Bay uploaders × 5 pages is
				about 600 releases. The page limit applies to Pirate Bay-compatible sources; ext.to, RSS/Atom
				and magnet sources are read once. A larger number reads more of the archive but takes longer
				and sends more requests. Torre waits between requests and stops a source after two failed
				pages instead of hammering the site.
			</p>
			<h3>Scheduled scrapes</h3>
			<p>
				<strong>Scrape at startup</strong> runs once each time Torre opens. <strong>Repeat while
				open</strong> can also repeat on a schedule: every 30 minutes, hour, 3, 6 or 12 hours, or day.
				The default is <strong>Off</strong>. Scheduled scrapes run only while the app is open, and the
				Scraping card shows when the next one is due. Any scrape, manual or scheduled, moves the next
				one a full interval away.
			</p>
			<h3>What is stored</h3>
			<p>
				Each release keeps its name, magnet, info hash, TPB id and URL, category, uploader, upload
				date, size, seeders, leechers, first seen, last seen and last scraped time, plus the source it
				came from. The parsed metadata is stored beside it, together with the lower-cased search text
				indexed by FTS5. Each source also keeps its own page limit, last scrape, last error and last
				number of releases found.
			</p>
		</section>

		<section class="doc-section" id="discover">
			<h2>Discover <a class="anchor" href="#discover">#</a></h2>
			<p>
				<strong>Discover</strong> searches The Pirate Bay itself, beyond the uploaders and feeds you
				follow, so releases that no scrape ever indexed are still there to play or save. Open it from
				the sidebar or with <kbd class="inline-code">⌘/Ctrl 8</kbd>. The page has its own large search
				field, with example searches and category chips beneath it; after a search the same field stays
				above the results.
			</p>
			<ul>
				<li><strong>Categories</strong> — all, films, HD films, TV and HD TV.</li>
				<li><strong>Order</strong> — most seeders, newest first, oldest first or largest first.</li>
				<li><strong>Paging</strong> — move through the site's own result pages; the page shows the approximate total.</li>
				<li><strong>Uploader</strong> — each row keeps the uploader the site prints next to it.</li>
			</ul>
			<p>
				Search results stay out of your library until you use one. <strong>Play</strong>,
				<strong>Download</strong>, the watchlist heart, or right-click → <strong>Add to library</strong>
				creates a normal library record with the parsed metadata. Until then, a broad search never
				floods the dashboard.
			</p>
			<p>
				Discover needs The Pirate Bay to answer. If the site is blocked or rate-limiting, search again
				later, or use the <strong>Stream</strong> page with a magnet link you already have.
			</p>
		</section>

		<section class="doc-section" id="streaming">
			<h2>Streaming &amp; playback <a class="anchor" href="#streaming">#</a></h2>
			<p>
				Press <strong>Play</strong> on a release. Torre adds the magnet to the client, waits for the
				torrent metadata, picks the largest video file (or the file you played last), and serves that
				file from a loopback HTTP server with byte ranges. The player opens as soon as the first
				pieces are available.
			</p>
			<p>
				To play something without a source page, open <strong>Stream</strong>
				(<kbd class="inline-code">⌘/Ctrl 6</kbd>) and paste a magnet link or an info hash in hex or
				base32. Torre fetches the metadata, adds it to the library and starts the best video file.
				<strong>Open Torrent</strong> (<kbd class="inline-code">⌘/Ctrl N</kbd>) accepts the same link or
				hash, and can either stream it or add it to Downloads.
			</p>
			<p>
				Streaming does <strong>not</strong> write the playing file to disk. A bounded window of pieces
				(512 MB by default) is kept in RAM. Pieces behind the playhead are evicted; if you seek back
				into one, it is downloaded again. Only <strong>Download</strong> writes media to the media
				folder.
			</p>
			<p>
				Nothing is copied to a remote service. The only network traffic is the BitTorrent swarm and
				the pages Torre reads.
			</p>

			<h3>Playback modes</h3>
			<table class="doc-table">
				<thead><tr><th>Mode</th><th>What it does</th></tr></thead>
				<tbody>
					<tr><td>Remux <span class="pill pink">default</span></td><td>Copies the picture into HLS and re-encodes only the audio to AAC. Fast, with no quality loss for video.</td></tr>
					<tr><td>Auto</td><td>On Linux, plays the original file with GStreamer. Elsewhere: direct for MP4/MOV H.264, remux for other containers, transcode for HEVC/AV1.</td></tr>
					<tr><td>Direct</td><td>Serves the original file. Best for VLC and players that understand the container and codec.</td></tr>
					<tr><td>Transcode</td><td>Encodes H.264/AAC for any system player. Slower and CPU-heavy, but the most compatible.</td></tr>
				</tbody>
			</table>
			<p>
				Remux is the default for new installs too: FFmpeg copies the video into HLS and converts only
				the audio, which gives consistent playback across containers. If a release is choppy, try
				<strong>Auto</strong> or <strong>Direct</strong> before choosing a smaller or H.264 release;
				10-bit HEVC decoding is heavy on older CPUs.
			</p>
			<p>
				Change the mode from the player's bottom bar or in Settings. The stream restarts with the new
				mode. If the in-app player cannot open a format, copy the stream URL from the player's top bar
				and paste it into VLC.
			</p>
			<div class="callout">
				<Icon name="terminal" size={16} />
				<span>
					Copy the stream URL is the easiest fallback for exotic codecs and containers that the system
					player does not support. Subtitles are built into the player, so they need no extra step.
				</span>
			</div>

			<h3>Full screen and controls</h3>
			<p>
				In full screen the controls hide three seconds after playback starts. Move the pointer or press
				a key to bring them back; over the video, a click shows the controls when they are hidden and
				pauses or plays otherwise. Torre keeps the display and the computer awake while a video plays in
				full screen, and lets them sleep when playback stops or the window leaves full screen.
			</p>

			<h3>Resume and files</h3>
			<p>
				Torre remembers the position of every video. Open a release again and press
				<strong>Resume</strong>; the player seeks there after the stream is ready. The arrow keys and
				the player's rewind and fast-forward buttons move 15 seconds. Multi-file torrents have a file
				selector in the player, and the selected file's progress is shown while it streams.
			</p>
			<p>
				<strong>Back</strong>, <strong>Stop</strong>, <strong>Cancel</strong> and <strong>Escape</strong>
				close playback and return to the page playback started from — Dashboard, Search, Discover,
				Watchlist and so on. Starting from the empty Player page falls back to the Dashboard.
			</p>
		</section>

		<section class="doc-section" id="subtitles">
			<h2>Subtitles <a class="anchor" href="#subtitles">#</a></h2>
			<p>
				The <strong>CC</strong> button in the player opens the subtitle menu. It lists subtitle files
				that came with the torrent, text tracks embedded in the video, and subtitle files you import
				from disk. Press <kbd class="inline-code">C</kbd> to turn captions on or off. When a release has
				a subtitle file of its own, Torre selects it automatically.
			</p>
			<ul>
				<li><strong>Sidecar files</strong> — subtitle files in the torrent are detected by extension and language in the name.</li>
				<li><strong>Embedded tracks</strong> — FFprobe lists the text tracks in the container; without FFprobe, FFmpeg's own input report is used.</li>
				<li><strong>Import</strong> — <code class="inline-code">.srt</code>, <code class="inline-code">.vtt</code>, <code class="inline-code">.ass</code>, <code class="inline-code">.ssa</code> and text <code class="inline-code">.sub</code> files.</li>
				<li><strong>Timing and size</strong> — delay a track by half a second at a time, reset it, or change the text size from 12 to 48.</li>
			</ul>
			<div class="callout warn">
				<Icon name="alert" size={16} />
				<span>
					Extracting an embedded subtitle demuxes the whole video, so over a torrent it waits for the
					rest of the file to arrive. It runs in the background and stops when the video closes or
					another track is picked. Bitmap tracks such as PGS and VobSub are images and cannot be shown as
					text; convert them with an external tool first.
				</span>
			</div>
			<p>
				Embedded tracks need FFmpeg, which usually brings FFprobe with it. If neither is installed, or a
				listing fails, the menu explains why instead of going silent; sidecar and imported files still
				work through Torre's own subtitle parsers.
			</p>
		</section>

		<section class="doc-section" id="downloads">
			<h2>Downloads <a class="anchor" href="#downloads">#</a></h2>
			<p>
				<strong>Download</strong> adds the torrent, switches from the RAM stream cache to the media
				folder, and marks every file for download. It then takes you to the Downloads page: progress,
				rates, ETA, connected seeders, peers, swarm size, pieces, per-file completion and a live peer
				table. Download is the only path that keeps media on disk.
			</p>
			<ul>
				<li><strong>Pause</strong> stops data transfer but keeps the torrent and its pieces.</li>
				<li><strong>Resume</strong> starts it again; if the app restarted, Torre re-adds the magnet.</li>
				<li><strong>Folder</strong> opens the media directory for that torrent.</li>
				<li><strong>Remove</strong> stops the torrent and optionally deletes its files from disk. Torre uses the folder recorded when the download started, reports the space freed, and keeps the entry if a delete fails so you can try again.</li>
				<li><strong>Notifications</strong> announce completed downloads in the packaged app.</li>
			</ul>
			<p>
				The destination is the media folder in Settings, <code class="inline-code">~/Downloads/Torre</code>
				by default. Each torrent gets a folder named after the release and a short info hash. Active
				torrents keep the folder they started in if you change the setting later.
			</p>
			<div class="callout warn">
				<Icon name="alert" size={16} />
				<span>
					Removing a download while it is playing stops the player too. If you only want to free
					space, leave the torrent in the library and pause it instead.
				</span>
			</div>
		</section>

		<section class="doc-section" id="library">
			<h2>Library &amp; search <a class="anchor" href="#library">#</a></h2>
			<p>
				Every release is parsed from its name and the site category. The parser recognizes:
			</p>
			<ul>
				<li><strong>Kind</strong> — movie, show or other; a season/episode marker wins over the category.</li>
				<li><strong>Title</strong> — cleaned of dots, brackets and release tags; the year or season marker cuts it.</li>
				<li><strong>Episode</strong> — <code class="inline-code">S02E05</code>, <code class="inline-code">2x05</code>, <code class="inline-code">S02</code> and season packs.</li>
				<li><strong>Quality</strong> — 2160p, 1080p, 720p, 480p and the common source tags.</li>
				<li><strong>Source, codec, audio, group, container</strong> — WEB-DL, BluRay, HDTV, x264, x265, AV1, DDP, DTS, Atmos and release groups.</li>
			</ul>

			<h3>Instant search</h3>
			<p>
				The library is indexed in SQLite FTS5. Search matches titles, series, episodes, years, groups,
				qualities, codecs, uploaders and categories with prefix matching while you type. Typing is
				debounced and queried off the UI thread; a newer query cancels an older one, and the old rows
				stay on screen until the new results are ready. The <strong>Search</strong> page
				(<kbd class="inline-code">⌘/Ctrl 2</kbd>) orders results by relevance, and the top bar field
				searches from any library page.
			</p>
			<p>
				Results load 300 rows at a time as the list nears its end, on the Dashboard, Search and
				Watchlist alike. Only the rows in view are built, so a library of tens of thousands of
				releases still scrolls smoothly. A search with no matches explains the query and offers to
				clear it.
			</p>

			<h3>Filters, sorting and new arrivals</h3>
			<p>
				The dashboard filters on kind, quality, watchlist, source and <strong>New</strong>. Sort by
				<strong>New to Torre</strong>, recently scraped, recently uploaded, most seeders, largest first
				or title A–Z. A release with no upload date uses the time Torre first saw it, so an undated
				source still shows new finds at the top.
			</p>
			<p>
				<strong>New</strong> means first seen since your last visit; a first launch looks back a week.
				New releases get a NEW badge, a <strong>“Fresh from the scrape”</strong> strip and a count in the
				filter row, so a scrape's newest finds are easy to explore without changing the library order.
			</p>
			<p>
				The detail panel shows the full metadata, the magnet, seeders, dates, file list and a resume
				control.
			</p>
		</section>

		<section class="doc-section" id="settings">
			<h2>Settings <a class="anchor" href="#settings">#</a></h2>
			<table class="doc-table">
				<thead><tr><th>Setting</th><th>What it changes</th></tr></thead>
				<tbody>
					<tr><td>Media folder</td><td>Where downloads write files. Streaming works in RAM and does not write the playing file.</td></tr>
					<tr><td>Playback mode</td><td>Remux (default), Auto, Direct or Transcode for the player.</td></tr>
					<tr><td>FFmpeg path</td><td>Optional path to an FFmpeg binary; empty finds it on PATH. FFprobe is found beside it, or its own report is used.</td></tr>
					<tr><td>Resume</td><td>Keep the position of every video for Continue watching.</td></tr>
					<tr><td>Stream cache</td><td>RAM used by streaming, 64 MB to 4 GB. Default 512 MB; older pieces are evicted.</td></tr>
					<tr><td>Seeding</td><td>Upload completed downloads while Torre is open.</td></tr>
					<tr><td>Peers per torrent</td><td>Connection cap, 10 to 300; higher can be faster but uses more resources.</td></tr>
					<tr><td>Ask before removing</td><td>Confirm before a download and its files leave the app.</td></tr>
					<tr><td>Scrape at startup</td><td>Scrape once each time Torre opens.</td></tr>
					<tr><td>Repeat while open</td><td>Off, or every 30 minutes up to once a day. Shows when the next scrape is due.</td></tr>
					<tr><td>Pages per uploader</td><td>How much of each Pirate Bay uploader's archive to read.</td></tr>
					<tr><td>Appearance</td><td>System, dark or light. Applies immediately and is saved on click.</td></tr>
					<tr><td>Accent color</td><td>Hot pink (default), violet, blue, teal, green, amber, orange, red or graphite. Applies immediately.</td></tr>
					<tr><td>Subtitle size</td><td>Text size from 12 to 48, adjusted from the player's CC menu.</td></tr>
				</tbody>
			</table>
			<p>
				Appearance, the accent color and subtitle size apply immediately. Everything else applies
				when you press <strong>Save changes</strong>. <strong>Manage sources</strong> opens the Sources
				page; Settings no longer holds an inline uploader list. The Data card also has
				<strong>Open data folder</strong>, <strong>Reveal library</strong> and a
				<strong>Clear conversion cache</strong> action for the HLS files FFmpeg writes.
			</p>
		</section>

		<section class="doc-section" id="shortcuts">
			<h2>Keyboard shortcuts <a class="anchor" href="#shortcuts">#</a></h2>
			<div>
				{#each shortcuts as row}
					<div class="kbd-row"><span>{row.action}</span><kbd>{row.keys}</kbd></div>
				{/each}
			</div>
			<p class="small">
				On macOS, <strong>⌘</strong> replaces <strong>Ctrl</strong>. Space, C, M and the arrow keys only
				act while the player is open and no text field has focus. The player's own rewind and
				fast-forward buttons use the same 15-second step.
			</p>
		</section>

		<section class="doc-section" id="files">
			<h2>Files &amp; paths <a class="anchor" href="#files">#</a></h2>
			<table class="doc-table">
				<thead><tr><th>Path</th><th>Contents</th></tr></thead>
				<tbody>
					<tr><td>~/.config/Torre</td><td>Torre's data folder: the library, settings and conversion cache. Open it from Settings.</td></tr>
					<tr><td>~/.config/Torre/torre.db</td><td>The SQLite library, sources, downloads, watchlist, resume points and settings, with the FTS5 search index.</td></tr>
					<tr><td>~/.config/Torre/transcodes</td><td>Temporary HLS files from FFmpeg Remux and Transcode; clear from Settings. Not used by Direct playback.</td></tr>
					<tr><td>~/.local/torre.app</td><td>The install script's copy of the app and libSqlitecore.so.</td></tr>
					<tr><td>~/.local/bin/torre</td><td>The command the install script links.</td></tr>
					<tr><td>~/Downloads/Torre</td><td>Default folder for complete downloads. Streamed pieces stay in RAM.</td></tr>
					<tr><td>/opt/torre</td><td>The packaged .deb/.rpm location.</td></tr>
				</tbody>
			</table>
			<p>
				Back up <code class="inline-code">torre.db</code> to keep your library, sources, watchlist and
				resume points. The media folder can be moved independently. Imported subtitles are read from
				where you picked them; embedded tracks and streamed pieces are not written to disk.
			</p>
		</section>

		<section class="doc-section" id="troubleshooting">
			<h2>Troubleshooting <a class="anchor" href="#troubleshooting">#</a></h2>

			<h3>The player stays on “Buffering…”</h3>
			<p>
				The swarm is not sending enough of the first pieces yet. Check the player's peer count and
				speed. If seeders are low, pick another release. If it is a large 4K file, wait for the piece
				or try a 1080p release. The stream is sequential from the start; it is not a full download.
			</p>

			<h3>“This stream would not play”</h3>
			<ol>
				<li>Install FFmpeg: <code class="inline-code">sudo apt install ffmpeg</code>. Remux, Transcode and embedded subtitles need it.</li>
				<li>Try <strong>Auto</strong> or <strong>Direct</strong>, then <strong>Transcode</strong>. The default is <strong>Remux</strong>.</li>
				<li>Copy the stream URL and open it in VLC. VLC handles the containers and codecs GStreamer may not.</li>
			</ol>

			<h3>No video, but the window works</h3>
			<p>
				Install GTK 4.14 (<code class="inline-code">libgtk-4-1</code> on Debian and Ubuntu) and the
				GStreamer plugins: <code class="inline-code">gstreamer1.0-plugins-base</code>,
				<code class="inline-code">gstreamer1.0-plugins-good</code> and
				<code class="inline-code">gstreamer1.0-libav</code>. On a minimal distribution, the base
				plugins are not installed by default.
			</p>

			<h3>The window is white, or Torre will not start</h3>
			<p>
				On Linux, Torre starts on the CPU renderer unless <code class="inline-code">MYGO_GPU</code> is
				set, which avoids a Vulkan layout crash on some older Intel drivers. If you opted into the GPU
				renderer and see a white window, unset <code class="inline-code">MYGO_GPU</code> or set it to
				<code class="inline-code">0</code>. Set it to <code class="inline-code">1</code> only when the
				driver handles Vulkan correctly.
			</p>

			<h3>Metadata never arrives</h3>
			<p>
				Torre waits for peers to answer with the torrent's info. If every tracker is unreachable, the
				release cannot start. Try another release with more seeders, or check that outbound TCP/UDP is
				not blocked. Trackers and DHT are both enabled.
			</p>

			<h3>Search finds nothing</h3>
			<p>
				Search uses whole-word prefixes joined with AND, so fewer words usually helps; punctuation
				such as dots and dashes is ignored. Clear any active kind, quality, source or New filter. An
				older library builds its full-text index once on the first launch after the upgrade, which can
				take a moment on a large library.
			</p>

			<h3>Subtitles are missing</h3>
			<p>
				Open the CC menu to see what Torre found. Subtitle files in the torrent appear automatically;
				embedded tracks need FFmpeg, and a listing can take a moment on a torrent that just started.
				You can always import an <code class="inline-code">.srt</code>, <code class="inline-code">.vtt</code>,
				<code class="inline-code">.ass</code>, <code class="inline-code">.ssa</code> or text
				<code class="inline-code">.sub</code> file from the same menu. PGS and VobSub tracks are bitmap
				images, not text, and cannot be shown in the player.
			</p>

			<h3>Discover returns no results</h3>
			<p>
				Discover asks The Pirate Bay directly, so it is limited by that site's availability and rate
				limiting. Try fewer words, another category, or a later search. Discover does not use your
				sources; if the site is blocked, use <strong>Stream</strong> with a magnet link instead.
			</p>

			<h3>The scrape stops or shows errors</h3>
			<p>
				The uploader site may be rate-limiting or briefly down. Torre retries a page, stops a source
				after two failures, and keeps every page it already saved. Press <strong>Scrape now</strong>
				again later; disable the failing source in <strong>Sources</strong> if it stays unavailable. A
				scheduled scrape runs only while Torre is open.
			</p>

			<h3>“torre: command not found” after the install script</h3>
			<p>
				Add <code class="inline-code">~/.local/bin</code> to your PATH, or run
				<code class="inline-code">~/.local/torre.app/torre</code> directly. The desktop entry works
				without PATH.
			</p>
		</section>

		<section class="doc-section" id="architecture">
			<h2>Architecture <a class="anchor" href="#architecture">#</a></h2>
			<p>
				Torre is one native Go program. Each layer can be understood on its own, and nothing leaves
				the machine except the pages it scrapes, the Discover searches you run and the swarm.
			</p>
			<table class="doc-table">
				<thead><tr><th>Layer</th><th>Implementation</th></tr></thead>
				<tbody>
					{#each architecture as row}
						<tr><td>{row.label}</td><td>{row.value}</td></tr>
					{/each}
				</tbody>
			</table>
			<p>
				The local HTTP server binds to <code class="inline-code">127.0.0.1</code> on a random port and
				lives only for the app's lifetime. The player asks for byte ranges so it can seek; the torrent
				reader prioritizes the requested region. FFmpeg, when present, reads the same range URL, writes
				HLS segments into the cache, and the player opens the event playlist. Subtitle parsers turn
				sidecar, imported and extracted text tracks into timed cues that the player draws over the
				video. SQLite stores the library and its FTS5 index; no server or account is involved.
			</p>
			<div class="center-row" style="margin-top: 6px">
				<a class="btn btn-ghost btn-small" href={site.repo} target="_blank" rel="noreferrer">
					<Icon name="github" size={14} /> Source on GitHub
				</a>
				<a class="btn btn-ghost btn-small" href="/install/">
					<Icon name="download" size={14} /> Install Torre
				</a>
			</div>
		</section>
	</div>
</div>
