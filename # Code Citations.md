# Code Citations

## License: unknown
https://github.com/Angel-mae-cuison/AngelMae/blob/af861dd7f7b11b64c63caa7b34439f84dcf94d6d/firebase.html

```
Ah, verstanden! Um dein Spiel **online im Web** multiplayer-fähig zu machen, musst du folgende Änderungen in deiner `app.js` vornehmen:

````javascript
// filepath: c:\Users\emanu\Documents\Website\Game\app.js

// ...existing code...

// Firebase Konfiguration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.REGION.firebasedatabase.app",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_ID",
    appId: "YOUR_APP_ID"
};

// Firebase initialisieren
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Globale Variablen für Multiplayer
let currentPartyName = null;
let currentPlayerId = null;
let allPlayers = [];
let partyRef = null;

// Party erstellen
async function createParty(partyName, difficulty) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    await partyRef.set({
        status: 'waiting',
        leader: currentPlayerId,
        difficulty: difficulty,
        createdAt: Date.now()
    });
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party beitreten
async function joinParty(partyName) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party überwachen (Echtzeit-Updates)
function listenToParty() {
    partyRef.on('value', (snapshot) => {
        const partyData = snapshot.val();
        
        if (!partyData) return;
        
        // Alle Spieler aktualisieren
        if (partyData.players) {
            allPlayers = Object.values(partyData.players);
            updatePlayerDisplay();
        }
        
        // Status überwachen
        if (partyData.status === 'playing') {
            if (partyData.currentQuestion !== undefined) {
                handleQuestionChange(partyData.currentQuestion);
            }
            if (partyData.currentPlayer !== undefined) {
                handlePlayerTurn(partyData.currentPlayer);
            }
        }
    });
}

// Quiz starten (nur Leader)
async function startQuiz() {
    if (currentPlayerId !== /* leader id */) return;
    
    await partyRef.update({
        status: 'playing',
        currentQuestion: 0,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Antwort absenden
async function submitAnswer(questionIndex, answerIndex) {
    const playerIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    
    await partyRef.child('answers').child(questionIndex).child(currentPlayerId).set({
        playerId: currentPlayerId,
        answerIndex: answerIndex,
        timestamp: Date.now()
    });
    
    // Nächster Spieler wenn falsch
    const isCorrect = checkAnswer(questionIndex, answerIndex);
    if (!isCorrect) {
        await moveToNextPlayer();
    } else {
        await moveToNextQuestion();
    }
}

// Zum nächsten Spieler wechseln
async function moveToNextPlayer() {
    const currentIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    const nextIndex = (currentIndex + 1) % allPlayers.length;
    
    await partyRef.update({
        currentPlayer: nextIndex,
        questionStartTime: Date.now()
    });
}

// Zur nächsten Frage wechseln
async function moveToNextQuestion() {
    const partyData = (await partyRef.once('value')).val();
    const nextQuestion = (partyData.currentQuestion || 0) + 1;
    
    await partyRef.update({
        currentQuestion: nextQuestion,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Spieler anzeigen
function updatePlayerDisplay() {
    const playerList = document.getElementById('player-list');
    playerList.innerHTML = allPlayers.map((player, index) => `
        <div class="player-badge ${player.id === currentPlayerId ? 'active' : ''}">
            <span class="player-name">${player.name}</span>
            <span class="player-score">${player.score}pts</span>
        </div>
    `).join('');
}

// Hilfsfunktion
function generatePlayerId() {
    return 'player_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// ...existing code...
````

**Wichtig:**

1. **Firebase SDK in `index.html` einbinden** (vor `</body>`):
```html
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>
```

2. **Firebase
```


## License: unknown
https://github.com/Angel-mae-cuison/AngelMae/blob/af861dd7f7b11b64c63caa7b34439f84dcf94d6d/firebase.html

