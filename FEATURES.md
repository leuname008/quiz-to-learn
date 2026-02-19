# ✨ Features & Screens

Complete overview of all features and screens in the Mechanik Quiz game.

## 🎬 User Journey

```
Start Screen → Menu → Lobby → Quiz → Results → Repeat
     ↓           ↓       ↓       ↓        ↓
  Enter Name   Create   Wait   Answer   See Winner
             or Join   for All  Ques.   & Scores
```

---

## 📱 Screen-by-Screen Breakdown

### 1. 🚀 Start Screen

**Purpose**: Player identification

**Elements**:
- Large "MECHANIK QUIZ" title
- Subtitle: "Lerne Mechanik spielerisch!"
- Name input field
- "START" button

**Interactions**:
- Enter name (max 20 characters)
- Click START or press Enter
- Validation: Name cannot be empty

**User Flow**:
```
Player opens game
    ↓
Sees welcome screen
    ↓
Enters name
    ↓
Clicks START
    ↓
Goes to Menu
```

---

### 2. 🎪 Menu Screen

**Purpose**: Party management & lobby

#### 2a. Party Selection View

**Elements**:
- Welcome message with player name
- Two main buttons:
  - "Party erstellen" (Create Party)
  - "Party beitreten" (Join Party)

#### 2b. Create Party View

**Elements**:
- Party name input field
- "ERSTELLEN" button
- "Zurück" (Back) text button

**Interactions**:
- Enter party name
- Click ERSTELLEN to create
- Party must have unique name

#### 2c. Join Party View

**Elements**:
- Party name input field
- "BEITRETEN" button
- "Zurück" (Back) text button

**Interactions**:
- Enter existing party name
- Click BEITRETEN to join
- Shows error if party doesn't exist

#### 2d. Party Lobby View

**Elements**:
- Party name display
- Difficulty selector (3 buttons):
  - LEICHT (Easy)
  - NORMAL (Normal)  
  - SCHWER (Hard)
- Players list (scrollable)
  - Shows player names
  - "Leader" badge for party creator
- Action buttons:
  - "QUIZ STARTEN" (only for leader)
  - "PARTY VERLASSEN" (Leave Party)

**Interactions**:
- **Leader only**: Select difficulty, start quiz
- **All players**: See who's in lobby in real-time
- Leave party returns to party selection

**User Flow** (Leader):
```
Create party
    ↓
Choose difficulty
    ↓
Wait for players to join
    ↓
Start quiz
```

**User Flow** (Player):
```
Join party
    ↓
Wait in lobby
    ↓
See leader start quiz
    ↓
Auto-redirected to quiz
```

---

### 3. 📝 Quiz Screen

**Purpose**: Game play - answer questions

**Layout**:
```
┌─────────────────────────────────────┐
│  Frage 5 / 10                       │
│  [████████░░░░] Timer Bar           │
├─────────────────────────────────────┤
│                                     │
│  Question Text Here?                │
│                                     │
│  [Answer Button 1]                  │
│  [Answer Button 2]                  │
│  [Answer Button 3]                  │
│                                     │
├─────────────────────────────────────┤
│  Punktestand:                       │
│  Player 1 .......... 400            │
│  Player 2 .......... 300            │
└─────────────────────────────────────┘
```

**Elements**:
1. **Header**:
   - Question counter (e.g., "Frage 5 / 10")
   - Timer bar (visual countdown)

2. **Question Area**:
   - Question text (centered, large)
   - 3 answer buttons (stacked vertically)

3. **Scores Panel**:
   - Live scores for all players
   - Updates in real-time

**Interactions**:
1. **Question appears**: 
   - Fade-in animation
   - Timer starts (20 seconds)

2. **Player clicks answer**:
   - Button changes color:
     - ✅ Green = Correct
     - ❌ Red = Wrong
   - All buttons disabled
   - Correct answer highlighted
   - Score updates
   - 2.5s delay before next question

3. **Timer runs out**:
   - "Zeit abgelaufen!" message
   - Shows correct answer
   - No points awarded
   - Next question after 2s

**Feedback System**:
```javascript
Correct Answer:
  → Green flash animation
  → +100 points
  → Success feeling

Wrong Answer:
  → Red shake animation
  → 0 points
  → Shows correct answer in green
  → Learning moment
```

**Multiplayer Sync**:
- All players see same question
- Scores update live for everyone
- Leader controls question progression
- Players can't skip ahead

---

### 4. 🏆 End Screen

**Purpose**: Show results & options

