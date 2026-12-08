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
		<a class="btn primary" href="/">Back to the homepage</a>
		<a class="btn ghost" href="/docs/">Read the docs</a>
	</div>
</section>

<style>
	.wrap {
		max-width: 720px;
		margin: 0 auto;
		padding: 160px 24px 140px;
		text-align: center;
	}

	.code {
		margin: 0 0 18px;
		font-family: var(--mono);
		font-size: clamp(56px, 12vw, 110px);
		font-weight: 700;
		line-height: 1;
		letter-spacing: -0.04em;
		background: linear-gradient(135deg, var(--pink-3), var(--pink-2));
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	h1 {
		margin: 0 0 14px;
		font-size: clamp(24px, 4vw, 34px);
		letter-spacing: -0.02em;
	}

	.lede {
		margin: 0 auto 34px;
		max-width: 52ch;
		color: var(--muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		justify-content: center;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 12px 22px;
		border-radius: 999px;
		font-weight: 600;
		font-size: 15px;
		text-decoration: none;
		border: 1px solid var(--line-strong);
		transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease;
	}

	.btn:hover {
		transform: translateY(-1px);
	}

	.primary {
		background: linear-gradient(135deg, var(--pink), var(--pink-2));
		border-color: transparent;
		color: #fff;
	}

	.ghost {
		background: var(--surface);
		color: var(--text);
	}

	.ghost:hover {
		background: var(--surface-2);
	}
</style>
