# Flux MVP - Quick Start Guide

## Get Running in 60 Seconds

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up OpenAI API Key (Optional)
```bash
# Copy the example env file
cp .env.example .env.local

# Edit .env.local and add your OpenAI API key
# (The app works without it - will use fallback messages)
```

### 3. Start the Development Server
```bash
npm run dev
```

### 4. Open Your Browser
Navigate to: **http://localhost:3000**

---

## First-Time Experience

### You'll See:
- 🌞 **Bright sun** (Sanctuary in active state)
- 📊 **50% momentum** (starting value)
- ✅ **3 unchecked tasks** (Drink Water, Read 10 mins, Stretch)
- 🎮 **Controls** at the bottom

### Try This:
1. **Check off all 3 tasks** → Watch momentum jump to 70%
2. **Click "Take a Rest Day"** → See the moon appear 🌙
3. **Click "Simulate Next Day"** → Tasks reset, momentum drops
4. **Use the 🛠️ button** (bottom-right) to trigger modals instantly

---

## Testing Key Features

### Momentum System
- Check all tasks → +20% momentum
- Check half → +10% momentum
- Simulate next day with no tasks → -15% momentum
- Enable rest day → Momentum freezes (protected)

### Sanctuary States
- **≥60% momentum** = Active sun ☀️
- **<60% momentum** = Sleepy sun 😴
- **Rest day active** = Peaceful moon 🌙

### Email Modal
**Auto-triggers after:**
- 2 minutes of session time, OR
- 8 user interactions

**Manual trigger:**
- Click 🛠️ → "Trigger Email Modal"

### Gentle Nudge (AI)
**Auto-triggers after:**
- 48 hours of inactivity

**Manual trigger:**
- Click 🛠️ → "Trigger Gentle Nudge"

**Note:** Requires OpenAI API key in `.env.local`, otherwise shows fallback message.

---

## Developer Tools 🛠️

Click the floating wrench icon (bottom-right) to access:
- **Trigger Gentle Nudge** - Test AI modal instantly
- **Trigger Email Modal** - Test waitlist flow
- **Clear All Data & Reload** - Reset to fresh state

---

## Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

---

## Viewing Collected Emails

Submitted emails are stored in:
```
/data/emails.json
```

Format:
```json
[
  {
    "email": "user@example.com",
    "timestamp": "2024-01-15T10:30:00.000Z"
  }
]
```

---

## Troubleshooting

### Port Already in Use
```bash
# Use a different port
PORT=3001 npm run dev
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

### localStorage Not Persisting
- Check if browser is in private/incognito mode
- Verify browser privacy settings allow localStorage
- Try a different browser

---

## What to Expect

### Visual Design
- Rounded, friendly aesthetic (cozy game vibes)
- Smooth 60fps animations
- Responsive mobile-first layout
- Warm colors for active, cool for sleepy, deep blues for rest

### Interactions
- Every action increments interaction counter
- Momentum recalculates on task toggle
- State persists to localStorage automatically
- Modals appear based on triggers

### Data Persistence
Everything saves automatically:
- Task completion status
- Momentum percentage
- Rest day state
- Day counter
- Email submission status
- Interaction count

---

## Next Steps

1. **Test the full flow** - Complete tasks, take rest, simulate days
2. **Customize if desired** - See `DEVELOPMENT.md` for customization guide
3. **Add your API key** - To test AI-generated nudges
4. **Deploy to Vercel** - See `README.md` for deployment steps

---

**Enjoy building with Flux! The guilt-free habit tracker is ready to use.** 🚀