**Layout**:
```
┌─────────────────────────────────────┐
│       Quiz beendet!                 │
│                                     │
│           🏆                        │
│   Gewinner: Player Name             │
│                                     │
├─────────────────────────────────────┤
│   Endstand:                         │
│   ┌───────────────────────────┐    │
│   │ #1 Player 1 ....... 800   │ ⭐ │
│   │ #2 Player 2 ....... 600   │    │
│   │ #3 Player 3 ....... 400   │    │
│   └───────────────────────────┘    │
├─────────────────────────────────────┤
│   [Nochmal spielen]                 │
│   [Zurück zum Menü]                 │
└─────────────────────────────────────┘
```

**Elements**:
- "Quiz beendet!" title
- Winner section:
  - Trophy emoji (animated bounce)
  - Winner name
- Final scores list:
  - Ranked by score
  - #1 has special styling (gold gradient)
  - Shows all players
- Action buttons:
  - "NOCHMAL SPIELEN" (leader only)
  - "ZURÜCK ZUM MENÜ" (everyone)

**Interactions**:
- **Leader**: Can restart quiz
- **All players**: Can return to menu
- Scores sorted highest to lowest

---

## 🎨 Visual Design Details

### Color Palette

```
Background:
  Gradient: #1a1a1a → #333
  (Dark grey to medium grey)

Text:
  Primary: #fff (white)
  Secondary: rgba(255,255,255,0.8) (80% white)

Buttons:
  Border: #fff (2px solid)
  Hover: Filled white background
  Text: Inverts on hover

Feedback:
  Correct: rgba(76,175,80,0.3) + #4CAF50 border
  Wrong: rgba(244,67,54,0.3) + #f44336 border

Accents:
  Timer: Linear gradient (#4CAF50 → #FFC107)
  Score highlight: #4CAF50
```

### Typography

```
Font Family: Montserrat
Weights: 300 (light), 400 (regular), 600 (semibold), 700 (bold)

Sizes:
  Title (h1): 3rem (48px) - 700 weight
  Subtitle: 1.2rem (19.2px) - 300 weight
  Party Title (h2): 1.8rem (28.8px) - 600 weight
  Section Heading (h3): 1.2rem - 600 weight
  Question Text: 1.5rem - 600 weight
  Button Text: 1.1rem - 600 weight
  Body: 1rem - 400 weight
```

### Spacing & Layout

```
Container Max Width: 800px
Padding: 20px
Screen Transition: 0.3-0.5s fade
Button Padding: 15px 40px
Border Radius: 8px (buttons, cards)
Gap between elements: 10-20px
```

### Animations

1. **Screen Transitions**:
   ```
   Fade In: 0.5s ease-in-out
   - Opacity: 0 → 1
   - Transform: translateY(20px) → 0
   ```

2. **Correct Answer**:
   ```
   Pulse: 0.5s ease
   - Scale: 1 → 1.05 → 1
   ```

3. **Wrong Answer**:
   ```
   Shake: 0.5s ease
   - TranslateX: 0 → -10px → 10px → 0
   ```

4. **Trophy Bounce**:
   ```
   Bounce: 1s infinite
   - TranslateY: 0 → -20px → 0
   ```

5. **Button Hover**:
   ```
   All: 0.3s ease
   - Transform: translateY(-2px)
   - Box-shadow: 0 5px 20px rgba(255,255,255,0.3)
   ```

---

## 🎮 Interactive Features

### Real-Time Multiplayer

**Synchronized Elements**:
- ✅ Player list (join/leave updates)
- ✅ Difficulty selection (leader changes visible to all)
- ✅ Quiz start (all players enter quiz together)
- ✅ Question progression (same question for everyone)
- ✅ Score updates (live for all players)

**Leader Controls**:
- Create party
- Select difficulty
- Start quiz
- Restart quiz
- Question progression

**Player Controls**:
- Join party
- Answer questions
- Leave party
- Return to menu

### Difficulty Levels

**Easy** (Beginner):
- Only simple questions
- Basic concepts
- Clear answers
- Example: "Was ist ein Hebel?"

**Normal** (Intermediate):
- Easy + medium questions
- Some calculations
- Application questions
- Example: "Wie berechnet man Drehmoment?"

**Hard** (Advanced):
- All questions included
- Complex calculations
- Multi-step problems
- Example: "Berechne die Kraft bei gegebenen Werten..."

### Timer System

**Duration**: 20 seconds per question

**Visual**:
- Progress bar at top
- Gradient: Green → Yellow
- Smooth animation

**Behavior**:
- Starts when question appears
- Pauses when answer selected
- Resets for next question
- On timeout: auto-skip to next

---

## 📊 Scoring System

### Points Breakdown

