# 🎮 Mechanik Quiz - Online Multiplayer Game

Ein minimalistisches, interaktives Online-Quiz-Spiel zum Lernen von Mechanik-Konzepten. Spiele alleine oder mit Freunden in Echtzeit!

## ✨ Features

### Core Funktionen
- 🎯 **Start Screen**: Spielername eingeben und loslegen
- 🎪 **Multiplayer Lobby**: 
  - Party erstellen oder beitreten
  - Schwierigkeitsgrad wählen (Leicht/Normal/Schwer)
  - Live Spielerliste
  - Nur Party-Leader kann Quiz starten
- 📝 **Quiz Gameplay**:
  - Multiple-Choice Fragen (3 Antworten)
  - Timer pro Frage (20 Sekunden)
  - Live Punktestand-Anzeige
  - Sofortiges visuelles Feedback (grün/rot)
  - Smooth Animationen zwischen Fragen
- 🏆 **End Screen**: 
  - Gewinner-Anzeige mit Trophäe
  - Finale Rangliste
  - Neustart oder zurück zum Menü

### Design
- ⚫ Minimalistischer Black-Grey Gradient Background
- ⚪ Weiße Schrift (Montserrat Font)
- ✨ Smooth Fade-Animationen
- 📱 Responsive für Desktop & Mobile

### Quiz-Themen
- Hebel (einseitig & zweiseitig)
- Rollen (fest & lose)
- Flaschenzug
- Schiefe Ebene
- Goldene Regel der Mechanik

## 🚀 Quick Start

### Option 1: Einzelspieler (Offline)
Funktioniert sofort ohne Setup:

1. Öffne `index.html` in deinem Browser
2. Gib deinen Namen ein
3. Erstelle eine Party
4. Starte das Quiz!

### Option 2: Online Multiplayer (Firebase)

