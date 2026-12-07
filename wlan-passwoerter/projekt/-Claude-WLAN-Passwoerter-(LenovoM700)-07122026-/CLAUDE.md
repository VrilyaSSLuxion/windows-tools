# Auftrag für Claude Code (wird beim Start automatisch gelesen)

Dieser Ordner ist das Projekt **WLAN-Passwörter auslesen** von VrilyaSS
(GitHub: VrilyaSSLuxion). Er wurde am 07.12.2026 im claude.ai-Chat auf dem
Lenovo M700 erstellt und per USB-Stick auf den **UM890** gebracht.

## Zuerst lesen
1. `CHAT_ZUSAMMENFASSUNG_WLAN-Passwoerter.md` – der komplette Stand des früheren
   Chats (was gebaut wurde, Repos, Links, wie die Website funktioniert).
2. `PROJEKT-NOTIZEN.md` – Kurzfassung und offene Punkte.

Begrüße VrilyaSS danach mit einer kurzen Zusammenfassung in 3–4 Sätzen (Deutsch)
und zeig die Aufgabenliste unten. Erst nach seinem „Ja“ loslegen.

## Regeln von VrilyaSS (immer einhalten)
- **Nichts löschen**, nichts überschreiben, nichts umbenennen – auch nicht diesen
  Ordner. Löschen macht VrilyaSS selbst.
- Neue Versionen immer als neue Datei mit ganzer Zahl: `_v2`, `_v3` …
- Vor jedem Veröffentlichen kurz zeigen, was passiert, und auf „Ja“ warten.
- Einfach und auf Deutsch erklären.

## Aufgaben (der Reihe nach)
1. **Website aktualisieren (git pull)**
   - Den Ordner des Fear-&-Greed-Programms finden: der Ordner mit `server.mjs`,
     `start.bat`, `stop.bat` (Git-Repo `VrilyaSSLuxion/fear-greed-code`).
     Suchen z. B. mit PowerShell:
     `Get-ChildItem -Path $HOME -Filter server.mjs -Recurse -ErrorAction SilentlyContinue -Depth 4`
   - Dort `git status` prüfen. Gibt es lokale, nicht gesicherte Änderungen:
     **nicht** überschreiben, VrilyaSS fragen.
   - Dann `git pull`. Danach prüfen, dass `site/www/tools/tools.json` den Eintrag
     `wlan-passwoerter` ganz oben enthält.
   - Nach spätestens ~7 Minuten muss er unter https://vrilyassluxion.github.io/tools/
     sichtbar sein – nachsehen und Bescheid geben.
2. **Release anlegen (optional, nur nach Rückfrage)**
   Im Repo `VrilyaSSLuxion/windows-tools` einen Release `wlan-passwoerter-v1`
   mit `WLAN-Passwoerter_v1.bat` als Datei anlegen (wie beim Ticker). Danach in
   `tools.json` (im Programmordner, Quelle `site/www/tools/`) die Download-Links
   auf die Release-Datei umstellen, committen, pushen.
3. **Projektunterlagen auf GitHub sichern**
   `CHAT_ZUSAMMENFASSUNG_WLAN-Passwoerter.md` und `PROJEKT-NOTIZEN.md` nach
   `VrilyaSSLuxion/windows-tools` in den Ordner `wlan-passwoerter/projekt/`
   hochladen (die Bat-Datei und README liegen dort schon). Diese `CLAUDE.md` nicht
   mit hochladen.
4. **Abschluss-Check** – VrilyaSS will den lokalen Ordner danach selbst löschen,
   um Übersicht zu bekommen. Deshalb prüfen und als Liste melden:
   - liegt jede Datei dieses Ordners auch auf GitHub? (Bat, README, Notizen,
     Zusammenfassung)
   - ist der Tools-Eintrag online?
   Erst wenn alles ✓ ist, sagen: „Alles ist auf GitHub gesichert – du kannst den
   Ordner löschen, wenn du willst.“ **Nicht selbst löschen.**
5. Optional: Zweig `uebergabe/windows-tools` in `fear-greed-code` entfernen –
   nur wenn VrilyaSS das ausdrücklich sagt.

## Hinweis
Den früheren Chat als einzelne Nachrichten gibt es hier nicht – die
Zusammenfassung ersetzt ihn. Der Original-Chat bleibt in claude.ai erhalten.