```
Ah, verstanden! Um dein Spiel **online im Web** multiplayer-fähig zu machen, musst du folgende Änderungen in deiner `app.js` vornehmen:

````javascript
// filepath: c:\Users\emanu\Documents\Website\Game\app.js

// ...existing code...

// Firebase Konfiguration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.REGION.firebasedatabase.app",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_ID",
    appId: "YOUR_APP_ID"
};

// Firebase initialisieren
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Globale Variablen für Multiplayer
let currentPartyName = null;
let currentPlayerId = null;
let allPlayers = [];
let partyRef = null;

// Party erstellen
async function createParty(partyName, difficulty) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    await partyRef.set({
        status: 'waiting',
        leader: currentPlayerId,
        difficulty: difficulty,
        createdAt: Date.now()
    });
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party beitreten
async function joinParty(partyName) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party überwachen (Echtzeit-Updates)
function listenToParty() {
    partyRef.on('value', (snapshot) => {
        const partyData = snapshot.val();
        
        if (!partyData) return;
        
        // Alle Spieler aktualisieren
        if (partyData.players) {
            allPlayers = Object.values(partyData.players);
            updatePlayerDisplay();
        }
        
        // Status überwachen
        if (partyData.status === 'playing') {
            if (partyData.currentQuestion !== undefined) {
                handleQuestionChange(partyData.currentQuestion);
            }
            if (partyData.currentPlayer !== undefined) {
                handlePlayerTurn(partyData.currentPlayer);
            }
        }
    });
}

// Quiz starten (nur Leader)
async function startQuiz() {
    if (currentPlayerId !== /* leader id */) return;
    
    await partyRef.update({
        status: 'playing',
        currentQuestion: 0,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Antwort absenden
async function submitAnswer(questionIndex, answerIndex) {
    const playerIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    
    await partyRef.child('answers').child(questionIndex).child(currentPlayerId).set({
        playerId: currentPlayerId,
        answerIndex: answerIndex,
        timestamp: Date.now()
    });
    
    // Nächster Spieler wenn falsch
    const isCorrect = checkAnswer(questionIndex, answerIndex);
    if (!isCorrect) {
        await moveToNextPlayer();
    } else {
        await moveToNextQuestion();
    }
}

// Zum nächsten Spieler wechseln
async function moveToNextPlayer() {
    const currentIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    const nextIndex = (currentIndex + 1) % allPlayers.length;
    
    await partyRef.update({
        currentPlayer: nextIndex,
        questionStartTime: Date.now()
    });
}

// Zur nächsten Frage wechseln
async function moveToNextQuestion() {
    const partyData = (await partyRef.once('value')).val();
    const nextQuestion = (partyData.currentQuestion || 0) + 1;
    
    await partyRef.update({
        currentQuestion: nextQuestion,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Spieler anzeigen
function updatePlayerDisplay() {
    const playerList = document.getElementById('player-list');
    playerList.innerHTML = allPlayers.map((player, index) => `
        <div class="player-badge ${player.id === currentPlayerId ? 'active' : ''}">
            <span class="player-name">${player.name}</span>
            <span class="player-score">${player.score}pts</span>
        </div>
    `).join('');
}

// Hilfsfunktion
function generatePlayerId() {
    return 'player_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// ...existing code...
````

**Wichtig:**

1. **Firebase SDK in `index.html` einbinden** (vor `</body>`):
```html
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>
```

2. **Firebase
```


## License: unknown
https://github.com/Angel-mae-cuison/AngelMae/blob/af861dd7f7b11b64c63caa7b34439f84dcf94d6d/firebase.html

