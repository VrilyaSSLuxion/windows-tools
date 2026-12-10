  // ===== Fertige Einträge für die Website-Seite "Windows Tools" (windows-tools/index.html) =====
  // Ans Ende des Arrays mit den Programmen einfügen (nach dem Eintrag 'ticker').
  {
    id: 'wlan-passwoerter',
    name: 'WLAN-Passwörter',
    title: ['WLAN-Passwörter – alle WLAN-Passwörter anzeigen', 'WLAN passwords – show every saved Wi-Fi password', 'كلمات مرور الواي فاي – عرض كل كلمات المرور المحفوظة'],
    icon: 'img/wlan-passwoerter/logo.png',
    full: 'WLAN-Passwörter · Windows-Skript',
    short: ['Ein Doppelklick zeigt alle auf dem PC gespeicherten WLANs mit Passwort – auf Wunsch als Textdatei auf dem Desktop.',
            'One double-click shows every Wi-Fi network saved on the PC with its password – optionally as a text file on the desktop.',
            'نقرة مزدوجة تعرض كل شبكات الواي فاي المحفوظة مع كلمات المرور.'],
    platform: ['Windows 10 / 11', 'Windows 10 / 11', 'ويندوز 10 / 11'],
    badges: [['Kostenlos', 'Free', 'مجاني', 'ok'], ['Download', 'Download', 'تنزيل', ''], ['Ein Klick', 'One click', 'نقرة واحدة', '']],
    description: [
      ['Eine kleine Bat-Datei: doppelklicken, Admin-Abfrage bestätigen, fertig – kein Befehl muss eingetippt werden.',
       'Alle WLANs, mit denen der PC schon einmal verbunden war, erscheinen in einer Tabelle mit ihrem Passwort.',
       'Auf Wunsch wird die Liste als Textdatei mit Datum und Uhrzeit auf dem Desktop gespeichert und gleich in Notepad geöffnet.'],
      ['A small batch file: double-click, confirm the admin prompt, done – no command to type.',
       'Every Wi-Fi network the PC has ever connected to appears in a table with its password.',
       'Optionally the list is saved as a text file with date and time on the desktop and opened in Notepad.'],
      ['ملف صغير: انقر مرتين ووافق على صلاحيات المسؤول.', 'تظهر كل الشبكات مع كلمات المرور في جدول.', 'يمكن حفظ القائمة كملف نصي على سطح المكتب.']
    ],
    features: [
      ['Ein Doppelklick, kein Code eintippen', 'Fragt selbst nach Admin-Rechten', 'Speichern als TXT mit Zeitstempel – überschreibt nie', 'Deutsches und englisches Windows'],
      ['One double-click, no typing', 'Asks for admin rights by itself', 'Save as TXT with timestamp – never overwrites', 'German and English Windows'],
      ['نقرة مزدوجة واحدة', 'يطلب صلاحيات المسؤول تلقائيًا', 'حفظ كملف نصي مع الوقت', 'ويندوز بالألمانية والإنجليزية']
    ],
    images: [
      ['img/wlan-passwoerter/vorschau-beispiel.png', 'Beispielbild mit erfundenen WLAN-Namen', 'Example picture with made-up network names', 'صورة توضيحية ببيانات مخترعة']
    ],
    facts: [['Version', 'v1'], ['Datum|Date|التاريخ', '07.12.2026'], ['Größe|Size|الحجم', '4 KB'], ['Lizenz|License|الترخيص', 'GitHub']],
    links: [
      ['https://github.com/VrilyaSSLuxion/windows-tools/raw/main/wlan-passwoerter/WLAN-Passwoerter_v1.bat', 'WLAN-Passwörter herunterladen (BAT)', 'Download WLAN passwords (BAT)', 'تنزيل', 'v1 · Windows · 4 KB', 'v1 · Windows · 4 KB', 'v1', 'primary'],
      ['https://github.com/VrilyaSSLuxion/windows-tools/tree/main/wlan-passwoerter', 'Beschreibung & alle Versionen', 'Description & all versions', 'الوصف وكل الإصدارات', 'GitHub', 'GitHub', 'GitHub', '']
    ],
    hint: ['Die Bat-Datei enthält keine Passwörter – sie liest sie nur auf deinem PC aus. Die gespeicherte Textdatei enthält sie im Klartext: nicht weitergeben. Zeigt Windows „Der Computer wurde durch Windows geschützt“: „Weitere Informationen“ → „Trotzdem ausführen“.',
           'The batch file contains no passwords – it only reads them on your PC. The saved text file contains them in plain text: do not share it. If Windows shows “Windows protected your PC”: “More info” → “Run anyway”.',
           'الملف لا يحتوي على كلمات مرور.'],
    versions: [['v1', '07.12.2026', ['Erste Version: alle WLAN-Passwörter anzeigen, als TXT speichern, automatische Admin-Abfrage', 'First version: show all Wi-Fi passwords, save as TXT, automatic admin prompt', 'الإصدار الأول']]]
  },
  {
    id: 'projekt-holen',
    name: 'Projekt holen',
    title: ['Projekt holen – Ordner von GitHub auf den PC', 'Fetch project – folder from GitHub to the PC', 'جلب مشروع – مجلد من GitHub إلى الكمبيوتر'],
    icon: 'img/projekt-holen/logo.png',
    full: 'Projekt holen · Windows-Skript',
    short: ['Holt einen Projektordner von GitHub auf den PC – Zielordner im Fenster wählen, ohne USB-Stick und ohne Pfade abtippen.',
            'Pulls a project folder from GitHub onto the PC – pick the target folder in a window, no USB stick, no typing paths.',
            'يجلب مجلد مشروع من GitHub إلى الكمبيوتر.'],
    platform: ['Windows 10 / 11', 'Windows 10 / 11', 'ويندوز 10 / 11'],
    badges: [['Kostenlos', 'Free', 'مجاني', 'ok'], ['Download', 'Download', 'تنزيل', ''], ['Kein Login', 'No login', 'بدون تسجيل', '']],
    description: [
      ['Lädt die Projektordner von GitHub und zeigt sie als nummerierte Liste.', 'Ein Fenster öffnet sich, in dem du den Zielordner auswählst.', 'Der Ordner wird dorthin kopiert und im Explorer geöffnet – vorhandene Ordner werden nie überschrieben.'],
      ['Downloads the project folders from GitHub and lists them by number.', 'A window opens to pick the target folder.', 'The folder is copied there and opened in Explorer – existing folders are never overwritten.'],
      ['يعرض المشاريع من GitHub.', 'نافذة لاختيار المجلد.', 'ينسخ المجلد دون الكتابة فوق الموجود.']
    ],
    features: [
      ['Projekt per Nummer wählen', 'Zielordner per Fenster', 'Nie überschreiben', 'Kein GitHub-Login nötig'],
      ['Pick a project by number', 'Target folder via window', 'Never overwrites', 'No GitHub login needed'],
      ['اختيار المشروع برقم', 'اختيار المجلد بنافذة', 'لا يكتب فوق الملفات', 'بدون تسجيل دخول']
    ],
    images: [
      ['img/projekt-holen/vorschau.png', 'Die Projektliste nach dem Laden von GitHub', 'The project list after loading from GitHub', 'قائمة المشاريع']
    ],
    facts: [['Version', 'v1'], ['Datum|Date|التاريخ', '07.12.2026'], ['Größe|Size|الحجم', '5 KB'], ['Lizenz|License|الترخيص', 'GitHub']],
    links: [
      ['https://github.com/VrilyaSSLuxion/windows-tools/raw/main/projekt-holen/Projekt-Holen_v1.bat', 'Projekt holen herunterladen (BAT)', 'Download Fetch project (BAT)', 'تنزيل', 'v1 · Windows · 5 KB', 'v1 · Windows · 5 KB', 'v1', 'primary'],
      ['https://github.com/VrilyaSSLuxion/windows-tools/tree/main/projekt-holen', 'Beschreibung & alle Versionen', 'Description & all versions', 'الوصف وكل الإصدارات', 'GitHub', 'GitHub', 'GitHub', '']
    ],
    hint: ['Bat herunterladen und doppelklicken. Ist das Auswahlfenster nicht zu sehen: Alt + Tab.', 'Download the batch file and double-click. Folder window not visible? Alt + Tab.', 'نزّل الملف وانقر عليه مرتين.'],
    versions: [['v1', '07.12.2026', ['Erste Version: Projektauswahl, Ordner-Auswahlfenster, Kopieren ohne Überschreiben', 'First version: project list, folder picker, copy without overwriting', 'الإصدار الأول']]]
  }
