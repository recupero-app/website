<section class="hero">
<p class="badge">Open source · Self-hosted · Early development</p>
<h1>Smart scheduling. <br><span class="accent">No cloud. No AI. No subscription.</span></h1>
<p class="lead">Recupero is a self-hosted, resource-efficient calendar assistant. It is being built to find time for your tasks in your own calendar, on your own hardware, with rules you can read.</p>
<p class="actions"><a class="site-button site-button-primary" href="https://recupero-app.github.io/docs/">Read the documentation</a> <a class="site-button site-button-ghost" href="https://github.com/recupero-app/recupero">View the source code</a></p>
<p class="slogan-strip"><span>No cloud required</span> <span>No telemetry</span> <span>No licence fees</span></p>
</section>

<p class="notice"><strong>Early stage:</strong> the worker runs, checks its configuration and reports its state, but it does <strong>not schedule anything yet</strong>. The only published version is the pre-release <code>0.1.0-rc.1</code>. Features that do not exist yet are marked <span class="planned">planned</span>.</p>

<section class="block">
<h2 id="features">Features</h2>
<p class="block-lead">Recupero is a single, self-contained worker. What it does today:</p>
<div class="cards">
<div class="card"><h3>Runs on your hardware</h3><p>A single static binary for Linux or a minimal container image, for 64-bit x86 and ARM down to small single-board computers. It opens no port apart from a health check.</p></div>
<div class="card"><h3>One configuration file</h3><p><code>instance.json</code> is described by a versioned JSON Schema. The worker picks up changes while running and keeps the last valid configuration if a new one is invalid.</p></div>
<div class="card"><h3>Clear status</h3><p>The worker reports in <code>status.json</code> which configuration it is running with and why a new one was rejected.</p></div>
<div class="card"><h3>Private by design</h3><p>No cloud and no telemetry. The worker only connects to the servers in your configuration. Secrets stay out of the configuration, which only names the files that hold them.</p></div>
<div class="card"><h3>Hardened container</h3><p>The image contains nothing but the binary, runs as an unprivileged user and works with a read-only file system and no Linux capabilities.</p></div>
<div class="card"><h3>Verifiable releases</h3><p>Releases are built in GitHub Actions with checksums, software bills of materials and signed build provenance attestations.</p></div>
<div class="card"><h3>Free and open source</h3><p>Licensed under the MIT Licence. No subscription and no licence fees.</p></div>
<div class="card"><h3>Scheduling with readable rules <span class="planned">planned</span></h3><p>Reading tasks, CalDAV to-dos first, finding free time and writing events to your calendar, with rules you can check instead of a model that cannot explain its decisions.</p></div>
<div class="card"><h3>Configuration UI <span class="planned">planned</span></h3><p>An optional user interface in a separate container that writes <code>instance.json</code>. Recupero will run without it.</p></div>
</div>
</section>

<section class="block">
<h2 id="how-it-works">How it works</h2>
<ol class="steps">
<li><h3>Run the worker</h3><p>Start the container image with Docker or Podman, or run the static binary.</p><pre><code>docker pull ghcr.io/recupero-app/recupero:0.1.0-rc.1</code></pre></li>
<li><h3>Describe your setup</h3><p>Write <code>instance.json</code> with your accounts, task sources and calendars. Passwords go into separate secret files.</p></li>
<li><h3>Check its state</h3><p>Read <code>status.json</code> or the log to see which configuration the worker runs with.</p></li>
<li><h3>Let it schedule <span class="planned">planned</span></h3><p>Recupero finds time for your tasks and reschedules them when plans change.</p></li>
</ol>
<p class="block-lead">Step by step: <a href="https://recupero-app.github.io/docs/?page=installation">Installation</a> and <a href="https://recupero-app.github.io/docs/?page=configuration">Configuration</a> in the documentation.</p>
</section>

<section class="block">
<h2 id="faq">FAQ</h2>
<div class="faq">
<details open><summary>Can I use Recupero today?</summary><p>You can install and configure it, but it does not schedule anything yet. Follow the <a href="https://github.com/recupero-app/recupero/releases">releases</a> to know when that changes.</p></details>
<details><summary>Why no AI?</summary><p>Recupero is designed around scheduling rules you can read and check. Its decisions should be explainable, and your calendar should not become training data.</p></details>
<details><summary>What do I need to run it?</summary><p>A Linux machine or a container host with a 64-bit x86 or ARM processor, or a 32-bit ARMv6 or ARMv7 board such as a Raspberry Pi. See <a href="https://recupero-app.github.io/docs/?page=installation">Installation</a>.</p></details>
<details><summary>Does Recupero send data anywhere?</summary><p>No. There is no telemetry, and the worker only connects to the servers in your configuration. See <a href="https://recupero-app.github.io/docs/?page=security">Security</a>.</p></details>
<details><summary>Which calendars does it work with?</summary><p>The configuration supports CalDAV servers. Reading tasks from CalDAV to-dos and writing events is <span class="planned">planned</span>.</p></details>
<details><summary>Which licence does Recupero use?</summary><p>The code is licensed under the MIT Licence. The documentation and this website are licensed under CC BY 4.0.</p></details>
</div>
</section>

<section class="cta">
<h2>Follow the project</h2>
<p>Recupero is developed in the open. Questions and ideas are welcome in Discussions, bugs in Issues.</p>
<p class="actions"><a class="site-button site-button-primary" href="https://github.com/recupero-app/recupero/discussions">Join the discussion</a> <a class="site-button site-button-ghost" href="https://github.com/recupero-app/recupero/releases">See the releases</a></p>
</section>