#### Schritt 1: Firebase Projekt erstellen
1. Gehe zu [Firebase Console](https://console.firebase.google.com/)
2. Klicke auf "Projekt hinzufügen"
3. Folge dem Setup-Wizard
4. Aktiviere **Realtime Database**:
   - Gehe zu "Build" → "Realtime Database"
   - Klicke "Create Database"
   - Wähle einen Standort
   - Starte im **Test-Modus** (für Entwicklung)

#### Schritt 2: Firebase SDK einbinden
1. Füge in `index.html` vor `</body>` ein:
```html
<!-- Firebase App (core) -->
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>
```

#### Schritt 3: Firebase Config eintragen
1. In der Firebase Console: Projekt-Einstellungen → Web-App hinzufügen
2. Kopiere die Firebase-Konfiguration
3. Ersetze in `app.js` die `firebaseConfig`:
```javascript
const firebaseConfig = {
    apiKey: "DEIN_API_KEY",
    authDomain: "DEIN_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://DEIN_PROJECT_ID-default-rtdb.firebaseio.com",
    projectId: "DEIN_PROJECT_ID",
    storageBucket: "DEIN_PROJECT_ID.appspot.com",
    messagingSenderId: "DEINE_SENDER_ID",
    appId: "DEINE_APP_ID"
};
```

#### Schritt 4: Datenbank-Regeln setzen
In Firebase Console → Realtime Database → Rules:
```json
{
  "rules": {
    "parties": {
      "$partyName": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```
⚠️ **Hinweis**: Diese Regeln sind für Entwicklung. Für Production sichere Regeln verwenden!

#### Schritt 5: Starten
1. Öffne `index.html` oder hoste auf einem Web-Server
2. Teile den Link mit Freunden
3. Erstellt Parties und spielt zusammen!

## 📁 Projekt-Struktur

```
mechanik-quiz/
│
├── index.html          # HTML Struktur
├── styles.css          # Styling & Animationen
├── app.js             # Game Logic & Firebase Integration
├── questions.js       # Quiz-Fragen Datenbank
└── README.md          # Diese Datei
```

## 🎮 Wie man spielt

### Als Party-Leader:
1. **Start Screen**: Namen eingeben
2. **Menu**: "Party erstellen" wählen
3. Party-Name eingeben
4. Schwierigkeitsgrad wählen
5. Auf Spieler warten
6. "Quiz starten" klicken
7. Fragen beantworten
8. Nach Ende: "Nochmal spielen" oder "Zurück zum Menü"

### Als Spieler:
1. **Start Screen**: Namen eingeben
2. **Menu**: "Party beitreten" wählen
3. Party-Name vom Leader erfragen
4. Auf Quiz-Start warten
5. Fragen beantworten
6. Ergebnisse ansehen

## 🎯 Schwierigkeitsgrade

- **Leicht**: Nur einfache Fragen (Grundlagen)
- **Normal**: Einfache + mittlere Fragen
- **Schwer**: Alle Fragen inkl. Berechnungen

## 🔧 Anpassungen

### Fragen ändern/hinzufügen
Bearbeite `questions.js`:
```javascript
{
    question: "Deine Frage?",
    answers: [
        { text: "Antwort 1", correct: true },
        { text: "Antwort 2", correct: false },
        { text: "Antwort 3", correct: false }
    ],
    difficulty: "easy", // easy, normal, hard
    category: "Kategorie"
}
```

### Timer anpassen
In `app.js`, Zeile ~520:
```javascript
const duration = 20000; // Millisekunden (20 sek)
```

### Anzahl Fragen ändern
In `app.js`, Zeile ~469:
```javascript
gameState.questions = getQuestionsByDifficulty(gameState.difficulty, 10); // Anzahl
```

### Farben anpassen
In `styles.css`:
- Background: `linear-gradient(135deg, #1a1a1a 0%, #333 100%)`
- Buttons: `border: 2px solid #fff`
- Correct: `rgba(76, 175, 80, 0.3)`
- Wrong: `rgba(244, 67, 54, 0.3)`

## 🌐 Deployment

### GitHub Pages (Kostenlos):
1. Pushe Code zu GitHub Repository
2. Gehe zu Settings → Pages
3. Wähle Branch (main) und save
4. Deine URL: `https://username.github.io/repo-name`

### Netlify (Kostenlos):
1. Drag & Drop den Ordner auf [netlify.com/drop](https://app.netlify.com/drop)
2. Oder verbinde mit GitHub für automatisches Deployment

### Vercel (Kostenlos):
1. Installiere Vercel CLI: `npm i -g vercel`
2. Im Projekt-Ordner: `vercel`
3. Folge den Anweisungen

## 🐛 Troubleshooting

### "Firebase ist nicht konfiguriert"
- Stelle sicher, dass Firebase SDK in `index.html` eingebunden ist
- Prüfe die `firebaseConfig` in `app.js`
- Kontrolliere, ob Realtime Database aktiviert ist

### "Party existiert nicht"
- Stelle sicher, dass beide Spieler denselben Party-Namen verwenden
- Groß-/Kleinschreibung beachten
- Prüfe Firebase Datenbank-Regeln

### Quiz startet nicht
- Nur der Party-Leader kann das Quiz starten
- Alle Spieler müssen in der Party sein
- Prüfe Browser-Console auf Fehler (F12)

### Timer funktioniert nicht
- Stelle sicher, dass JavaScript aktiviert ist
- Teste in einem modernen Browser (Chrome, Firefox, Edge)

## 🔒 Sicherheit (Production)

Für eine öffentliche Deployment:

1. **Firebase Rules** verschärfen:
```json
{
  "rules": {
    "parties": {
      "$partyName": {
        ".read": "auth != null || data.child('players').hasChild(auth.uid)",
        ".write": "auth != null"
      }
    }
  }
}
```

2. **API Keys** schützen:
   - Verwende Firebase App Check
   - Setze Domain-Beschränkungen in Firebase Console

3. **Rate Limiting** aktivieren in Firebase

## 📝 Lizenz

Dieses Projekt ist Open Source und frei verwendbar für Bildungszwecke.

## 🤝 Contributing

Verbesserungsvorschläge und Pull Requests sind willkommen!

1. Fork das Projekt
2. Erstelle einen Feature Branch
3. Commit deine Änderungen
4. Push zum Branch
5. Öffne einen Pull Request

## 💡 Ideen für Erweiterungen

- [ ] Sound-Effekte für richtige/falsche Antworten
- [ ] Avatar-Auswahl für Spieler
- [ ] Achievements System
- [ ] Verschiedene Quiz-Kategorien
- [ ] Bestenliste (Highscores)
- [ ] Chat-Funktion in der Lobby
- [ ] Power-Ups während des Quiz
- [ ] Zeitbasierte Bonus-Punkte

## 📧 Support

Bei Fragen oder Problemen:
- Öffne ein Issue auf GitHub
- Überprüfe die Browser-Konsole (F12)
- Teste zuerst im Offline-Modus

---

**Viel Spaß beim Lernen und Spielen! 🎓🎮**
