// Import questions
import { getQuestionsByDifficulty, shuffleAnswers } from './questions.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js';
import { getDatabase, ref, set, update, remove, onValue, get, child } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js';

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAWTYhPjT4k0VIMoWauGClA7I4CMw62OA0",
    authDomain: "game-186f2.firebaseapp.com",
    databaseURL: "https://game-186f2-default-rtdb.firebaseio.com",
    projectId: "game-186f2",
    storageBucket: "game-186f2.firebasestorage.app",
    messagingSenderId: "1033034018439",
    appId: "1:1033034018439:web:03e9819fd9ed6c6ee65222"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Game State
let gameState = {
    playerName: '',
    playerId: '',
    partyName: '',
    isLeader: false,
    difficulty: 'easy',
    currentQuestionIndex: 0,
    questions: [],
    scores: {},
    timerInterval: null,
    hasAnswered: false,
    activePlayers: [],  // List of player IDs in the game
    currentPlayerTurnIndex: 0,  // Index in activePlayers array
    playersWhoAnswered: {}  // Track who has answered the current question
};

// Firebase references
let partyRef = null;
let playersRef = null;
let quizRef = null;

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    menu: document.getElementById('menu-screen'),
    quiz: document.getElementById('quiz-screen'),
    end: document.getElementById('end-screen')
};

const startScreen = {
    nameInput: document.getElementById('player-name'),
    startBtn: document.getElementById('start-btn')
};

const menuScreen = {
    welcomeName: document.getElementById('welcome-name'),
    partySelection: document.getElementById('party-selection'),
    createPartyBtn: document.getElementById('create-party-btn'),
    joinPartyBtn: document.getElementById('join-party-btn'),
    createPartySection: document.getElementById('create-party-section'),
    partyNameInput: document.getElementById('party-name-input'),
    confirmCreateBtn: document.getElementById('confirm-create-btn'),
    backFromCreateBtn: document.getElementById('back-from-create-btn'),
    joinPartySection: document.getElementById('join-party-section'),
    joinPartyInput: document.getElementById('join-party-input'),
    confirmJoinBtn: document.getElementById('confirm-join-btn'),
    backFromJoinBtn: document.getElementById('back-from-join-btn'),
    partyLobby: document.getElementById('party-lobby'),
    currentPartyName: document.getElementById('current-party-name'),
    difficultySelector: document.getElementById('difficulty-selector'),
    difficultyButtons: document.querySelectorAll('.btn-difficulty'),
    playersList: document.getElementById('players-list'),
    startQuizBtn: document.getElementById('start-quiz-btn'),
    leavePartyBtn: document.getElementById('leave-party-btn')
};

const quizScreen = {
    currentQuestion: document.getElementById('current-question'),
    totalQuestions: document.getElementById('total-questions'),
    timerFill: document.getElementById('timer-fill'),
    questionText: document.getElementById('question-text'),
    answersContainer: document.getElementById('answers-container'),
    liveScores: document.getElementById('live-scores'),
    playerNamesList: document.getElementById('player-names-list'),
    currentPlayerName: document.getElementById('current-player-name'),
    timerSeconds: document.getElementById('timer-seconds'),
    timerProgress: document.getElementById('timer-progress')
};

const endScreen = {
    winnerName: document.getElementById('winner-name'),
    finalScoresList: document.getElementById('final-scores-list'),
    restartQuizBtn: document.getElementById('restart-quiz-btn'),
    backToMenuBtn: document.getElementById('back-to-menu-btn')
};

const messageOverlay = document.getElementById('message-overlay');
const messageText = document.getElementById('message-text');

// Player Turn Management Functions
function getCurrentActivePlayer() {
    if (gameState.activePlayers.length === 0) return null;
    return gameState.activePlayers[gameState.currentPlayerTurnIndex % gameState.activePlayers.length];
}

