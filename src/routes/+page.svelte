<script lang="ts">
	import CodeBlock from '#lib/CodeBlock.svelte';
	import Icon from '#lib/Icon.svelte';
	import {
		docTeasers,
		faqs,
		features,
		site,
		sources,
		steps
	} from '#lib/site';

	const install = `curl -fsSL ${site.url}/install.sh | sh`;
</script>

<svelte:head>
	<title>{site.name} — {site.tagline}</title>
	<meta
		name="description"
		content="Torre is a native torrent cinema for Linux, macOS and Windows. Scrape the uploaders you follow, discover torrents on The Pirate Bay, keep a real library, and stream while it downloads."
	/>
</svelte:head>

<section class="hero">
	<div class="container-wide hero-grid">
		<div class="hero-copy">
			<span class="eyebrow reveal">Native torrent cinema</span>
			<h1 class="reveal reveal-2">
				Torrents,<br /><span class="grad">ready to play.</span>
			</h1>
			<p class="hero-lede reveal reveal-3">
				Torre follows the uploaders you trust, turns their releases into a clean library, and streams
				them with a full BitTorrent client and a native video player. No browser. No account. No cloud.
			</p>

			<div class="hero-actions reveal reveal-3">
				<a class="btn btn-primary" href="/install/">
					<Icon name="download" size={16} />
					Download Torre
				</a>
				<a class="btn btn-ghost" href="/docs/">
					<Icon name="book" size={16} />
					Read the docs
				</a>
			</div>

			<div class="hero-meta reveal reveal-4">
				<span><Icon name="linux" size={13} /> Linux · macOS · Windows</span>
				<span class="sep"></span>
				<span>v{site.version}</span>
				<span class="sep"></span>
				<span>{site.license} licensed</span>
				<span class="sep"></span>
				<span>GTK 4.14 + GStreamer</span>
			</div>

			<div class="hero-install reveal reveal-4">
				<CodeBlock code={install} label="one-line install" source="user-local" compact />
			</div>

			<div class="hero-stats reveal reveal-4">
				<div class="hero-stat">
					<b>600 releases</b>
					<span>from a first five-page scrape</span>
				</div>
				<div class="hero-stat">
					<b>5 sources</b>
					<span>built in, more to add</span>
				</div>
				<div class="hero-stat">
					<b>0 accounts</b>
					<span>everything stays local</span>
				</div>
			</div>
		</div>

		<div class="hero-visual reveal reveal-2">
			<span class="float-chip one"><span class="pulse"></span><strong>4,239</strong> seeders</span>
			<span class="float-chip two"><strong>S02E03</strong> · 1080p · x265</span>
			<span class="float-chip three"><Icon name="zap" size={12} /> streaming while it downloads</span>
			<div class="app-frame">
				<div class="app-frame-bar">
					<i></i><i></i><i></i>
					<span>torre — dashboard</span>
				</div>
				<img
					src="/screenshot.png"
					alt="Torre's dashboard showing a release list, metadata and a detail panel"
					width="1380"
					height="880"
					fetchpriority="high"
				/>
			</div>
		</div>
	</div>
</section>

