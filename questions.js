// Quiz questions about Mechanik concepts
// Each question has: question text, 3 answers (1 correct), difficulty, and explanation

export const questions = [
    // Hebel (Levers)
    {
        question: "Was ist ein zweiseitiger Hebel?",
        answers: [
            { text: "Der Drehpunkt liegt zwischen den Kräften", correct: true },
            { text: "Beide Kräfte wirken auf derselben Seite", correct: false },
            { text: "Es gibt zwei Drehpunkte", correct: false }
        ],
        difficulty: "easy",
        category: "Hebel"
    },
    {
        question: "Welches ist ein Beispiel für einen einseitigen Hebel?",
        answers: [
            { text: "Wippe", correct: false },
            { text: "Flaschenöffner", correct: true },
            { text: "Schere", correct: false }
        ],
        difficulty: "easy",
        category: "Hebel"
    },
    {
        question: "Wie berechnet man das Drehmoment?",
        answers: [
            { text: "Kraft × Abstand", correct: true },
            { text: "Kraft ÷ Abstand", correct: false },
            { text: "Kraft + Abstand", correct: false }
        ],
        difficulty: "normal",
        category: "Hebel"
    },
    {
        question: "Bei einem Hebel im Gleichgewicht gilt:",
        answers: [
            { text: "Kraft₁ × Weg₁ = Kraft₂ × Weg₂", correct: true },
            { text: "Kraft₁ + Weg₁ = Kraft₂ + Weg₂", correct: false },
            { text: "Kraft₁ = Kraft₂", correct: false }
        ],
        difficulty: "normal",
        category: "Hebel"
    },
    {
        question: "Ein Hebel hat einen Hebelarm von 2m auf einer Seite und 1m auf der anderen. Wenn auf der kurzen Seite 100N wirken, wie viel Kraft wird auf der langen Seite benötigt?",
        answers: [
            { text: "200N", correct: false },
            { text: "50N", correct: true },
            { text: "100N", correct: false }
        ],
        difficulty: "hard",
        category: "Hebel"
    },

    // Rollen (Pulleys)
    {
        question: "Was macht eine feste Rolle?",
        answers: [
            { text: "Sie ändert nur die Richtung der Kraft", correct: true },
            { text: "Sie halbiert die benötigte Kraft", correct: false },
            { text: "Sie verdoppelt die Kraft", correct: false }
        ],
        difficulty: "easy",
        category: "Rollen"
    },
    {
        question: "Was ist der Vorteil einer losen Rolle?",
        answers: [
            { text: "Man braucht nur die halbe Kraft", correct: true },
            { text: "Der Weg wird kürzer", correct: false },
            { text: "Die Richtung wird geändert", correct: false }
        ],
        difficulty: "easy",
        category: "Rollen"
    },
    {
        question: "Was ist ein Kraftwandler?",
        answers: [
            { text: "Ein Gerät, das Kraft verändert", correct: true },
            { text: "Eine Maschine, die Strom erzeugt", correct: false },
            { text: "Ein Werkzeug zum Messen", correct: false }
        ],
        difficulty: "easy",
        category: "Rollen"
    },
    {
        question: "Bei einer losen Rolle muss man:",
        answers: [
            { text: "Weniger Kraft aufwenden, aber mehr Seil ziehen", correct: true },
            { text: "Mehr Kraft aufwenden, aber weniger Seil ziehen", correct: false },
            { text: "Die gleiche Kraft und den gleichen Weg haben", correct: false }
        ],
        difficulty: "normal",
        category: "Rollen"
    },

    // Flaschenzug (Pulley System)
    {
        question: "Wie berechnet man die benötigte Kraft bei einem Flaschenzug?",
        answers: [
            { text: "Gewicht ÷ Anzahl der tragenden Seile", correct: true },
            { text: "Gewicht × Anzahl der tragenden Seile", correct: false },
            { text: "Gewicht - Anzahl der tragenden Seile", correct: false }
        ],
        difficulty: "normal",
        category: "Flaschenzug"
    },
    {
        question: "Ein Flaschenzug hat 4 tragende Seile. Welche Kraft wird benötigt, um 200N zu heben?",
        answers: [
            { text: "800N", correct: false },
            { text: "50N", correct: true },
            { text: "100N", correct: false }
        ],
        difficulty: "normal",
        category: "Flaschenzug"
    },
    {
        question: "Was passiert, wenn man mehr Seile bei einem Flaschenzug verwendet?",
        answers: [
            { text: "Weniger Kraft nötig, aber mehr Weg", correct: true },
            { text: "Mehr Kraft nötig, aber weniger Weg", correct: false },
            { text: "Kraft und Weg bleiben gleich", correct: false }
        ],
        difficulty: "normal",
        category: "Flaschenzug"
    },
    {
        question: "Ein Flaschenzug mit 6 tragenden Seilen hebt ein 300N schweres Objekt. Wenn man das Seil 6m zieht, wie hoch wird das Objekt gehoben?",
        answers: [
            { text: "6m", correct: false },
            { text: "1m", correct: true },
            { text: "36m", correct: false }
        ],
        difficulty: "hard",
        category: "Flaschenzug"
    },

    // Schiefe Ebene (Inclined Plane)
    {
        question: "Was ist der Vorteil einer schiefen Ebene?",
        answers: [
            { text: "Man braucht weniger Kraft", correct: true },
            { text: "Der Weg wird kürzer", correct: false },
            { text: "Die Arbeit wird weniger", correct: false }
        ],
        difficulty: "easy",
        category: "Schiefe Ebene"
    },
    {
        question: "Was ist der Nachteil einer schiefen Ebene?",
        answers: [
            { text: "Der Weg ist länger", correct: true },
            { text: "Man braucht mehr Kraft", correct: false },
            { text: "Es funktioniert nicht", correct: false }
        ],
        difficulty: "easy",
        category: "Schiefe Ebene"
    },
    {
        question: "Was gilt bei schiefen Ebenen?",
        answers: [
            { text: "Je länger die Rampe, desto weniger Kraft", correct: true },
            { text: "Je kürzer die Rampe, desto weniger Kraft", correct: false },
            { text: "Die Länge spielt keine Rolle", correct: false }
        ],
        difficulty: "normal",
        category: "Schiefe Ebene"
    },

    // Goldene Regel der Mechanik (Golden Rule of Mechanics)
    {
        question: "Was besagt die Goldene Regel der Mechanik?",
        answers: [
            { text: "Was man an Kraft spart, muss man an Weg zusetzen", correct: true },
            { text: "Kraft und Weg können beide gespart werden", correct: false },
            { text: "Arbeit kann verringert werden", correct: false }
        ],
        difficulty: "normal",
        category: "Goldene Regel"
    },
    {
        question: "Bei der Goldenen Regel der Mechanik gilt:",
        answers: [
            { text: "Arbeit bleibt immer gleich", correct: true },
            { text: "Arbeit kann vergrößert werden", correct: false },
            { text: "Arbeit kann verkleinert werden", correct: false }
        ],
        difficulty: "normal",
        category: "Goldene Regel"
    },
    {
        question: "Welche Formel beschreibt die Goldene Regel?",
        answers: [
            { text: "Kraft₁ × Weg₁ = Kraft₂ × Weg₂", correct: true },
            { text: "Kraft₁ + Weg₁ = Kraft₂ + Weg₂", correct: false },
            { text: "Kraft₁ ÷ Weg₁ = Kraft₂ ÷ Weg₂", correct: false }
        ],
        difficulty: "hard",
        category: "Goldene Regel"
    },

    // Mixed/Application Questions
    {
        question: "Welches Werkzeug ist KEIN Kraftwandler?",
        answers: [
            { text: "Lineal", correct: true },
            { text: "Flaschenzug", correct: false },
            { text: "Hebel", correct: false }
        ],
        difficulty: "easy",
        category: "Allgemein"
    },
    {
        question: "Was haben alle Kraftwandler gemeinsam?",
        answers: [
            { text: "Sie verändern die Kraft, aber nicht die Arbeit", correct: true },
            { text: "Sie verringern die Arbeit", correct: false },
            { text: "Sie erhöhen die Geschwindigkeit", correct: false }
        ],
        difficulty: "normal",
        category: "Allgemein"
    },
    {
        question: "Ein 100N schweres Objekt soll auf 2m Höhe gehoben werden. Wie viel Arbeit wird benötigt?",
        answers: [
            { text: "50J", correct: false },
            { text: "200J", correct: true },
            { text: "100J", correct: false }
        ],
        difficulty: "hard",
        category: "Allgemein"
    },
    {
        question: "Welche Aussage über Kraftwandler ist richtig?",
        answers: [
            { text: "Sie können Kraft vermindern oder die Richtung ändern", correct: true },
            { text: "Sie erzeugen zusätzliche Energie", correct: false },
            { text: "Sie funktionieren ohne physikalische Prinzipien", correct: false }
        ],
        difficulty: "normal",
        category: "Allgemein"
    },
    {
        question: "Warum ist es leichter, eine schwere Kiste über eine Rampe zu schieben als sie direkt hochzuheben?",
        answers: [
            { text: "Die Rampe verteilt die benötigte Kraft über einen längeren Weg", correct: true },
            { text: "Die Rampe macht die Kiste leichter", correct: false },
            { text: "Auf der Rampe wirkt keine Schwerkraft", correct: false }
        ],
        difficulty: "normal",
        category: "Schiefe Ebene"
    },
    {
        question: "Bei einem zweiseitigen Hebel sind die Hebelarme gleich lang. Wenn links 50N wirken, wie viel Kraft wird rechts benötigt für Gleichgewicht?",
        answers: [
            { text: "100N", correct: false },
            { text: "50N", correct: true },
            { text: "25N", correct: false }
        ],
        difficulty: "easy",
        category: "Hebel"
    }
];

// Function to get questions by difficulty
export function getQuestionsByDifficulty(difficulty, count = 10) {
    let filteredQuestions;
    
    if (difficulty === 'easy') {
        filteredQuestions = questions.filter(q => q.difficulty === 'easy');
    } else if (difficulty === 'normal') {
        filteredQuestions = questions.filter(q => q.difficulty === 'easy' || q.difficulty === 'normal');
    } else if (difficulty === 'hard') {
        filteredQuestions = questions; // All questions
    }

    // Shuffle and select
    const shuffled = filteredQuestions.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

// Function to shuffle answers for a question
export function shuffleAnswers(question) {
    const shuffledAnswers = [...question.answers].sort(() => Math.random() - 0.5);
    return {
        ...question,
        answers: shuffledAnswers
    };
}
