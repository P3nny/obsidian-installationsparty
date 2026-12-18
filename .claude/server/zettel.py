import sys, html
rows=[l.split() for l in open(sys.argv[1]) if l.strip()]
card='''<section class="z">
<div class="kopf"><span>LEBKUCHEN UND LLMs · {datum}</span><b>Platz {sub}</b></div>
<h1>Dein fertiger Platz im Browser</h1>
<table>
<tr><th>Adresse</th><td><code>https://{sub}.workshop.datenhandlung.de</code></td></tr>
<tr><th>Benutzername</th><td><code>{user}</code></td></tr>
<tr><th>Passwort</th><td><code class="pw">{pw}</code></td></tr>
</table>
<ol>
<li>Adresse im Browser öffnen (Chrome, Edge oder Firefox).</li>
<li>Benutzername und Passwort eingeben. Obsidian startet mit dem Workshop-Ordner.</li>
<li>Claude: links in der Werkzeugleiste auf das <b>Claudian</b>-Symbol. Es steht schon auf <b>Safe</b>.</li>
<li>Runde 2 und Playbook: den Prompt in Claudian schicken statt im Terminal.</li>
</ol>
<p class="klein">Nur du nutzt diesen Platz. Kopieren und Einfügen: über die Seitenleiste am Bildschirmrand (Zwischenablage). Der Platz wird nach dem Workshop gelöscht. Bitte den Zettel am Ende zurückgeben.</p>
</section>'''
out=['''<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>Zettel u1–u5</title><style>
@page{size:A4;margin:12mm}
body{font-family:system-ui,sans-serif;color:#111;margin:0}
.z{height:128mm;box-sizing:border-box;border:1px dashed #999;padding:8mm 10mm;margin-bottom:6mm;page-break-inside:avoid}
.z:nth-of-type(2n){page-break-after:always}
.kopf{display:flex;justify-content:space-between;font-size:10pt;color:#555}
.kopf b{color:#e6007e;font-size:16pt}
h1{font-size:17pt;margin:3mm 0 4mm}
table{border-collapse:collapse;font-size:13pt;margin-bottom:4mm}
th{text-align:left;padding:1.5mm 6mm 1.5mm 0;font-weight:600}
code{font-family:"DejaVu Sans Mono",Consolas,monospace;font-size:13pt}
.pw{font-size:15pt;letter-spacing:.06em;background:#f2f2f2;padding:1mm 2mm}
ol{font-size:12pt;padding-left:6mm;margin:0 0 3mm}li{margin:1mm 0}
.klein{font-size:9.5pt;color:#444}
</style></head><body>''']
for sub,user,pw in rows:
    out.append(card.format(datum=html.escape(sys.argv[3]),sub=html.escape(sub),user=html.escape(user),pw=html.escape(pw)))
out.append('</body></html>')
open(sys.argv[2],'w').write('\n'.join(out))
