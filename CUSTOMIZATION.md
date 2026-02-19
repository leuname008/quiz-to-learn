# 🎨 Customization Guide

Passe das Mechanik Quiz nach deinen Wünschen an!

## 🎯 Quick Tweaks

### Farben ändern

**Background Gradient** (`styles.css`, Zeile 9):
```css
background: linear-gradient(135deg, #1a1a1a 0%, #333 100%);

/* Beispiele: */
/* Blau-Schwarz: */
background: linear-gradient(135deg, #0a192f 0%, #1e3a5f 100%);

/* Lila-Schwarz: */
background: linear-gradient(135deg, #1a0033 0%, #330066 100%);

/* Grün-Schwarz: */
background: linear-gradient(135deg, #001a00 0%, #003300 100%);
```

**Button-Farben** (`styles.css`, Zeile 129):
```css
/* Standard weiß: */
.btn {
    border: 2px solid #fff;
    color: #fff;
}

/* Cyan Akzent: */
.btn {
    border: 2px solid #00ffff;
    color: #00ffff;
}

/* Orange Akzent: */
.btn {
    border: 2px solid #ff9500;
    color: #ff9500;
}
```

**Feedback-Farben** (`styles.css`, Zeilen 368-375):
```css
/* Richtige Antwort - Standard Grün: */
.answer-btn.correct {
    background: rgba(76, 175, 80, 0.3);
    border-color: #4CAF50;
}

/* Alternativ Cyan: */
.answer-btn.correct {
    background: rgba(0, 255, 255, 0.3);
    border-color: #00ffff;
}

/* Falsche Antwort - Standard Rot: */
.answer-btn.wrong {
    background: rgba(244, 67, 54, 0.3);
    border-color: #f44336;
}

/* Alternativ Orange: */
.answer-btn.wrong {
    background: rgba(255, 149, 0, 0.3);
    border-color: #ff9500;
}
```

### Schriftart ändern

**Andere Google Font** (`index.html`, Zeile 8):
```html
<!-- Ersetze Montserrat: -->
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;600;700&display=swap" rel="stylesheet">

<!-- Oder Poppins: -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">

<!-- Oder Inter: -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">
```

Dann in `styles.css` (Zeile 6):
```css
font-family: 'Roboto', sans-serif;  /* oder Poppins, Inter, etc. */
```

### Timer-Dauer anpassen

**Pro Frage** (`app.js`, Zeile 520 oder `demo.html`, Zeile 163):
```javascript
const duration = 20000; // Millisekunden

// Beispiele:
const duration = 15000; // 15 Sekunden
const duration = 30000; // 30 Sekunden
const duration = 10000; // 10 Sekunden (schwer!)
```

### Anzahl Fragen ändern

**Fragen pro Quiz** (`app.js`, Zeile 469):
```javascript
gameState.questions = getQuestionsByDifficulty(gameState.difficulty, 10);

// Ändere zu:
gameState.questions = getQuestionsByDifficulty(gameState.difficulty, 15); // 15 Fragen
gameState.questions = getQuestionsByDifficulty(gameState.difficulty, 5);  // 5 Fragen
```

### Punkte-System ändern

**Punkte pro richtiger Antwort** (`app.js`, Zeile 540):
```javascript
gameState.scores[gameState.playerId] = (gameState.scores[gameState.playerId] || 0) + 100;

// Ändere zu:
+ 50;   // 50 Punkte
+ 200;  // 200 Punkte
+ 1000; // 1000 Punkte
```

**Zeitbasierte Bonus-Punkte** (Füge nach Zeile 540 ein):
```javascript
// Bonus für schnelle Antworten
const timeRemaining = parseFloat(timerFill.style.width);
const timeBonus = Math.floor(timeRemaining * 2); // 0-200 Bonus
gameState.scores[gameState.playerId] += timeBonus;
```

## 📝 Fragen verwalten

### Neue Frage hinzufügen

In `questions.js` am Ende des Arrays einfügen:
```javascript
{
    question: "Was ist Reibung?",
    answers: [
        { text: "Eine Kraft, die Bewegung bremst", correct: true },
        { text: "Eine Art von Energie", correct: false },
        { text: "Ein physikalisches Gesetz", correct: false }
    ],
    difficulty: "easy",  // easy, normal, hard
    category: "Reibung"
}
```

### Bestehende Frage bearbeiten

Finde die Frage in `questions.js` und ändere:
```javascript
{
    question: "NEUE Frage?",  // ← Frage ändern
    answers: [
        { text: "Neue Antwort 1", correct: true },   // ← Antworten ändern
        { text: "Neue Antwort 2", correct: false },
        { text: "Neue Antwort 3", correct: false }
    ],
    difficulty: "hard",  // ← Schwierigkeit ändern
    category: "Neue Kategorie"  // ← Kategorie ändern
}
```

