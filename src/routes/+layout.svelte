<script lang="ts">
	import { onMount } from 'svelte';
	import '../app.css';
	import Nav from '#lib/Nav.svelte';
	import Footer from '#lib/Footer.svelte';
	import Icon from '#lib/Icon.svelte';
	import { site } from '#lib/site';
	import { page } from '$app/state';

	let { children } = $props();
	let theme = $state<'light' | 'dark'>('light');

	onMount(() => {
		theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
	});

	function toggleTheme() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('torre-theme', theme);
		} catch {}
	}
</script>

<svelte:head>
	<title>{site.name} — {site.tagline}</title>
	<meta name="description" content={site.description} />
	<meta property="og:title" content="Torre — Torrents, ready to play." />
	<meta property="og:description" content={site.description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={`${site.url}${page.url.pathname}`} />
	<meta property="og:image" content={`${site.url}/screenshot.png`} />
	<meta property="og:image:width" content="1380" />
	<meta property="og:image:height" content="880" />
	<meta property="og:image:alt" content="Torre's dashboard" />
	<meta name="twitter:title" content="Torre — Torrents, ready to play." />
	<meta name="twitter:description" content={site.description} />
	<meta name="twitter:card" content="summary_large_image" />
	<link rel="canonical" href={`${site.url}${page.url.pathname}`} />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>
<div class="site-shell">
	<Nav />
	<div class="site-main">
		<button
			class="theme-toggle"
			type="button"
			aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
			title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
			onclick={toggleTheme}
		>
			<Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
		</button>
		<main id="main">
			{@render children()}
		</main>
		<Footer />
	</div>
</div>
