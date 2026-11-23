# Student Afternoon Hands-On Lab Guide

**University of Mindanao Tagum College (UMTC)**  
**Git & GitHub Fundamentals Workshop · Afternoon Session (1:00 PM – 5:00 PM)**

- **Interactive Tutorial App:** `________________________________________` *(fill in deployed Vercel URL)*
- **Shared Class Roster Repo:** `________________________________________` *(fill in facilitator's GitHub repo URL)*

> **Tip:** All of these steps and copyable commands are also built right into the web app — click **`Workshop`** (or press `W`) in the sidebar anytime!

---

## Lab 0 · Shared Lab PC Setup (1:00 – 1:35 PM)

Because we are working on shared computer laboratory PCs, follow these steps carefully so your work is credited to **you**:

1. **Sign in or create a free GitHub account:**
   - Open Chrome/Edge and go to `https://github.com/signup` (or `https://github.com/login` if you already have an account).
   - Pick **Continue for free** (no credit card needed) and complete email verification.
2. **Open Terminal:**
   - Press the Windows key, type **PowerShell** (or **Git Bash**), and open it.
3. **Verify Git is installed:**
   ```bash
   git --version
   ```
   *(You should see `git version 2.x.x`. Raise your hand if you see "command not found".)*
4. **Create your own personal workspace folder:**
   ```bash
   cd Desktop
   mkdir git-workshop-yourname
   cd git-workshop-yourname
   ```
   *(Replace `yourname` with your first name or GitHub username.)*
5. Open **Screen 0.4** in the Tutorial App and check off the **5-Step Setup Checklist**.

---

## Lab 1 · Safe Browser Simulators (1:35 – 2:30 PM)

Before pushing real code, warm up inside the Tutorial App's risk-free simulators:

1. In the Tutorial App, click **Expand Course Map** (`↑`) and select the **`Afternoon: Hands-On Labs`** filter.
2. Complete each interactive lab (click **"Try it yourself"** or press `↓`):
   - [ ] **Screen 1.3** — *Practice Selective Staging* (stage finished work without rough drafts)
   - [ ] **Screen 2.2** — *Interactive Staging Terminal* (complete all 4 missions: `git status`, `git add`, `git commit`, `git push`, plus try editing Version A → Version B)
   - [ ] **Screen 4.3** — *Resolve Conflict Yourself* (`welcome.txt` markers)
   - [ ] **Screen 5.2** — *Live Fetch vs. Pull Lab* (`git fetch` vs. `git pull`)
   - [ ] **Screen 6.1** — *Stash Drawer* (`git stash` → switch → `git stash pop`)
3. Answer all **7 Phase Quizzes** (14 questions total) and check your score in the Course Map!

---

## Lab 2 · Your First Real Repository & GitHub Push (2:45 – 3:35 PM)

Now run real Git commands from your lab PC to your own GitHub account:

### Step 1 — Create an empty repository on GitHub
1. On `github.com`, click the **`+`** icon (top-right) → **New repository**.
2. Name it `umtc-git-bio`, select **Public**, leave *"Add a README file"* **unchecked**, and click **Create repository**.
3. Copy the HTTPS URL shown on the page (looks like `https://github.com/<your-username>/umtc-git-bio.git`).

### Step 2 — Initialize locally & set your identity (repo-local for shared PCs!)
```bash
mkdir umtc-git-bio
cd umtc-git-bio
git init -b main
git config --local user.name "Your Full Name"
git config --local user.email "your-github-email@example.com"
```
*(Using `--local` stores your identity only inside this folder, avoiding mix-ups on shared lab PCs.)*

### Step 3 — Create `README.md` and make Commit #1
```powershell
Set-Content README.md "# Hi, I'm Your Name`n`nUMTC Git & GitHub Workshop participant."
git status
git add README.md
git commit -m "Add initial bio README"
```
*(If using Git Bash instead of PowerShell, use: `printf "# Hi, I'm Your Name\n\nUMTC Git & GitHub Workshop participant.\n" > README.md`)*

### Step 4 — Edit `README.md`, inspect `git diff`, and make Commit #2
```powershell
Add-Content README.md "`n- Favorite Git command so far: git status"
git diff
git add README.md
git commit -m "Add favorite Git command"
git log --oneline
```

### Step 5 — Push to GitHub
```bash
git remote add origin https://github.com/<your-username>/umtc-git-bio.git
git push -u origin main
```
- When **Git Credential Manager** pops up, click **Sign in with your browser** and authorize GitHub.
- Refresh your GitHub repository page in the browser — both commits and your `README.md` are now live!

---

## Lab 3 · UMTC Class Roster Pull Request Capstone (3:35 – 4:35 PM)

Open **Screen 6.4 (`8-Step Capstone Checklist`)** in the Tutorial App alongside these steps to submit a real Pull Request to the shared workshop roster!

1. **Fork the Class Roster repository:**
   - Open the facilitator's Class Roster repo URL on GitHub and click **Fork** (top-right) → **Create fork**.
2. **Clone YOUR fork to the lab PC:**
   ```bash
   cd ..
   git clone https://github.com/<your-username>/umtc-git-workshop-roster.git
   cd umtc-git-workshop-roster
   git config --local user.name "Your Full Name"
   git config --local user.email "your-github-email@example.com"
   ```
3. **Create your own feature branch:**
   ```bash
   git checkout -b add-<your-username>
   ```
4. **Create your unique participant card file:**
   - Copy `participants/TEMPLATE.md` to `participants/<your-username>.md` (example: `participants/juandelacruz.md`).
   - Open `participants/<your-username>.md` in VS Code or Notepad and fill in your Name, Program/Year, GitHub username, and 1 takeaway from today.
5. **Stage, commit, and push your branch:**
   ```bash
   git status
   git add participants/<your-username>.md
   git commit -m "Add <your-username> to UMTC workshop roster"
   git push -u origin add-<your-username>
   ```
6. **Open your Pull Request on GitHub:**
   - Open your fork on GitHub → click the green **Compare & pull request** banner.
   - Add a short title (`Add <Your Name> to workshop roster`) and click **Create pull request**.
   - Watch the projector as the facilitator reviews and merges PRs live!

### Optional Bonus Challenge (Fast Finishers)
- In your own `umtc-git-bio` repo, create two branches (`feat-a` and `feat-b`), edit Line 1 of `README.md` differently on each branch, merge `feat-a` into `main`, then merge `feat-b` into `main` to trigger and resolve a real **Merge Conflict** (`<<<<<<<`, `=======`, `>>>>>>>`)!

---

## Mandatory Shared Lab PC Cleanup (4:50 – 5:00 PM)

**Do NOT skip this!** Shared lab computers remember browser logins and Git credentials until cleared:

- [ ] **1. Sign out of GitHub in Chrome/Edge:** Click your profile avatar (top-right on `github.com`) → **Sign out**.
- [ ] **2. Remove cached Git login from Windows Credential Manager:**
  - Press Windows key → type **Credential Manager** → click **Windows Credentials**.
  - Find `git:https://github.com` → expand it → click **Remove**.
- [ ] **3. Close VS Code and terminal windows.**
- [ ] **4. Delete your temporary practice folder** (`Desktop\git-workshop-yourname`) — your real work is safely stored online in your GitHub account!
- [ ] **5. Verify in Terminal:** Confirm you didn't leave personal credentials behind.
