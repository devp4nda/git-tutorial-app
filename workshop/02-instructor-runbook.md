# Instructor Runbook — 1-Day Git & GitHub Workshop

**Institution:** University of Mindanao Tagum College (UMTC)  
**Event:** Git & GitHub Fundamentals Workshop *(replace with official event title)*  
**Schedule:** 9:00 AM – 5:00 PM  
**Audience:** 30–40 visiting students in a shared university computer laboratory (no pre-work assumed)  
**Primary Teaching Tool:** Deployed Git & GitHub Interactive Workbench (Vercel URL)

---

## Facilitator Setup (8:30 AM – 9:00 AM)

1. Open the deployed Vercel app URL on the projector PC.
2. Switch to **GitHub Light** theme (easiest to read under classroom fluorescent lighting).
3. Click **Present** (or press `P`) in the sidebar to enlarge text and maximize diagram space.
4. Keep the **Workshop Guide** (`W`) and **Glossary** (`G`) handy—never leave the app during Q&A.
5. Prepare your live **Class Roster** GitHub repository beforehand using the template in `workshop/class-roster-starter/`, and write both URLs on the whiteboard:
   - **Tutorial App URL:** `https://<your-app>.vercel.app`
   - **Class Roster Repo URL:** `https://github.com/<your-username>/umtc-git-workshop-roster`

### Projector Keyboard Controls (Morning Session)
- `←` / `→` — Step backward / forward through each animated diagram + terminal command
- `↑` — Open full-screen **Course Map** (use the **Morning: Discussion** filter to preview where you are)
- `G` — Open **Glossary** when a student asks what a term means
- `W` — Open **Workshop Guide** (schedule & afternoon labs)
- `Replay` button — Click anytime a student misses what just moved in the animation

---

## Morning Session: Discussion & Presentation (9:00 AM – 12:00 PM)

> **Morning Strategy:** Stay in the **Guided Demonstration** view all morning (do not open `"Try it yourself"` labs yet). Keep the pace visual, repeat cause-and-effect animations with **Replay**, and use every **Phase Quiz** as a 2-minute show-of-hands audience poll.

### 9:00 – 9:15 · Welcome, Icebreaker & Workshop Roadmap (15 min)
- Quick show of hands: *"Who has heard of GitHub? Who has saved a file named `Thesis_FINAL_v3_REAL.docx`?"*
- Open the **Course Map (`↑`)** briefly to show the 7-phase journey and explain the day's split: **Morning = Mental Model & Live Walkthroughs**, **Afternoon = Hands-On Labs & Your First Real Pull Request**.

### 9:15 – 10:00 · Block 1: Mental Model First (Phases 0 & 1 · 45 min)
- **Screen 0.1 (`Git History`)**: 2 min — Git (2005) vs. GitHub (2008) vs. Free Private Repos (2018).
- **Screen 0.2 (`Git vs. GitHub`)**: 6 min — Emphasize **Git = offline local engine (`.git/`)**, **GitHub = cloud collaboration website**.
- **Screen 0.3 (`Why Students Need GitHub`)**: 5 min — Backup, group projects, public portfolio, career workflow.
- **Screen 0.4 (`Setup & 6 Terminal Commands`)**: 5 min — Preview the 6 commands (`pwd`, `ls`, `cd`, `cd ..`, `mkdir`, `clear`); tell students we will run setup hands-on right after lunch.
- **Phase 0 Quiz**: 2 min show-of-hands check.
- **Screen 1.1 (`Version Control`)**: 4 min — Contrast messy duplicate `.docx` files vs. one clean `.git/` timeline.
- **Screen 1.2 (`Git Architecture: README.md Flow`)**: **12 min (Anchor Screen!)** — Walk slowly through all 4 steps (`Edit` → `Stage` → `Commit` → `Push`). Click **Replay** on Step 3 (`Commit Locally`) to highlight that GitHub still sits at `c1a2b3` until Step 4 (`git push`).
- **Screen 1.3 (`Why Staging Exists`)**: 5 min — Shopping cart analogy (`index.html` staged while `scratch-notes.txt` stays out).
- **Phase 1 Quiz**: 3 min poll.

### 10:00 – 10:15 · Morning Break (15 min)
- Optional: Leave **Screen 0.4** projected during the break so eager students can preview `github.com/signup`.

