<script lang="ts">
	import { page } from '$app/state';
	import Icon from './Icon.svelte';
	import { site } from './site';

	function active(href: string) {
		const path = page.url.pathname;
		if (href === '/') return path === '/';
		return path === href || path === href.replace(/\/$/, '') || path.startsWith(href);
	}
</script>

<aside class="sidebar" aria-label="Site navigation">
	<a class="sidebar-logo" href="/" aria-label="Torre home">
		<Icon name="play" size={24} />
	</a>

	<nav class="sidebar-tabs" aria-label="Main navigation">
		<a class="sidebar-tab" class:active={active('/')} href="/" aria-current={active('/') ? 'page' : undefined}>
			<Icon name="film" size={18} />
			<span>home</span>
		</a>
		<a
			class="sidebar-tab"
			class:active={active('/install/')}
			href="/install/"
			aria-current={active('/install/') ? 'page' : undefined}
		>
			<Icon name="download" size={18} />
			<span>install</span>
		</a>
		<a
			class="sidebar-tab"
			class:active={active('/docs/')}
			href="/docs/"
			aria-current={active('/docs/') ? 'page' : undefined}
		>
			<Icon name="book" size={18} />
			<span>docs</span>
		</a>
		<a class="sidebar-tab" href={site.repo} target="_blank" rel="noreferrer">
			<Icon name="github" size={18} />
			<span>github</span>
		</a>
	</nav>

	<div class="sidebar-bottom">
		<a class="sidebar-tab" href={site.releases} target="_blank" rel="noreferrer">
			<Icon name="sparkles" size={18} />
			<span>releases</span>
		</a>
		<a class="sidebar-tab" href={`${site.repo}/issues`} target="_blank" rel="noreferrer">
			<Icon name="alert" size={18} />
			<span>issues</span>
		</a>
	</div>
</aside>
