# Who the AXA are you? 🎮

Ein Retro-80er-Jahre-Mitarbeiter-Erkennungsspiel im Pac-Man/Pixelart-Stil!

## Features

- 🕹️ Retro 80er Jahre Design mit Neon-Effekten und Scanlines
- 🎯 Mitarbeiter-Quiz mit Multiple-Choice
- 💯 Highscore-System mit localStorage
- 🌍 Mehrsprachig (DE/EN)
- 📱 PWA-fähig (Progressive Web App)
- ♿ Barrierefrei mit Tastatursteuerung
- 🔒 100% offline-fähig, keine Datenübertragung

## Teilnehmer

- **Zhaw:** Barbara, Dario, Florian
- **AXA:** Eric, Maurice, Stephan

## Schnellstart

### Lokale Entwicklung

Das Spiel kann direkt im Browser geöffnet werden:

```bash
# Mit Python 3
python -m http.server 8000

# Mit Node.js (npx)
npx http-server -p 8000

# Mit PHP
php -S localhost:8000
```

Dann öffne: `http://localhost:8000`

### GitHub Pages Deployment

1. Push den Code zu GitHub
2. Gehe zu Settings → Pages
3. Wähle Branch: `main` und Ordner: `/ (root)`
4. Die Seite ist dann verfügbar unter: `https://[username].github.io/[repo-name]`

## Projektstruktur

```
/
├── index.html              # Hauptseite
├── manifest.webmanifest    # PWA Manifest
├── sw.js                   # Service Worker
├── styles/
│   └── main.css           # Retro 80s Styling
├── src/
│   ├── main.js            # Entry Point
│   ├── router.js          # Hash-Router
│   ├── game/
│   │   ├── engine.js      # Spiel-Engine
│   │   └── highscore.js   # Highscore-System
│   ├── ui/views/
│   │   ├── start.js       # Start-Screen
│   │   ├── play.js        # Spiel-View
│   │   ├── highscore.js   # Highscore-View
│   │   ├── credits.js     # Credits
│   │   └── settings.js    # Einstellungen
│   └── i18n/
│       ├── index.js       # i18n Manager
│       ├── de.js          # Deutsche Übersetzungen
│       └── en.js          # Englische Übersetzungen
├── assets/
│   ├── people/            # Mitarbeiter-Fotos
│   ├── audio/             # Sound-Effekte
│   └── img/               # Icons & Grafiken
└── data/
    └── employees.json     # Mitarbeiter-Daten
```

## Spielregeln

- Erraten Sie den Namen anhand des Fotos
- 3 Leben pro Spiel
- +100 Punkte pro richtiger Antwort
- Keine Wiederholungen pro Session
- Speichern Sie Ihren Highscore mit 3 Initialen

## Technologie-Stack

- HTML5
- CSS3 (Retro-Pixel-Design)
- Vanilla JavaScript (ES Modules)
- localStorage für Persistenz
- Service Worker für Offline-Support
- Hash-Routing für GitHub Pages

## Browser-Kompatibilität

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Browser (iOS 14+, Android 5+)

## Datenschutz

- Alle Daten werden lokal im Browser gespeichert
- Keine externen Server-Anfragen
- Keine Telemetrie oder Tracking
- Fotos nur mit Einwilligung der Mitarbeiter

## Details

Genaue Funktionen findest du in der [Frontend-Spezifikation (v1.1)](./Requirements.md).
Mockdaten findest du im File [Mockdaten](./data/mockdata.json).

## Lizenz

MIT License - © 2025 AXA Internal

---

Made with ❤️ for the AXA Hackathon 2025