```
Ah, verstanden! Um dein Spiel **online im Web** multiplayer-fähig zu machen, musst du folgende Änderungen in deiner `app.js` vornehmen:

````javascript
// filepath: c:\Users\emanu\Documents\Website\Game\app.js

// ...existing code...

// Firebase Konfiguration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.REGION.firebasedatabase.app",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_ID",
    appId: "YOUR_APP_ID"
};

// Firebase initialisieren
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Globale Variablen für Multiplayer
let currentPartyName = null;
let currentPlayerId = null;
let allPlayers = [];
let partyRef = null;

// Party erstellen
async function createParty(partyName, difficulty) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    await partyRef.set({
        status: 'waiting',
        leader: currentPlayerId,
        difficulty: difficulty,
        createdAt: Date.now()
    });
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party beitreten
async function joinParty(partyName) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party überwachen (Echtzeit-Updates)
function listenToParty() {
    partyRef.on('value', (snapshot) => {
        const partyData = snapshot.val();
        
        if (!partyData) return;
        
        // Alle Spieler aktualisieren
        if (partyData.players) {
            allPlayers = Object.values(partyData.players);
            updatePlayerDisplay();
        }
        
        // Status überwachen
        if (partyData.status === 'playing') {
            if (partyData.currentQuestion !== undefined) {
                handleQuestionChange(partyData.currentQuestion);
            }
            if (partyData.currentPlayer !== undefined) {
                handlePlayerTurn(partyData.currentPlayer);
            }
        }
    });
}

// Quiz starten (nur Leader)
async function startQuiz() {
    if (currentPlayerId !== /* leader id */) return;
    
    await partyRef.update({
        status: 'playing',
        currentQuestion: 0,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Antwort absenden
async function submitAnswer(questionIndex, answerIndex) {
    const playerIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    
    await partyRef.child('answers').child(questionIndex).child(currentPlayerId).set({
        playerId: currentPlayerId,
        answerIndex: answerIndex,
        timestamp: Date.now()
    });
    
    // Nächster Spieler wenn falsch
    const isCorrect = checkAnswer(questionIndex, answerIndex);
    if (!isCorrect) {
        await moveToNextPlayer();
    } else {
        await moveToNextQuestion();
    }
}

// Zum nächsten Spieler wechseln
async function moveToNextPlayer() {
    const currentIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    const nextIndex = (currentIndex + 1) % allPlayers.length;
    
    await partyRef.update({
        currentPlayer: nextIndex,
        questionStartTime: Date.now()
    });
}

// Zur nächsten Frage wechseln
async function moveToNextQuestion() {
    const partyData = (await partyRef.once('value')).val();
    const nextQuestion = (partyData.currentQuestion || 0) + 1;
    
    await partyRef.update({
        currentQuestion: nextQuestion,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Spieler anzeigen
function updatePlayerDisplay() {
    const playerList = document.getElementById('player-list');
    playerList.innerHTML = allPlayers.map((player, index) => `
        <div class="player-badge ${player.id === currentPlayerId ? 'active' : ''}">
            <span class="player-name">${player.name}</span>
            <span class="player-score">${player.score}pts</span>
        </div>
    `).join('');
}

// Hilfsfunktion
function generatePlayerId() {
    return 'player_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// ...existing code...
````

**Wichtig:**

1. **Firebase SDK in `index.html` einbinden** (vor `</body>`):
```html
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>
```

2. **Firebase
```


## License: unknown
https://github.com/Angel-mae-cuison/AngelMae/blob/af861dd7f7b11b64c63caa7b34439f84dcf94d6d/firebase.html

