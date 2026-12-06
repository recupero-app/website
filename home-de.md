<section class="hero" lang="de">
<p class="badge">Open Source · Self-hosted · Frühe Entwicklung</p>
<h1 lang="en">Smart scheduling. <br><span class="accent">No cloud. No AI. No subscription.</span></h1>
<p class="lead">Recupero ist ein selbst gehosteter, ressourcenschonender Kalenderassistent. Er soll Zeit für deine Aufgaben finden: in deinem eigenen Kalender, auf deiner eigenen Hardware und nach Regeln, die du lesen kannst.</p>
<p class="actions"><a class="site-button site-button-primary" href="https://recupero-app.github.io/docs/" hreflang="en">Dokumentation lesen (englisch)</a> <a class="site-button site-button-ghost" href="https://github.com/recupero-app/recupero">Quellcode ansehen</a></p>
<p class="slogan-strip"><span>Keine Cloud nötig</span> <span>Keine Telemetrie</span> <span>Keine Lizenzgebühren</span></p>
</section>

<p class="notice" lang="de"><strong>Frühes Stadium:</strong> Der Worker läuft, prüft seine Konfiguration und meldet seinen Zustand, aber er <strong>plant noch nichts ein</strong>. Die einzige veröffentlichte Version ist die Vorabversion <code>0.1.0-rc.1</code>. Funktionen, die es noch nicht gibt, sind als <span class="planned">geplant</span> markiert. <a href="." hreflang="en" lang="en">English version</a></p>

<section class="block" lang="de">
<h2 id="features">Funktionen</h2>
<p class="block-lead">Recupero ist ein einzelner, eigenständiger Worker. Was er heute kann:</p>
<div class="cards">
<div class="card"><h3>Läuft auf deiner Hardware</h3><p>Ein einzelnes statisches Programm für Linux oder ein minimales Container-Image, für 64-Bit-x86 und ARM bis hinunter zu kleinen Einplatinencomputern. Außer für einen Health-Check öffnet es keinen Port.</p></div>
<div class="card"><h3>Eine Konfigurationsdatei</h3><p><code>instance.json</code> ist durch ein versioniertes JSON Schema beschrieben. Der Worker übernimmt Änderungen im laufenden Betrieb und behält die letzte gültige Konfiguration, wenn eine neue ungültig ist.</p></div>
<div class="card"><h3>Klarer Status</h3><p>In <code>status.json</code> meldet der Worker, mit welcher Konfiguration er läuft und warum eine neue abgelehnt wurde.</p></div>
<div class="card"><h3>Datenschutz von Grund auf</h3><p>Keine Cloud und keine Telemetrie. Der Worker verbindet sich nur mit den Servern aus deiner Konfiguration. Geheimnisse stehen nicht in der Konfiguration; sie nennt nur die Dateien, in denen sie liegen.</p></div>
<div class="card"><h3>Gehärteter Container</h3><p>Das Image enthält nur das Programm, läuft als Benutzer ohne Sonderrechte und funktioniert mit schreibgeschütztem Dateisystem und ohne Linux-Capabilities.</p></div>
<div class="card"><h3>Nachprüfbare Releases</h3><p>Releases werden in GitHub Actions gebaut, mit Prüfsummen, Software-Stücklisten (SBOM) und signierten Nachweisen über ihre Herkunft (Build Provenance Attestations).</p></div>
<div class="card"><h3>Frei und quelloffen</h3><p>Unter der MIT-Lizenz. Kein Abo und keine Lizenzgebühren.</p></div>
<div class="card"><h3>Planung nach lesbaren Regeln <span class="planned">geplant</span></h3><p>Aufgaben lesen, zuerst CalDAV-Aufgaben (To-dos), freie Zeit finden und Termine in deinen Kalender schreiben – nach Regeln, die du prüfen kannst, statt mit einem Modell, das seine Entscheidungen nicht erklären kann.</p></div>
<div class="card"><h3>Oberfläche zur Konfiguration <span class="planned">geplant</span></h3><p>Eine optionale Benutzeroberfläche in einem eigenen Container, die <code>instance.json</code> schreibt. Recupero läuft auch ohne sie.</p></div>
</div>
</section>