### Frage löschen

Entferne den gesamten Block inkl. `{ ... },` aus dem Array.

### Mehr als 3 Antworten

Im `answers` Array weitere Antworten hinzufügen:
```javascript
answers: [
    { text: "Antwort 1", correct: false },
    { text: "Antwort 2", correct: true },
    { text: "Antwort 3", correct: false },
    { text: "Antwort 4", correct: false },  // ← Neu!
    { text: "Antwort 5", correct: false }   // ← Neu!
]
```

## 🎭 UI-Anpassungen

### Titel ändern

**Start-Screen** (`index.html`, Zeile 23):
```html
<h1 class="title">Mechanik Quiz</h1>
<!-- Ändere zu: -->
<h1 class="title">Physik Master</h1>
```

**Browser-Tab** (`index.html`, Zeile 6):
```html
<title>Mechanik Quiz - Multiplayer</title>
<!-- Ändere zu: -->
<title>Dein Titel hier</title>
```

### Untertitel ändern

In `index.html`, Zeile 24:
```html
<p class="subtitle">Lerne Mechanik spielerisch!</p>
<!-- Ändere zu: -->
<p class="subtitle">Dein neuer Untertitel!</p>
```

### Animationsgeschwindigkeit

**Screen-Transitions** (`styles.css`, Zeile 24-45):
```css
animation: fadeIn 0.5s ease-in-out forwards;

/* Schneller: */
animation: fadeIn 0.3s ease-in-out forwards;

/* Langsamer: */
animation: fadeIn 0.8s ease-in-out forwards;
```

**Button-Hover** (`styles.css`, Zeile 134):
```css
transition: all 0.3s ease;

/* Instant: */
transition: all 0.1s ease;

/* Smooth: */
transition: all 0.5s ease;
```

### Emoji ändern

**Trophäe** (`index.html`, Zeile 116):
```html
<div class="trophy">🏆</div>

<!-- Alternativen: -->
<div class="trophy">🎓</div>  <!-- Graduation -->
<div class="trophy">⭐</div>  <!-- Star -->
<div class="trophy">👑</div>  <!-- Crown -->
<div class="trophy">🥇</div>  <!-- Gold Medal -->
```

## 🔧 Erweiterte Anpassungen

### Kategorien-Anzeige

Zeige Frage-Kategorie an. In `app.js` nach Zeile 504:
```javascript
quizScreen.questionText.textContent = question.question;

// Neu hinzufügen:
const categoryTag = document.createElement('div');
categoryTag.style.cssText = 'font-size: 0.9rem; opacity: 0.7; margin-bottom: 1rem;';
categoryTag.textContent = '📚 ' + question.category;
quizScreen.questionText.parentElement.insertBefore(categoryTag, quizScreen.questionText);
```

### Fortschrittsbalken

Zeige Quiz-Fortschritt visuell. In `styles.css` hinzufügen:
```css
.progress-bar {
    width: 100%;
    height: 4px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 2px;
    margin-bottom: 1rem;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #4CAF50, #00ffff);
    transition: width 0.5s ease;
}
```

Dann in `app.js`, Funktion `showQuestion()`:
```javascript
const progress = ((gameState.currentQuestionIndex + 1) / gameState.questions.length) * 100;
document.querySelector('.progress-fill').style.width = progress + '%';
```

### Sound-Effekte

Füge Audio-Feedback hinzu. In `index.html` vor `</body>`:
```html
<audio id="correct-sound" src="correct.mp3" preload="auto"></audio>
<audio id="wrong-sound" src="wrong.mp3" preload="auto"></audio>
```

In `app.js`, Funktion `selectAnswer()`:
```javascript
if (isCorrect) {
    btnElement.classList.add('correct');
    document.getElementById('correct-sound').play();  // ← Neu
} else {
    btnElement.classList.add('wrong');
    document.getElementById('wrong-sound').play();    // ← Neu
}
```