```
Ah, verstanden! Um dein Spiel **online im Web** multiplayer-fähig zu machen, musst du folgende Änderungen in deiner `app.js` vornehmen:

````javascript
// filepath: c:\Users\emanu\Documents\Website\Game\app.js

// ...existing code...

// Firebase Konfiguration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.REGION.firebasedatabase.app",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_ID",
    appId: "YOUR_APP_ID"
};

// Firebase initialisieren
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Globale Variablen für Multiplayer
let currentPartyName = null;
let currentPlayerId = null;
let allPlayers = [];
let partyRef = null;

// Party erstellen
async function createParty(partyName, difficulty) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    await partyRef.set({
        status: 'waiting',
        leader: currentPlayerId,
        difficulty: difficulty,
        createdAt: Date.now()
    });
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party beitreten
async function joinParty(partyName) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party überwachen (Echtzeit-Updates)
function listenToParty() {
    partyRef.on('value', (snapshot) => {
        const partyData = snapshot.val();
        
        if (!partyData) return;
        
        // Alle Spieler aktualisieren
        if (partyData.players) {
            allPlayers = Object.values(partyData.players);
            updatePlayerDisplay();
        }
        
        // Status überwachen
        if (partyData.status === 'playing') {
            if (partyData.currentQuestion !== undefined) {
                handleQuestionChange(partyData.currentQuestion);
            }
            if (partyData.currentPlayer !== undefined) {
                handlePlayerTurn(partyData.currentPlayer);
            }
        }
    });
}

// Quiz starten (nur Leader)
async function startQuiz() {
    if (currentPlayerId !== /* leader id */) return;
    
    await partyRef.update({
        status: 'playing',
        currentQuestion: 0,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Antwort absenden
async function submitAnswer(questionIndex, answerIndex) {
    const playerIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    
    await partyRef.child('answers').child(questionIndex).child(currentPlayerId).set({
        playerId: currentPlayerId,
        answerIndex: answerIndex,
        timestamp: Date.now()
    });
    
    // Nächster Spieler wenn falsch
    const isCorrect = checkAnswer(questionIndex, answerIndex);
    if (!isCorrect) {
        await moveToNextPlayer();
    } else {
        await moveToNextQuestion();
    }
}

// Zum nächsten Spieler wechseln
async function moveToNextPlayer() {
    const currentIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    const nextIndex = (currentIndex + 1) % allPlayers.length;
    
    await partyRef.update({
        currentPlayer: nextIndex,
        questionStartTime: Date.now()
    });
}

// Zur nächsten Frage wechseln
async function moveToNextQuestion() {
    const partyData = (await partyRef.once('value')).val();
    const nextQuestion = (partyData.currentQuestion || 0) + 1;
    
    await partyRef.update({
        currentQuestion: nextQuestion,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Spieler anzeigen
function updatePlayerDisplay() {
    const playerList = document.getElementById('player-list');
    playerList.innerHTML = allPlayers.map((player, index) => `
        <div class="player-badge ${player.id === currentPlayerId ? 'active' : ''}">
            <span class="player-name">${player.name}</span>
            <span class="player-score">${player.score}pts</span>
        </div>
    `).join('');
}

// Hilfsfunktion
function generatePlayerId() {
    return 'player_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// ...existing code...
````

**Wichtig:**

1. **Firebase SDK in `index.html` einbinden** (vor `</body>`):
```html
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>
```

2. **Firebase
```


## License: unknown
https://github.com/Angel-mae-cuison/AngelMae/blob/af861dd7f7b11b64c63caa7b34439f84dcf94d6d/firebase.html

```
Ah, verstanden! Um dein Spiel **online im Web** multiplayer-fähig zu machen, musst du folgende Änderungen in deiner `app.js` vornehmen:

````javascript
// filepath: c:\Users\emanu\Documents\Website\Game\app.js

// ...existing code...

// Firebase Konfiguration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.REGION.firebasedatabase.app",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_ID",
    appId: "YOUR_APP_ID"
};

// Firebase initialisieren
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Globale Variablen für Multiplayer
let currentPartyName = null;
let currentPlayerId = null;
let allPlayers = [];
let partyRef = null;

// Party erstellen
async function createParty(partyName, difficulty) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    await partyRef.set({
        status: 'waiting',
        leader: currentPlayerId,
        difficulty: difficulty,
        createdAt: Date.now()
    });
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party beitreten
async function joinParty(partyName) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party überwachen (Echtzeit-Updates)
function listenToParty() {
    partyRef.on('value', (snapshot) => {
        const partyData = snapshot.val();
        
        if (!partyData) return;
        
        // Alle Spieler aktualisieren
        if (partyData.players) {
            allPlayers = Object.values(partyData.players);
            updatePlayerDisplay();
        }
        
        // Status überwachen
        if (partyData.status === 'playing') {
            if (partyData.currentQuestion !== undefined) {
                handleQuestionChange(partyData.currentQuestion);
            }
            if (partyData.currentPlayer !== undefined) {
                handlePlayerTurn(partyData.currentPlayer);
            }
        }
    });
}

// Quiz starten (nur Leader)
async function startQuiz() {
    if (currentPlayerId !== /* leader id */) return;
    
    await partyRef.update({
        status: 'playing',
        currentQuestion: 0,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Antwort absenden
async function submitAnswer(questionIndex, answerIndex) {
    const playerIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    
    await partyRef.child('answers').child(questionIndex).child(currentPlayerId).set({
        playerId: currentPlayerId,
        answerIndex: answerIndex,
        timestamp: Date.now()
    });
    
    // Nächster Spieler wenn falsch
    const isCorrect = checkAnswer(questionIndex, answerIndex);
    if (!isCorrect) {
        await moveToNextPlayer();
    } else {
        await moveToNextQuestion();
    }
}

// Zum nächsten Spieler wechseln
async function moveToNextPlayer() {
    const currentIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    const nextIndex = (currentIndex + 1) % allPlayers.length;
    
    await partyRef.update({
        currentPlayer: nextIndex,
        questionStartTime: Date.now()
    });
}

// Zur nächsten Frage wechseln
async function moveToNextQuestion() {
    const partyData = (await partyRef.once('value')).val();
    const nextQuestion = (partyData.currentQuestion || 0) + 1;
    
    await partyRef.update({
        currentQuestion: nextQuestion,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Spieler anzeigen
function updatePlayerDisplay() {
    const playerList = document.getElementById('player-list');
    playerList.innerHTML = allPlayers.map((player, index) => `
        <div class="player-badge ${player.id === currentPlayerId ? 'active' : ''}">
            <span class="player-name">${player.name}</span>
            <span class="player-score">${player.score}pts</span>
        </div>
    `).join('');
}

// Hilfsfunktion
function generatePlayerId() {
    return 'player_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// ...existing code...
````

**Wichtig:**

1. **Firebase SDK in `index.html` einbinden** (vor `</body>`):
```html
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>
```

2. **Firebase
```


