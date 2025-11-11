# 🎮 Frontend Requirements – “Who the AXA are you?” (v1.1)
*Überarbeitet am: 2025-11-11, 10:10 Uhr*

---

## ✅ Überblick

Dieses Dokument beschreibt die überarbeitete Softwarearchitektur und funktionalen Anforderungen der App **„Who the AXA are you?“**.  
Ziel ist ein **spielbasiertes Mitarbeiter:innen-Erkennungsspiel** im Retro-Look, gebaut mit **HTML, CSS und Vanilla JS**, und gehostet auf **GitHub Pages**.

---

## 0. Scope & Leitplanken
- **Tech:** HTML5, CSS3, Vanilla JS (ES modules)
- **Hosting:** GitHub Pages (statisch, kein Server)
- **Daten:** JSON-Datei (`/data/employees.json`) + Bild-Assets (`/assets/people/`)
- **Speicher:** localStorage (Scores, Settings, Sprache)
- **Routing:** Hash-Routing (`/#/start`, `/#/play`, `/#/highscore`, `/#/credits`, `/#/settings`)
- **Design:** Retro / Pixelart / Pac-Man inspiriert
- **Privacy:** keine externen Datenübertragungen, Offline-first

---

## 1. Informationsarchitektur & Views
- **Start:** Titel, Buttons („Spiel starten“, „Highscore“, „Credits“, „Einstellungen“)
- **Spiel:** Fotos + Multiple-Choice-Namen, HUD (Leben, Score, Zeit)
- **Highscore:** Top 10 mit Pagination, Export/Import
- **Credits:** Team, Regeln, Lizenzen, Bildrechte
- **Einstellungen:** Sprache, Audio, Kontrastmodus, Schwierigkeitsgrad
- **Onboarding:** Kurz-Tutorial, Bildrechte-Hinweis

---

## 2. Datenmodell
```json
{
  "version": "1.0",
  "people": [
    {
      "UserID": "C850425",
      "Vorname": "Peter",
      "Nachname": "Griffin",
      "PreferredName": "Peter",
      "Gender": "M",
      "OrganisationalUnitTextDE": "Produkt Brokerarbeitsplatz",
      "OrganisationalUnitShortText": "WISH 5",
      "OfficeNumber": "R4.A",
      "Image": "assets/people/C850425.jpg"
    }
  ]
}
```

---

## 3. Spielmechanik (Engine)
- **Runden:** Solange bis keine Leben mehr übrig sind
- **Leben:** 3; falsche Antwort −1
- **Punkte:** +100 richtig, Zeitbonus optional
- **Zufallsauswahl:** 1 Zielperson + 3 Distraktoren
- **Keine Wiederholungen** pro Session
- **Feedback:** grün/rot visuell + Soundeffekt
- **Game Over:** nach 3 Fehlern oder allen Fragen

---

## 4. Highscore
- Speicherung in `localStorage["wtc.highscores"]`
- Sortierung: Score ↓, Zeit ↑
- Top 10 Anzeige, Pagination ab 50
- Eingabe: exakt 3 Zeichen `[A-Z0-9]{3}`, Auto-Uppercase
- Automatik-Kürzel (z. B. Peter Griffin → PGR)

---

## 5. Barrierefreiheit & Usability
- Tastatursteuerung vollständig (Tab, Enter, Space)
- Kontrastmodus & `prefers-reduced-motion` respektiert
- Screenreader-Kompatibilität (ARIA-Labels)
- Sprache DE/EN, persistente Auswahl (JSON Bundles)

---

## 6. Audio & VFX
- Sounds: correct, wrong, start, gameover
- Default: Mute = ON (Privacy)
- Pixel-Effekte via CSS (keine Shader)

---

## 7. PWA & Offlinefähigkeit
- `manifest.webmanifest` + optional `service-worker.js`
- Cache-First für statische Dateien
- Offline-Fallback: Start & Highscore
- Stale-While-Revalidate für `employees.json`

---

## 8. Datenschutz
- Bilder nur mit interner Einwilligung
- Keine Telemetrie, keine externen Requests
- Hinweistext in Credits & Onboarding

---

## 9. Fehlerbehandlung
- Fallback-Bild bei 404
- Graceful Degradation bei vollem localStorage
- Validierung bei JSON-Parsing

---

## 10. Performance
- Lazy-Loading, Code-Splitting
- Inline Critical CSS, Font Swap

---

## 11. Qualitätssicherung
**Manuelle Checks**
- [ ] Routing funktioniert auf GitHub Pages  
- [ ] Highscore persistiert korrekt  
- [ ] Tastatursteuerung komplett  
- [ ] i18n funktioniert  
- [ ] Offline nutzbar  
- [ ] Audio-Mute default aktiv  

---

## 12. Repository-Struktur
```
/ (root)
├─ index.html
├─ /styles/
├─ /src/
│  ├─ main.js
│  ├─ router.js
│  ├─ game/
│  ├─ ui/views/
│  ├─ i18n/
├─ /assets/
│  ├─ people/
│  ├─ audio/
│  └─ img/
├─ /data/
│  └─ employees.json
├─ manifest.webmanifest
├─ sw.js
└─ README.md
```

---

## 13. GitHub Pages Setup
1. Repository erstellen  
2. **Settings → Pages → Source:** `main` → `/ (root)`  
3. HTTPS aktivieren  
4. Hash-Routing nutzen  
5. Versionierung über Querystrings oder Vite-Build

---

## 14. Beispielmodule
```js
// Kürzelgenerator
export function makeInitials({ Vorname, Nachname, UserID }, taken = new Set()) {}

// Spiel-Setup
export async function createRoundPool(people, rounds = 10) {}

// Scoring
export function applyAnswer(state, isCorrect, elapsedMs) {}

// Highscore
export function saveScore(scoreObj) {}
export function loadScores() {}
```

---

## 15. Marktanalyse & Feature-Vergleich
| Kategorie | Marktstandard | Implementiert |
|------------|----------------|---------------|
| Name-Face-Quiz | ✅ | ✅ |
| Leaderboard lokal | ✅ | ✅ |
| Online Sync | 🔸 | ❌ (Datenschutz) |
| Adaptive Difficulty | 🔸 | geplant v1.2 |
| Lernmodus / Spaced Repetition | 🔸 | v1.2 |
| Achievements | 🔸 | v1.3 |
| i18n | ✅ | ✅ |
| Audio Toggle | ✅ | ✅ |
| Barrierefreiheit | ✅ | ✅ |
| Export/Import Highscores | 🔸 | ✅ (optional) |

---

## 16. Roadmap
- **v1.1 (jetzt):** Core Game, i18n, Settings, PWA-Manifest  
- **v1.2:** Adaptive Difficulty, Lernmodus, Dark Mode  
- **v1.3:** Achievements, Daily Challenge, Directory-Overlay  

---

## 17. Lizenzhinweise
- Pixel-Font: CC0  
- Sounds: FreeSound.org (CC-BY)  
- Code: MIT License  
- Daten: Internes Eigentum AXA

---

© 2025 – AXA Internal | „Who the AXA are you?“ – Frontend Game Specification v1.1