<div class="source-strip">
	<div class="container source-strip-inner">
		<span class="label">Scrapes your uploaders</span>
		{#each sources as source}
			<span class="source-pill"><span class="dot"></span>{source.name}</span>
		{/each}
		<span class="note">Pirate Bay uploaders + ext.to · newest first</span>
	</div>
</div>

<section class="section" id="features">
	<div class="container">
		<div class="section-head">
			<span class="eyebrow">Features</span>
			<h2>Everything between a magnet and the play button.</h2>
			<p>
				A scraper, a metadata parser, a SQLite library, a torrent client, a downloader and a video
				player — in one native window.
			</p>
		</div>

		<div class="features-grid">
			{#each features as feature}
				<article class="card feature">
					<span class="feature-icon"><Icon name={feature.icon} size={19} /></span>
					<h3>{feature.title}</h3>
					<p>{feature.body}</p>
					<span class="tag">{feature.tag}</span>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section" id="how-it-works">
	<div class="container">
		<div class="section-head center">
			<span class="eyebrow">How it works</span>
			<h2>From an uploader page to your screen.</h2>
			<p>No remote service in the middle. Every step happens on your computer.</p>
		</div>

		<div class="steps">
			{#each steps as step}
				<div class="step">
					<span class="step-num">{step.num}</span>
					<h3>{step.title}</h3>
					<p>{step.body}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="section">
	<div class="container showcase">
		<div class="showcase-copy">
			<span class="eyebrow">The library</span>
			<h2>A release name is a mess.<br /><span class="grad-pink">Torre turns it into a record.</span></h2>
			<p>
				<code class="inline-code">Resident.Evil.2026.2160p.iT.WEBRip.DDP5.1.Atmos.DV.HDR10P+.x265-NeoNoir</code>
				is not a title. Torre reads it into a film with a year, a source, a codec, an audio format and a
				release group — then keeps when it was first and last scraped.
			</p>
			<ul class="check-list">
				<li><Icon name="check" size={14} /> Movie or episode, with series title, season and episode</li>
				<li><Icon name="check" size={14} /> Quality, source, codec, audio, group and container</li>
				<li><Icon name="check" size={14} /> Seeders and leechers, refreshed with every scrape</li>
				<li><Icon name="check" size={14} /> Watchlist, resume point and first/last seen dates</li>
			</ul>
			<div class="center-row">
				<a class="btn btn-ghost btn-small" href="/docs/#library">
					<Icon name="arrow" size={14} /> How the library works
				</a>
			</div>
		</div>

		<div class="showcase-visual">
			<div class="mock-panel">
				<div class="mock-head">
					<span class="dot"></span>
					<span>release · 84944098</span>
				</div>
				<div class="mock-body">
					<div class="mock-title">
						<div class="mock-pills">
							<span class="pill violet">MOVIE</span>
							<span class="pill neutral">2160p</span>
							<span class="pill neutral">x265</span>
							<span class="pill pink">HDR10+</span>
						</div>
						<h3>Resident Evil</h3>
						<p class="small">2026 · 2160p · WEBRip</p>
					</div>

					<div class="swarm">
						<div class="swarm-top"><strong>Excellent swarm</strong><span>140 / 349</span></div>
						<div class="swarm-bar"><span></span></div>
						<div class="swarm-meta">
							<span>140 seeders</span><span>349 leechers</span><span>4.9 GB</span>
						</div>
					</div>

					<div class="meta-grid">
						<div class="meta-row"><span>Source</span><span>WEB-DL</span></div>
						<div class="meta-row"><span>Codec</span><span>x265</span></div>
						<div class="meta-row"><span>Audio</span><span>DDP 5.1</span></div>
						<div class="meta-row"><span>Group</span><span>NeoNoir</span></div>
						<div class="meta-row"><span>Uploaded</span><span>2 Nov, 03:29</span></div>
						<div class="meta-row"><span>Last scraped</span><span>just now</span></div>
					</div>

					<div class="mock-pills">
						<span class="pill green">ON DISK</span>
						<span class="pill neutral">MKV</span>
						<span class="pill neutral">10bit</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<section class="section">
	<div class="container showcase reverse">
		<div class="showcase-visual">
			<div class="dl-mock">
				<div class="dl-card">
					<div class="dl-top">
						<span class="dot" style="width:7px;height:7px;border-radius:50%;background:var(--green);box-shadow:0 0 9px var(--green)"></span>
						<span class="name">Resident Evil 2026 1080p WEB-DL HEVC x265 5.1 BONE</span>
						<span class="pill green">Downloading</span>
					</div>
					<div class="dl-progress"><span></span></div>
					<div class="dl-meta">
						<span><b>41%</b></span>
						<span>2.4 MB/s</span>
						<span>ETA 14m</span>
						<span>7 peers</span>
						<span>22 seeders</span>
					</div>
				</div>

				<div class="peer-table">
					<div class="peer-row head"><span>Peer</span><span>Client</span><span>Down</span><span>Have</span></div>
					<div class="peer-row"><span>185.125.190.58</span><span>qBittorrent 5</span><span class="g">900 KB/s</span><span>92%</span></div>
					<div class="peer-row"><span>47.152.241.64</span><span>µTorrent 3</span><span>2.4 MB/s</span><span class="g">100%</span></div>
					<div class="peer-row"><span>146.198.249.37</span><span>qBittorrent 4</span><span>300 KB/s</span><span>74%</span></div>
					<div class="peer-row"><span>183.88.5.38</span><span>Transmission 4</span><span>16 KB/s</span><span>88%</span></div>
				</div>
			</div>
		</div>

		<div class="showcase-copy">
			<span class="eyebrow">Downloads</span>
			<h2>Every peer. Every piece.<br /><span class="grad-pink">Every file.</span></h2>
			<p>
				Choosing Download takes you to a real downloader, not a progress bar. Watch the swarm answer,
				inspect each peer and each file, pause, resume, or open the folder when it is done.
			</p>
			<ul class="check-list">
				<li><Icon name="check" size={14} /> Live download and upload speed, ETA and swarm size</li>
				<li><Icon name="check" size={14} /> Connected seeders, peers, clients and per-peer progress</li>
				<li><Icon name="check" size={14} /> Piece count and per-file completion</li>
				<li><Icon name="check" size={14} /> Configurable destination, optional seeding, delete with files</li>
			</ul>
			<div class="center-row">
				<a class="btn btn-ghost btn-small" href="/docs/#downloads">
					<Icon name="arrow" size={14} /> Download manager docs
				</a>
			</div>
		</div>
	</div>
</section>

<section class="section">
	<div class="container">
		<div class="section-head center">
			<span class="eyebrow">Documentation</span>
			<h2>Short docs. Straight answers.</h2>
			<p>Install it, understand the playback modes, and fix the one thing that isn't working.</p>
		</div>

		<div class="doc-teaser-grid">
			{#each docTeasers as doc}
				<a class="doc-teaser" href={doc.title === 'Install & first run' ? '/docs/#install' : doc.title === 'Playback modes' ? '/docs/#streaming' : '/docs/#troubleshooting'}>
					<span class="icon"><Icon name={doc.icon} size={16} /></span>
					<span>
						<b>{doc.title}</b>
						<span>{doc.body}</span>
					</span>
				</a>
			{/each}
		</div>

		<div class="center-row" style="margin-top: 22px; justify-content: center">
			<a class="btn btn-ghost btn-small" href="/docs/">
				All documentation <Icon name="chevronRight" size={13} />
			</a>
		</div>
	</div>
</section>

<section class="section section-tight">
	<div class="container">
		<div class="cta-band">
			<div>
				<span class="eyebrow">Get started</span>
				<h2 style="margin-top: 10px">Your next watch is one magnet away.</h2>
				<p>
					Install Torre for your user, let the first scrape run, and press Play. It streams from a
					bounded RAM window and only writes to disk when you press Download.
				</p>
			</div>
			<div class="cta-actions">
				<a class="btn btn-primary" href="/install/">
					<Icon name="download" size={16} /> Download Torre
				</a>
				<a class="btn btn-ghost" href="/docs/">Read docs</a>
			</div>
		</div>
	</div>
</section>

<section class="section" id="faq">
	<div class="container">
		<div class="section-head">
			<span class="eyebrow">FAQ</span>
			<h2>Questions worth answering.</h2>
		</div>

		<div class="faq">
			{#each faqs as faq}
				<details>
					<summary>
						{faq.q}
						<span class="plus">+</span>
					</summary>
					<div class="answer">{faq.a}</div>
				</details>
			{/each}
		</div>
	</div>
</section>
