#!/usr/bin/env python3
# SPDX-License-Identifier: Apache-2.0
"""Baut aus docs/lehrerhandreichung.md die gestaltete PDF-Fassung (Markenhandbuch-Layout).

Aufruf (im Repo-Wurzelordner):  python3 docs/design/build-design-pdf.py
Voraussetzungen: pandoc, Node mit playwright (Chromium). Schriften kommen aus src/app/optoria/fonts.
Ausgabe: docs/lehrerhandreichung-design.pdf (und docs/design/lehrerhandreichung-design.html als Quelle).
"""
import base64, re, subprocess, pathlib, html, sys, os

ROOT = pathlib.Path(__file__).resolve().parents[2]
DOCS = ROOT / 'docs'
FONTS = ROOT / 'src/app/optoria/fonts'
OUT_HTML = DOCS / 'design/lehrerhandreichung-design.html'
OUT_PDF = DOCS / 'lehrerhandreichung-design.pdf'

def b64(p): return base64.b64encode(p.read_bytes()).decode()

# ---------- Markdown -> HTML-Fragment ----------
md = (DOCS / 'lehrerhandreichung.md').read_text(encoding='utf-8')
# Titel, Inhaltsverzeichnis und Fußnote werden vom Layout selbst erzeugt
body_md = md.split('\n---\n', 1)[1]            # ab Kapitel 1
body_md = re.sub(r'\n---\n\n\*Optoria ist eine eigenständige.*?\*\n', '\n', body_md, flags=re.S)  # Schlussfußnote entfällt, das Layout setzt eine eigene Rückseite
frag = subprocess.run(['pandoc', '-f', 'gfm', '-t', 'html5', '--wrap=none'], input=body_md,
                      capture_output=True, text=True, check=True).stdout

# Bildpfade: ../optoria/screenshots/x.png -> absolut
frag = frag.replace('src="../optoria/screenshots/', 'src="../../optoria/screenshots/')

# Bilder mit Alt-Text als Abbildung mit Bildunterschrift
frag = re.sub(r'<p><img src="([^"]+)" alt="([^"]*)" ?/?></p>',
              lambda m: f'<figure><img src="{m[1]}" alt=""><figcaption>{m[2]}</figcaption></figure>', frag)

# Stufen: Niveau-Spalte in Sterne (Grundlagen 1, Mittel 2, Vertiefung 3), nur in Tabellen mit Spalte "Niveau"
def stars(n): return '<span class="on">★</span>' * n + '<span class="off">★</span>' * (3 - n)
def fix_table(m):
    t = m[0]
    if '<th>Niveau</th>' not in t: return t
    for name, n in (('Grundlagen', 1), ('Mittel', 2), ('Vertiefung', 3)):
        t = t.replace(f'<td>{name}</td>', f'<td class="stars">{stars(n)}<span class="sn">{name}</span></td>')
    return t
frag = re.sub(r'<table>.*?</table>', fix_table, frag, flags=re.S)

# Kästen aus Blockquotes: Art nach dem fetten Anfangswort
def box(m):
    inner = m[1]
    head = re.search(r'<strong>([^<]*)</strong>', inner)
    h = (head[1] if head else '').lower()
    if re.search(r'wichtig|lösungsdatei|stand: vorschau|hinweis zu maßen', h):
        kind = 'merke'
    elif re.search(r'tipp|hinweis|wie diese|zur einordnung|stolperstein', h):
        kind = 'hinweis'
    else:
        kind = 'hinweis'
    return f'<aside class="{kind}">{inner}</aside>'
frag = re.sub(r'<blockquote>(.*?)</blockquote>', box, frag, flags=re.S)

# Absätze, die mit "Hefteintrag." beginnen: Merke-Balken; "Stolperstein(e)." und "Sicherheit." als Fehler/Hinweis
frag = re.sub(r'<p><strong>Hefteintrag\.?</strong>(.*?)</p>', r'<p class="merke-p"><strong>Hefteintrag.</strong>\1</p>', frag, flags=re.S)
frag = re.sub(r'<p><strong>(Stolpersteine?\.|Stolperstein[^<]*)</strong>', r'<p class="fehler-p"><strong>✗ \1</strong>', frag)
frag = re.sub(r'<p><strong>(Sicherheit\.?|Sicherheit:)</strong>', r'<p class="sicher-p"><strong>\1</strong>', frag)
frag = frag.replace('<p>*', '<p>*')

# Tabellen in Wrapper (für Seitenumbruchsteuerung)
frag = frag.replace('<table>', '<div class="tw"><table>').replace('</table>', '</table></div>')

# ---------- Kapitel aufteilen (h2) ----------
parts = re.split(r'(?=<h2 id=)', frag)
intro_html = parts[0]
chapters = []
for p in parts[1:]:
    m = re.match(r'<h2 id="([^"]*)">(.*?)</h2>', p, flags=re.S)
    cid, title = m[1], re.sub(r'<[^>]+>', '', m[2])
    rest = p[m.end():]
    subs = re.findall(r'<h3 id="[^"]*">(.*?)</h3>', rest, flags=re.S)
    subs = [re.sub(r'<[^>]+>', '', s) for s in subs]
    chapters.append(dict(id=cid, title=title, rest=rest, subs=subs))

