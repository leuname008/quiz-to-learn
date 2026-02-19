# 🔧 Troubleshooting Guide

Common issues and solutions for the Mechanik Quiz game.

## 🚨 Common Issues

### 1. Game Doesn't Load / Blank Screen

**Symptoms**: White/blank screen, nothing appears

**Solutions**:

✅ **Check Browser Compatibility**
```
Supported Browsers:
✓ Chrome 90+
✓ Firefox 88+
✓ Edge 90+
✓ Safari 14+

Not Supported:
✗ Internet Explorer
✗ Very old browsers
```

✅ **Check Console for Errors**
1. Press `F12` (or `Cmd+Option+I` on Mac)
2. Click "Console" tab
3. Look for red error messages
4. Share errors if asking for help

✅ **Verify File Structure**
```
Your folder should contain:
- index.html (or demo.html)
- styles.css
- app.js
- questions.js

All in the same directory!
```

✅ **Check JavaScript is Enabled**
- Browser Settings → JavaScript → Enable
- Try in Incognito/Private mode

---

### 2. Firebase Not Working / Offline Mode

**Symptoms**: 
- "⚠️ Firebase ist nicht konfiguriert" in console
- Can only play solo
- "Party existiert nicht" errors

**Solutions**:

✅ **Step 1: Verify Firebase SDK Loaded**

In `index.html`, before `</body>`:
```html
<!-- These lines MUST be present: -->
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>

<!-- THEN your app: -->
<script type="module" src="app.js"></script>
```

✅ **Step 2: Check Firebase Config**

In `app.js` (lines 4-11):
```javascript
const firebaseConfig = {
    apiKey: "YOUR_ACTUAL_KEY",  // ← NOT "YOUR_API_KEY"!
    authDomain: "your-project.firebaseapp.com",
    databaseURL: "https://your-project-default-rtdb.firebaseio.com",  // ← IMPORTANT!
    projectId: "your-project",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123"
};
```

Common mistakes:
- ❌ Left placeholder text: `"YOUR_API_KEY"`
- ❌ Missing `databaseURL`
- ❌ Wrong `databaseURL` format

✅ **Step 3: Check Firebase Console**

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. **Realtime Database** → Should be created
4. **Rules** → Should allow read/write:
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

✅ **Step 4: Check Browser Console**

Open console (F12) and look for:
```javascript
// ✅ Good:
"Firebase Status: Verbunden"

// ❌ Bad:
"Firebase Status: Offline-Modus"
"Firebase is not defined"
"Permission denied"
```

---

### 3. "Party existiert nicht" Error

**Symptoms**: 
- Created party but can't join
- Other players can't find party

**Solutions**:

✅ **Check Party Name Spelling**
- Exact match required
- Case-sensitive: "Test" ≠ "test"
- No extra spaces

✅ **Verify Both Using Same Database**
- Both players must use same Firebase project
- Check `databaseURL` in config

✅ **Check Firebase Rules**
```json
{
  "rules": {
    "parties": {
      "$partyName": {
        ".read": true,   // ← Must be true
        ".write": true   // ← Must be true
      }
    }
  }
}
```

✅ **Check Firebase Console**
1. Go to Realtime Database
2. Look under `parties/`
3. Your party should appear when created
4. If not, there's a write permission issue

---

### 4. Quiz Won't Start

**Symptoms**:
- "Start Quiz" button doesn't work
- Clicking does nothing

**Solutions**:

✅ **Only Leader Can Start**
- Party creator = leader
- Look for "Leader" badge next to your name
- If you're not leader, only leader can start

✅ **Check Browser Console**
```
F12 → Console → Look for errors when clicking
```

✅ **Verify Questions Loaded**
In console, type:
```javascript
import('./questions.js').then(m => console.log(m.questions.length))
```
Should show number > 0

✅ **Check Firebase Sync**
If multiplayer: Firebase must be connected
```javascript
// In console, check:
firebase.database().ref('.info/connected').on('value', snap => {
    console.log('Connected:', snap.val());
});
```

---

### 5. Questions Not Showing / Quiz Freezes

**Symptoms**:
- Quiz screen appears but no question
- Stuck on one question
- Blank question area

**Solutions**:

✅ **Check questions.js File**
```javascript
// Make sure this is at the top:
export const questions = [ ... ];

// NOT just:
const questions = [ ... ];  // ← Missing 'export'!
```

✅ **Verify Import Statement**
In `app.js` or `demo.html`:
```javascript
import { getQuestionsByDifficulty, shuffleAnswers } from './questions.js';
```

✅ **Check Question Format**
Each question must have:
```javascript
{
    question: "Text?",
    answers: [
        { text: "Answer 1", correct: true },  // One true
        { text: "Answer 2", correct: false },
        { text: "Answer 3", correct: false }
    ],
    difficulty: "easy",  // or "normal" or "hard"
    category: "Category"
}
```

✅ **Difficulty has Questions**
```javascript
// Easy mode: Only 'easy' questions
// Normal mode: 'easy' + 'normal'
// Hard mode: All questions

// If no questions match difficulty → empty quiz!
```

