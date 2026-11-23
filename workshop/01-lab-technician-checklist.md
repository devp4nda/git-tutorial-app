# Pre-Workshop Computer Lab Technical Checklist

**Institution:** University of Mindanao Tagum College (UMTC)  
**Event:** Git & GitHub Fundamentals Workshop *(replace with official event title)*  
**Schedule:** 9:00 AM – 5:00 PM (1-Day Workshop)  
**Expected Participants:** 30–40 students using shared computer laboratory PCs  

> Please run through this checklist on at least 2–3 lab PCs (and ideally verify the master image) **1–2 days before the workshop** so the afternoon hands-on session runs smoothly without admin-permission blockers.

---

## 1. Software Required on Lab PCs

- [ ] **Git for Windows installed** (download: `https://git-scm.com/download/win`)
  - Verify by opening PowerShell or Command Prompt and running:
    ```powershell
    git --version
    ```
  - **Recommended installer options:** Keep defaults, ensure **Git Credential Manager** is enabled (allows browser-based GitHub sign-in without manual Personal Access Tokens), and set default branch name to `main`.
- [ ] **Code Editor installed** (at least one of the following):
  - **VS Code** (preferred — includes built-in terminal and clean merge-conflict buttons), *or*
  - **Notepad++ / Windows Notepad**
- [ ] **Modern Web Browser** (Google Chrome or Microsoft Edge) updated and able to run JavaScript/localStorage.

---

## 2. Network & Firewall Access

- [ ] **`https://github.com`** loads cleanly (including account signup, email verification, and repository pages).
- [ ] **Git HTTPS push/pull works** on port `443` (test with `git clone https://github.com/octocat/Hello-World.git` inside a temporary folder, then delete it).
- [ ] **Hosted Workshop Tutorial App URL loads cleanly** (your deployed Vercel URL, e.g. `https://<your-project>.vercel.app`):
  - Test loading Screen 0.1, switching to GitHub Light/Dark theme, opening **Course Map**, and opening **Workshop Guide**.
- [ ] **Instructor projector PC / HDMI connection tested** at `1280×720` or `1920×1080` resolution in **GitHub Light** theme + **Present** mode.

---

## 3. Shared Lab PC Hygiene (Before & After)

- [ ] **Verify standard student accounts can create a folder** (e.g., on `Desktop` or `Documents\git-workshop`) and run `git init` without admin elevation.
- [ ] **Check Windows Credential Manager** for any leftover `git:https://github.com` credentials from prior classes and clear them if present:
  - Open **Control Panel → User Accounts → Credential Manager → Windows Credentials** → remove any old `git:https://github.com` entry.
- [ ] **Confirm Deep Freeze / auto-reset policy:**
  - If lab PCs reset on reboot, remind students not to reboot mid-afternoon (their work is safe once pushed to GitHub!).
  - If lab PCs do **not** auto-reset, budget 10 minutes at 4:45 PM for the **Shared Lab PC Logout Cleanup** checklist.

---

## 4. Quick Vercel Deployment Prep (for Facilitator)

Before workshop day, deploy this repository to Vercel so all 30–40 lab PCs can open one clean link:

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repository, and click **Deploy** (`vercel.json` is already configured for Vite).
   - *Or deploy via CLI:* `npx vercel --prod`
3. Copy the live production URL (e.g. `https://umtc-git-workshop.vercel.app`), write it on the whiteboard/slide, and optionally create a short QR code / short link for quick access.
