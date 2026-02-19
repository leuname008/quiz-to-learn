# ⚡ Quick Start Guide

Get started in **under 2 minutes**!

## 🎮 Option 1: Play Immediately (No Setup)

**Perfect for testing or solo play**

1. **Open** `demo.html` in your browser
2. **Enter** your name
3. **Choose** difficulty
4. **Play!** 🎉

That's it! No configuration needed.

## 🌐 Option 2: Enable Multiplayer (5 minutes)

**Want to play with friends?**

### Step 1: Get Firebase (2 min)
1. Go to [firebase.google.com](https://firebase.google.com)
2. Click "Get Started" → Create Project
3. Enable **Realtime Database**
4. Copy your config

### Step 2: Add Config (1 min)
1. Open `app.js`
2. Replace lines 4-11 with your Firebase config
3. Add Firebase SDK to `index.html` (see below)

```html
<!-- Add before </body> in index.html -->
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>
```

### Step 3: Play Online (1 min)
1. Open `index.html` in browser
2. Share link with friends
3. Create/Join party
4. Start quiz together! 🚀

**Detailed instructions**: See `FIREBASE_SETUP.md`

## 📁 File Overview

```
mechanik-quiz/
│
├── 🎮 demo.html           ← START HERE (works immediately!)
├── 🌐 index.html          ← Multiplayer version (needs Firebase)
│
├── 🎨 styles.css          ← All styling
├── 🧠 app.js              ← Game logic + Firebase
├── ❓ questions.js        ← Quiz questions
│
└── 📚 Docs:
    ├── README.md          ← Full documentation
    ├── FIREBASE_SETUP.md  ← Firebase guide
    └── CUSTOMIZATION.md   ← Customize everything
```

## 🔥 Common Commands

### Start local server
```bash
# Python
python -m http.server 8000

# Node.js
npx serve

# PHP
php -S localhost:8000
```

Then open: `http://localhost:8000`

### Test multiplayer locally
1. Start local server
2. Open `http://localhost:8000` in **two tabs**
3. Tab 1: Create party "test"
4. Tab 2: Join party "test"
5. Play together!

## 🎯 What's Included

### ✅ Features
- ✨ Beautiful minimalist UI
- 🎮 Single & Multiplayer modes
- 📱 Mobile responsive
- ⏱️ 20-second timer per question
- 🏆 Live scoring & winner screen
- 🎚️ 3 difficulty levels
- 📝 24 Mechanik questions included

### 🎨 Design
- Black-grey gradient background
- Montserrat font
- Smooth animations
- Green/Red feedback
- Clean, centered layout

### 🧠 Topics Covered
- Hebel (Levers)
- Rollen (Pulleys)
- Flaschenzug (Pulley systems)
- Schiefe Ebene (Inclined planes)
- Goldene Regel der Mechanik

## 🎓 Learning Path

### 1. First Time User
→ Open `demo.html`
→ Play solo to understand mechanics
→ Try all difficulty levels

### 2. Want Multiplayer
→ Read `FIREBASE_SETUP.md`
→ Follow 5-step setup
→ Test with friend

### 3. Customize It
→ Read `CUSTOMIZATION.md`
→ Change colors/questions/timings
→ Make it yours!

### 4. Deploy Online
→ Choose platform (GitHub Pages, Netlify, Vercel)
→ Follow deployment steps in `README.md`
→ Share with class/friends!

## 🐛 Troubleshooting

### Not working?
1. Check browser console (F12)
2. Make sure JavaScript is enabled
3. Use modern browser (Chrome, Firefox, Edge)

### Firebase issues?
1. Verify SDK is loaded
2. Check config in `app.js`
3. Test database rules

### Questions not showing?
1. Check `questions.js` exists
2. Verify import statement
3. Check browser console for errors

## 💡 Pro Tips

### Testing
- Use `demo.html` for quick tests
- Open two browser tabs for multiplayer testing
- Check Firebase Console to see live data

### Development
- Use browser DevTools (F12)
- Test on mobile (DevTools → Device Toolbar)
- Clear cache if changes don't appear

### Customization
- Start with colors (easiest)
- Then adjust timings
- Finally add new questions
- See `CUSTOMIZATION.md` for how-tos

## 🚀 Next Steps

**After Quick Start:**

1. ✅ **Play** the demo
2. 🔧 **Customize** (colors, questions)
3. 🌐 **Enable** multiplayer
4. 📤 **Deploy** online
5. 👥 **Share** with others!

## 📞 Getting Help

### Documentation
- `README.md` - Complete guide
- `FIREBASE_SETUP.md` - Firebase walkthrough
- `CUSTOMIZATION.md` - Customization examples

### Debug
1. Open browser console (F12)
2. Look for red errors
3. Check network tab for failed requests
4. Verify files are loaded correctly

### Community
- Check Stack Overflow for Firebase issues
- Search GitHub issues for similar problems
- Open browser DevTools for detailed errors

## ✨ That's It!

You're ready to go! Start with `demo.html` and have fun! 🎉

---

**Questions?** Check the other documentation files!

**Ready to play?** → Open `demo.html` now! 🚀
