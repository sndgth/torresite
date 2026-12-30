<script lang="ts">
	import Icon from '#lib/Icon.svelte';
	import { docTeasers, faqs, features, releaseAsset, site, steps } from '#lib/site';

	let platform = $state('linux');
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const platforms = [
		{
			id: 'linux',
			label: 'linux',
			icon: 'linux',
			command: `curl -fsSL ${site.url}/install.sh | sh`,
			href: '/install/'
		},
		{
			id: 'macos',
			label: 'macos',
			icon: 'monitor',
			command: releaseAsset(`torre-${site.version}.dmg`),
			href: releaseAsset(`torre-${site.version}.dmg`)
		},
		{
			id: 'windows',
			label: 'windows',
			icon: 'monitor',
			command: releaseAsset(`torre-setup-${site.version}-amd64.exe`),
			href: releaseAsset(`torre-setup-${site.version}-amd64.exe`)
		}
	];

	let current = $derived(platforms.find((item) => item.id === platform) ?? platforms[0]);

	async function copy() {
		try {
			if (navigator.clipboard?.writeText) {
				await navigator.clipboard.writeText(current.command);
			} else {
				const area = document.createElement('textarea');
				area.value = current.command;
				area.setAttribute('readonly', '');
				area.style.position = 'fixed';
				area.style.opacity = '0';
				document.body.appendChild(area);
				area.select();
				document.execCommand('copy');
				area.remove();
			}
			copied = true;
			if (timer) clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 1600);
		} catch {
			copied = false;
		}
	}
</script>

<svelte:head>
	<title>{site.name} — {site.tagline}</title>
	<meta name="description" content={site.description} />
</svelte:head>

<section class="cobalt-stage">
	<a class="stage-corner-link" href="/install/">
		<Icon name="plus" size={15} />
		linux · macos · windows
	</a>

	<div class="stage-center">
		<div class="stage-art">
			<svg viewBox="0 0 240 220" role="img" aria-label="Torre mascot">
				<g fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
					<path d="M60 82 40 30 86 50" />
					<path d="M180 82 200 30 154 50" />
					<path d="M48 122c0-40 28-76 72-76s72 36 72 76c0 40-26 78-72 78s-72-38-72-78Z" fill="var(--primary)" />
					<path d="m82 112 14 12 14-12" />
					<path d="m130 112 14 12 14-12" />
					<path d="M110 148q10 8 20 0" />
					<path d="m48 126-24-5M50 140l-24 5M192 126l24-5M190 140l24 5" />
					<path d="M86 196c-8 4-14 8-16 12h100c-2-4-8-8-16-12" fill="var(--primary)" />
				</g>
				<g fill="currentColor">
					<polygon points="112,58 112,82 134,70" />
				</g>
			</svg>
		</div>

		<div class="stage-bar">
			<div class="stage-input">
				<Icon name={current.icon} size={17} />
				<code>{current.command}</code>
			</div>
			{#if platform === 'linux'}
				<button class="stage-copy" type="button" onclick={copy}>
					<Icon name={copied ? 'check' : 'copy'} size={15} />
					{copied ? 'copied' : 'copy'}
				</button>
			{:else}
				<a class="stage-copy" href={current.href}>
					<Icon name="download" size={15} />
					download
				</a>
			{/if}
		</div>

		<div class="stage-controls">
			<div class="segmented" role="tablist" aria-label="Platform">
				{#each platforms as item}
					<button
						type="button"
						role="tab"
						aria-selected={platform === item.id}
						class:active={platform === item.id}
						onclick={() => {
							platform = item.id;
							copied = false;
						}}
					>
						<Icon name={item.icon} size={14} />
						{item.label}
					</button>
				{/each}
			</div>
			<a class="button elevated" href="/install/">
				<Icon name="download" size={14} />
				all downloads
			</a>
		</div>
	</div>

	<p class="stage-foot">
		torre v{site.version} · local-first · no account · no telemetry · {site.license}
	</p>
</section>

<section class="page-section" id="features">
	<div class="section-head">
		<span class="eyebrow">features</span>
		<h2>Everything between a magnet and the play button.</h2>
		<p>
			A scraper, a metadata parser, a SQLite library, a torrent client, a downloader and a native
			video player — in one native window.
		</p>
	</div>
	<div class="features-grid">
		{#each features as feature}
			<article class="feature-card">
				<span class="feature-icon"><Icon name={feature.icon} size={18} /></span>
				<h3>{feature.title}</h3>
				<p>{feature.body}</p>
				<span class="tag">{feature.tag}</span>
			</article>
		{/each}
	</div>
</section>

<section class="page-section" id="preview">
	<div class="section-head center">
		<span class="eyebrow">the app</span>
		<h2>One native window.</h2>
		<p>No webview, no browser, no account. Scrape, search, stream and download from one place.</p>
	</div>
	<div class="shot-frame">
		<img
			src="/screenshot.png"
			alt="Torre's dashboard showing a release list, search and the detail panel"
			width="1380"
			height="880"
			loading="lazy"
		/>
	</div>
	<div class="shot-caption">
		<span>torre {site.version} · linux · macos · windows</span>
		<a class="inline-link" href="/install/">download →</a>
	</div>
</section>

<section class="page-section" id="how-it-works">
	<div class="section-head">
		<span class="eyebrow">how it works</span>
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
</section>

<section class="page-section">
	<div class="section-head">
		<span class="eyebrow">documentation</span>
		<h2>Short docs. Straight answers.</h2>
		<p>Install it, understand the playback modes, and fix the one thing that isn't working.</p>
	</div>
	<div class="doc-teaser-grid">
		{#each docTeasers as doc}
			<a
				class="doc-teaser"
				href={doc.title === 'Install & first run'
					? '/docs/#install'
					: doc.title === 'Playback modes'
						? '/docs/#streaming'
						: '/docs/#troubleshooting'}
			>
				<span class="icon"><Icon name={doc.icon} size={16} /></span>
				<span>
					<b>{doc.title}</b>
					<span>{doc.body}</span>
				</span>
			</a>
		{/each}
	</div>
	<div class="center-row" style="margin-top: 18px">
		<a class="btn btn-ghost btn-small" href="/docs/">
			all documentation <Icon name="chevronRight" size={13} />
		</a>
	</div>
</section>

<section class="page-section">
	<div class="cta-band">
		<div>
			<span class="eyebrow">get started</span>
			<h2>Your next watch is one magnet away.</h2>
			<p>
				Install Torre for your user, let the first scrape run, and press Play. It streams from a
				bounded RAM window and only writes to disk when you press Download.
			</p>
		</div>
		<div class="cta-actions">
			<a class="btn btn-primary" href="/install/">
				<Icon name="download" size={15} /> download torre
			</a>
			<a class="btn btn-ghost" href="/docs/">read docs</a>
		</div>
	</div>
</section>

<section class="page-section" id="faq">
	<div class="section-head">
		<span class="eyebrow">faq</span>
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
</section>
