<script lang="ts">
	import { onMount } from 'svelte';
	import CodeBlock from '#lib/CodeBlock.svelte';
	import Icon from '#lib/Icon.svelte';
	import { architecture, docsNav, shortcuts, site } from '#lib/site';

	const script = `curl -fsSL https://torre.app/install.sh | sh`;
	const deb = `sudo apt install ./torre_0.1.0_amd64.deb
torre`;
	const rpm = `sudo dnf install ./torre-0.1.0-1.x86_64.rpm
torre`;
	const tar = `tar xzf torre-0.1.0-linux-amd64.tar.gz
./torre/torre`;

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
			play. Short, specific, and written for Linux.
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
				Torre is a native torrent cinema for Linux. It reads the uploader pages you follow, keeps
				the releases in a local SQLite library, and plays them with a built-in BitTorrent client and
				the system's video player. It is one Go program drawn with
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
				<li><strong>Dashboard</strong> — the scraped library, with filters, sorting, search and a release detail panel.</li>
				<li><strong>Downloads</strong> — every active and completed torrent, with peers, files and pieces.</li>
				<li><strong>Player</strong> — the native video page, with resume, full screen and file switching.</li>
				<li><strong>Watchlist</strong> — releases saved for later.</li>
				<li><strong>Settings</strong> — media folder, uploaders, playback, seeding, connections and appearance.</li>
			</ul>
		</section>

		<section class="doc-section" id="requirements">
			<h2>Requirements <a class="anchor" href="#requirements">#</a></h2>
			<p>Torre runs on Linux x86_64. The release is a self-contained Go binary; the media stack comes from the system.</p>
			<table class="doc-table">
				<thead><tr><th>Needed</th><th>Why</th></tr></thead>
				<tbody>
					<tr><td>GTK 3</td><td>The native window, menus and file dialogs.</td></tr>
					<tr><td>GStreamer base + good</td><td>Plays video and audio in the native window.</td></tr>
					<tr><td>GStreamer libav</td><td>Decodes H.264 and other common codecs on many distributions.</td></tr>
					<tr><td>FFmpeg <span class="faint">(optional)</span></td><td>Remuxes MKV/AVI to HLS and converts HEVC/AV1 when the player cannot decode it.</td></tr>
				</tbody>
			</table>
			<p>On Debian and Ubuntu the package pulls the media dependencies. If you run the tarball or the install script, install them yourself:</p>
			<CodeBlock
				code={`sudo apt install libgtk-3-0 gstreamer1.0-plugins-base \\
  gstreamer1.0-plugins-good gstreamer1.0-libav ffmpeg`}
				label="Debian / Ubuntu"
			/>
			<div class="callout warn">
				<Icon name="alert" size={16} />
				<span>
					The current release is built for <strong>linux/amd64</strong>. An arm64 build can be produced
					from source with <code class="inline-code">go tool mygo build -platform linux/arm64</code>.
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
			<p>Or run the tarball in place:</p>
			<CodeBlock code={tar} label="tarball" />
			<p>
				The full install page has every option, including Arch Linux and
				<a href="/install/">manual uninstall instructions</a>.
			</p>
		</section>

		<section class="doc-section" id="first-run">
			<h2>First run <a class="anchor" href="#first-run">#</a></h2>
			<p>
				Start Torre with <code class="inline-code">torre</code> from a terminal or from your
				applications menu. On first launch it opens an empty dashboard and starts scraping the four
				built-in uploaders immediately.
			</p>
			<ul>
				<li>The sidebar shows which uploader and which page is being read.</li>
				<li>Five pages per uploader are read by default: about 600 releases on a complete first scrape.</li>
				<li>Each page is stored as it arrives; the list refreshes while the scrape runs.</li>
				<li>Torre scrapes again every 20 minutes while it is open, and at launch when the library is older.</li>
			</ul>
			<p>
				Press <kbd class="inline-code">⌘/Ctrl R</kbd> or the <strong>Scrape now</strong> button at any
				time. <strong>Stop</strong> cancels the current run and keeps everything saved so far.
			</p>
			<p>
				The dashboard opens sorted by <strong>upload time</strong>, newest first. Scraping walks each
				uploader's pages in the same order. Switch to <strong>Recently scraped</strong> from the top
				bar if you want the order in which Torre indexed things.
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
			<h2>Scraping <a class="anchor" href="#scraping">#</a></h2>
			<p>
				Torre reads the newest-first uploader pages at
				<code class="inline-code">piratebay.party/user/&lt;name&gt;/&lt;page&gt;</code>. The four
				sources that ship with the app are:
			</p>
			<ul>
				<li><a href="https://piratebay.party/user/jajaja/" target="_blank" rel="noreferrer">jajaja</a> — episodes and seasons, often HEVC.</li>
				<li><a href="https://piratebay.party/user/Donk0013/" target="_blank" rel="noreferrer">Donk0013</a> — films, including 4K and HDR.</li>
				<li><a href="https://piratebay.party/user/Cybotage/" target="_blank" rel="noreferrer">Cybotage</a> — films and series.</li>
				<li><a href="https://piratebay.party/user/.BONE./" target="_blank" rel="noreferrer">.BONE.</a> — 1080p films.</li>
			</ul>
			<p>
				Add another uploader in <strong>Settings → Scraping</strong>. Enter their Pirate Bay username,
				press <strong>Add uploader</strong>, and enable it. Each source can be enabled or disabled on
				its own.
			</p>
			<h3>Pages per uploader</h3>
			<p>
				The default is 5. Each page holds up to 30 releases, so 4 uploaders × 5 pages is about 600
				releases. A larger number reads more of the archive but takes longer and sends more requests.
				Torre waits between requests and stops a source after two failed pages instead of hammering
				the site.
			</p>
			<h3>What is stored</h3>
			<p>
				Each release keeps its name, magnet, info hash, TPB id and URL, category, uploader, upload
				date, size, seeders, leechers, first seen, last seen and last scraped time. The parsed
				metadata is stored beside it, so filtering and search do not need to re-read the site.
			</p>
		</section>

		<section class="doc-section" id="streaming">
			<h2>Streaming & playback <a class="anchor" href="#streaming">#</a></h2>
			<p>
				Press <strong>Play</strong> on a release. Torre adds the magnet to the client, waits for the
				torrent metadata, picks the largest video file (or the file you played last), and serves that
				file from a loopback HTTP server with byte ranges. The player opens as soon as the first
				pieces are available.
			</p>
			<p>
				Streaming does <strong>not</strong> write the playing file to disk. A bounded window of pieces
				(512 MB by default) is kept in RAM. Pieces behind the playhead are evicted; if you seek back
				into one, it is downloaded again. Only <strong>Download</strong> writes media to the media
				folder.
			</p>
			<p>
				Nothing is copied to a remote service. The only network traffic is the BitTorrent swarm and
				the original uploader page.
			</p>

			<h3>Playback modes</h3>
			<table class="doc-table">
				<thead><tr><th>Mode</th><th>What it does</th></tr></thead>
				<tbody>
					<tr><td>Auto</td><td>On Linux, plays the original file with GStreamer. Elsewhere: direct for MP4/MOV H.264, remux for other containers, transcode for HEVC/AV1.</td></tr>
					<tr><td>Direct</td><td>Serves the original file. Best for VLC and players that understand the container and codec.</td></tr>
					<tr><td>Remux</td><td>Copies the picture into HLS and re-encodes only the audio to AAC. Fast, no quality loss for video.</td></tr>
					<tr><td>Transcode</td><td>Encodes H.264/AAC for any system player. Slower and CPU-heavy, but the most compatible.</td></tr>
				</tbody>
			</table>
			<p>
				Change the mode from the player's bottom bar or in Settings. The stream restarts with the new
				mode. If the in-app player cannot open a format, copy the stream URL from the player's top bar
				and paste it into VLC.
			</p>
			<h3>Playback speed</h3>
			<p>
				The speed button in the player bar cycles through <strong>1.0×</strong>,
				<strong>1.5×</strong> and <strong>2.0×</strong>. The speed is kept when you switch files or
				restart the stream.
			</p>
			<div class="callout">
				<Icon name="terminal" size={16} />
				<span>
					Copy the stream URL is the easiest fallback for subtitles, exotic codecs and containers that
					the system player does not support.
				</span>
			</div>

			<h3>Resume and files</h3>
			<p>
				Torre remembers the position of every video. Open a release again and press
				<strong>Resume</strong>; the player seeks there after the stream is ready. Multi-file torrents
				have a file selector in the player, and the selected file's progress is shown while it streams.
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
				<li><strong>Remove</strong> stops the torrent and optionally deletes its files from disk.</li>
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
			<h2>Library & metadata <a class="anchor" href="#library">#</a></h2>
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
			<p>
				The dashboard filters on kind, quality and watchlist; the top bar searches titles, groups,
				uploaders and codecs. Sort by recently scraped, recently uploaded, most seeders, largest or
				title. The detail panel shows the full metadata, the magnet, seeders, dates, file list and a
				resume control.
			</p>
			<p>
				The list is virtualized: it builds only the rows in view, so a library of tens of thousands
				of releases still scrolls smoothly.
			</p>
		</section>

		<section class="doc-section" id="settings">
			<h2>Settings <a class="anchor" href="#settings">#</a></h2>
			<table class="doc-table">
				<thead><tr><th>Setting</th><th>What it changes</th></tr></thead>
				<tbody>
					<tr><td>Media folder</td><td>Where downloads write files. Streaming works in RAM and does not write the playing file.</td></tr>
					<tr><td>Playback mode</td><td>Auto, Direct, Remux or Transcode default for the player.</td></tr>
					<tr><td>FFmpeg path</td><td>Optional path to an FFmpeg binary; empty finds it on PATH.</td></tr>
					<tr><td>Resume</td><td>Keep the position of every video for Continue watching.</td></tr>
					<tr><td>Stream cache</td><td>RAM used by streaming, 64 MB to 4 GB. Default 512 MB; older pieces are evicted.</td></tr>
					<tr><td>Playback speed</td><td>1.0×, 1.5× or 2.0× from the player bar.</td></tr>
					<tr><td>Seeding</td><td>Upload completed downloads while Torre is open.</td></tr>
					<tr><td>Peers per torrent</td><td>Connection cap; higher can be faster but uses more resources.</td></tr>
					<tr><td>Ask before removing</td><td>Confirm before a download and its files leave the app.</td></tr>
					<tr><td>Scrape automatically</td><td>Scrape at launch and every 20 minutes.</td></tr>
					<tr><td>Pages per uploader</td><td>How much of each uploader's archive to read.</td></tr>
					<tr><td>Appearance</td><td>Dark by default; light or follow the system.</td></tr>
				</tbody>
			</table>
			<p>
				Changes apply when you press <strong>Save changes</strong>. The app also has a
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
				On macOS, <strong>⌘</strong> replaces <strong>Ctrl</strong>. Space and the arrow keys only act
				while the player is open and no text field has focus.
			</p>
		</section>

		<section class="doc-section" id="files">
			<h2>Files & paths <a class="anchor" href="#files">#</a></h2>
			<table class="doc-table">
				<thead><tr><th>Path</th><th>Contents</th></tr></thead>
				<tbody>
					<tr><td>~/.local/torre.app</td><td>The install script's copy of the app and libSqlitecore.so.</td></tr>
					<tr><td>~/.local/bin/torre</td><td>The command the install script links.</td></tr>
					<tr><td>~/.config/Torre/torre.db</td><td>The SQLite library, downloads, watchlist, resume points and settings.</td></tr>
					<tr><td>~/.config/Torre/transcodes</td><td>Temporary HLS files from FFmpeg; clear from Settings. Not used by Linux Direct playback.</td></tr>
					<tr><td>~/Downloads/Torre</td><td>Default folder for complete downloads. Streamed pieces stay in RAM.</td></tr>
					<tr><td>/opt/torre</td><td>The packaged .deb/.rpm location.</td></tr>
				</tbody>
			</table>
			<p>
				Back up <code class="inline-code">torre.db</code> to keep your library, watchlist and resume
				points. The media folder can be moved independently.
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
				<li>Install FFmpeg: <code class="inline-code">sudo apt install ffmpeg</code>.</li>
				<li>Try <strong>Direct</strong>, then <strong>Remux</strong> or <strong>Transcode</strong>.</li>
				<li>Copy the stream URL and open it in VLC. VLC handles the containers and codecs GStreamer may not.</li>
			</ol>

			<h3>No video, but the window works</h3>
			<p>
				Install the GStreamer plugins:
				<code class="inline-code">gstreamer1.0-plugins-base</code>,
				<code class="inline-code">gstreamer1.0-plugins-good</code> and
				<code class="inline-code">gstreamer1.0-libav</code>. On a minimal distribution, the base
				plugins are not installed by default.
			</p>

			<h3>Metadata never arrives</h3>
			<p>
				Torre waits for peers to answer with the torrent's info. If every tracker is unreachable, the
				release cannot start. Try another release with more seeders, or check that outbound TCP/UDP is
				not blocked. Trackers and DHT are both enabled.
			</p>

			<h3>The scrape stops or shows errors</h3>
			<p>
				The uploader site may be rate-limiting or briefly down. Torre retries a page, stops a source
				after two failures, and keeps every page it already saved. Press <strong>Scrape now</strong>
				again later; disable the failing uploader in Settings if it stays unavailable.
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
				the machine except the scrape and the swarm.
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
				HLS segments into the cache, and the player opens the event playlist.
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
