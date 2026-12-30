<script lang="ts">
	import '../app.css';
	import Nav from '#lib/Nav.svelte';
	import Footer from '#lib/Footer.svelte';
	import { site } from '#lib/site';
	import { page } from '$app/state';

	let { children } = $props();
</script>

<svelte:head>
	<title>{site.name} — {site.tagline}</title>
	<meta
		name="description"
		content="Torre is a native torrent cinema for Linux, macOS and Windows. Scrape the uploaders you follow, keep a real SQLite library, and stream without filling the disk."
	/>
	<meta property="og:title" content="Torre — Torrents, ready to play." />
	<meta
		property="og:description"
		content="A native torrent cinema for Linux, macOS and Windows: scraping, instant search, a built-in BitTorrent client and a native player."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content={`${site.url}${page.url.pathname}`} />
	<meta property="og:image" content={`${site.url}/screenshot.png`} />
	<meta property="og:image:width" content="1380" />
	<meta property="og:image:height" content="880" />
	<meta property="og:image:alt" content="Torre's dashboard" />
	<meta name="twitter:title" content="Torre — Torrents, ready to play." />
	<meta name="twitter:description" content="A native torrent cinema for Linux, macOS and Windows: scraping, instant search, a built-in BitTorrent client and a native player." />
	<link rel="canonical" href={`${site.url}${page.url.pathname}`} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>
<Nav />
<main id="main">
	{@render children()}
</main>
<Footer />