function getCurrentActivePlayerName() {
    const playerId = getCurrentActivePlayer();
    if (!playerId) return 'Unknown';
    
    if (playerId === gameState.playerId) {
        return gameState.playerName;
    }
    
    // In offline mode, we might not have other player names
    return `Player ${gameState.activePlayers.indexOf(playerId) + 1}`;
}

function displayPlayerNames() {
    quizScreen.playerNamesList.innerHTML = '';
    
    gameState.activePlayers.forEach((playerId, index) => {
        const playerItem = document.createElement('div');
        playerItem.className = 'player-name-item';
        
        // Determine if this is the current player's turn
        const currentTurnIndex = gameState.currentPlayerTurnIndex % gameState.activePlayers.length;
        if (index === currentTurnIndex) {
            playerItem.classList.add('active');
        }
        
        // Get player name
        let playerName = gameState.playerName;
        if (playerId !== gameState.playerId) {
            playerName = `Player ${index + 1}`;
        }
        
        playerItem.textContent = playerName;
        quizScreen.playerNamesList.appendChild(playerItem);
    });
}

function nextPlayerTurn() {
    gameState.currentPlayerTurnIndex++;
    const currentTurnIndex = gameState.currentPlayerTurnIndex % gameState.activePlayers.length;
    
    // Update Firebase with new turn index
    if (db && partyRef) {
        update(partyRef, { currentPlayerTurnIndex: gameState.currentPlayerTurnIndex });
    }
    
    // Update the current player name display
    quizScreen.currentPlayerName.textContent = getCurrentActivePlayerName();
    displayPlayerNames();
}

function allPlayersAnswered() {
    // Check if all players have answered
    const playersNeeded = gameState.activePlayers.length;
    const playersAnswered = Object.keys(gameState.playersWhoAnswered).length;
    return playersAnswered >= playersNeeded;
}

// Utility Functions
function showMessage(message, duration = 3000) {
    messageText.textContent = message;
    messageOverlay.classList.remove('hidden');
    
    setTimeout(() => {
        messageOverlay.classList.add('hidden');
    }, duration);
}

function switchScreen(from, to) {
    screens[from].classList.add('fade-out');
    
    setTimeout(() => {
        screens[from].classList.remove('active', 'fade-out');
        screens[to].classList.add('active');
    }, 300);
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Start Screen Logic
startScreen.startBtn.addEventListener('click', () => {
    const name = startScreen.nameInput.value.trim();
    
    if (!name) {
        showMessage('Bitte gib einen Namen ein!');
        return;
    }
    
    gameState.playerName = name;
    gameState.playerId = generateId();
    menuScreen.welcomeName.textContent = name;
    
    switchScreen('start', 'menu');
});

startScreen.nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        startScreen.startBtn.click();
    }
});

// Menu Screen Logic
menuScreen.createPartyBtn.addEventListener('click', () => {
    menuScreen.partySelection.classList.add('hidden');
    menuScreen.createPartySection.classList.remove('hidden');
});

menuScreen.joinPartyBtn.addEventListener('click', () => {
    menuScreen.partySelection.classList.add('hidden');
    menuScreen.joinPartySection.classList.remove('hidden');
});

menuScreen.backFromCreateBtn.addEventListener('click', () => {
    menuScreen.createPartySection.classList.add('hidden');
    menuScreen.partySelection.classList.remove('hidden');
});

menuScreen.backFromJoinBtn.addEventListener('click', () => {
    menuScreen.joinPartySection.classList.add('hidden');
    menuScreen.partySelection.classList.remove('hidden');
});

menuScreen.confirmCreateBtn.addEventListener('click', () => {
    const partyName = menuScreen.partyNameInput.value.trim();
    
    if (!partyName) {
        showMessage('Bitte gib einen Party-Namen ein!');
        return;
    }
    
    createParty(partyName);
});

menuScreen.confirmJoinBtn.addEventListener('click', () => {
    const partyName = menuScreen.joinPartyInput.value.trim();
    
    if (!partyName) {
        showMessage('Bitte gib einen Party-Namen ein!');
        return;
    }
    
    joinParty(partyName);
});