def split_title(t):
    m = re.match(r'^(\d+|Anhang [A-E])[: ]+(.*)$', t)
    if m: return m[1].replace('Anhang ', ''), m[2].lstrip(': ')
    return '', t

# Kapitelnummern/Buchstaben für Auftaktseiten
items = []
for c in chapters:
    mm = re.match(r'^(\d+)\s+(.*)$', c['title'])
    if mm: c['num'], c['name'], c['kind'] = mm[1], mm[2], 'kap'
    else:
        ma = re.match(r'^Anhang ([A-E]):\s*(.*)$', c['title'])
        c['num'], c['name'], c['kind'] = (ma[1], ma[2], 'anh') if ma else ('', c['title'], 'kap')
    items.append(c)

LEDE = {
 '1': 'Was Optoria leistet, wo seine Grenzen liegen und warum der Strahlenverlauf im Unterricht hilft.',
 '2': 'In fünf Minuten von der Adresse zum Beamerbild.',
 '3': 'Lernwelt, Labor und Studio: wer wofür arbeitet.',
 '4': 'Aufbau der Oberfläche, Versuche bauen, Aufgaben und Rätsel bearbeiten.',
 '5': '127 Aufgaben nach LehrplanPLUS: Lernwege, Niveaus, Lösungen.',
 '6': 'Lernziele, Einsatzideen und Stolpersteine für NT 5, NT 7, Physik 8, Physik 12 Biophysik.',
 '7': 'Zehn Tafelbilder mit drei Strahlen: Sammellinse, Lupe, Hohlspiegel und mehr.',
 '8': 'Dunkel, Beamer, Lehrbuch, Arbeitsblatt, Schwarz-Weiß: die richtige Ansicht für jedes Medium.',
 '9': 'Tafelbild, Beamerstunde, Arbeitsblatt als erprobbare Routinen.',
 '10': 'Eigene Aufgaben mit Aufbau, Fragen und getrennter Lösungsdatei.',
 '11': 'Bausteine, Beispielverläufe und Gerätemanagement.',
 '12': 'Niveaus, Hilfen, Sprache und was Optoria nicht bewertet.',
 '13': 'Fehlvorstellungen erkennen und gezielt abholen.',
 '14': 'Kleine Regeln, die den Unterricht entspannter machen.',
 '15': 'Offline-Cache, Safari, Zwischenablage, Export.',
 '16': 'Keine Konten, keine Fremdserver, Daten nur im Browser.',
 '17': 'Was angenommen wurde, was fehlt und was noch geprüft werden muss.',
 'A': 'Alle Aufgaben mit Einstiegsfrage und Kennung für den Direktlink.',
 'B': 'Vor der Stunde abhaken.',
 'C': 'Formeln, Regeln und Bildarten auf einer Seite.',
 'D': 'Dreizehn Stundenentwürfe für alle Lernwege.',
 'E': 'Technik, Datenschutz, Offline und Lizenz für Kollegium und Schul-IT.',
}

toc = []
chap_html = []
for c in items:
    lab = c['num']
    prefix = f'Kapitel {lab}' if c['kind'] == 'kap' else f'Anhang {lab}'
    toc.append((prefix, c['name'], c['id']))
    subs = ''.join(f'<li>{html.escape(s)}</li>' for s in c['subs'][:9])
    opener = (f'<section class="opener {c["kind"]}" id="{c["id"]}"><div class="o-top">{prefix}</div>'
              f'<div class="o-num">{lab}</div><h2>{html.escape(c["name"])}</h2>'
              f'<p class="o-lede">{html.escape(LEDE.get(lab,""))}</p>'
              + (f'<ul class="o-subs">{subs}</ul>' if subs else '') + '</section>')
    chap_html.append(opener + f'<section class="chapter">{c["rest"]}</section>')

PAGES = {}
_pf = pathlib.Path(__file__).parent / 'pages.json'
if _pf.exists():
    import json; PAGES = json.loads(_pf.read_text())
toc_html = '<ol class="toc">' + ''.join(
    f'<li><a href="#{i}"><span class="tk">{k}</span><span class="tt">{html.escape(t)}</span><span class="tp">{PAGES.get(i,"")}</span></a></li>' for k, t, i in toc) + '</ol>'

