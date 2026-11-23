# UMTC Git & GitHub Workshop — Class Roster

Welcome to the **University of Mindanao Tagum College (UMTC)** Git & GitHub Fundamentals Workshop!

This repository is used for **Lab 3 (Pull Request Capstone)**. Each participant adds their own unique profile file under `participants/` via a feature branch and Pull Request.

## How to Add Yourself (Quick Steps)

1. Click **Fork** (top-right) to create your own copy of this repository on GitHub.
2. Clone **your fork** to your lab PC:
   ```bash
   git clone https://github.com/<your-username>/umtc-git-workshop-roster.git
   cd umtc-git-workshop-roster
   git config --local user.name "Your Full Name"
   git config --local user.email "your-github-email@example.com"
   ```
3. Create a branch named after your username:
   ```bash
   git checkout -b add-<your-username>
   ```
4. Copy `participants/TEMPLATE.md` to `participants/<your-username>.md` and fill in your details.
   > **Important:** Create your own new file (`participants/<your-username>.md`). Do **not** edit `README.md` or `TEMPLATE.md` so 30–40 participants can merge cleanly without accidental conflicts!
5. Commit and push your branch:
   ```bash
   git add participants/<your-username>.md
   git commit -m "Add <your-username> to UMTC roster"
   git push -u origin add-<your-username>
   ```
6. Open your fork on GitHub and click **Compare & pull request** to submit your PR!