menuScreen.partyNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        menuScreen.confirmCreateBtn.click();
    }
});

menuScreen.joinPartyInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        menuScreen.confirmJoinBtn.click();
    }
});

// Difficulty Selection
menuScreen.difficultyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (!gameState.isLeader) return;
        
        menuScreen.difficultyButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        gameState.difficulty = btn.dataset.difficulty;
        
        if (db && partyRef) {
            update(partyRef, { difficulty: gameState.difficulty });
        }
    });
});

menuScreen.startQuizBtn.addEventListener('click', () => {
    if (!gameState.isLeader) return;
    
    startQuiz();
});

menuScreen.leavePartyBtn.addEventListener('click', () => {
    leaveParty();
});

// Party Management
function createParty(partyName) {
    console.log('Creating party:', partyName);
    
    if (!db) {
        console.log('No database, using offline mode');
        // Offline mode
        gameState.partyName = partyName;
        gameState.isLeader = true;
        gameState.scores = { [gameState.playerId]: 0 };
        showPartyLobby();
        return;
    }
    
    partyRef = ref(db, 'parties/' + partyName);
    
    get(partyRef).then((snapshot) => {
        if (snapshot.exists()) {
            showMessage('Diese Party existiert bereits!');
            return;
        }
        
        gameState.partyName = partyName;
        gameState.isLeader = true;
        
        return set(partyRef, {
            name: partyName,
            leader: gameState.playerId,
            difficulty: 'easy',
            status: 'lobby',
            players: {
                [gameState.playerId]: {
                    name: gameState.playerName,
                    score: 0,
                    joined: Date.now()
                }
            }
        }).then(() => {
            console.log('Party created successfully');
            gameState.scores = { [gameState.playerId]: 0 };
            showPartyLobby();
            setupPartyListeners();
        });
    }).catch((error) => {
        console.error('Error creating party:', error);
        showMessage('Fehler beim Erstellen der Party: ' + error.message);
    });
}

function joinParty(partyName) {
    console.log('Joining party:', partyName);
    
    if (!db) {
        // Offline mode
        showMessage('Online-Modus nicht verfügbar. Bitte erstelle eine Party.');
        return;
    }
    
    partyRef = ref(db, 'parties/' + partyName);
    
    get(partyRef).then((snapshot) => {
        if (!snapshot.exists()) {
            showMessage('Diese Party existiert nicht!');
            return;
        }
        
        const partyData = snapshot.val();
        
        if (partyData.status !== 'lobby') {
            showMessage('Das Quiz hat bereits begonnen!');
            return;
        }
        
        gameState.partyName = partyName;
        gameState.isLeader = false;
        
        return set(ref(db, `parties/${partyName}/players/${gameState.playerId}`), {
            name: gameState.playerName,
            score: 0,
            joined: Date.now()
        }).then(() => {
            console.log('Successfully joined party');
            showPartyLobby();
            setupPartyListeners();
        });
    }).catch((error) => {
        console.error('Error joining party:', error);
        showMessage('Fehler beim Beitreten zur Party: ' + error.message);
    });
}

function showPartyLobby() {
    menuScreen.createPartySection.classList.add('hidden');
    menuScreen.joinPartySection.classList.add('hidden');
    menuScreen.partySelection.classList.add('hidden');
    menuScreen.partyLobby.classList.remove('hidden');
    
    menuScreen.currentPartyName.textContent = gameState.partyName;
    
    if (gameState.isLeader) {
        menuScreen.startQuizBtn.classList.remove('hidden');
        menuScreen.difficultyButtons.forEach(btn => btn.disabled = false);
    } else {
        menuScreen.startQuizBtn.classList.add('hidden');
        menuScreen.difficultyButtons.forEach(btn => btn.disabled = true);
    }
    
    updatePlayersList();
}