font_faces = f'''
@font-face{{font-family:"Space Grotesk";font-weight:300 700;src:url(data:font/woff2;base64,{b64(FONTS/'space-grotesk-latin-wght-normal.woff2')}) format("woff2")}}
@font-face{{font-family:"Space Grotesk";font-weight:300 700;unicode-range:U+0100-02AF,U+1E00-1EFF,U+20A0-20CF;src:url(data:font/woff2;base64,{b64(FONTS/'space-grotesk-latin-ext-wght-normal.woff2')}) format("woff2")}}
@font-face{{font-family:"Atkinson";font-weight:200 800;src:url(data:font/woff2;base64,{b64(FONTS/'atkinson-hyperlegible-next-latin-wght-normal.woff2')}) format("woff2")}}
@font-face{{font-family:"Atkinson";font-weight:200 800;unicode-range:U+0100-02AF,U+1E00-1EFF,U+20A0-20CF;src:url(data:font/woff2;base64,{b64(FONTS/'atkinson-hyperlegible-next-latin-ext-wght-normal.woff2')}) format("woff2")}}
@font-face{{font-family:"Atkinson Mono";font-weight:200 800;src:url(data:font/woff2;base64,{b64(FONTS/'atkinson-hyperlegible-mono-latin-wght-normal.woff2')}) format("woff2")}}
'''

css = (pathlib.Path(__file__).parent / 'design.css').read_text(encoding='utf-8')

legend = '''<div class="legend"><b>Zeichen</b>
<span><i class="b-merke"></i> Merke, Regel</span><span><i class="b-bsp"></i> Beispiel</span>
<span>☞ Hinweis</span><span>✗ Stolperstein</span><span><span class=\"lg\"><span class=\"on\">★</span><span class=\"off\">★★</span></span> Niveau: Grundlagen, Mittel, Vertiefung</span></div>'''

doc = f'''<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Optoria – Lehrerhandreichung</title>
<style>{font_faces}{css}</style></head><body>
<section class="cover"><div class="c-mark"><span class="dot"></span>ts.</div>
<div class="c-kicker">Optoria · Optik-Lernwerkstatt</div>
<h1>Lehrer&shy;hand&shy;reichung</h1>
<p class="c-sub">Optik im Physikunterricht am bayerischen Gymnasium: Bedienung, Einsatz, Stundenentwürfe, Technik.</p>
<div class="c-meta"><div><b>Stand</b>18.12.2026</div><div><b>Fassung</b>1.0 für die Fachschaft</div><div><b>Zu</b>Optoria, Vorschauversion</div></div>
<div class="c-bar"><i style="background:#FBF4EC"></i><i style="background:#F6B48F"></i><i style="background:#E8836B"></i><i style="background:#2E2A28"></i></div></section>
<section class="front"><h2 class="toch">Inhalt</h2>{toc_html}
<aside class="hinweis"><strong>Wie diese Handreichung zu lesen ist.</strong> Sie beschreibt, was Optoria kann und wie sich das im Unterricht nutzen lässt. Die Unterrichtsvorschläge sind noch nicht in der Klasse erprobt. Fertige Stundenverläufe stehen in Anhang D, Technik und Datenschutz in Anhang E.</aside>
{legend}</section>
{''.join(chap_html)}
<section class="back"><p>Optoria ist eine eigenständige Weiterentwicklung von Ray Optics Simulation (Apache License 2.0, Copyright 2016–2026 The Ray Optics Simulation authors and contributors). Optoria ist kein offizielles Produkt des Originalprojekts. Herkunft und Lizenzen: README und <code>optoria/LICENSE-COMPLIANCE.md</code>. Schriften: Space Grotesk und Atkinson Hyperlegible (SIL Open Font License 1.1). Diese Handreichung wurde KI-gestützt erstellt.</p></section>
</body></html>'''
OUT_HTML.write_text(doc, encoding='utf-8')

js = f'''
const {{chromium}}=require('playwright');
(async()=>{{const b=await chromium.launch({{... (process.env.OPTORIA_CHROMIUM ? {{executablePath:process.env.OPTORIA_CHROMIUM}} : {{}})}});const p=await b.newPage();
await p.goto('file://{OUT_HTML}');await p.evaluate(()=>document.fonts.ready);
await p.pdf({{path:'{OUT_PDF}',format:'A4',preferCSSPageSize:true,printBackground:true}});await b.close()}})();
'''
subprocess.run(['node', '-e', js], check=True, cwd=ROOT)
# Seitenzahlen der Kapitelauftakte ermitteln und beim nächsten Lauf eintragen
import json
n = int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', str(OUT_PDF)], capture_output=True, text=True).stdout)[1])
found = {}
for pg in range(1, n + 1):
    t = subprocess.run(['pdftotext', '-f', str(pg), '-l', str(pg), str(OUT_PDF), '-'], capture_output=True, text=True).stdout
    lines = [l.strip() for l in t.splitlines()]
    for k, tt, i in toc:
        if k.upper() in lines and i not in found and 'Inhalt' not in lines[:2]: found[i] = pg
pf = pathlib.Path(__file__).parent / 'pages.json'
changed = (not pf.exists()) or json.loads(pf.read_text()) != found
pf.write_text(json.dumps(found))
if changed and '--second' not in sys.argv:
    subprocess.run([sys.executable, __file__, '--second'], check=True)
print('ok', OUT_PDF, n, 'Seiten')
