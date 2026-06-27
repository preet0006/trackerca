# 🎓 CA PrepVault — CA Final November 2027

A production-ready React web app for tracking your CA Final preparation, built with Vite + Neon PostgreSQL.

---

## ✨ Features

| Section | What it does |
|---|---|
| 🏠 Dashboard | Hero stats, today's tasks, time pie chart, AI advisor, 30-day streak |
| 📚 Subjects | Progress bars + chapter checklists for all 6 CA Final subjects (130+ chapters) |
| 📝 Tests | AI-generated MCQ tests per chapter + full mock tests with score history |
| 🏛️ UPSC | Punjab History hobby tracker + dedicated AI tutor |
| ⏰ Schedule | Ideal daily timetable + AI-powered personalised schedule builder |

---

## 🚀 Quick Start

### 1. Clone & install

```bash
git clone <your-repo>
cd ca-prepvault
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` with your keys:

```env
VITE_ANTHROPIC_API_KEY=sk-ant-xxxxx       # from console.anthropic.com
VITE_NEON_DATABASE_URL=postgresql://...   # from neon.tech
```

### 3. Get your API keys

**Anthropic API Key** (for AI features):
1. Go to https://console.anthropic.com
2. Sign up / Log in
3. Click **API Keys** → **Create Key**
4. Copy the key starting with `sk-ant-`

**Neon Database** (for cloud sync):
1. Go to https://neon.tech and sign up (free tier is enough)
2. Create a new project
3. Go to **Connection Details** → copy the **Connection String**
4. Paste it as `VITE_NEON_DATABASE_URL`

### 4. Test your DB connection

```bash
npm run db:test
```

You should see: `🎉 All checks passed!`

### 5. Run development server

```bash
npm run dev
# Opens at http://localhost:3000
```

### 6. Build for production

```bash
npm run build
```

---

## 📁 Project Structure

```
ca-prepvault/
├── src/
│   ├── App.jsx                  # Root component
│   ├── main.jsx                 # React entry point
│   ├── lib/
│   │   ├── theme.js             # Design tokens (colours, etc.)
│   │   ├── db.js                # Neon PostgreSQL client
│   │   └── ai.js                # Anthropic AI service layer
│   ├── data/
│   │   └── index.js             # All static data (subjects, chapters, schedule)
│   ├── hooks/
│   │   ├── useStore.js          # Global state + localStorage + Neon sync
│   │   └── useAI.js             # Generic AI loading state hook
│   ├── components/
│   │   ├── UI.jsx               # Reusable primitives (Card, Btn, Input, etc.)
│   │   ├── PieChart.jsx         # Canvas donut chart
│   │   ├── Header.jsx           # Sticky header with countdown
│   │   ├── BottomNav.jsx        # Fixed bottom navigation
│   │   ├── TestModal.jsx        # MCQ test bottom sheet
│   │   └── DBTest.jsx           # Dev-only DB connection tester
│   └── pages/
│       ├── Dashboard.jsx        # Main dashboard
│       ├── Subjects.jsx         # Chapter progress
│       ├── Tests.jsx            # MCQ & mock tests
│       ├── UPSC.jsx             # Punjab history hobby
│       └── Schedule.jsx         # Daily schedule
├── scripts/
│   └── testDb.js               # CLI Neon connection test
├── .env.example                 # Template — copy to .env
├── .env                         # Your actual keys (never commit!)
├── vite.config.js
├── package.json
└── index.html
```

---

## 🌐 Deploy to Vercel (Recommended — free)

1. Push your code to GitHub
2. Go to https://vercel.com → **New Project** → import your repo
3. In Vercel dashboard → **Settings** → **Environment Variables**, add:
   - `VITE_ANTHROPIC_API_KEY`
   - `VITE_NEON_DATABASE_URL`
4. Click **Deploy** ✅

Your app will be live at `https://ca-prepvault.vercel.app` (or custom domain).

> ⚠️ Never commit your `.env` file. Add it to `.gitignore`.

---

## 📱 Add to iPhone / Android Home Screen

1. Open your deployed URL in **Safari** (iPhone) or **Chrome** (Android)
2. Tap the **Share** button
3. Tap **"Add to Home Screen"**
4. It works like a native app — no App Store needed!

---

## 🗄️ Data Architecture

| Storage | Used for |
|---|---|
| `localStorage` | Instant reads/writes, offline support |
| Neon PostgreSQL | Cloud backup, sync across devices |

Data flows: **Write → localStorage (instant) → Neon (debounced 2s)**

If Neon is unavailable, the app works 100% offline using localStorage.

---

## 🔒 Security Notes

- API key is stored in `.env` and injected at build time via Vite
- Never expose your API key in a public repo
- For a multi-user app, move AI calls to a backend server (Next.js API routes or Express)

---

## 📅 Exam Timeline

- **Now:** June 2026
- **CA Final Exam:** November 2027  
- **Days available:** ~500 days of focused preparation

**All the best, Mannat! 💛 You've got this!**