function updatePlayersList() {
    if (!db && gameState.isLeader) {
        // Offline mode - show only current player
        menuScreen.playersList.innerHTML = `
            <div class="player-item">
                <span class="player-name">${gameState.playerName}</span>
                <span class="player-badge">Leader</span>
            </div>
        `;
        return;
    }
}

function setupPartyListeners() {
    if (!db || !partyRef) return;
    
    // Listen for player changes
    onValue(ref(db, `parties/${gameState.partyName}/players`), (snapshot) => {
        const players = snapshot.val() || {};
        gameState.scores = {};
        gameState.activePlayers = [];
        
        menuScreen.playersList.innerHTML = '';
        
        Object.entries(players).forEach(([id, player]) => {
            gameState.scores[id] = player.score || 0;
            gameState.activePlayers.push(id);
            
            const playerItem = document.createElement('div');
            playerItem.className = 'player-item';
            
            const isLeader = id === (gameState.isLeader ? gameState.playerId : null) || 
                           player.name === gameState.playerName && gameState.isLeader;
            
            playerItem.innerHTML = `
                <span class="player-name">${player.name}</span>
                ${isLeader ? '<span class="player-badge">Leader</span>' : ''}
            `;
            
            menuScreen.playersList.appendChild(playerItem);
        });
        
        // Update player names display in quiz screen
        if (screens.quiz.classList.contains('active')) {
            displayPlayerNames();
        }
    });
    
    // Listen for difficulty changes
    onValue(ref(db, `parties/${gameState.partyName}/difficulty`), (snapshot) => {
        if (snapshot.exists()) {
            gameState.difficulty = snapshot.val();
            menuScreen.difficultyButtons.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.difficulty === gameState.difficulty);
            });
        }
    });
    
    // Listen for quiz start
    onValue(ref(db, `parties/${gameState.partyName}/status`), (snapshot) => {
        if (snapshot.val() === 'quiz') {
            loadQuizData();
        }
    });
    
    // Listen for quiz progress
    onValue(ref(db, `parties/${gameState.partyName}/currentQuestion`), (snapshot) => {
        if (snapshot.exists() && screens.quiz.classList.contains('active')) {
            const questionIndex = snapshot.val();
            if (questionIndex !== gameState.currentQuestionIndex) {
                gameState.currentQuestionIndex = questionIndex;
                gameState.hasAnswered = false;
                gameState.playersWhoAnswered = {};
                gameState.currentPlayerTurnIndex = 0;
                showQuestion();
            }
        }
    });
    
    // Listen for player turn changes
    onValue(ref(db, `parties/${gameState.partyName}/currentPlayerTurnIndex`), (snapshot) => {
        if (snapshot.exists() && screens.quiz.classList.contains('active')) {
            const turnIndex = snapshot.val();
            if (turnIndex !== gameState.currentPlayerTurnIndex) {
                gameState.currentPlayerTurnIndex = turnIndex;
                gameState.hasAnswered = false;
                displayPlayerNames();
                quizScreen.currentPlayerName.textContent = getCurrentActivePlayerName();
            }
        }
    });
    
    // Listen for players who answered
    onValue(ref(db, `parties/${gameState.partyName}/playersWhoAnswered`), (snapshot) => {
        if (snapshot.exists()) {
            gameState.playersWhoAnswered = snapshot.val() || {};
        }
    });
}

function leaveParty() {
    if (db && partyRef) {
        remove(ref(db, `parties/${gameState.partyName}/players/${gameState.playerId}`));
        
        if (gameState.isLeader) {
            remove(partyRef);
        }
    }
    
    // Reset state
    gameState.partyName = '';
    gameState.isLeader = false;
    gameState.scores = {};
    
    // Show party selection again
    menuScreen.partyLobby.classList.add('hidden');
    menuScreen.partySelection.classList.remove('hidden');
    menuScreen.partyNameInput.value = '';
    menuScreen.joinPartyInput.value = '';
}

