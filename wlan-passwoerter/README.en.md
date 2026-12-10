<p align="center"><img src="img/logo.png" width="130" alt="WLAN passwords logo"></p>

<h1 align="center">WLAN passwords</h1>
<p align="center"><b>Show · Save · One double-click</b><br>
Shows every Wi-Fi network saved on the PC with its password – no typing commands.</p>

<p align="center">
<a href="https://github.com/VrilyaSSLuxion/windows-tools/raw/main/wlan-passwoerter/WLAN-Passwoerter_v1.bat"><b>⬇ WLAN-Passwoerter_v1.bat (latest version)</b></a> ·
<a href="#how-to-use">How to use</a> ·
<a href="CHAT-ZUSAMMENFASSUNG.md">How it was built (DE)</a> ·
<a href="GEPLANT.md">Planned (DE)</a> ·
<a href="#versions">Versions</a> ·
<a href="README.md">Deutsch</a>
</p>

---

## What it does

- **One double-click** – lists every Wi-Fi network the PC has ever connected to, with its password.
- **Asks for admin rights by itself.**
- **Optional save** as a text file on the desktop with date and time in the name (never overwrites an older list), opened right away in Notepad.
- Works with **German and English** Windows 10 / 11. “-” means no password is stored.

> **Security:** the batch file contains **no** passwords – it only reads them on your own PC. The saved text file contains them in plain text: do not upload or share it.

## Preview

<p align="center"><img src="img/vorschau-beispiel.png" width="820" alt="Preview with example data"><br><sub>Example picture with made-up network names</sub></p>

## How to use

1. Download **WLAN-Passwoerter_v1.bat** (on the GitHub file page: **Download raw file**).
2. Double-click it and confirm the admin prompt with **Yes**.
3. Press **J** when asked to save the list to the desktop.

If Windows shows “Windows protected your PC”: **More info → Run anyway**.

## Versions

| Version | Date | Changes |
|---|---|---|
| **V1** | 2026-12-07 | First version: show all Wi-Fi passwords, save as TXT on the desktop, automatic admin prompt |