## License: unknown
https://github.com/Angel-mae-cuison/AngelMae/blob/af861dd7f7b11b64c63caa7b34439f84dcf94d6d/firebase.html

```
Ah, verstanden! Um dein Spiel **online im Web** multiplayer-fähig zu machen, musst du folgende Änderungen in deiner `app.js` vornehmen:

````javascript
// filepath: c:\Users\emanu\Documents\Website\Game\app.js

// ...existing code...

// Firebase Konfiguration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.REGION.firebasedatabase.app",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_ID",
    appId: "YOUR_APP_ID"
};

// Firebase initialisieren
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Globale Variablen für Multiplayer
let currentPartyName = null;
let currentPlayerId = null;
let allPlayers = [];
let partyRef = null;

// Party erstellen
async function createParty(partyName, difficulty) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    await partyRef.set({
        status: 'waiting',
        leader: currentPlayerId,
        difficulty: difficulty,
        createdAt: Date.now()
    });
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party beitreten
async function joinParty(partyName) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party überwachen (Echtzeit-Updates)
function listenToParty() {
    partyRef.on('value', (snapshot) => {
        const partyData = snapshot.val();
        
        if (!partyData) return;
        
        // Alle Spieler aktualisieren
        if (partyData.players) {
            allPlayers = Object.values(partyData.players);
            updatePlayerDisplay();
        }
        
        // Status überwachen
        if (partyData.status === 'playing') {
            if (partyData.currentQuestion !== undefined) {
                handleQuestionChange(partyData.currentQuestion);
            }
            if (partyData.currentPlayer !== undefined) {
                handlePlayerTurn(partyData.currentPlayer);
            }
        }
    });
}

// Quiz starten (nur Leader)
async function startQuiz() {
    if (currentPlayerId !== /* leader id */) return;
    
    await partyRef.update({
        status: 'playing',
        currentQuestion: 0,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Antwort absenden
async function submitAnswer(questionIndex, answerIndex) {
    const playerIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    
    await partyRef.child('answers').child(questionIndex).child(currentPlayerId).set({
        playerId: currentPlayerId,
        answerIndex: answerIndex,
        timestamp: Date.now()
    });
    
    // Nächster Spieler wenn falsch
    const isCorrect = checkAnswer(questionIndex, answerIndex);
    if (!isCorrect) {
        await moveToNextPlayer();
    } else {
        await moveToNextQuestion();
    }
}

// Zum nächsten Spieler wechseln
async function moveToNextPlayer() {
    const currentIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    const nextIndex = (currentIndex + 1) % allPlayers.length;
    
    await partyRef.update({
        currentPlayer: nextIndex,
        questionStartTime: Date.now()
    });
}

// Zur nächsten Frage wechseln
async function moveToNextQuestion() {
    const partyData = (await partyRef.once('value')).val();
    const nextQuestion = (partyData.currentQuestion || 0) + 1;
    
    await partyRef.update({
        currentQuestion: nextQuestion,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Spieler anzeigen
function updatePlayerDisplay() {
    const playerList = document.getElementById('player-list');
    playerList.innerHTML = allPlayers.map((player, index) => `
        <div class="player-badge ${player.id === currentPlayerId ? 'active' : ''}">
            <span class="player-name">${player.name}</span>
            <span class="player-score">${player.score}pts</span>
        </div>
    `).join('');
}

// Hilfsfunktion
function generatePlayerId() {
    return 'player_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// ...existing code...
````

**Wichtig:**

1. **Firebase SDK in `index.html` einbinden** (vor `</body>`):
```html
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>
```

2. **Firebase
```