---

### 6. Timer Not Working

**Symptoms**:
- No timer bar visible
- Timer doesn't count down
- Stuck at full/empty

**Solutions**:

✅ **Check CSS Loaded**
In browser:
1. Right-click page → "Inspect"
2. Check if `styles.css` is loaded
3. Network tab → Look for 404 errors

✅ **Verify Timer Element Exists**
In console:
```javascript
console.log(document.getElementById('timer-fill'));
// Should NOT be null
```

✅ **Check JavaScript Not Blocked**
- Browser settings
- Ad blockers
- Script blockers

✅ **Force Refresh**
- `Ctrl+Shift+R` (Windows/Linux)
- `Cmd+Shift+R` (Mac)
- Clear browser cache

---

### 7. Scores Not Updating

**Symptoms**:
- Score stays at 0
- Other players' scores don't update
- Wrong score displayed

**Solutions**:

✅ **Check Firebase Connection** (Multiplayer)
In console:
```javascript
firebase.database().ref('.info/connected').once('value', snap => {
    console.log('Connected:', snap.val());  // Should be true
});
```

✅ **Verify Score Update Code**
In `app.js`, function `selectAnswer()`:
```javascript
if (isCorrect) {
    gameState.scores[gameState.playerId] += 100;  // ← This line
    // ...
}
```

✅ **Check Player ID**
```javascript
// In console:
console.log(gameState.playerId);
// Should show a unique ID
```

✅ **Firebase Database Rules**
```json
{
  "rules": {
    "parties": {
      "$partyName": {
        "players": {
          "$playerId": {
            ".write": true  // ← Needs write access
          }
        }
      }
    }
  }
}
```

---

### 8. Mobile Issues

**Symptoms**:
- Layout broken on phone
- Buttons too small
- Text overlapping

**Solutions**:

✅ **Check Viewport Meta Tag**
In `index.html` `<head>`:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

✅ **Responsive CSS Loaded**
The provided `styles.css` includes:
```css
@media (max-width: 768px) { ... }
@media (max-width: 480px) { ... }
```

✅ **Test in Browser DevTools**
1. F12 → Device Toolbar (Ctrl+Shift+M)
2. Select device (iPhone, Pixel, etc.)
3. Test interactions

✅ **Touch Events**
Mobile uses touch, not hover:
- Buttons work with tap
- No hover effects on mobile
- This is expected behavior

---

### 9. Can't Deploy / Host Online

**Symptoms**:
- Works locally but not online
- 404 errors when deployed
- Firebase not connecting

**Solutions**:

✅ **Use a Web Server** (Not File Protocol)
```
❌ file:///C:/Users/.../index.html
✅ https://yoursite.com/index.html
✅ http://localhost:8000/index.html
```

How to run local server:
```bash
# Python
python -m http.server 8000

# Node.js
npx serve

# PHP
php -S localhost:8000
```

✅ **Check File Paths**
```javascript
// ✅ Relative paths (good):
import { ... } from './questions.js';

// ❌ Absolute paths (bad for deploy):
import { ... } from '/Users/me/project/questions.js';
```

✅ **Firebase Domain Authorization**
1. Firebase Console → Project Settings
2. Scroll to "Authorized domains"
3. Add your deployment domain
4. Examples:
   - `yourusername.github.io`
   - `yoursite.netlify.app`
   - `yourproject.web.app`

✅ **HTTPS Required for Some Hosts**
Firebase requires HTTPS in production:
- GitHub Pages: Auto HTTPS ✅
- Netlify: Auto HTTPS ✅
- Custom domain: Need SSL certificate

---

### 10. Performance Issues / Lag

**Symptoms**:
- Slow animations
- Delayed responses
- Choppy scrolling

**Solutions**:

✅ **Check Browser Resources**
1. F12 → Performance tab
2. Record → Interact → Stop
3. Look for long tasks

✅ **Clear Browser Cache**
```
Settings → Privacy → Clear Cache
Or: Ctrl+Shift+Del
```

✅ **Reduce Firebase Listeners**
If multiplayer: Too many real-time listeners can slow down
```javascript
// Make sure you're not creating duplicate listeners
// Each .on() should have a corresponding .off()
```

✅ **Test in Incognito Mode**
Extensions can cause issues:
- Chrome: Ctrl+Shift+N
- Firefox: Ctrl+Shift+P

✅ **Update Browser**
Old browsers = slower performance
- Chrome: chrome://settings/help
- Firefox: about:support → Update

---

## 🔍 Debug Checklist

When something's wrong, check these in order:

### 1️⃣ Basic Setup
- [ ] All files in same folder
- [ ] Files named correctly (case-sensitive)
- [ ] Browser is modern (Chrome/Firefox/Edge)
- [ ] JavaScript enabled

### 2️⃣ Console Check (F12)
- [ ] No red errors
- [ ] No 404 (file not found) errors
- [ ] Firebase status logged