### 10:15 – 11:00 · Block 2: Daily Commands, History & Safe Undoing (Phases 2 & 3 · 45 min)
- **Screen 2.1 (`git init` vs. `git clone` + `git config`)**: 10 min — Highlight Step 2's GitHub `<> Code` HTTPS clone popover and Step 3's author identity (`user.name` / `user.email`).
- **Screen 2.2 (`The Daily Workflow`)**: 12 min — Walk through **Version A vs. Version B** across all 5 steps so students truly grasp *what* `git commit` snapshots (only what is staged!).
- **Screen 2.3 (`Unstaging Files`)**: 5 min — Reassure students that `git reset secrets.txt` keeps their edits safe on disk.
- **Phase 2 Quiz**: 3 min poll.
- **Screen 3.1 (`Inspecting History`)**: 7 min — Show `git log --oneline` and red `-` / green `+` diffs (`git diff`).
- **Screen 3.2 (`Undo Safety Spectrum`)**: 6 min — Emphasize **Green (Safe)** vs. **Amber (Caution)** vs. **Red (`--hard` Destructive)**.
- **Phase 3 Quiz**: 2 min poll.

### 11:00 – 12:00 · Block 3: Branches, Syncing & Team Pull Requests (Phases 4, 5 & 6 · 60 min)
- **Screen 4.1 (`Branches & Merging`)**: **12 min (Anchor Screen!)** — Walk through Scenario A (Fast-Forward: `main` slides onto `C3`, zero merge commit) and Scenario B (Diverged `C4` + `C3` → 3-way merge commit `M1`).
- **Screen 4.2 (`git merge`) & Screen 4.3 (`Merge Conflicts`)**: 10 min — Demystify `<<<<<<<`, `=======`, `>>>>>>>`: *"It's not a crash; it's Git politely asking you which line to keep."*
- **Phase 4 Quiz**: 3 min poll.
- **Screen 5.1 (`git push`), Screen 5.2 (`fetch` vs. `pull`), Screen 5.3 (`Rejected Push`)**: 14 min — Hammer home the formula **`git pull = git fetch + git merge`** and the 2-step fix for rejected pushes (**pull first, then push**).
- **Phase 5 Quiz**: 3 min poll.
- **Screen 6.1 (`git stash`), Screen 6.2 (`revert` vs. `reset`), Screen 6.3 (`rebase` vs. `merge`)**: 10 min — Keep `rebase` concise: teach the **Golden Rule** (*never rebase pushed shared commits*) and tell students to stick to `merge` in the afternoon.
- **Screen 6.4 (`Pull Requests & Capstone Preview`) + Phase 6 Quiz + Morning Q&A**: 8 min — Preview the exact PR flow (`Open` → `Merged`) they will perform themselves in Lab 3!

---

## Lunch Break (12:00 PM – 1:00 PM)

- Reset the projector screen to **Screen 0.4** and write the **Tutorial App URL** + **Class Roster Repo URL** prominently on the board.

---

## Afternoon Session: Hands-On Practice Labs (1:00 PM – 5:00 PM)

> **Afternoon Strategy for 30–40 Students:** Have every student open the Vercel app URL on their lab PC and click **`Workshop` (`W`)** in the sidebar (or switch the Course Map to **`Afternoon: Hands-On Labs`**). Use a **2-tier pacing model** so faster students stay challenged while you troubleshoot individuals.

### 1:00 – 1:35 · Lab 0: Shared Lab PC Setup & GitHub Accounts (35 min)
- **Why 35 minutes:** Visiting students did not do pre-work, so expect ~15–25 students to need GitHub account creation + email verification codes.
- Have students open **Screen 0.4 (`Try it yourself` → 5-Step Setup Checklist)** AND follow **Lab 0** in the **Workshop Guide (`W`)**:
  1. Sign in or create a free GitHub account at `github.com/signup`.
  2. Open PowerShell / Git Bash and verify `git --version`.
  3. Create a personal folder (`Desktop\git-workshop-<yourname>`) so files don't collide with earlier classes.
- **Fast-finisher task:** Start **Lab 1** immediately in the web app.

### 1:35 – 2:30 · Lab 1: Safe In-Browser Simulators & Quizzes (55 min)
- Students click **Expand Course Map (`↑`) → `Afternoon: Hands-On Labs`** and work through the built-in browser simulators at their own pace:
  1. **Screen 1.3** — *Practice Selective Staging*
  2. **Screen 2.2** — *Interactive Staging Terminal* (complete all 4 missions: `status`, `add`, `commit`, `push` + try Version A/B)
  3. **Screen 4.3** — *Resolve Conflict Yourself*
  4. **Screen 5.2** — *Live Fetch vs. Pull Lab*
  5. **Screen 6.1** — *Stash Drawer*
  6. Complete remaining **Phase Quizzes** to aim for `14/14`!
