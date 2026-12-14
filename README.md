# Kochplan

Rezepte, Wochenplan mit möglichst vielen gemeinsamen Zutaten, Einkaufsliste und Nährwerte – als installierbare Web-App (PWA). Alle Daten bleiben auf deinem Gerät.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | die komplette App |
| `manifest.webmanifest` | Name, Farben, Icons – macht die App installierbar |
| `sw.js` | Service Worker: Offline-Betrieb und „Teilen an Kochplan“ |
| `icons/` | App-Icons |

## Auf GitHub Pages veröffentlichen

1. Auf github.com ein neues Repository **`kochplan`** anlegen (öffentlich).
2. **Add file → Upload files** und alle Dateien aus dem ZIP hochladen – inklusive Ordner `icons`. Am einfachsten am PC: den entpackten Ordnerinhalt ins Browserfenster ziehen. **Commit changes**.
3. **Settings → Pages**: bei *Source* „Deploy from a branch“, Branch **main**, Ordner **/ (root)**, **Save**.
4. Nach 1–2 Minuten läuft die App unter `https://DEINNAME.github.io/kochplan/`.

## Auf dem Handy installieren (Pixel / Chrome)

1. Die Adresse in Chrome öffnen.
2. Menü ⋮ → **App installieren** (oder „Zum Startbildschirm hinzufügen“). Alternativ in Kochplan ⚙ → **Installieren**.
3. Danach startet Kochplan wie eine normale App und läuft auch offline.

## Rezepte aus dem Claude-Chat importieren

1. Rezeptfotos im Claude-Chat hochladen und um eine `.kochplan.json`-Datei bitten.
2. Datei in der Claude-App teilen → **Kochplan** wählen (klappt, sobald Kochplan installiert ist).
3. Alternativ: Rezepte → **+ Import** → **Datei auswählen** oder den Text einfügen.

## Backup

Die Daten liegen nur im Speicher des Browsers. Ab und zu unter ⚙ → **Backup speichern** sichern. Mit **Backup einlesen** holst du alles zurück, z. B. auf einem neuen Handy.

## Update einspielen

Geänderte Dateien im Repository ersetzen und in `sw.js` die Versionsnummer erhöhen (`kochplan-v1` → `kochplan-v2`). Die App lädt die neue Version beim nächsten Öffnen mit Internet.

## Ablauf pro Woche

1. **Plan**: Tage, Personen, Ernährung und Lust einstellen, einzelne Gerichte mit ↻ tauschen.
2. **Einkauf**: im Laden abhaken, eigene Artikel ergänzen, zum Schluss **Einkauf abgeschlossen**.
3. **Neue Woche starten** (Plan → Einstellungen): Kochplan fragt die geschätzten Reste ab, plant sie zuerst ein und kauft sie nicht neu.

Nährwerte sind Näherungswerte aus einer Nährwerttabelle und keine Ernährungsberatung.
