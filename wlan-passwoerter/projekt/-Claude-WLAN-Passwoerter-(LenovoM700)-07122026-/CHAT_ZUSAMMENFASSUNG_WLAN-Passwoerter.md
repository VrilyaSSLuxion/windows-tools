# Chat-Zusammenfassung: WLAN-Passwörter auslesen

> **So geht es weiter:** Diese ganze Datei in einen neuen Claude-Chat (oder Claude
> Code) einfügen bzw. hochladen und dazuschreiben, was als Nächstes passieren soll.
> Claude hat dann den kompletten Stand.

---

## An Claude: Kontext für diesen Chat
Ich bin VrilyaSS (GitHub: VrilyaSSLuxion). Das hier ist die Zusammenfassung eines
früheren Chats vom 07.12.2026 (claude.ai, Lenovo M700). Bitte lies sie und mach
dort weiter. Meine Regeln: nichts löschen, nichts überschreiben oder umbenennen,
neue Versionen als neue Datei mit ganzer Zahl (v2, v3 …), vor dem Bauen erst Ideen
sammeln und auf mein „Ja“ warten.

## Ziel des Projekts
Eine Windows-Bat-Datei, die alle auf dem PC gespeicherten WLANs mit Passwort
anzeigt – per Doppelklick, ohne Code eintippen – und die Liste auf Wunsch als
Textdatei speichert. Veröffentlicht auf GitHub und auf meiner Website (Trading Tools).

## Was erledigt ist
1. **PowerShell-Befehl** zum Auslesen aller WLAN-Passwörter – getestet, funktioniert:
   ```powershell
   (netsh wlan show profiles) | Select-String ":\s(.+)$" | ForEach-Object { $n=$_.Matches.Groups[1].Value.Trim(); $p=(netsh wlan show profile name="$n" key=clear) | Select-String "(Schlüsselinhalt|Key Content)\s+:\s(.+)$"; [PSCustomObject]@{ WLAN=$n; Passwort= if($p){$p.Matches.Groups[2].Value.Trim()} else {"-"} } } | Format-Table -AutoSize
   ```
2. **`WLAN-Passwoerter_v1.bat`** gebaut (liegt in diesem Ordner):
   - startet sich selbst als Administrator neu (UAC-Abfrage)
   - enthält den PowerShell-Teil unten in der Datei (nach der Marke `#PSSTART`)
   - zeigt eine Tabelle WLAN | Passwort („-“ = kein Passwort gespeichert)
   - fragt „Liste als Textdatei auf dem Desktop speichern? (J/N)“ → speichert als
     `WLAN-Passwoerter_JJJJ-MM-TT_HH-MM-SS.txt` (überschreibt nie) und öffnet Notepad
   - Datei nur ASCII (keine Umlaute), Windows-Zeilenenden (CRLF)
3. **GitHub-Repo `VrilyaSSLuxion/windows-tools`** (öffentlich) als Sammelstelle für
   kleine Windows-Skripte – jedes Tool in eigenem Ordner:
   - `wlan-passwoerter/WLAN-Passwoerter_v1.bat` + `README.md`
   - `README.md` (Tool-Liste), `.gitignore` (sperrt alle `.txt` = Passwort-Listen),
     `.gitattributes` (`*.bat -text`, damit CRLF erhalten bleibt)
   - Releases/Tags konnten aus dem claude.ai-Chat nicht angelegt werden (gesperrt)
4. **Website-Eintrag** in Repo `VrilyaSSLuxion/fear-greed-code`, Zweig `main`,
   Datei `site/www/tools/tools.json`: neuer Eintrag `wlan-passwoerter`
   (Kategorie desktop, Status free) ganz oben. Download-Link:
   https://github.com/VrilyaSSLuxion/windows-tools/raw/main/wlan-passwoerter/WLAN-Passwoerter_v1.bat
5. **Projektordner** auf dem M700: `Downloads\-Claude-WLAN-Passwoerter-07122026-`

## Wichtiges Wissen über meine Website
- Live-Seite: https://vrilyassluxion.github.io/ (Unterseiten fear-greed, heatmap, tools …)
- Die Seite wird von einem **Programm auf dem UM890** gebaut (`server.mjs` aus
  fear-greed-code; Ordner mit `start.bat`, `stop.bat`). Es rechnet jede Minute und
  schiebt die Seite ca. alle 7 Minuten per Force-Push auf GitHub.
- Deshalb: Änderungen **nie direkt** in den Seiten-Repos (v24/v25/v26/test,
  gh-pages) machen – werden überschrieben. Immer in `fear-greed-code/site/www/…`
  und auf dem UM890 `git pull`.
- Andere Desktop-Tools auf der Tools-Seite: **VrilyaSS Ticker** (Repo `ticker`) und
  **Fib Overlay** V6 (Repo `fib-overlay`, Downloads in Releases von `fear-greed-v2`).
- Neue Repos anlegen kann nur Claude Code auf dem UM890 (hat vollen GitHub-Login)
  oder ich selbst über github.com/new.

## Noch offen
- [ ] **Auf dem UM890** im Fear-&-Greed-Programmordner `git pull` ausführen, damit
      der Tools-Eintrag online erscheint (Ordner: im Explorer nach `server.mjs` suchen,
      in die Adresszeile `cmd` tippen, dann `git pull`).
- [ ] Optional: Release `wlan-passwoerter-v1` mit der Bat als Download-Datei
      (wie beim Ticker) – über Claude Code auf dem UM890.
- [ ] Optional: Zweig `uebergabe/windows-tools` in fear-greed-code entfernen
      (nicht mehr nötig; enthält eine ältere Auftragsbeschreibung).
- [ ] Optional: Projekt in `Downloads\PROJEKTLISTE-CLAUDE.md` eintragen.

## Sicherheit
- Die Bat-Datei enthält **keine** Passwörter, sie liest sie nur lokal aus.
- Gespeicherte `WLAN-Passwoerter_*.txt` enthalten Passwörter im Klartext –
  niemals hochladen oder weitergeben.