// Quiz Logic
function startQuiz() {
    if (!gameState.isLeader) return;
    
    // Generate questions based on difficulty
    gameState.questions = getQuestionsByDifficulty(gameState.difficulty, 10);
    gameState.currentQuestionIndex = 0;
    gameState.currentPlayerTurnIndex = 0;
    gameState.playersWhoAnswered = {};
    
    // Set up active players list
    gameState.activePlayers = Object.keys(gameState.scores);
    if (gameState.activePlayers.length === 0) {
        gameState.activePlayers = [gameState.playerId];
        gameState.scores[gameState.playerId] = 0;
    }
    
    // Reset scores
    Object.keys(gameState.scores).forEach(id => {
        gameState.scores[id] = 0;
    });
    
    if (db && partyRef) {
        update(partyRef, {
            status: 'quiz',
            currentQuestion: 0,
            currentPlayerTurnIndex: 0,
            playersWhoAnswered: {},
            questions: gameState.questions
        });
        
        // Reset player scores
        Object.keys(gameState.scores).forEach(id => {
            update(ref(db, `parties/${gameState.partyName}/players/${id}`), { score: 0 });
        });
    } else {
        // Offline mode
        switchScreen('menu', 'quiz');
        showQuestion();
    }
}

function loadQuizData() {
    if (!db || !partyRef) {
        switchScreen('menu', 'quiz');
        showQuestion();
        return;
    }
    
    get(partyRef).then((snapshot) => {
        const data = snapshot.val();
        gameState.questions = data.questions || [];
        gameState.currentQuestionIndex = data.currentQuestion || 0;
        gameState.hasAnswered = false;
        
        switchScreen('menu', 'quiz');
        showQuestion();
    });
}

function showQuestion() {
    if (gameState.currentQuestionIndex >= gameState.questions.length) {
        endQuiz();
        return;
    }
    
    const question = shuffleAnswers(gameState.questions[gameState.currentQuestionIndex]);
    
    quizScreen.currentQuestion.textContent = gameState.currentQuestionIndex + 1;
    quizScreen.totalQuestions.textContent = gameState.questions.length;
    quizScreen.questionText.textContent = question.question;
    
    // Reset for new question
    gameState.playersWhoAnswered = {};
    gameState.currentPlayerTurnIndex = 0;
    gameState.hasAnswered = false;
    
    // Update player turn display
    displayPlayerNames();
    quizScreen.currentPlayerName.textContent = getCurrentActivePlayerName();
    
    // Clear previous answers
    quizScreen.answersContainer.innerHTML = '';
    
    // Create answer buttons
    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer.text;
        btn.addEventListener('click', () => selectAnswer(answer.correct, btn));
        quizScreen.answersContainer.appendChild(btn);
    });
    
    // Update live scores
    updateLiveScores();
    
    // Start timer
    startTimer();
}

function startTimer() {
    const duration = 30000; // 30 seconds
    const startTime = Date.now();
    
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    
    // Reset timer display
    quizScreen.timerSeconds.textContent = '30';
    quizScreen.timerProgress.classList.remove('warning', 'danger');
    quizScreen.timerProgress.style.strokeDashoffset = '0';
    
    gameState.timerInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, duration - elapsed);
        const percentage = remaining / duration;
        const seconds = Math.ceil(remaining / 1000);
        
        // Update seconds display
        quizScreen.timerSeconds.textContent = seconds;
        
        // Update circular progress
        const circumference = 282.7; // 2 * π * 45 (r=45)
        const strokeDashoffset = circumference * (1 - percentage);
        quizScreen.timerProgress.style.strokeDashoffset = strokeDashoffset;
        
        // Change color based on remaining time
        quizScreen.timerProgress.classList.remove('warning', 'danger');
        if (remaining <= 5000) {
            quizScreen.timerProgress.classList.add('danger');
        } else if (remaining <= 10000) {
            quizScreen.timerProgress.classList.add('warning');
        }
        
        if (remaining <= 0) {
            clearInterval(gameState.timerInterval);
            timeOut();
        }
    }, 100);
}

