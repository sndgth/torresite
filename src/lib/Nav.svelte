<script lang="ts">
	import { page } from '$app/state';
	import Icon from './Icon.svelte';
	import { nav, site } from './site';

	let open = $state(false);
	let scrolled = $state(false);

	function active(href: string) {
		if (href.startsWith('/#')) return false;
		return page.url.pathname === href || page.url.pathname === href.replace(/\/$/, '');
	}

	function close() {
		open = false;
	}
</script>

<svelte:window onscroll={() => (scrolled = window.scrollY > 8)} />

<header class="nav-wrap" class:scrolled>
	<div class="container nav">
		<a class="brand" href="/" aria-label="Torre home" onclick={close}>
			<span class="brand-mark"><Icon name="play" size={16} /></span>
			<span>
				<span class="brand-name">TORRE</span>
				<span class="brand-sub">torrent cinema</span>
			</span>
		</a>

		<nav class="nav-links" aria-label="Main navigation">
			{#each nav as item}
				<a class="nav-link" class:active={active(item.href)} href={item.href}>{item.label}</a>
			{/each}
			<a class="nav-link" href={site.repo} target="_blank" rel="noreferrer">GitHub</a>
		</nav>

		<div class="nav-actions">
			<span class="nav-version"><span class="dot"></span>v{site.version}</span>
			<a class="btn btn-primary btn-small" href="/install/">
				<Icon name="download" size={14} />
				Get Linux build
			</a>
			<button
				class="menu-btn"
				type="button"
				aria-label={open ? 'Close menu' : 'Open menu'}
				aria-expanded={open}
				onclick={() => (open = !open)}
			>
				{#if open}
					<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
				{:else}
					<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
				{/if}
			</button>
		</div>
	</div>

	<div class="container mobile-menu" class:open>
		{#each nav as item}
			<a href={item.href} onclick={close}>{item.label}</a>
		{/each}
		<a href={site.repo} target="_blank" rel="noreferrer" onclick={close}>GitHub</a>
		<a class="btn btn-primary" href="/install/" onclick={close}>
			<Icon name="download" size={15} />
			Get Linux build
		</a>
	</div>
</header>
