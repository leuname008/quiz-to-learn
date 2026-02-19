# 🔥 Firebase Setup Guide

Schritt-für-Schritt Anleitung zur Aktivierung des Multiplayer-Modus.

## 📋 Voraussetzungen

- Google-Account
- Moderner Web-Browser
- Code-Editor (VS Code empfohlen)

## 🚀 Setup in 5 Minuten

### Schritt 1: Firebase Projekt erstellen

1. Öffne [Firebase Console](https://console.firebase.google.com/)
2. Klicke auf **"Projekt hinzufügen"** oder **"Create a project"**
3. Projekt-Name eingeben (z.B. "mechanik-quiz")
4. Google Analytics optional → **Weiter**
5. Warte bis Projekt erstellt ist → **Weiter**

### Schritt 2: Realtime Database aktivieren

1. Im Firebase-Menü links: **"Build"** → **"Realtime Database"**
2. Klicke **"Create Database"**
3. Wähle eine Region (z.B. "europe-west1")
4. Sicherheitsregeln: **"Start in test mode"** auswählen
5. Klicke **"Enable"**

⚠️ **Wichtig**: Test-Modus läuft 30 Tage, danach Regeln anpassen!

### Schritt 3: Web-App registrieren

1. In der Projektübersicht: Klicke auf **Web-Icon** (`</>`)
2. App-Spitznamen eingeben (z.B. "Mechanik Quiz Web")
3. **Firebase Hosting** optional (später)
4. Klicke **"App registrieren"**
5. **Kopiere die Firebase-Konfiguration** (erscheint auf dem Bildschirm)

Beispiel:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyAbc123...",
  authDomain: "mechanik-quiz-abc123.firebaseapp.com",
  databaseURL: "https://mechanik-quiz-abc123-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "mechanik-quiz-abc123",
  storageBucket: "mechanik-quiz-abc123.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### Schritt 4: Config in Code einfügen

#### Variante A: index.html verwenden

1. Öffne `index.html` in deinem Editor
2. Füge **vor** `</body>` folgende Zeilen ein:

```html
<!-- Firebase SDK -->
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>

<!-- Your existing script -->
<script type="module" src="app.js"></script>
```

3. Öffne `app.js`
4. Ersetze die `firebaseConfig` (Zeile 4-11) mit deiner kopierten Konfiguration:

```javascript
// Ersetze dies:
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    // ...
};

// Mit deiner echten Config:
const firebaseConfig = {
    apiKey: "AIzaSyAbc123...",
    authDomain: "mechanik-quiz-abc123.firebaseapp.com",
    databaseURL: "https://mechanik-quiz-abc123-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "mechanik-quiz-abc123",
    storageBucket: "mechanik-quiz-abc123.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123"
};
```

5. Speichere beide Dateien

### Schritt 5: Datenbank-Regeln setzen

1. Zurück in Firebase Console → **Realtime Database** → Tab **"Regeln"**
2. Ersetze die Regeln mit:

```json
{
  "rules": {
    "parties": {
      "$partyName": {
        ".read": true,
        ".write": true,
        ".indexOn": ["status", "leader"]
      }
    }
  }
}
```

3. Klicke **"Veröffentlichen"**

⚠️ **Sicherheitshinweis**: Diese Regeln sind für Entwicklung/Testing. Siehe unten für Production-Regeln.

### Schritt 6: Testen!

1. Öffne `index.html` in zwei verschiedenen Browser-Tabs (oder Browser)
2. Tab 1:
   - Name eingeben → Start
   - "Party erstellen" → Party-Name "test123"
   - Schwierigkeit wählen
   - Warte auf Spieler

3. Tab 2:
   - Name eingeben → Start  
   - "Party beitreten" → "test123" eingeben
   - Sollte nun in der Lobby erscheinen!

4. Tab 1: "Quiz starten" → Beide spielen zusammen!

## ✅ Erfolgskontrolle

- ✅ In der Browser-Console (F12) sollte stehen: `Firebase Status: Verbunden`
- ✅ Kein `⚠️ Firebase ist nicht konfiguriert` Warnung
- ✅ In Firebase Console → Realtime Database siehst du Einträge unter `parties/`

## 🐛 Häufige Probleme

### "Firebase is not defined"
**Lösung**: Firebase SDK nicht eingebunden
- Prüfe ob die `<script>`-Tags in `index.html` vorhanden sind
- Stelle sicher, dass sie **vor** `app.js` stehen

### "Permission denied"
**Lösung**: Datenbank-Regeln falsch
- Gehe zu Firebase Console → Realtime Database → Regeln
- Setze Regeln wie in Schritt 5
- Klicke "Veröffentlichen"

### "Party existiert nicht" obwohl erstellt
**Lösung**: Falsche Database URL
- Prüfe `databaseURL` in `firebaseConfig`
- Muss mit deinem Projekt übereinstimmen
- Format: `https://PROJECT-ID-default-rtdb.REGION.firebasedatabase.app`

### CORS-Fehler beim lokalen Testen
**Lösung**: Verwende lokalen Server
```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve

# VS Code: "Live Server" Extension
```
Dann öffne `http://localhost:8000`

## 🔒 Production-Regeln (wichtig!)

Für öffentliches Deployment sichere Regeln verwenden:

```json
{
  "rules": {
    "parties": {
      "$partyName": {
        ".read": "data.exists()",
        ".write": "!data.exists() || data.child('players').hasChild(newData.child('leader').val())",
        "players": {
          "$playerId": {
            ".write": "$playerId === newData.child('id').val()"
          }
        },
        ".indexOn": ["status", "leader"]
      }
    }
  }
}
```

Zusätzlich:
1. **API-Key Restriktionen** in Google Cloud Console
2. **Firebase App Check** aktivieren
3. **Rate Limiting** für Database Zugriffe

## 🌐 Deployment

### GitHub Pages
1. Code zu GitHub pushen
2. Settings → Pages → Branch auswählen → Save
3. URL: `https://USERNAME.github.io/REPO-NAME`

### Netlify
1. Account erstellen auf [netlify.com](https://www.netlify.com)
2. "New site from Git" oder Drag & Drop
3. Deploy! → Erhalte URL

### Firebase Hosting
```bash
# Firebase CLI installieren
npm install -g firebase-tools

# Login
firebase login

# Projekt initialisieren
firebase init hosting

# Deployen
firebase deploy
```

## 📊 Monitoring

Firebase Console bietet:
- **Realtime Database**: Siehe aktive Parties und Spieler
- **Usage**: Prüfe Reads/Writes (kostenlos: 100k/Tag)
- **Rules**: Teste und validiere Sicherheitsregeln

## 💡 Tipps

1. **Development**: Test-Mode Regeln OK
2. **Production**: Sichere Regeln + App Check
3. **Kosten**: Free Tier reicht für kleine Gruppen (10k gleichzeitige Verbindungen)
4. **Backup**: Firebase Console → Realtime Database → Export

## 🆘 Support

### Firebase Dokumentation
- [Realtime Database Guide](https://firebase.google.com/docs/database/web/start)
- [Security Rules](https://firebase.google.com/docs/database/security)

### Community
- [Stack Overflow - Firebase](https://stackoverflow.com/questions/tagged/firebase)
- [Firebase Community](https://firebase.google.com/community)

### Projekt-spezifisch
- Öffne Browser Console (F12) für Error-Messages
- Prüfe Firebase Console → Realtime Database für Daten
- Teste erst im Offline-Modus (`demo.html`)

---

**Ready? Los geht's! 🚀**

Öffne `index.html` und teste dein Multiplayer-Quiz!
