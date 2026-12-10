# Wie es gebaut wurde – WLAN-Passwörter

Gebaut mit Claude (claude.ai) am 07.12.2026 auf dem Lenovo M700.

## 1. Die Frage
„Wie kann ich mein WLAN-Passwort auslesen? Kannst du mir alle WLAN-Passwörter auslesen?“

## 2. Erster Schritt: ein PowerShell-Befehl
Claude hatte keinen direkten Zugriff auf den PC und gab deshalb einen Befehl zum
Einfügen in PowerShell (als Administrator). Er liest mit `netsh wlan show profiles`
alle gespeicherten WLANs und mit `netsh wlan show profile name=… key=clear` das
Passwort aus (Zeile „Schlüsselinhalt“ bzw. „Key Content“). **Getestet – funktioniert.**

## 3. Daraus wurde die Bat-Datei (V1)
Wunsch: kein Code mehr eintippen, und die Liste speichern können.
- Die Bat startet sich selbst als Administrator neu.
- Der PowerShell-Teil steht unten in derselben Datei (nach der Marke `#PSSTART`) –
  eine einzige Datei, nichts weiter nötig.
- Anzeige als Tabelle, danach die Frage „speichern? (J/N)“.
- Speichern mit Zeitstempel im Namen → alte Listen werden nie überschrieben.
- Nur ASCII-Zeichen und Windows-Zeilenenden (CRLF), damit sie überall sicher läuft.

## 4. Veröffentlichung
- Neues öffentliches Repo **windows-tools** als Sammelstelle für kleine Windows-Skripte.
- `.gitignore` sperrt alle `.txt`, damit nie eine Passwort-Liste hochgeladen wird.
- Eintrag „WLAN-Passwörter“ für die Seite *Trading Tools* der Website vorbereitet
  (`fear-greed-code`, `site/www/tools/tools.json`).
- Projektordner `-Claude-WLAN-Passwoerter-(LenovoM700)-07122026-` mit Notizen,
  Chat-Zusammenfassung und `CLAUDE.md` für Claude Code angelegt und per GitHub auf
  den UM890 übertragen.

## 5. Nebenbei entstanden
**Projekt holen** (`../projekt-holen/`) – holt einen Projektordner von GitHub auf
den PC, Zielordner per Fenster wählen. Auf dem UM890 getestet: Download und
Projektliste funktionieren.

## 6. Gestaltung (10.12.2026)
Eigene Seite im Stil der anderen Programme (ARGOS-Tracker, A3, AAACHILM): Logo,
Link-Leiste, „Was das Programm macht“, Vorschau mit **Beispielbild (erfundene
Daten)**, Anleitung, Versionsverlauf, englische Seite. Karten-Bilder im Stil der
Website-Seite *Windows Tools* (Gold-Rahmen, Violett).