## License: unknown
https://github.com/Angel-mae-cuison/AngelMae/blob/af861dd7f7b11b64c63caa7b34439f84dcf94d6d/firebase.html

```
Ah, verstanden! Um dein Spiel **online im Web** multiplayer-fähig zu machen, musst du folgende Änderungen in deiner `app.js` vornehmen:

````javascript
// filepath: c:\Users\emanu\Documents\Website\Game\app.js

// ...existing code...

// Firebase Konfiguration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.REGION.firebasedatabase.app",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_ID",
    appId: "YOUR_APP_ID"
};

// Firebase initialisieren
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Globale Variablen für Multiplayer
let currentPartyName = null;
let currentPlayerId = null;
let allPlayers = [];
let partyRef = null;

// Party erstellen
async function createParty(partyName, difficulty) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    await partyRef.set({
        status: 'waiting',
        leader: currentPlayerId,
        difficulty: difficulty,
        createdAt: Date.now()
    });
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party beitreten
async function joinParty(partyName) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party überwachen (Echtzeit-Updates)
function listenToParty() {
    partyRef.on('value', (snapshot) => {
        const partyData = snapshot.val();
        
        if (!partyData) return;
        
        // Alle Spieler aktualisieren
        if (partyData.players) {
            allPlayers = Object.values(partyData.players);
            updatePlayerDisplay();
        }
        
        // Status überwachen
        if (partyData.status === 'playing') {
            if (partyData.currentQuestion !== undefined) {
                handleQuestionChange(partyData.currentQuestion);
            }
            if (partyData.currentPlayer !== undefined) {
                handlePlayerTurn(partyData.currentPlayer);
            }
        }
    });
}

// Quiz starten (nur Leader)
async function startQuiz() {
    if (currentPlayerId !== /* leader id */) return;
    
    await partyRef.update({
        status: 'playing',
        currentQuestion: 0,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Antwort absenden
async function submitAnswer(questionIndex, answerIndex) {
    const playerIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    
    await partyRef.child('answers').child(questionIndex).child(currentPlayerId).set({
        playerId: currentPlayerId,
        answerIndex: answerIndex,
        timestamp: Date.now()
    });
    
    // Nächster Spieler wenn falsch
    const isCorrect = checkAnswer(questionIndex, answerIndex);
    if (!isCorrect) {
        await moveToNextPlayer();
    } else {
        await moveToNextQuestion();
    }
}

// Zum nächsten Spieler wechseln
async function moveToNextPlayer() {
    const currentIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    const nextIndex = (currentIndex + 1) % allPlayers.length;
    
    await partyRef.update({
        currentPlayer: nextIndex,
        questionStartTime: Date.now()
    });
}

// Zur nächsten Frage wechseln
async function moveToNextQuestion() {
    const partyData = (await partyRef.once('value')).val();
    const nextQuestion = (partyData.currentQuestion || 0) + 1;
    
    await partyRef.update({
        currentQuestion: nextQuestion,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Spieler anzeigen
function updatePlayerDisplay() {
    const playerList = document.getElementById('player-list');
    playerList.innerHTML = allPlayers.map((player, index) => `
        <div class="player-badge ${player.id === currentPlayerId ? 'active' : ''}">
            <span class="player-name">${player.name}</span>
            <span class="player-score">${player.score}pts</span>
        </div>
    `).join('');
}

// Hilfsfunktion
function generatePlayerId() {
    return 'player_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// ...existing code...
````

**Wichtig:**

1. **Firebase SDK in `index.html` einbinden** (vor `</body>`):
```html
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>
```

2. **Firebase
```


