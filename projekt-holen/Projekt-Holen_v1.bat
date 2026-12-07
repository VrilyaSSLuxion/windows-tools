@echo off
REM ======================================================================
REM  Projekt-Holen_v1.bat
REM  Holt einen Projektordner von GitHub (Repo VrilyaSSLuxion/windows-tools)
REM  auf diesen PC - ohne USB-Stick und ohne Pfade abtippen.
REM
REM  Ablauf:
REM   1. Laedt das Repo als ZIP von GitHub (kein Login noetig, Repo ist oeffentlich).
REM   2. Zeigt alle Projektordner (= Ordner, die in einem Ordner "projekt" liegen)
REM      als nummerierte Liste - du waehlst per Zahl.
REM   3. Oeffnet ein Fenster, in dem du den Zielordner auswaehlst.
REM   4. Kopiert den Projektordner dorthin und oeffnet ihn im Explorer.
REM
REM  Sicherheit: Existiert der Ordner am Ziel schon, wird NICHTS
REM  ueberschrieben. Geloescht werden nur die eigenen Temp-Dateien.
REM ======================================================================
setlocal
title Projekt holen

powershell -NoProfile -STA -ExecutionPolicy Bypass -Command "$s = Get-Content -LiteralPath '%~f0' -Raw; $m = '#PS' + 'START'; Invoke-Expression ($s.Substring($s.IndexOf($m) + $m.Length))"

echo.
pause
exit /b

#PSSTART
# ======================================================================
#  PowerShell-Teil
# ======================================================================
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms

# --- Einstellungen ----------------------------------------------------
$repo   = 'VrilyaSSLuxion/windows-tools'   # GitHub-Repo mit den Projekten
$branch = 'main'

# --- Eigener Temp-Ordner (wird am Ende wieder entfernt) ---------------
$tmp = Join-Path $env:TEMP ('projekt-holen-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tmp | Out-Null

try {
    # --- 1. Repo als ZIP laden und entpacken --------------------------
    Write-Host ''
    Write-Host '  PROJEKT HOLEN' -ForegroundColor Magenta
    Write-Host '  =============' -ForegroundColor Magenta
    Write-Host '  Lade Projekte von GitHub ...' -ForegroundColor DarkGray
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    $zip = Join-Path $tmp 'repo.zip'
    Invoke-WebRequest -Uri "https://github.com/$repo/archive/refs/heads/$branch.zip" -OutFile $zip -UseBasicParsing
    Expand-Archive -LiteralPath $zip -DestinationPath $tmp

    # --- 2. Projektordner finden und zur Auswahl anbieten -------------
    $projekte = @(Get-ChildItem -LiteralPath $tmp -Directory -Recurse |
                  Where-Object { $_.Parent.Name -eq 'projekt' } |
                  Sort-Object Name)

    if ($projekte.Count -eq 0) {
        Write-Host '  Keine Projektordner auf GitHub gefunden.' -ForegroundColor Yellow
        return
    }

    Write-Host ''
    for ($i = 0; $i -lt $projekte.Count; $i++) {
        Write-Host ('  [{0}] {1}' -f ($i + 1), $projekte[$i].Name)
    }
    Write-Host ''
    $wahl = Read-Host '  Welches Projekt? Nummer eingeben'
    $nr = 0
    if (-not [int]::TryParse($wahl, [ref]$nr) -or $nr -lt 1 -or $nr -gt $projekte.Count) {
        Write-Host '  Ungueltige Auswahl - abgebrochen.' -ForegroundColor Yellow
        return
    }
    $projekt = $projekte[$nr - 1]

    # --- 3. Zielordner per Fenster auswaehlen -------------------------
    Write-Host '  Bitte im Fenster den Zielordner auswaehlen ...' -ForegroundColor DarkGray
    $dlg = New-Object System.Windows.Forms.FolderBrowserDialog
    $dlg.Description = "Wohin soll der Ordner '$($projekt.Name)' kopiert werden?"
    $dlg.ShowNewFolderButton = $true
    $dlg.SelectedPath = Join-Path ([Environment]::GetFolderPath('UserProfile')) 'Downloads'
    $owner = New-Object System.Windows.Forms.Form -Property @{ TopMost = $true }   # Fenster nach vorne holen
    if ($dlg.ShowDialog($owner) -ne [System.Windows.Forms.DialogResult]::OK) {
        Write-Host '  Kein Ordner gewaehlt - abgebrochen.' -ForegroundColor Yellow
        return
    }

    # --- 4. Kopieren (nie ueberschreiben) -----------------------------
    $ziel = Join-Path $dlg.SelectedPath $projekt.Name
    if (Test-Path -LiteralPath $ziel) {
        Write-Host ''
        Write-Host "  Den Ordner gibt es dort schon - nichts ueberschrieben:" -ForegroundColor Yellow
        Write-Host "  $ziel" -ForegroundColor Yellow
        return
    }
    Copy-Item -LiteralPath $projekt.FullName -Destination $ziel -Recurse
    $anzahl = @(Get-ChildItem -LiteralPath $ziel -Recurse -File).Count

    Write-Host ''
    Write-Host "  Fertig! $anzahl Datei(en) kopiert nach:" -ForegroundColor Green
    Write-Host "  $ziel" -ForegroundColor Green
    Start-Process explorer.exe -ArgumentList "`"$ziel`""
}
catch {
    Write-Host ''
    Write-Host "  Fehler: $($_.Exception.Message)" -ForegroundColor Red
}
finally {
    # Nur die eigenen Temp-Dateien entfernen
    Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue
}