function selectAnswer(isCorrect, btnElement) {
    // Only the current player can answer
    const currentPlayer = getCurrentActivePlayer();
    if (currentPlayer !== gameState.playerId) {
        showMessage('Es ist nicht dein Zug!');
        return;
    }
    
    if (gameState.hasAnswered) return;
    
    gameState.hasAnswered = true;
    gameState.playersWhoAnswered[gameState.playerId] = { correct: isCorrect };
    clearInterval(gameState.timerInterval);
    
    // Sync players who answered to Firebase
    if (db && partyRef) {
        update(ref(db, `parties/${gameState.partyName}/playersWhoAnswered`), gameState.playersWhoAnswered);
    }
    
    // Disable all buttons
    const allButtons = quizScreen.answersContainer.querySelectorAll('.answer-btn');
    allButtons.forEach(btn => btn.disabled = true);
    
    // Show feedback
    if (isCorrect) {
        btnElement.classList.add('correct');
        gameState.scores[gameState.playerId] = (gameState.scores[gameState.playerId] || 0) + 100;
        
        if (db && partyRef) {
            update(ref(db, `parties/${gameState.partyName}/players/${gameState.playerId}`), {
                score: gameState.scores[gameState.playerId]
            });
        }
    } else {
        btnElement.classList.add('wrong');
        // Highlight correct answer
        allButtons.forEach((btn, index) => {
            const question = gameState.questions[gameState.currentQuestionIndex];
            const answer = question.answers[index];
            if (answer && answer.correct) {
                btn.classList.add('correct');
            }
        });
    }
    
    updateLiveScores();
    
    // Move to next question or next player turn after delay
    setTimeout(() => {
        if (gameState.isLeader) {
            // If answer was correct or all players have answered, move to next question
            if (isCorrect || allPlayersAnswered()) {
                gameState.currentQuestionIndex++;
                
                if (db && partyRef) {
                    update(partyRef, {
                        currentQuestion: gameState.currentQuestionIndex
                    });
                } else {
                    showQuestion();
                }
            } else {
                // Move to next player turn
                nextPlayerTurn();
                gameState.hasAnswered = false;
                showQuestion();
            }
        }
    }, 2500);
}

function timeOut() {
    const currentPlayer = getCurrentActivePlayer();
    gameState.hasAnswered = true;
    gameState.playersWhoAnswered[currentPlayer] = { correct: false };
    
    const allButtons = quizScreen.answersContainer.querySelectorAll('.answer-btn');
    allButtons.forEach(btn => btn.disabled = true);
    
    // Check if all players have answered
    if (allPlayersAnswered()) {
        // All players have answered (or timed out), move to next question
        showMessage('Frage vorbei! Nächste Frage...', 1500);
        
        setTimeout(() => {
            if (gameState.isLeader) {
                gameState.currentQuestionIndex++;
                
                if (db && partyRef) {
                    update(partyRef, {
                        currentQuestion: gameState.currentQuestionIndex
                    });
                } else {
                    showQuestion();
                }
            }
        }, 2000);
    } else {
        // Move to next player
        showMessage('Zeit abgelaufen! Nächster Spieler...', 1500);
        
        setTimeout(() => {
            if (gameState.isLeader) {
                nextPlayerTurn();
                gameState.hasAnswered = false;
                showQuestion();
            }
        }, 2000);
    }
}

function updateLiveScores() {
    quizScreen.liveScores.innerHTML = '';
    
    const sortedScores = Object.entries(gameState.scores)
        .sort(([, a], [, b]) => b - a);
    
    sortedScores.forEach(([id, score]) => {
        const scoreItem = document.createElement('div');
        scoreItem.className = 'score-item';
        
        let playerName = 'Spieler';
        if (id === gameState.playerId) {
            playerName = gameState.playerName;
        } else if (db && partyRef) {
            get(ref(db, `parties/${gameState.partyName}/players/${id}`)).then((snapshot) => {
                if (snapshot.exists()) {
                    playerName = snapshot.val().name;
                    scoreItem.querySelector('.score-name').textContent = playerName;
                }
            });
        }
        
        scoreItem.innerHTML = `
            <span class="score-name">${playerName}</span>
            <span class="score-value">${score}</span>
        `;
        
        quizScreen.liveScores.appendChild(scoreItem);
    });
}

