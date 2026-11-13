<script lang="ts">
	import CodeBlock from '#lib/CodeBlock.svelte';
	import Icon from '#lib/Icon.svelte';
	import { installOptions, installSteps, site } from '#lib/site';
	import installScript from '../../../static/install.sh?raw';

	let active = $state('script');
	let selected = $derived(installOptions.find((option) => option.id === active) ?? installOptions[0]);

	const fullScript = installScript;
	const manual = `curl -fsSL https://torre.app/install.sh -o install.sh
less install.sh
sh install.sh`;
	const uninstall = `sh install.sh --uninstall`;
</script>

<svelte:head>
	<title>Install Torre on Linux — {site.name}</title>
	<meta
		name="description"
		content="Install Torre on Linux with a user-local script, Debian package, RPM, Arch PKGBUILD or tarball."
	/>
</svelte:head>

<section class="install-hero">
	<div class="container">
		<div class="crumbs" style="margin-bottom: 18px">
			<span class="eyebrow">Install · v{site.version} · Linux x86_64</span>
		</div>
		<h1>Install Torre.<br /><span class="grad">Keep your library.</span></h1>
		<p>
			One command, no root, no account. The install script puts the app in your home directory,
			creates a launcher, and leaves your media and SQLite library untouched when you upgrade.
		</p>
		<div class="hero-actions" style="margin-top: 22px">
			<a class="btn btn-primary" href="/install.sh" download="install.sh">
				<Icon name="download" size={16} /> Download install.sh
			</a>
			<a class="btn btn-ghost" href="/docs/#troubleshooting">
				<Icon name="alert" size={16} /> Installation help
			</a>
		</div>
		<div class="hero-meta" style="margin-top: 18px">
			<span><Icon name="shield" size={13} /> user-local</span>
			<span class="sep"></span>
			<span><Icon name="terminal" size={13} /> POSIX sh</span>
			<span class="sep"></span>
			<span><Icon name="package" size={13} /> tar.gz · deb · rpm · PKGBUILD</span>
		</div>
	</div>
</section>

<div class="container install-layout">
	<div class="install-main">
		<div class="install-step">
			<div class="step-label"><span>1</span> Choose a method</div>
			<h2>One line, or your package manager.</h2>
			<div class="tabs" role="tablist" aria-label="Install methods">
				{#each installOptions as option}
					<button
						class="tab"
						class:active={active === option.id}
						type="button"
						role="tab"
						aria-selected={active === option.id}
						onclick={() => (active = option.id)}
					>
						{option.label}
					</button>
				{/each}
			</div>
			<p>{selected.blurb}</p>
			<CodeBlock code={selected.code} label={selected.label} source={selected.id === 'script' ? 'torre.app/install.sh' : 'GitHub release'} />
			<p class="small faint">{selected.note}</p>
		</div>

		<div class="install-step">
			<div class="step-label"><span>2</span> The install script</div>
			<h2>Small, readable and reversible.</h2>
			<p>
				The script detects <code class="inline-code">x86_64</code> or <code class="inline-code">aarch64</code>,
				downloads the matching archive, checks that it is a safe tar, installs it in
				<code class="inline-code">~/.local/torre.app</code>, links
				<code class="inline-code">~/.local/bin/torre</code>, and writes a desktop entry.
			</p>
			<ul>
				<li>No sudo and no system directories are touched.</li>
				<li>Upgrading replaces the app directory but leaves <code class="inline-code">~/.config/Torre</code> and your media alone.</li>
				<li>Optional checksum with <code class="inline-code">--sha256 HASH</code>; get the hash from the release.</li>
				<li>Uninstall removes the app and launcher, never the library.</li>
			</ul>
			<CodeBlock code={manual} label="inspect before running" />
			<details class="script-details">
				<summary>
					<Icon name="code" size={14} /> Read the full install script
					<span class="legal faint" style="font-size: 10px; font-family: var(--mono)">{fullScript.trim().split('\n').length} lines</span>
					<Icon name="chevron" size={13} class="chev" />
				</summary>
				<div class="body">
					<pre><code>{fullScript}</code></pre>
				</div>
			</details>
		</div>

		<div class="install-step">
			<div class="step-label"><span>3</span> What happens next</div>
			<h2>From install to first play.</h2>
			<div class="steps">
				{#each installSteps as step, i}
					<div class="step">
						<span class="step-num">{String(i + 1).padStart(2, '0')}</span>
						<h3>{step.title}</h3>
						<p>{step.body}</p>
					</div>
				{/each}
			</div>
			<div class="callout" style="margin-top: 4px">
				<Icon name="info" size={16} />
				<span>
					The package and script install the runtime dependencies on Debian and Ubuntu. On other
					distributions, install GTK 3 and GStreamer base, good and libav; FFmpeg is optional.
				</span>
			</div>
		</div>

		<div class="install-step">
			<div class="step-label"><span>4</span> Uninstall</div>
			<h2>Leaves your media and library where they are.</h2>
			<p>
				Run the script with <code class="inline-code">--uninstall</code>. It removes
				<code class="inline-code">~/.local/torre.app</code>, the command link and the desktop entry.
				The SQLite library in <code class="inline-code">~/.config/Torre</code> and the media folder
				are not touched.
			</p>
			<CodeBlock code={uninstall} label="uninstall" />
			<p class="small faint">
				If you installed the .deb or .rpm, use
				<code class="inline-code">sudo apt remove torre</code> or
				<code class="inline-code">sudo dnf remove torre</code> instead.
			</p>
		</div>

		<div class="install-step">
			<div class="step-label"><span>5</span> Other platforms</div>
			<h2>Linux today. Windows and macOS from source.</h2>
			<p>
				Torre is built with Go and MyGo, and the source cross-compiles for Windows and macOS. The
				current release ships and tests Linux first. If you have Go 1.27+ and the project source:
			</p>
			<CodeBlock
				code={`go tool mygo build -platform linux/amd64
go tool mygo build -platform windows/amd64
go tool mygo build -platform darwin/universal`}
				label="build from source"
			/>
		</div>
	</div>

	<aside class="install-aside">
		<div class="aside-card">
			<h3><Icon name="shield" size={14} /> User-local by design</h3>
			<ul>
				<li>Installs in <code class="inline-code">~/.local</code></li>
				<li>No root, no system packages modified</li>
				<li>Desktop entry in your user data</li>
			</ul>
		</div>
		<div class="aside-card">
			<h3><Icon name="package" size={14} /> What you get</h3>
			<ul>
				<li><b>torre</b> — the native app</li>
				<li><b>libSqlitecore.so</b> — the SQLite module</li>
				<li><b>icon.png</b> — launcher icon</li>
				<li>Desktop entry and CLI symlink</li>
			</ul>
		</div>
		<div class="aside-card">
			<h3><Icon name="alert" size={14} /> Requirements</h3>
			<p>GTK 3 and GStreamer base/good/libav. FFmpeg for remux and transcode. All declared by the .deb and .rpm.</p>
		</div>
		<div class="aside-card">
			<h3><Icon name="terminal" size={14} /> Shortcuts after install</h3>
			<p><code class="inline-code">torre</code> from a terminal, or launch <b>Torre</b> from your applications menu.</p>
		</div>
	</aside>
</div>
