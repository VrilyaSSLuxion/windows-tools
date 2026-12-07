# Projekt: WLAN-Passwörter auslesen

Erstellt am 07.12.2026 im Claude-Chat (claude.ai) auf dem **Lenovo M700**.

## Worum geht es?
Eine Bat-Datei, die alle auf dem PC gespeicherten WLANs mit Passwort anzeigt –
per Doppelklick, ohne Code eintippen. Auf Wunsch speichert sie die Liste als
Textdatei (mit Datum/Uhrzeit) auf dem Desktop.

## Dateien in diesem Ordner
| Datei | Inhalt |
|---|---|
| `WLAN-Passwoerter_v1.bat` | Das Tool (Version 1) – doppelklicken |
| `README.md` | Anleitung und Hinweise |
| `PROJEKT-NOTIZEN.md` | Diese Datei: Verlauf, Links, offene Punkte |

## Verlauf
1. PowerShell-Befehl zum Auslesen aller WLAN-Passwörter – getestet, funktioniert.
2. Daraus die Bat-Datei V1 gebaut (Admin-Abfrage automatisch, Speichern als TXT).
3. Neues öffentliches GitHub-Repo **windows-tools** als Sammelstelle für kleine
   Windows-Skripte angelegt, V1 hochgeladen.
4. Eintrag „WLAN-Passwörter“ für die Website (Trading Tools) in `fear-greed-code`
   eingetragen (`site/www/tools/tools.json`, ganz oben).

## Links
- Repo: https://github.com/VrilyaSSLuxion/windows-tools
- Tool auf GitHub: https://github.com/VrilyaSSLuxion/windows-tools/tree/main/wlan-passwoerter
- Website (sobald veröffentlicht): https://vrilyassluxion.github.io/tools/

## Offen
- [ ] **Auf dem UM890** im Ordner des Fear-&-Greed-Programms `git pull` ausführen,
      damit der Eintrag online erscheint. Ordner finden: im Explorer nach
      `server.mjs` suchen (der Ordner mit `start.bat`, `stop.bat`, `server.mjs`).
      Dort in die Adresszeile `cmd` tippen → Enter → `git pull` → Enter.
- [ ] Optional: Release mit Download-Knopf (wie beim Ticker) – geht nur über
      Claude Code auf dem UM890.
- [ ] Optional: Zweig `uebergabe/windows-tools` in fear-greed-code löschen (wird
      nicht mehr gebraucht).

## Wichtig
- Die Bat-Datei enthält **keine** Passwörter.
- Gespeicherte `WLAN-Passwoerter_*.txt` enthalten Passwörter im Klartext –
  nicht hochladen, nicht weitergeben.
- Neue Versionen als `WLAN-Passwoerter_v2.bat` usw. – alte bleiben erhalten.
