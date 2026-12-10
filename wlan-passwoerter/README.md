<p align="center"><img src="img/logo.png" width="130" alt="WLAN-Passwörter-Logo"></p>

<h1 align="center">WLAN-Passwörter</h1>
<p align="center"><b>Anzeigen · Speichern · Ein Doppelklick</b><br>
Zeigt alle auf dem PC gespeicherten WLANs mit Passwort – ohne Code eintippen.</p>

<p align="center">
<a href="https://github.com/VrilyaSSLuxion/windows-tools/raw/main/wlan-passwoerter/WLAN-Passwoerter_v1.bat"><b>⬇ WLAN-Passwoerter_v1.bat (neueste Version)</b></a> ·
<a href="#anleitung">Anleitung</a> ·
<a href="CHAT-ZUSAMMENFASSUNG.md">Wie es gebaut wurde</a> ·
<a href="GEPLANT.md">Geplant</a> ·
<a href="#versionen">Versionen</a> ·
<a href="README.en.md">English</a>
</p>

<p align="center">
<img src="https://img.shields.io/badge/Windows-10%20%2F%2011-7b2cbf"> <img src="https://img.shields.io/badge/Kostenlos-2ebe78"> <img src="https://img.shields.io/badge/Version-V1-e8b84a">
</p>

---

## Was das Programm macht

- **Ein Doppelklick** – zeigt alle WLANs, mit denen der PC schon einmal verbunden war, in einer Tabelle mit Passwort.
- **Fragt selbst nach Admin-Rechten** – kein „Als Administrator ausführen“ nötig.
- **Speichern auf Wunsch** als Textdatei auf dem Desktop, mit Datum und Uhrzeit im Namen (überschreibt nie eine alte Liste), und öffnet sie gleich in Notepad.
- Funktioniert mit **deutschem und englischem** Windows 10 / 11.
- **„-“** in der Passwort-Spalte bedeutet: kein Passwort gespeichert (offenes Netz oder Firmen-Anmeldung).

> **Sicherheit:** Die Bat-Datei enthält **keine** Passwörter – sie liest sie nur auf deinem PC aus. Die gespeicherte Textdatei enthält sie im Klartext: nicht hochladen oder weitergeben.

## Vorschau

<p align="center"><img src="img/vorschau-beispiel.png" width="820" alt="Vorschau mit Beispieldaten"><br>
<sub>Beispielbild mit erfundenen WLAN-Namen</sub></p>

## Anleitung

1. **[WLAN-Passwoerter_v1.bat](https://github.com/VrilyaSSLuxion/windows-tools/raw/main/wlan-passwoerter/WLAN-Passwoerter_v1.bat)** herunterladen (auf der GitHub-Dateiseite: Knopf **Download raw file**).
2. Doppelklicken und die Admin-Abfrage mit **Ja** bestätigen.
3. Tabelle ansehen – bei der Frage **J** drücken, um die Liste zu speichern (`WLAN-Passwoerter_JJJJ-MM-TT_HH-MM-SS.txt` auf dem Desktop).

Zeigt Windows „Der Computer wurde durch Windows geschützt“: **Weitere Informationen → Trotzdem ausführen**.

## Versionen

| Version | Datum | Änderungen | Download |
|---|---|---|---|
| **V1** | 07.12.2026 | Erste Version: alle WLAN-Passwörter anzeigen, als TXT auf dem Desktop speichern, automatische Admin-Abfrage | [BAT](https://github.com/VrilyaSSLuxion/windows-tools/raw/main/wlan-passwoerter/WLAN-Passwoerter_v1.bat) |

Jede Version bleibt als eigene Datei erhalten (`_v1`, `_v2` …).

## Dateien

| Datei | Inhalt |
|---|---|
| `WLAN-Passwoerter_v1.bat` | Das Programm |
| `CHAT-ZUSAMMENFASSUNG.md` | Wie es gebaut wurde |
| `GEPLANT.md` | Was noch offen / geplant ist |
| `README.en.md` | English |
| `projekt/` | Der komplette Projektordner (für Claude Code) |

---
<sub>Teil von <a href="../README.md">VrilyaSS · Windows-Tools</a> · <a href="https://vrilyassluxion.github.io/windows-tools/">Alle Windows-Programme auf der Website</a></sub>