```
Correct Answer: +100 points
Wrong Answer: 0 points
Timeout: 0 points

Total Possible: 
  10 questions × 100 points = 1000 points max
```

### Leaderboard Logic

```
Sorting: Highest score first
Ties: Order by who joined first
Winner: Player with highest score
```

### Display Format

```
During Quiz:
  Player Name ........... Score
  (Live updates)

End Screen:
  #Rank Player Name ....... Score
  (Final, sorted)
```

---

## 🔧 Technical Features

### State Management

```javascript
gameState = {
  playerName: string,
  playerId: string (unique),
  partyName: string,
  isLeader: boolean,
  difficulty: 'easy'|'normal'|'hard',
  currentQuestionIndex: number,
  questions: array,
  scores: object,
  timerInterval: interval,
  hasAnswered: boolean
}
```

### Firebase Structure

```
parties/
  └── party-name/
      ├── name: string
      ├── leader: string (playerId)
      ├── difficulty: string
      ├── status: 'lobby'|'quiz'|'end'
      ├── currentQuestion: number
      ├── questions: array
      └── players/
          └── player-id/
              ├── name: string
              ├── score: number
              └── joined: timestamp
```

### Question Format

```javascript
{
  question: string,
  answers: [
    { text: string, correct: boolean },
    { text: string, correct: boolean },
    { text: string, correct: boolean }
  ],
  difficulty: 'easy'|'normal'|'hard',
  category: string
}
```

---

## 📱 Responsive Design

### Breakpoints

```css
Desktop: 769px+
  - Full layout
  - Side-by-side buttons
  - Large text

Tablet: 481px - 768px
  - Stacked buttons
  - Medium text
  - Adjusted spacing

Mobile: ≤480px
  - Vertical layout
  - Smaller text
  - Touch-friendly buttons (larger)
  - Reduced padding
```

### Mobile Optimizations

- Touch targets: min 44px height
- No hover effects (tap-based)
- Larger text inputs
- Vertical button stacks
- Simplified animations

---

## 🎯 User Experience Details

### Feedback Mechanisms

1. **Visual Feedback**:
   - Color changes (green/red)
   - Animations (pulse/shake)
   - Progress indicators

2. **Textual Feedback**:
   - Messages overlay
   - Score updates
   - Question counter

3. **Timing Feedback**:
   - Timer bar
   - Countdown visible
   - Auto-progression

### Error Handling

```
Empty Name → "Bitte gib einen Namen ein!"
Party Exists → "Diese Party existiert bereits!"
Party Not Found → "Diese Party existiert nicht!"
Quiz Started → "Das Quiz hat bereits begonnen!"
Timer Expired → "Zeit abgelaufen!"
```

### Loading States

- Screen transitions: fade animations
- Firebase sync: instant updates
- Question loading: smooth transitions
- No explicit loading spinners (fast enough)

---

## 🚀 Performance Features

### Optimizations

1. **CSS**:
   - GPU-accelerated transforms
   - Will-change hints for animations
   - Minimal repaints

2. **JavaScript**:
   - Event delegation
   - Debounced Firebase listeners
   - Efficient DOM updates

3. **Assets**:
   - Google Fonts preconnect
   - No external images
   - Minimal dependencies

### Load Time

```
Initial: < 1 second
  - HTML: ~5KB
  - CSS: ~10KB
  - JS: ~20KB
  - Fonts: CDN cached

Total: < 50KB (excluding Firebase SDK)
```

---

## 🎓 Educational Features

### Learning Elements

1. **Immediate Feedback**: Know right away if correct
2. **Show Correct Answer**: Learn from mistakes
3. **Progressive Difficulty**: Start easy, build up
4. **Category System**: Organized by topic
5. **Repetition**: Play multiple times

### Topics Covered

- **Hebel**: Einseitig/zweiseitig, Drehmoment
- **Rollen**: Fest/lose, Kraftwandlung
- **Flaschenzug**: Seilanzahl, Kraftberechnung
- **Schiefe Ebene**: Kraft-Weg-Verhältnis
- **Goldene Regel**: Energieerhaltung

---

## 🎁 Bonus Features (Ready to Implement)

### From CUSTOMIZATION.md

- Sound effects
- Particle effects for correct answers
- Streak system (bonus for consecutive correct)
- Category display
- Progress bar
- Dark/Light mode toggle
- Statistics tracking
- Achievement system

All documented and ready to add!

---

**Want more details?** Check:
- `README.md` - Complete documentation
- `CUSTOMIZATION.md` - How to modify features
- `FIREBASE_SETUP.md` - Multiplayer setup

**Ready to play?** Open `demo.html`! 🎮
