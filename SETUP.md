# VS Code + GitHub Setup Guide

This guide walks you through opening this project in VS Code and connecting it to GitHub.

**Your repo:** https://github.com/rickyni2007/chinese-learning

---

## Step A — Install prerequisites (one-time)

1. **Git** — https://git-scm.com/downloads
2. **VS Code** — https://code.visualstudio.com
3. **Node.js** (LTS) — https://nodejs.org

Verify in a terminal:

```bash
git --version
node --version
npm --version
```

---

## Step B — Tell Git who you are (one-time)

```bash
git config --global user.name "Your Name"
git config --global user.email "your-github-email@example.com"
```

Use the **same email** as your GitHub account.

---

## Step C — Clone your repo into VS Code

1. Open VS Code
2. Press `Ctrl+Shift+P` (Mac: `Cmd+Shift+P`) → type **"Git: Clone"**
3. Paste: `https://github.com/rickyni2007/chinese-learning.git`
4. Choose a folder on your computer → **Open**

---

## Step D — Sign in to GitHub inside VS Code

1. Click the **Accounts** icon (person silhouette, bottom-left)
2. Choose **Sign in with GitHub**
3. Browser opens → click **Authorize**
4. Optional: install **"GitHub Pull Requests and Issues"** from Extensions

---

## Step E — Daily workflow (after every coding session)

Every time you finish making changes, save a snapshot and upload to GitHub:

| Step | What it means |
|------|---------------|
| **1. Write code** | Edit files in VS Code |
| **2. Stage** | Click **+** next to changed files in Source Control panel |
| **3. Commit** | Type a message, click the **checkmark** |
| **4. Push** | Click **Sync Changes** |

**Terminal equivalent:**

```bash
git add .
git commit -m "Describe what you changed"
git push origin main
```

**Tip:** Use feature branches (e.g. `cursor/my-feature-42d2`) for new work.

---

## Run the app locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.
