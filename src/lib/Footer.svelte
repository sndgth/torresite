<script lang="ts">
	import Icon from './Icon.svelte';
	import { site } from './site';
</script>

<footer class="footer">
	<div class="container">
		<div class="footer-inner">
			<div class="footer-brand">
				<a class="brand" href="/" aria-label="Torre home">
					<span class="brand-mark"><Icon name="play" size={16} /></span>
					<span>
						<span class="brand-name">TORRE</span>
						<span class="brand-sub">torrent cinema</span>
					</span>
				</a>
				<p>
					A native torrent cinema for Linux, macOS and Windows. Built in Go with MyGo, a full BitTorrent client and a local-first library. No account, no server, no telemetry.
				</p>
				<span class="tag-row">
					<span class="pill neutral">v{site.version}</span>
					<span class="pill neutral">MIT</span>
					<span class="pill neutral">Linux · macOS · Windows</span>
				</span>
			</div>

			<div class="footer-col">
				<b>Product</b>
				<a href="/#features">Features</a>
				<a href="/#how-it-works">How it works</a>
				<a href="/install/">Install</a>
				<a href="/#faq">FAQ</a>
			</div>

			<div class="footer-col">
				<b>Documentation</b>
				<a href="/docs/#overview">Overview</a>
				<a href="/docs/#install">Install</a>
				<a href="/docs/#streaming">Playback</a>
				<a href="/docs/#troubleshooting">Troubleshooting</a>
			</div>

			<div class="footer-col">
				<b>Project</b>
				<a href={site.repo} target="_blank" rel="noreferrer">GitHub</a>
				<a href={site.releases} target="_blank" rel="noreferrer">Releases</a>
				<a href={`${site.repo}/blob/main/LICENSE`} target="_blank" rel="noreferrer">License</a>
				<a href={`${site.repo}/issues`} target="_blank" rel="noreferrer">Issues</a>
			</div>
		</div>

		<div class="footer-bottom">
			<p class="legal">
				© {site.year} Torre contributors. Torre does not host, seed or index content itself. It reads
				public uploader pages and joins the BitTorrent swarm. Use it only for media you have the right
				to access where you live.
			</p>
			<span class="made">built with go + svelte</span>
		</div>
	</div>
</footer>
