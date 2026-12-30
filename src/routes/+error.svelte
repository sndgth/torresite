<script lang="ts">
	import { page } from '$app/state';

	let { status = 500, message = 'Something went wrong.' } = $props();
	const notFound = $derived(status === 404);
</script>

<svelte:head>
	<title>{status} — Torre</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="wrap">
	<p class="code">{status}</p>
	<h1>{notFound ? 'This page is not in the library.' : 'Something went sideways.'}</h1>
	<p class="lede">
		{notFound
			? `Nothing lives at ${page.url.pathname}. The link may be old, or the page may have moved.`
			: message}
	</p>
	<div class="actions">
		<a class="btn btn-primary" href="/">Back to the homepage</a>
		<a class="btn btn-ghost" href="/docs/">Read the docs</a>
	</div>
</section>

<style>
	.wrap {
		max-width: 720px;
		margin: 0 auto;
		padding: 120px 24px;
		text-align: center;
	}
	.code {
		margin: 0 0 16px;
		color: var(--secondary);
		font-size: clamp(48px, 11vw, 88px);
		font-weight: 500;
		line-height: 1;
		letter-spacing: -0.04em;
	}
	h1 {
		margin: 0 0 12px;
		font-size: clamp(22px, 3.5vw, 30px);
	}
	.lede {
		max-width: 52ch;
		margin: 0 auto 26px;
		color: var(--gray);
		font-size: 13px;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 9px;
	}
</style>
