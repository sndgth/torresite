<script lang="ts">
	import { site } from './site';
</script>

<footer class="site-footer">
	<div>
		torre v{site.version} · {site.license} licensed · built with
		<a href="https://mygo.run" target="_blank" rel="noreferrer">mygo</a>
		<span class="sep">·</span>
		<a href={site.repo} target="_blank" rel="noreferrer">source</a>
		<span class="sep">·</span>
		<a href={site.releases} target="_blank" rel="noreferrer">releases</a>
	</div>
	<div>
		torre does not host, seed or index content itself; use it only for media you have the right to
		access where you live.
	</div>
</footer>
