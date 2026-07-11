# Chinese Learning App

A personal Chinese learning web app to help you **speak, listen, read, and type** better — with a focus on **HSK 2–3** (plus HSK 1 review and HSK 4 stretch content).

Built as a portfolio project and daily study tool. Goal: communicate naturally with native speakers, including family.

**Live demo:** Deploy to [Vercel](https://vercel.com) — see [Deploy](#deploy-to-vercel) below.

---

## Features

| Module | Skills | What it does |
|--------|--------|--------------|
| **Dashboard** | All | Streak counter, due review count, HSK level selector, 15-min routine |
| **SRS Flashcards** | Read, recall | SM-2 spaced repetition for HSK 1–4 decks |
| **Graded Reader** | Read | Tap any word for pinyin, meanings, radicals, strokes, HSK level |
| **Shadowing Studio** | Listen, speak | Repeat native sentences with speed control and looping |
| **Tone Trainer** | Listen, speak | Identify the 4 Mandarin tones with instant feedback |

### Word Detail Popup

Click any Chinese word to see:
- Simplified & traditional characters
- Pinyin with tone marks
- English definitions
- HSK level
- Radical components & stroke count
- Animated stroke order (Make Me a Hanzi)
- Example sentences
- Audio pronunciation (browser TTS)

Dictionary data uses bundled open-source vocabulary (no web scraping, no paid APIs).

---

## Tech Stack

- **Next.js 16** (React + TypeScript)
- **Tailwind CSS**
- **localStorage** for progress persistence
- **SM-2** spaced repetition algorithm
- **Hanzi Writer** for stroke animations
- **Web Speech API** for audio

---

## Getting Started

### Prerequisites

Install once:
- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org) (LTS)
- [VS Code](https://code.visualstudio.com) (recommended)

See [SETUP.md](SETUP.md) for VS Code + GitHub connection guide.

### Run locally

```bash
git clone https://github.com/RickyNi2007/Chinese-Learning.git
cd Chinese-Learning
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import `RickyNi2007/Chinese-Learning`
4. Click **Deploy** (default settings work)
5. Add your live URL here after deploy

---

## Project Structure

```
src/
├── app/              # Pages (dashboard, flashcards, reader, shadowing, tones)
├── components/       # WordPopup, ChineseText, Navigation, etc.
├── data/             # HSK 1–4 vocab, readings, shadowing lessons, tone quiz
└── lib/              # SRS algorithm, dictionary, progress, segmenter
```

---

## Daily Study Routine (15 min)

1. **5 min** — SRS flashcard reviews (HSK 2–3)
2. **5 min** — Shadowing (repeat sentences aloud)
3. **5 min** — Reader or tone trainer

---

## HSK Level Focus

| Level | Role |
|-------|------|
| HSK 1 | Review — solidify foundations |
| **HSK 2** | **Primary** — daily conversation |
| **HSK 3** | **Primary** — more natural expression |
| HSK 4 | Stretch — challenge yourself |

---

## License

MIT — vocabulary data compiled from open educational sources for personal learning.