function endQuiz() {
    clearInterval(gameState.timerInterval);
    
    if (db && partyRef) {
        update(partyRef, { status: 'end' });
    }
    
    switchScreen('quiz', 'end');
    showFinalScores();
}

function showFinalScores() {
    const sortedScores = Object.entries(gameState.scores)
        .sort(([, a], [, b]) => b - a);
    
    if (sortedScores.length > 0) {
        const winnerId = sortedScores[0][0];
        let winnerName = gameState.playerName;
        
        if (winnerId === gameState.playerId) {
            winnerName = gameState.playerName;
            endScreen.winnerName.textContent = winnerName;
        } else if (db && partyRef) {
            get(ref(db, `parties/${gameState.partyName}/players/${winnerId}`)).then((snapshot) => {
                if (snapshot.exists()) {
                    endScreen.winnerName.textContent = snapshot.val().name;
                }
            });
        }
    }
    
    endScreen.finalScoresList.innerHTML = '';
    
    sortedScores.forEach(([id, score], index) => {
        const scoreItem = document.createElement('div');
        scoreItem.className = 'final-score-item';
        if (index === 0) scoreItem.classList.add('winner');
        
        let playerName = 'Spieler';
        if (id === gameState.playerId) {
            playerName = gameState.playerName;
        } else if (db && partyRef) {
            get(ref(db, `parties/${gameState.partyName}/players/${id}`)).then((snapshot) => {
                if (snapshot.exists()) {
                    playerName = snapshot.val().name;
                    scoreItem.querySelector('.score-name').textContent = playerName;
                }
            });
        }
        
        scoreItem.innerHTML = `
            <div>
                <span class="rank">#${index + 1}</span>
                <span class="score-name">${playerName}</span>
            </div>
            <span class="score-value">${score}</span>
        `;
        
        endScreen.finalScoresList.appendChild(scoreItem);
    });
    
    if (gameState.isLeader) {
        endScreen.restartQuizBtn.classList.remove('hidden');
    } else {
        endScreen.restartQuizBtn.classList.add('hidden');
    }
}

endScreen.restartQuizBtn.addEventListener('click', () => {
    if (!gameState.isLeader) return;
    
    if (db && partyRef) {
        update(partyRef, { status: 'lobby' });
    }
    
    switchScreen('end', 'menu');
    showPartyLobby();
});

endScreen.backToMenuBtn.addEventListener('click', () => {
    leaveParty();
    switchScreen('end', 'menu');
});

// Initialize
console.log('🎮 Mechanik Quiz is loading...');
console.log('🔥 Firebase Config:', {
    projectId: firebaseConfig.projectId,
    databaseURL: firebaseConfig.databaseURL,
    authDomain: firebaseConfig.authDomain
});
console.log('📊 Database Instance:', db ? '✅ Connected' : '❌ Failed');
console.log('Firebase Status:', db ? 'Verbunden' : 'Offline-Modus');

if (db) {
    console.log('✅ Firebase Realtime Database bereit für Multiplayer');
    
    // Test database connection
    get(ref(db, '.info/connected')).then((snapshot) => {
        if (snapshot.val() === true) {
            console.log('✅ Datenbankverbindung aktiv');
        } else {
            console.log('⚠️ Datenbankverbindung inaktiv');
        }
    }).catch(error => {
        console.error('❌ Fehler beim Verbindungstest:', error);
    });
} else {
    console.warn('⚠️ Firebase ist nicht konfiguriert. Nur Offline-Modus verfügbar.');
    console.info('Um Multiplayer zu aktivieren, konfiguriere Firebase in app.js');
}
