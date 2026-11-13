<script lang="ts">
	import Icon from './Icon.svelte';

	let {
		code,
		label = 'shell',
		source = '',
		compact = false
	}: { code: string; label?: string; source?: string; compact?: boolean } = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		try {
			if (navigator.clipboard?.writeText) {
				await navigator.clipboard.writeText(code);
			} else {
				const area = document.createElement('textarea');
				area.value = code;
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

<div class="codeblock" class:compact>
	<div class="codeblock-bar">
		<span class="label">{label}</span>
		{#if source}<span class="source">{source}</span>{/if}
		<button class="copy-btn" class:copied onclick={copy} type="button" aria-label="Copy code">
			<Icon name={copied ? 'check' : 'copy'} size={11} />
			{copied ? 'copied' : 'copy'}
		</button>
	</div>
	<pre><code>{code}</code></pre>
</div>