<section class="block" lang="de">
<h2 id="how-it-works">So funktioniert’s</h2>
<ol class="steps">
<li><h3>Worker starten</h3><p>Starte das Container-Image mit Docker oder Podman oder führe das statische Programm aus.</p><pre><code>docker pull ghcr.io/recupero-app/recupero:0.1.0-rc.1</code></pre></li>
<li><h3>Einrichtung beschreiben</h3><p>Schreibe <code>instance.json</code> mit deinen Konten, Aufgabenquellen und Kalendern. Passwörter kommen in eigene Secret-Dateien.</p></li>
<li><h3>Zustand prüfen</h3><p>Lies <code>status.json</code> oder das Log, um zu sehen, mit welcher Konfiguration der Worker läuft.</p></li>
<li><h3>Planen lassen <span class="planned">geplant</span></h3><p>Recupero findet Zeit für deine Aufgaben und plant sie um, wenn sich etwas ändert.</p></li>
</ol>
<p class="block-lead">Schritt für Schritt: <a href="https://recupero-app.github.io/docs/?page=installation" hreflang="en">Installation</a> und <a href="https://recupero-app.github.io/docs/?page=configuration" hreflang="en">Konfiguration</a> in der Dokumentation (englisch).</p>
</section>

<section class="block" lang="de">
<h2 id="faq">Häufige Fragen</h2>
<div class="faq">
<details open><summary>Kann ich Recupero heute schon nutzen?</summary><p>Du kannst es installieren und konfigurieren, aber es plant noch nichts ein. Verfolge die <a href="https://github.com/recupero-app/recupero/releases">Releases</a>, um zu erfahren, wann sich das ändert.</p></details>
<details><summary>Warum keine KI?</summary><p>Recupero ist um Planungsregeln herum entworfen, die du lesen und prüfen kannst. Seine Entscheidungen sollen erklärbar sein, und dein Kalender soll nicht zu Trainingsdaten werden.</p></details>
<details><summary>Was brauche ich, um es zu betreiben?</summary><p>Einen Linux-Rechner oder Container-Host mit 64-Bit-x86- oder ARM-Prozessor oder ein 32-Bit-Board mit ARMv6 oder ARMv7 wie einen Raspberry Pi. Siehe <a href="https://recupero-app.github.io/docs/?page=installation" hreflang="en">Installation</a> (englisch).</p></details>
<details><summary>Sendet Recupero Daten irgendwohin?</summary><p>Nein. Es gibt keine Telemetrie, und der Worker verbindet sich nur mit den Servern aus deiner Konfiguration. Siehe <a href="https://recupero-app.github.io/docs/?page=security" hreflang="en">Sicherheit</a> (englisch).</p></details>
<details><summary>Mit welchen Kalendern funktioniert es?</summary><p>Die Konfiguration unterstützt CalDAV-Server. Aufgaben aus CalDAV-To-dos lesen und Termine schreiben ist <span class="planned">geplant</span>.</p></details>
<details><summary>Unter welcher Lizenz steht Recupero?</summary><p>Der Code steht unter der MIT-Lizenz, die Dokumentation und diese Website unter CC BY 4.0.</p></details>
</div>
</section>

<section class="cta" lang="de">
<h2>Verfolge das Projekt</h2>
<p>Recupero wird offen entwickelt. Fragen und Ideen sind in den Discussions willkommen, Fehler in den Issues.</p>
<p class="actions"><a class="site-button site-button-primary" href="https://github.com/recupero-app/recupero/discussions">Zur Diskussion</a> <a class="site-button site-button-ghost" href="https://github.com/recupero-app/recupero/releases">Releases ansehen</a></p>
</section>
