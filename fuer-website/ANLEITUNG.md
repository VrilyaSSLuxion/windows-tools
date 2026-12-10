# Für Claude Code auf dem UM890: Windows-Tools-Seite der Website ergänzen

Die Website-Seite **Windows Tools** (`windows-tools/index.html`) liegt nur lokal im
Fear-&-Greed-Programmordner (Ordner mit `server.mjs`, Quelle `site/www/windows-tools/`).

1. Im Programmordner `git status` prüfen, dann `git pull` (holt auch den
   WLAN-Eintrag für die Seite *Trading Tools*). Lokale Änderungen nie überschreiben.
2. Die beiden Einträge aus `eintraege.js` ans Ende des Programm-Arrays in
   `site/www/windows-tools/index.html` einfügen (nach `ticker`). Nichts entfernen.
3. Die Bilder aus `img/` nach `site/www/windows-tools/img/` kopieren
   (`img/wlan-passwoerter/…`, `img/projekt-holen/…`).
4. Seite lokal ansehen, dann committen und pushen; das Programm veröffentlicht sie.
5. Prüfen: https://vrilyassluxion.github.io/windows-tools/ zeigt 4 Karten.

## Nachtrag 10.12.2026: Zwischenablage-Programme
6. Zusätzlich die Einträge aus `eintraege-zwischenablage.js` (Ditto, CopyQ) ans Ende
   des Programm-Arrays einfügen und `img/ditto/`, `img/copyq/` mitkopieren.
   Prüfen, ob die Seite leere `images`/`versions` verträgt; sonst Bildbereich und
   Versionsliste für diese Karten ausblenden. Es sind Fremdprogramme – Hinweis bleibt.
