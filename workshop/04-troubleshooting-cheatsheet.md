# Computer Lab Troubleshooting Cheatsheet (30–40 Students)

Keep this open on the facilitator laptop or print 2 copies for helpers during the afternoon labs at **UMTC**.

| # | Symptom / Error Message | Most Likely Cause in a Shared Lab | 30-Second Fix |
| :--- | :--- | :--- | :--- |
| **1** | `remote: Permission to <user>/repo.git denied to <other-user>. fatal: unable to access ... 403` | Another student's GitHub login is still saved in **Windows Credential Manager**. | Open **Credential Manager → Windows Credentials**, delete `git:https://github.com`, then re-run `git push` to trigger a fresh browser sign-in. |
| **2** | `Author identity unknown — Please tell me who you are` | Student skipped `git config user.name` / `user.email`. | Run inside their repo:<br>`git config --local user.name "Full Name"`<br>`git config --local user.email "email@example.com"` |
| **3** | `git : The term 'git' is not recognized` | PowerShell was opened *before* Git was installed, or Git is not in `PATH`. | Open **Git Bash** from the Start menu instead (it always includes `git`), or restart PowerShell. |
| **4** | Stuck inside a weird dark terminal screen (`~` down the left side — **Vim editor**) | Student ran `git commit` without `-m "..."`, or `git merge` opened the commit message editor. | Press **`Esc`**, type **`:wq`** (save & quit) or **`:q!`** (abort), and press **`Enter`**. |
| **5** | `! [rejected] main -> main (fetch first)` | GitHub repo was initialized with a `README.md` while the student also ran `git init` locally. | Run `git pull origin main --allow-unrelated-histories` (save merge message if prompted), then `git push -u origin main`. |
| **6** | `fatal: remote origin already exists` | Student mistyped the URL and ran `git remote add origin` a second time. | Update the URL instead of adding: `git remote set-url origin <correct-url>`, then verify with `git remote -v`. |
| **7** | `src refspec main does not match any` | Local default branch was created as `master` instead of `main`, OR no commits exist yet. | Check `git status`. If no commits exist, run `git add . && git commit -m "Initial commit"`. If on `master`, run `git branch -M main`, then `git push -u origin main`. |
| **8** | `Nothing to commit, working tree clean` when trying to commit | Student edited a file in Notepad/VS Code without pressing **Ctrl+S**, OR edited a file outside the repo folder. | Check `pwd` and `ls`, save the file (`Ctrl+S`), and re-run `git status`. |
| **9** | Browser login popup for GitHub doesn't appear or times out on campus Wi-Fi | Popup window appeared behind the terminal, or campus network momentarily stalled. | Check the Windows taskbar for a blinking browser/Git Credential Manager icon. If stuck, press `Ctrl+C` and re-run `git push`. |
| **10** | Student accidentally cloned the facilitator's repo instead of their own **Fork** (gets `403` when pushing branch in Lab 3) | They copied the original repo URL instead of clicking **Fork** first. | Have them click **Fork** on GitHub, copy *their* fork URL, and run:<br>`git remote set-url origin https://github.com/<their-username>/umtc-git-workshop-roster.git`<br>then `git push -u origin add-<their-username>`. |