### 3️⃣ Firebase (if using multiplayer)
- [ ] SDK scripts included in HTML
- [ ] Config filled in (not placeholders)
- [ ] Realtime Database created
- [ ] Rules set to allow read/write
- [ ] Correct databaseURL

### 4️⃣ Network (F12 → Network tab)
- [ ] styles.css loaded (200 status)
- [ ] app.js loaded (200 status)
- [ ] questions.js loaded (200 status)
- [ ] Firebase scripts loaded

### 5️⃣ Functionality
- [ ] Can enter name and start
- [ ] Menu screen appears
- [ ] Can create/join party (or see solo mode)
- [ ] Quiz loads with questions
- [ ] Timer runs
- [ ] Answers are clickable
- [ ] Scores update
- [ ] End screen shows

---

## 📞 Getting More Help

### Before Asking for Help

**Gather this information:**

1. **What you tried to do**
   - Example: "Tried to create a party"

2. **What happened instead**
   - Example: "Got error message: Party existiert nicht"

3. **Browser Console Errors** (F12)
   - Copy-paste red error messages
   - Include full error, not just first line

4. **Your Setup**
   - Browser & version
   - Using demo.html or index.html?
   - Firebase configured? (Yes/No)
   - Hosting locally or online?

5. **Steps to Reproduce**
   - Step 1: Open index.html
   - Step 2: Enter name "Test"
   - Step 3: Click "Party erstellen"
   - Step 4: Error appears

### Where to Ask

1. **Check Documentation First**
   - README.md
   - FIREBASE_SETUP.md
   - This file (TROUBLESHOOTING.md)

2. **Browser Console** (Your best friend!)
   ```
   F12 → Console tab
   Red text = errors
   Yellow text = warnings
   ```

3. **Firebase Console**
   - Check if data is being written
   - Verify rules are correct
   - Look at usage stats

4. **Online Communities**
   - Stack Overflow (tag: firebase, javascript)
   - Firebase Community
   - GitHub Issues

---

## 🎯 Quick Fixes

### Problem: Can't click buttons
**Fix**: Check if CSS loaded. Force refresh (Ctrl+Shift+R)

### Problem: Firebase not connecting
**Fix**: Verify SDK included, config filled, rules set

### Problem: Questions not showing
**Fix**: Check questions.js exports correctly

### Problem: Timer frozen
**Fix**: Check timerInterval not null, element exists

### Problem: Mobile layout broken
**Fix**: Add viewport meta tag, test responsive CSS

### Problem: Party not found
**Fix**: Check exact spelling, Firebase rules, console errors

### Problem: Score always 0
**Fix**: Verify answer.correct is boolean true, not string "true"

---

## 🧪 Testing Tools

### Browser DevTools (F12)

**Console**:
```javascript
// Check game state:
console.log(gameState);

// Check Firebase connection:
firebase.database().ref('.info/connected').once('value', snap => console.log(snap.val()));

// Check questions loaded:
import('./questions.js').then(m => console.log(m.questions.length));

// Test answer selection:
console.log(document.querySelectorAll('.answer-btn'));
```

**Network Tab**:
- See all file requests
- Check for 404 errors
- Verify Firebase requests

**Elements Tab**:
- Inspect HTML structure
- Check CSS styles applied
- Verify element IDs exist

**Application Tab**:
- Check localStorage
- See Firebase data
- Clear site data if needed

---

## ⚡ Performance Tips

1. **Use modern browser** (Chrome/Firefox latest)
2. **Close unused tabs** (saves memory)
3. **Disable heavy extensions** (ad blockers, etc.)
4. **Use local server** for testing (not file://)
5. **Clear cache** regularly
6. **Check network speed** (for multiplayer)

---

## 🎓 Prevention Tips

### Before Starting
- [ ] Read QUICKSTART.md
- [ ] Test demo.html first
- [ ] Follow Firebase setup exactly
- [ ] Use code editor with syntax highlighting

### While Developing
- [ ] Test in browser console frequently
- [ ] Save files before testing
- [ ] Hard refresh after changes (Ctrl+Shift+R)
- [ ] Test on different browsers

### Before Deploying
- [ ] Test locally first
- [ ] Check all features work
- [ ] Verify Firebase config
- [ ] Test on mobile (DevTools)
- [ ] Share test link with friend

---

## 🆘 Still Stuck?

**Last Resort Debugging:**

1. **Start Fresh with demo.html**
   - Does demo work? → Your code has issue
   - Demo broken too? → Browser/setup issue

2. **Test Each File Individually**
   - Create test.html with just styles.css
   - Does it load and show styled content?
   - Add app.js → Still works?
   - Add questions.js → Still works?

3. **Copy-Paste Fresh Code**
   - Maybe file got corrupted
   - Re-download from source
   - Start with working copy

4. **Different Computer/Browser**
   - Rules out local issue
   - Test on friend's machine

---

**Remember**: 90% of issues are:
- Missing files
- Wrong file paths  
- Firebase not configured
- Typos in config
- Browser cache

Check these first! 🎯

---

**Need more help?** Open browser console (F12) and look for errors!