## License: unknown
https://github.com/Angel-mae-cuison/AngelMae/blob/af861dd7f7b11b64c63caa7b34439f84dcf94d6d/firebase.html

```
Ah, verstanden! Um dein Spiel **online im Web** multiplayer-fähig zu machen, musst du folgende Änderungen in deiner `app.js` vornehmen:

````javascript
// filepath: c:\Users\emanu\Documents\Website\Game\app.js

// ...existing code...

// Firebase Konfiguration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.REGION.firebasedatabase.app",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_ID",
    appId: "YOUR_APP_ID"
};

// Firebase initialisieren
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Globale Variablen für Multiplayer
let currentPartyName = null;
let currentPlayerId = null;
let allPlayers = [];
let partyRef = null;

// Party erstellen
async function createParty(partyName, difficulty) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    await partyRef.set({
        status: 'waiting',
        leader: currentPlayerId,
        difficulty: difficulty,
        createdAt: Date.now()
    });
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party beitreten
async function joinParty(partyName) {
    currentPartyName = partyName;
    currentPlayerId = generatePlayerId();
    
    partyRef = db.ref('parties/' + partyName);
    
    // Spieler hinzufügen
    await partyRef.child('players').child(currentPlayerId).set({
        id: currentPlayerId,
        name: playerName,
        score: 0,
        joinedAt: Date.now()
    });
    
    listenToParty();
    showLobby();
}

// Party überwachen (Echtzeit-Updates)
function listenToParty() {
    partyRef.on('value', (snapshot) => {
        const partyData = snapshot.val();
        
        if (!partyData) return;
        
        // Alle Spieler aktualisieren
        if (partyData.players) {
            allPlayers = Object.values(partyData.players);
            updatePlayerDisplay();
        }
        
        // Status überwachen
        if (partyData.status === 'playing') {
            if (partyData.currentQuestion !== undefined) {
                handleQuestionChange(partyData.currentQuestion);
            }
            if (partyData.currentPlayer !== undefined) {
                handlePlayerTurn(partyData.currentPlayer);
            }
        }
    });
}

// Quiz starten (nur Leader)
async function startQuiz() {
    if (currentPlayerId !== /* leader id */) return;
    
    await partyRef.update({
        status: 'playing',
        currentQuestion: 0,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Antwort absenden
async function submitAnswer(questionIndex, answerIndex) {
    const playerIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    
    await partyRef.child('answers').child(questionIndex).child(currentPlayerId).set({
        playerId: currentPlayerId,
        answerIndex: answerIndex,
        timestamp: Date.now()
    });
    
    // Nächster Spieler wenn falsch
    const isCorrect = checkAnswer(questionIndex, answerIndex);
    if (!isCorrect) {
        await moveToNextPlayer();
    } else {
        await moveToNextQuestion();
    }
}

// Zum nächsten Spieler wechseln
async function moveToNextPlayer() {
    const currentIndex = allPlayers.findIndex(p => p.id === currentPlayerId);
    const nextIndex = (currentIndex + 1) % allPlayers.length;
    
    await partyRef.update({
        currentPlayer: nextIndex,
        questionStartTime: Date.now()
    });
}

// Zur nächsten Frage wechseln
async function moveToNextQuestion() {
    const partyData = (await partyRef.once('value')).val();
    const nextQuestion = (partyData.currentQuestion || 0) + 1;
    
    await partyRef.update({
        currentQuestion: nextQuestion,
        currentPlayer: 0,
        questionStartTime: Date.now()
    });
}

// Spieler anzeigen
function updatePlayerDisplay() {
    const playerList = document.getElementById('player-list');
    playerList.innerHTML = allPlayers.map((player, index) => `
        <div class="player-badge ${player.id === currentPlayerId ? 'active' : ''}">
            <span class="player-name">${player.name}</span>
            <span class="player-score">${player.score}pts</span>
        </div>
    `).join('');
}

// Hilfsfunktion
function generatePlayerId() {
    return 'player_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// ...existing code...
````

**Wichtig:**

1. **Firebase SDK in `index.html` einbinden** (vor `</body>`):
```html
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>
```

2. **Firebase
```