- **Facilitator role:** Roam the room assisting anyone still finishing GitHub email verification or stuck on `git add` / `git commit` syntax.

### 2:30 – 2:45 · Afternoon Break (15 min)

### 2:45 – 3:35 · Lab 2: Real Local Repo → First Live GitHub Push (50 min)
- Students leave the simulator and use real PowerShell / Git Bash following **Lab 2** in the **Workshop Guide (`W`)** (or `workshop/03-student-lab-handout.md`):
  1. Create a new **Public** repository on GitHub (e.g., `umtc-git-bio`, initialized empty).
  2. Run `mkdir umtc-git-bio && cd umtc-git-bio && git init -b main`.
  3. Set **repository-local** author identity (`git config --local user.name "..."` & `git config --local user.email "..."`) — **crucial on shared lab PCs!**
  4. Create `README.md`, run `git status`, `git add README.md`, `git commit -m "Add my workshop bio"`.
  5. Edit `README.md` a second time, run `git diff`, stage, and commit again (`git log --oneline`).
  6. Connect remote (`git remote add origin <url>`) and run `git push -u origin main`.
  7. Refresh GitHub in the browser to see their live repository!
- **Common Lab 2 checkpoint:** Watch for Windows Credential Manager popups or leftover student logins (`403 Permission denied`) — see `workshop/04-troubleshooting-cheatsheet.md`.

### 3:35 – 4:35 · Lab 3: UMTC Class Roster Pull Request Capstone (60 min)
- Students open **Screen 6.4 (`8-Step Capstone Checklist`)** and follow **Lab 3** in the **Workshop Guide (`W`)**:
  1. Visit your shared Class Roster repo (`https://github.com/<your-username>/umtc-git-workshop-roster`).
  2. Click **Fork** (creates their own copy on GitHub so you don't need to add 40 collaborators manually!).
  3. Clone their fork locally (`git clone <their-fork-url>`), enter the folder, and set `--local` `user.name`/`user.email`.
  4. Create a feature branch: `git checkout -b add-<github-username>`.
  5. Copy `participants/TEMPLATE.md` to **`participants/<github-username>.md`** (unique filename prevents 40 simultaneous merge conflicts!) and fill in their name, course/year, and 1 Git takeaway.
  6. Run `git add .`, `git commit -m "Add <name> to UMTC roster"`, and `git push -u origin add-<github-username>`.
  7. Open a **Pull Request** on GitHub back to the main Class Roster repository!
- **Bonus Challenge for Fast Finishers:** Pair two students on one of their personal `umtc-git-bio` repos, intentionally edit Line 2 of `README.md` on two branches, resolve the real Merge Conflict, and push!

### 4:35 – 4:50 · Live PR Showcase & Wrap-Up (15 min)
- Project the **Pull Requests** tab of your Class Roster repo!
- Review and click **Merge pull request** on several student PRs live on screen so the class sees the PR status flip from **Open** (green) to **Merged** (purple) and watches the `participants/` folder populate in real time.

### 4:50 – 5:00 · Mandatory Shared Lab PC Cleanup & Closing (10 min)
- Project the **Lab PC Cleanup** tab inside the app's **Workshop Guide (`W`)** and walk everyone through all 5 items together before anyone leaves their seat:
  1. Sign out of `github.com` in the browser.
  2. Remove `git:https://github.com` from Windows **Credential Manager**.
  3. Close terminal windows and delete their temporary desktop practice folders.
  4. Optional: Click **Reset Progress** on the final slide if they want to leave a clean browser state for the next class.
- Group photo / certificates / workshop feedback form!

---

## Pacing Cushion (If Running Behind Schedule)
- **If Lab 0 takes 45+ minutes:** Shorten Lab 1 (focus only on **Screen 2.2 Staging Terminal** and **Screen 4.3 Merge Conflict**) so you preserve full time for Lab 2 and Lab 3.
- **If campus internet slows down during Lab 3:** Students can complete Lab 3 directly in GitHub's web editor (`Fork → Create new file → Propose changes → Open PR`) as a fallback if local HTTPS pushes time out.