**Sound-Dateien**:
- [Free Sound Effects](https://freesound.org/)
- [Zapsplat](https://www.zapsplat.com/)

### Partikel-Effekt bei richtige Antwort

CSS Animation in `styles.css`:
```css
@keyframes confetti {
    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
    100% { transform: translateY(-100vh) rotate(720deg); opacity: 0; }
}

.confetti {
    position: fixed;
    width: 10px;
    height: 10px;
    background: #FFD700;
    animation: confetti 2s ease-out forwards;
    pointer-events: none;
}
```

JavaScript in `app.js`, Funktion `selectAnswer()`:
```javascript
if (isCorrect) {
    btnElement.classList.add('correct');
    
    // Konfetti-Effekt
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = ['#FFD700', '#FF6347', '#4CAF50', '#00ffff'][Math.floor(Math.random() * 4)];
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 2000);
    }
}
```

### Streak-System

Zähle aufeinanderfolgende richtige Antworten. In `app.js` bei `gameState`:
```javascript
let gameState = {
    // ... existing properties
    streak: 0,         // ← Neu
    maxStreak: 0       // ← Neu
};
```

In `selectAnswer()`:
```javascript
if (isCorrect) {
    gameState.streak++;
    gameState.maxStreak = Math.max(gameState.maxStreak, gameState.streak);
    
    // Streak-Bonus
    const streakBonus = gameState.streak * 10;
    gameState.scores[gameState.playerId] += streakBonus;
    
    showMessage(`🔥 ${gameState.streak}x Streak! +${streakBonus} Bonus`);
} else {
    gameState.streak = 0;
}
```

### Dark/Light Mode Toggle

CSS-Variablen in `styles.css`:
```css
:root {
    --bg-start: #1a1a1a;
    --bg-end: #333;
    --text-color: #fff;
    --border-color: #fff;
}

[data-theme="light"] {
    --bg-start: #f0f0f0;
    --bg-end: #ffffff;
    --text-color: #1a1a1a;
    --border-color: #1a1a1a;
}

body {
    background: linear-gradient(135deg, var(--bg-start) 0%, var(--bg-end) 100%);
    color: var(--text-color);
}
```

Toggle-Button in `index.html`:
```html
<button id="theme-toggle" style="position: fixed; top: 20px; right: 20px; 
    padding: 10px 20px; background: transparent; border: 2px solid var(--border-color); 
    color: var(--text-color); border-radius: 8px; cursor: pointer;">
    🌙/☀️
</button>
```

JavaScript:
```javascript
document.getElementById('theme-toggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', current === 'light' ? 'dark' : 'light');
});
```

## 🎓 Neue Quiz-Themen

### Andere Fächer erstellen

1. Kopiere `questions.js` → `questions-physik.js`
2. Ändere Fragen für neues Thema
3. In `app.js` oder `demo.html`:
```javascript
// import { getQuestionsByDifficulty } from './questions.js';
import { getQuestionsByDifficulty } from './questions-physik.js'; // ← Neu
```

### Themen-Auswahl im Menü

HTML in `index.html` im Menu-Screen:
```html
<div class="theme-selector">
    <h3>Thema wählen:</h3>
    <button class="btn btn-difficulty active" data-theme="mechanik">Mechanik</button>
    <button class="btn btn-difficulty" data-theme="optik">Optik</button>
    <button class="btn btn-difficulty" data-theme="elektrik">Elektrik</button>
</div>
```

JavaScript:
```javascript
let currentQuestionFile = './questions.js';

document.querySelectorAll('[data-theme]').forEach(btn => {
    btn.addEventListener('click', () => {
        currentQuestionFile = `./questions-${btn.dataset.theme}.js`;
        // Import dynamic
        import(currentQuestionFile).then(module => {
            getQuestionsByDifficulty = module.getQuestionsByDifficulty;
        });
    });
});
```

## 📊 Analytics hinzufügen

Track Spielstatistiken mit localStorage:
```javascript
// Nach jedem Quiz in app.js
function saveStats() {
    const stats = JSON.parse(localStorage.getItem('quiz-stats') || '{}');
    stats.totalGames = (stats.totalGames || 0) + 1;
    stats.totalScore = (stats.totalScore || 0) + gameState.score;
    stats.bestScore = Math.max(stats.bestScore || 0, gameState.score);
    localStorage.setItem('quiz-stats', JSON.stringify(stats));
}

// Anzeige im End-Screen
function showStats() {
    const stats = JSON.parse(localStorage.getItem('quiz-stats') || '{}');
    document.getElementById('stats-display').innerHTML = `
        <h3>Deine Statistiken</h3>
        <p>Gespielte Quiz: ${stats.totalGames || 0}</p>
        <p>Durchschnitt: ${Math.round((stats.totalScore || 0) / (stats.totalGames || 1))}</p>
        <p>Bestleistung: ${stats.bestScore || 0}</p>
    `;
}
```

## 🚀 Performance-Optimierung

### Bilder lazy-loaden
```html
<img src="image.jpg" loading="lazy" alt="Description">
```

### CSS minimieren
Verwende CSS Minifier: [CSS Minifier](https://cssminifier.com/)

### JavaScript bundeln
```bash
# Mit Vite
npm install -D vite
npx vite build
```

## 💡 Weitere Ideen

- [ ] Leaderboard mit Top 10 Spielern
- [ ] Avatar-Auswahl mit Emojis
- [ ] Chat-System in Lobby
- [ ] Team-Modus (2vs2)
- [ ] Powerups (50:50, Extra Zeit)
- [ ] Daily Challenge
- [ ] Achievement-System
- [ ] Export von Statistiken als PDF

---

**Happy Customizing! 🎨✨**

Wenn du Hilfe brauchst, check die Browser Console (F12) für Errors!
