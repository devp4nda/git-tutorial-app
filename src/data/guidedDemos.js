// Synchronized guided demonstration steps for every lesson screen across Phases 0–6.
// Each step aligns: why/explanation + terminal command/output + visual state.

export const GUIDED_DEMOS = {
  'p0-timeline': {
    practiceLabel: null,
    steps: [
      {
        label: 'Git Created (2005)',
        why: 'Linus Torvalds needed a fast, offline tool so thousands of Linux contributors could track every change without waiting on a central server.',
        cmd: 'git --version',
        output: 'git version 2.47.0\n# Fast, distributed version control running locally on your computer.',
        diagram: { kind: 'timeline', activeIndex: 0 },
      },
      {
        label: 'GitHub Launches (2008)',
        why: 'GitHub wrapped Git in a welcoming web workspace so developers could host repositories online, share links, and review changes visually.',
        cmd: 'git remote -v',
        output: 'origin  https://github.com/student/project.git (fetch)\norigin  https://github.com/student/project.git (push)',
        diagram: { kind: 'timeline', activeIndex: 1 },
      },
      {
        label: 'Free Private Repos (2018)',
        why: 'Unlimited private repositories became free for individuals, letting students keep class assignments and personal work safe without paying.',
        cmd: '# GitHub Repository Visibility',
        output: 'Visibility: Private (Free)\nCollaborators: Invite classmates or keep solo.',
        diagram: { kind: 'timeline', activeIndex: 2 },
      },
      {
        label: 'Global Standard (Today)',
        why: 'Git and GitHub are now everyday literacy across software, research, and classrooms—learning them early gives you the exact tools teams use.',
        cmd: 'git log --oneline -n 2',
        output: 'f4a9c12 Ready for teamwork\na10f2c1 Initial commit',
        diagram: { kind: 'timeline', activeIndex: 3 },
      },
    ],
  },

  'p0-git-vs-github': {
    practiceLabel: null,
    steps: [
      {
        label: 'Git on Your Laptop',
        why: 'Git runs directly on your laptop—like a camera app taking snapshots even when you have zero internet connection.',
        cmd: 'git commit -m "Save draft offline"',
        output: '[main 4c91b2a] Save draft offline\n 1 file changed, 12 insertions(+)\n# Stored safely in your Local Repository (.git).',
        diagram: { kind: 'git-vs-github', focus: 'git' },
      },
      {
        label: 'GitHub in the Cloud',
        why: 'GitHub is the online home where you upload those commits—like Google Photos backing up and sharing snapshots with teammates.',
        cmd: 'git push origin main',
        output: 'To https://github.com/student/notes.git\n   a10f2c1..4c91b2a  main -> main',
        diagram: { kind: 'git-vs-github', focus: 'github' },
      },
      {
        label: 'Syncing Both Together',
        why: 'You edit and commit locally with Git, then sync up and down with GitHub whenever you want backup, review, or collaboration.',
        cmd: 'git pull origin main',
        output: 'Updating 4c91b2a..8b2e7f1\nFast-forward\n README.md | 4 ++++',
        diagram: { kind: 'git-vs-github', focus: 'both' },
      },
    ],
  },

  'p0-why-students': {
    practiceLabel: null,
    steps: [
      {
        label: 'Backup Safety',
        why: 'A crashed hard drive before a deadline won’t erase your work—every pushed commit can be cloned onto another laptop in seconds.',
        cmd: 'git clone https://github.com/student/capstone.git',
        output: "Cloning into 'capstone'...\nReceiving objects: 100% (48/48), done.",
        diagram: { kind: 'student-case', activeIndex: 0 },
      },
      {
        label: 'Group Projects',
        why: 'Instead of emailing zip files in group chat, teammates work on separate branches and combine edits without overwriting each other.',
        cmd: 'git shortlog -sn',
        output: '   14  Maya\n   12  Devon\n    9  Sam',
        diagram: { kind: 'student-case', activeIndex: 1 },
      },
      {
        label: 'Living Portfolio',
        why: 'A public GitHub profile lets instructors and internship recruiters inspect real projects rather than just reading bullet points.',
        cmd: '# Public profile: github.com/your-username',
        output: 'Pinned repositories:\n  • weather-dashboard (JavaScript)\n  • study-planner (Python)',
        diagram: { kind: 'student-case', activeIndex: 2 },
      },
      {
        label: 'Day-One Fluency',
        why: 'Practicing commits, branches, and Pull Requests now builds the exact daily workflow used on professional engineering teams.',
        cmd: 'git switch -c fix-login-button',
        output: "Switched to a new branch 'fix-login-button'",
        diagram: { kind: 'student-case', activeIndex: 3 },
      },
    ],
  },

  'p0-setup': {
    practiceLabel: 'Open 5-Step Setup Checklist',
    steps: [
      {
        label: 'Free GitHub Account',
        why: 'Sign up at github.com/signup with a clean username—this becomes your public profile URL. Pick "Continue for free" (no credit card needed).',
        cmd: '# Visit https://github.com/signup',
        output: 'Plan: GitHub Free\nIncluded: Unlimited public & private repositories.',
        diagram: { kind: 'setup', focus: 0 },
      },
      {
        label: 'Verify Local Git',
        why: 'Install Git from git-scm.com (default Windows options work smoothly), then verify your terminal can invoke it.',
        cmd: 'git --version',
        output: 'git version 2.47.0.windows.1',
        diagram: { kind: 'setup', focus: 1 },
      },
      {
        label: 'Six Folder Commands',
        why: 'You only need six tiny terminal commands to move into any project folder before running Git.',
        cmd: 'pwd && ls',
        output: '/Users/student/Git-Tutorial\nREADME.md   index.html   style.css',
        diagram: { kind: 'setup', focus: 2 },
      },
    ],
  },

  'p1-version-control': {
    practiceLabel: null,
    steps: [
      {
        label: 'Before: Duplicate Files',
        why: 'Without version control, pressing Ctrl+S overwrites past work—so people pile up confusing copies like Project_FINAL_v2_REAL.docx.',
        cmd: 'ls',
        output: 'Project_v1.docx  Project_v2_fixed.docx  Project_FINAL.docx  Project_FINAL_REAL.docx',
        diagram: { kind: 'version-control', mode: 'without' },
      },
      {
        label: 'After: One Clean Repo',
        why: 'Git keeps a single clean folder while recording labeled, rewindable commits—so you always know what changed and why.',
        cmd: 'git log --oneline',
        output: 'c4 Ready to submit\nc3 Fix layout bug\nc2 Add navbar\nc1 Initial draft',
        diagram: { kind: 'version-control', mode: 'with' },
      },
    ],
  },

  // Flagship README laptop-to-GitHub cause-and-effect demonstration!
  'p1-architecture': {
    practiceLabel: null,
    steps: [
      {
        label: 'Edit README.md',
        why: 'Start on your laptop: you update README.md with setup instructions. Git notices the edit in your Working Directory, while Local and Remote histories remain at c1a2b3.',
        cmd: 'git status',
        output: 'On branch main\nChanges not staged for commit:\n  modified:   README.md',
        diagram: { kind: 'readme-flow', stage: 0 },
      },
      {
        label: 'Stage README.md',
        why: 'Run git add to place this exact snapshot of README.md into the Staging Area—marking what is ready for your next commit without touching commit history yet.',
        cmd: 'git add README.md',
        output: '# Staging Area updated:\nChanges to be committed:\n  modified:   README.md (ready for next commit)',
        diagram: { kind: 'readme-flow', stage: 1 },
      },
      {
        label: 'Commit Locally',
        why: 'Run git commit to save a permanent new commit (d4e5f6) in your Local Repository. Notice GitHub Remote stays at previous commit c1a2b3 until you push!',
        cmd: 'git commit -m "Add setup steps to README"',
        output: '[main d4e5f6] Add setup steps to README\n 1 file changed, 6 insertions(+)\n# Local main is now 1 commit ahead of origin/main.',
        diagram: { kind: 'readme-flow', stage: 2 },
      },
      {
        label: 'Push to GitHub',
        why: 'Run git push to upload commit d4e5f6 from your laptop to GitHub. Now your Remote Repository catches up so both laptop and cloud match at d4e5f6.',
        cmd: 'git push origin main',
        output: 'Enumerating objects: 5, done.\nTo https://github.com/student/project.git\n   c1a2b3..d4e5f6  main -> main',
        diagram: { kind: 'readme-flow', stage: 3 },
      },
    ],
  },

  'p1-selective-staging': {
    practiceLabel: 'Practice Selective Staging',
    steps: [
      {
        label: 'Two Modified Files',
        why: 'Suppose you finished index.html, but scratch-notes.txt is still a rough draft. You want a clean commit containing only finished work.',
        cmd: 'git status',
        output: 'Changes not staged for commit:\n  modified:   index.html\n  modified:   scratch-notes.txt',
        diagram: { kind: 'selective-staging', stage: 0 },
      },
      {
        label: 'Stage Only index.html',
        why: 'Because Git has a Staging Area, you can stage only index.html—leaving scratch-notes.txt out of this commit.',
        cmd: 'git add index.html',
        output: 'Changes to be committed:\n  modified:   index.html\nChanges not staged for commit:\n  modified:   scratch-notes.txt',
        diagram: { kind: 'selective-staging', stage: 1 },
      },
      {
        label: 'Commit Staged Work',
        why: 'When you commit, only index.html is recorded in history. Your draft stays safely untouched in your Working Directory for later.',
        cmd: 'git commit -m "Complete homepage layout"',
        output: '[main 7e3c91b] Complete homepage layout\n 1 file changed, 18 insertions(+)',
        diagram: { kind: 'selective-staging', stage: 2 },
      },
    ],
  },

  'p2-init-clone': {
    practiceLabel: null,
    steps: [
      {
        label: 'Start Locally (git init)',
        why: 'Already have a folder on your laptop? git init creates a hidden .git database inside it so Git begins tracking versions right away.',
        cmd: 'mkdir my-project && cd my-project && git init',
        output: 'Initialized empty Git repository in /Users/student/my-project/.git/',
        diagram: { kind: 'init-clone', mode: 'init' },
      },
      {
        label: 'Copy from GitHub (git clone)',
        why: 'Starting from an existing GitHub repository? git clone downloads all files, full commit history, and automatically wires up origin.',
        cmd: 'git clone https://github.com/you/demo.git',
        output: "Cloning into 'demo'...\nremote: Total 12, done.\n# Already linked to origin on GitHub!",
        diagram: { kind: 'init-clone', mode: 'clone' },
      },
      {
        label: 'Sign Your Commits (git config)',
        why: 'Set your name and email once so every commit clearly records who authored the change (matching your GitHub email links your profile).',
        cmd: 'git config --global user.name "Your Name"\ngit config --global user.email "you@email.com"',
        output: '# Saved globally in ~/.gitconfig for all future repositories.',
        diagram: { kind: 'init-clone', mode: 'config' },
      },
    ],
  },

  'p2-terminal-lab': {
    practiceLabel: 'Open Interactive Staging Terminal',
    steps: [
      {
        label: 'Inspect with git status',
        why: 'Always start by checking what changed. Here index.html is edited to Version A in your Working Directory, while Staging and Last Commit don’t have it yet.',
        cmd: 'git status',
        output: 'On branch main\nUntracked files:\n  index.html (Version A)',
        diagram: { kind: 'three-snapshot', stage: 0 },
      },
      {
        label: 'Stage Version A',
        why: 'git add index.html copies Version A into the Staging Area so it is queued for the next commit.',
        cmd: 'git add index.html',
        output: '# Staging Area now holds index.html (Version A).',
        diagram: { kind: 'three-snapshot', stage: 1 },
      },
      {
        label: 'Edit Again to Version B',
        why: 'If you edit index.html again to Version B before committing, Staging still holds Version A while Working Directory shows Version B as a newer unstaged edit!',
        cmd: 'git status',
        output: 'Changes to be committed:\n  new file:   index.html (Version A)\nChanges not staged for commit:\n  modified:   index.html (Version B)',
        diagram: { kind: 'three-snapshot', stage: 2 },
      },
      {
        label: 'Commit Staged Snapshot',
        why: 'git commit saves what was STAGED (Version A) into Last Commit (HEAD). Version B stays safely in your Working Directory as an unstaged edit.',
        cmd: 'git commit -m "Add index Version A"',
        output: '[main 5b29e4a] Add index Version A\n# HEAD has Version A · Working Directory keeps Version B (unstaged).',
        diagram: { kind: 'three-snapshot', stage: 3 },
      },
      {
        label: 'Push to GitHub',
        why: 'git push uploads your new local commit (5b29e4a) to GitHub so the remote catches up with your local history.',
        cmd: 'git push origin main',
        output: 'To https://github.com/student/demo.git\n   a10f2c1..5b29e4a  main -> main',
        diagram: { kind: 'three-snapshot', stage: 4 },
      },
    ],
  },

  'p2-unstage': {
    practiceLabel: null,
    steps: [
      {
        label: 'Staged by Mistake',
        why: 'Suppose you ran git add . and accidentally staged secrets.txt alongside your normal work.',
        cmd: 'git status',
        output: 'Changes to be committed:\n  new file:   secrets.txt\n  modified:   index.html',
        diagram: { kind: 'unstage', unstaged: false },
      },
      {
        label: 'Unstage Single File',
        why: 'git reset secrets.txt pulls only secrets.txt out of the Staging Area. Your edits stay intact in Working Directory and index.html remains staged.',
        cmd: 'git reset secrets.txt',
        output: 'Unstaged changes after reset:\n  secrets.txt (edits preserved in Working Directory)\n# index.html stays staged!',
        diagram: { kind: 'unstage', unstaged: true },
      },
    ],
  },

  'p3-history-diff': {
    practiceLabel: null,
    steps: [
      {
        label: 'Initial Commit (a1b2c3d)',
        why: 'Use git checkout <hash> to inspect an older snapshot safely (detached HEAD). You can inspect every line without altering main.',
        cmd: 'git checkout a1b2c3d && git show --stat',
        output: 'Note: switching to a1b2c3d (detached HEAD)\n+ <h1>Hello World</h1>\n+ <p>My first Git Repository</p>',
        diagram: { kind: 'history-diff', selected: 0 },
      },
      {
        label: 'Add Navbar (b2c3d4e)',
        why: 'git diff highlights added lines with a green + so you can verify exactly what each commit introduced.',
        cmd: 'git diff a1b2c3d b2c3d4e',
        output: '  <h1>Hello World</h1>\n+ <nav>Home | Lessons | About</nav>',
        diagram: { kind: 'history-diff', selected: 1 },
      },
      {
        label: 'Refine Intro (c3d4e5f)',
        why: 'Red - marks removed lines and green + marks replacements—making code reviews clear and fast.',
        cmd: 'git diff b2c3d4e c3d4e5f',
        output: '- <p>My first Git Repository</p>\n+ <p>Welcome to Git & GitHub!</p>',
        diagram: { kind: 'history-diff', selected: 2 },
      },
      {
        label: 'Latest Commit (d4e5f6a)',
        why: 'Run git checkout main to jump right back to the latest commit on your active branch.',
        cmd: 'git checkout main && git log --oneline',
        output: 'd4e5f6a (HEAD -> main) Add footer copyright\nc3d4e5f Refine intro copy\nb2c3d4e Add navigation bar\na1b2c3d Initial commit',
        diagram: { kind: 'history-diff', selected: 3 },
      },
    ],
  },

  'p3-undo-safety': {
    practiceLabel: null,
    steps: [
      {
        label: 'Unstage File (Safe)',
        why: 'Pulls a file out of the Staging Area while keeping every character you typed in your Working Directory.',
        cmd: 'git restore --staged index.html',
        output: '# SAFE: Working Directory kept · Staging Area cleared · History unchanged.',
        diagram: { kind: 'undo-safety', index: 0 },
      },
      {
        label: 'Untrack File (Safe)',
        why: 'Removes a private or temporary file from Git tracking while keeping the actual file safely on your hard drive.',
        cmd: 'git rm --cached config.env',
        output: "rm 'config.env' (from index only — file kept on disk!)",
        diagram: { kind: 'undo-safety', index: 1 },
      },
      {
        label: 'Discard Edits (Caution)',
        why: 'Reverts uncommitted edits in your Working Directory back to the last commit. Use carefully—unsaved edits are overwritten.',
        cmd: 'git restore index.html',
        output: '# CAUTION: Working Directory reverted to last commit.',
        diagram: { kind: 'undo-safety', index: 2 },
      },
      {
        label: 'Delete File (Caution)',
        why: 'Deletes the file from your computer and stages that deletion for your next commit.',
        cmd: 'git rm old-draft.txt',
        output: "rm 'old-draft.txt' (deleted from disk + deletion staged)",
        diagram: { kind: 'undo-safety', index: 3 },
      },
      {
        label: 'Undo Commit (Caution)',
        why: 'Moves your branch back one local commit while preserving all your file edits in the Working Directory so you can refine and recommit.',
        cmd: 'git reset HEAD~',
        output: 'Unstaged changes after reset:\nM  index.html\n# Last commit undone; code edits preserved!',
        diagram: { kind: 'undo-safety', index: 4 },
      },
      {
        label: 'Hard Reset (Destructive)',
        why: 'Permanently erases BOTH the last commit AND your Working Directory edits. Never use casually or on shared commits.',
        cmd: 'git reset --hard HEAD~',
        output: 'HEAD is now at c3d4e5f\n# DESTRUCTIVE: Commit and disk edits permanently wiped!',
        diagram: { kind: 'undo-safety', index: 5 },
      },
    ],
  },

  'p4-branch-graph': {
    practiceLabel: null,
    steps: [
      {
        label: 'Start on main',
        why: 'Your main branch points to C2. You want to build a navbar without risking broken code on main.',
        cmd: 'git status',
        output: 'On branch main (at commit C2)\nnothing to commit, working tree clean',
        diagram: { kind: 'branch-graph', scenario: 'ff', step: 0 },
      },
      {
        label: 'Create Feature Branch',
        why: 'Create feature-nav and switch into it. Both main and feature-nav start at C2.',
        cmd: 'git branch feature-nav && git checkout feature-nav',
        output: "Switched to branch 'feature-nav'",
        diagram: { kind: 'branch-graph', scenario: 'ff', step: 1 },
      },
      {
        label: 'Commit on Feature',
        why: 'Commit C3 advances ONLY feature-nav. Notice main stays untouched at C2.',
        cmd: 'git commit -m "Add navbar"',
        output: '[feature-nav C3] Add navbar\n 1 file changed, 24 insertions(+)',
        diagram: { kind: 'branch-graph', scenario: 'ff', step: 2 },
      },
      {
        label: 'Switch Back to main',
        why: 'Switch back to main before merging your completed feature.',
        cmd: 'git checkout main',
        output: "Switched to branch 'main' (still at C2)",
        diagram: { kind: 'branch-graph', scenario: 'ff', step: 3 },
      },
      {
        label: 'Fast-Forward Merge',
        why: 'Because main never diverged after C2, Git performs a fast-forward merge: it moves the main label directly to existing commit C3 with NO extra merge commit.',
        cmd: 'git merge feature-nav',
        output: 'Updating C2..C3\nFast-forward\n navbar.html | 24 ++++++++++++++++++++++++',
        diagram: { kind: 'branch-graph', scenario: 'ff', step: 4 },
      },
      {
        label: 'Branch Advances (C3)',
        why: 'Now consider a team scenario: feature-nav branches off C2 and advances to C3.',
        cmd: 'git checkout -b feature-nav && git commit -m "Add navbar"',
        output: '[feature-nav C3] Add navbar',
        diagram: { kind: 'branch-graph', scenario: 'merge-commit', step: 1 },
      },
      {
        label: 'main Also Advances (C4)',
        why: 'Meanwhile, main also advances independently to C4. Both branches now have unique commits—histories have diverged!',
        cmd: 'git checkout main && git commit -m "Fix header typo"',
        output: '[main C4] Fix header typo',
        diagram: { kind: 'branch-graph', scenario: 'merge-commit', step: 2 },
      },
      {
        label: '3-Way Merge Commit (M1)',
        why: 'Because both branches changed independently, git merge creates a new Merge Commit M1 with two parents (C4 and C3) joining both histories.',
        cmd: 'git merge feature-nav',
        output: "Merge made by the 'ort' strategy.\n[main M1] Merge branch 'feature-nav'",
        diagram: { kind: 'branch-graph', scenario: 'merge-commit', step: 3 },
      },
    ],
  },

  'p4-merge-flow': {
    practiceLabel: null,
    steps: [
      {
        label: 'Fast-Forward Result',
        why: 'When only feature-nav has new commits, git merge slides main forward onto C3—clean, linear, zero extra commits.',
        cmd: 'git checkout main && git merge feature-nav',
        output: 'Updating C2..C3\nFast-forward\n+ navbar.html added to main',
        diagram: { kind: 'merge-flow', kindMode: 'ff', merged: true },
      },
      {
        label: '3-Way Merge Result',
        why: 'When main added footer.html (C4) while feature-nav added navbar.html (C3), Git automatically combines both files into merge commit M1.',
        cmd: 'git checkout main && git merge feature-nav',
        output: "Merge made by the 'ort' strategy.\n+ footer.html (C4) and navbar.html (C3) joined in M1",
        diagram: { kind: 'merge-flow', kindMode: '3way', merged: true },
      },
    ],
  },

  'p4-conflict-lab': {
    practiceLabel: 'Resolve Conflict Yourself',
    steps: [
      {
        label: 'Conflict Pauses Merge',
        why: 'Both branches edited Line 2 of welcome.txt differently. Git refuses to guess, pauses the merge, and inserts <<<, ===, >>> markers.',
        cmd: 'git merge feature-greeting',
        output: 'Auto-merging welcome.txt\nCONFLICT (content): Merge conflict in welcome.txt\nAutomatic merge failed; fix conflicts and then commit the result.',
        diagram: { kind: 'conflict-demo', stage: 0 },
      },
      {
        label: 'Clear Conflict Markers',
        why: 'Open welcome.txt, keep the version (or combination) you want, and delete all three conflict marker lines.',
        cmd: '# Edit welcome.txt → keep desired Line 2 & remove <<< === >>>',
        output: 'Line 1: Welcome to our classroom project!\nLine 2: Hey Team! Ready to master GitHub?\nLine 3: Happy coding.',
        diagram: { kind: 'conflict-demo', stage: 1 },
      },
      {
        label: 'Stage and Commit Merge',
        why: 'Stage the resolved file and commit to record the completed merge commit on main.',
        cmd: 'git add welcome.txt && git commit -m "Resolve greeting conflict"',
        output: '[main m9a31c2] Resolve greeting conflict\n# Merge cleanly completed!',
        diagram: { kind: 'conflict-demo', stage: 2 },
      },
    ],
  },

  'p5-push': {
    practiceLabel: null,
    steps: [
      {
        label: 'Local Commit Ahead',
        why: 'You made commit C3 on your laptop. Local main has C1 → C2 → C3, while GitHub Remote still sits at C2.',
        cmd: 'git status',
        output: "On branch main\nYour branch is ahead of 'origin/main' by 1 commit.\n  (use \"git push\" to publish your local commits)",
        diagram: { kind: 'push-demo', pushed: false },
      },
      {
        label: 'Push Updates GitHub',
        why: 'git push origin main sends commit C3 to GitHub so both repositories match—and teammates can now pull it.',
        cmd: 'git push origin main',
        output: 'To https://github.com/student/project.git\n   C2..C3  main -> main',
        diagram: { kind: 'push-demo', pushed: true },
      },
    ],
  },

  'p5-sync-lab': {
    practiceLabel: 'Open Live Fetch vs. Pull Lab',
    steps: [
      {
        label: 'Teammate Pushes Update',
        why: 'A teammate pushes new commit C3 to GitHub. Your laptop’s Local main and origin/main bookmark don’t know about C3 yet.',
        cmd: '# Meanwhile on GitHub: teammate pushes C3',
        output: 'GitHub Remote main: C1 → C2 → C3\nYour PC origin/main: C1 → C2\nYour PC Local main:  C1 → C2',
        diagram: { kind: 'sync-demo', stage: 0 },
      },
      {
        label: 'Fetch Updates Bookmark',
        why: 'git fetch downloads C3 into your origin/main bookmark WITHOUT modifying your Local main files—perfect for inspecting before merging.',
        cmd: 'git fetch origin',
        output: 'From https://github.com/student/project\n   C2..C3  main -> origin/main\n# Local working files untouched!',
        diagram: { kind: 'sync-demo', stage: 1 },
      },
      {
        label: 'Pull Merges into Local',
        why: 'git pull runs git fetch and immediately merges origin/main into your Local main so your files catch up to C3.',
        cmd: 'git pull origin main',
        output: 'Updating C2..C3\nFast-forward\n# Local main, origin/main, and GitHub Remote all match at C3!',
        diagram: { kind: 'sync-demo', stage: 2 },
      },
    ],
  },

  'p5-rejected-push': {
    practiceLabel: null,
    steps: [
      {
        label: 'Push Rejected by GitHub',
        why: 'GitHub rejects your push of local commit C4 because a teammate pushed C3 to GitHub first—GitHub protects their commit C3 from being overwritten.',
        cmd: 'git push origin main',
        output: '! [rejected] main -> main (fetch first)\nhint: Updates were rejected because the remote contains work (C3) that you do not have locally.',
        diagram: { kind: 'rejected-push', step: 0 },
      },
      {
        label: 'Pull Teammate Commit',
        why: 'Run git pull to download your teammate’s commit C3 and merge it with your local commit C4 into merge commit M1.',
        cmd: 'git pull origin main',
        output: "Merge made by the 'ort' strategy.\n# Local main now joins teammate's C3 and your C4 into M1!",
        diagram: { kind: 'rejected-push', step: 1 },
      },
      {
        label: 'Push Merged History',
        why: 'Now that your branch includes GitHub’s C3 history inside M1, git push succeeds cleanly.',
        cmd: 'git push origin main',
        output: 'To https://github.com/student/project.git\n   C3..M1  main -> main',
        diagram: { kind: 'rejected-push', step: 2 },
      },
    ],
  },

  'p6-stash': {
    practiceLabel: 'Try Stash Drawer Yourself',
    steps: [
      {
        label: 'Unfinished Draft Edit',
        why: 'You’re halfway through editing navbar.css on feature-ui when an urgent bug arrives on main—you don’t want to commit messy half-done code.',
        cmd: 'git status',
        output: 'On branch feature-ui\nChanges not staged for commit:\n  modified:   navbar.css',
        diagram: { kind: 'stash-demo', stage: 0 },
      },
      {
        label: 'Stash Draft Away',
        why: 'git stash tucks your uncommitted edits onto a temporary stack and gives you a spotless Working Directory.',
        cmd: 'git stash',
        output: 'Saved working directory and index state WIP on feature-ui: navbar.css',
        diagram: { kind: 'stash-demo', stage: 1 },
      },
      {
        label: 'Switch Branch Cleanly',
        why: 'With a clean Working Directory, you can freely switch to main, fix the urgent bug, and return to feature-ui.',
        cmd: 'git checkout main && git checkout feature-ui',
        output: "Switched to branch 'main'\nSwitched to branch 'feature-ui'",
        diagram: { kind: 'stash-demo', stage: 2 },
      },
      {
        label: 'Pop Draft Back',
        why: 'Run git stash pop to lift your draft off the stash stack and place it right back in your Working Directory.',
        cmd: 'git stash pop',
        output: 'On branch feature-ui\n  modified:   navbar.css\nDropped refs/stash@{0}',
        diagram: { kind: 'stash-demo', stage: 3 },
      },
    ],
  },

  'p6-revert-reset': {
    practiceLabel: null,
    steps: [
      {
        label: 'Safe Shared Undo (git revert)',
        why: 'Once commit C2 has been pushed to GitHub, use git revert: it creates a brand-new commit C3 that reverses C2 without rewriting shared history.',
        cmd: 'git revert C2',
        output: '[main C3] Revert "Add buggy script"\n# Safe to push! Teammates pull C3 cleanly.',
        diagram: { kind: 'revert-reset', mode: 'revert' },
      },
      {
        label: 'Local History Reset (git reset)',
        why: 'git reset erases commit C2 from history. Great for tidying private commits BEFORE pushing—dangerous on shared branches.',
        cmd: 'git reset HEAD~',
        output: '# Local only: C2 removed from branch history.',
        diagram: { kind: 'revert-reset', mode: 'reset' },
      },
    ],
  },

  'p6-rebase-merge': {
    practiceLabel: null,
    steps: [
      {
        label: 'Preserve Branch Fork (git merge)',
        why: 'git merge preserves the exact branching history and joins main and feature with a merge commit M1. Non-destructive and always safe.',
        cmd: 'git checkout main && git merge feature',
        output: "Merge made by the 'ort' strategy.\nmain: C1 ── C2 ───────── M1",
        diagram: { kind: 'rebase-merge', mode: 'merge' },
      },
      {
        label: 'Linear History (git rebase)',
        why: 'git rebase replays your local feature commits neatly on top of main for a straight history. Golden Rule: never rebase commits already pushed to a shared branch!',
        cmd: 'git checkout feature && git rebase main',
        output: "Successfully rebased and updated refs/heads/feature.\nmain: C1 ── C2 ── F1' ── F2'",
        diagram: { kind: 'rebase-merge', mode: 'rebase' },
      },
    ],
  },

  'p6-pr-capstone': {
    practiceLabel: 'Open 8-Step Capstone Checklist',
    steps: [
      {
        label: 'Branch and Commit',
        why: 'Create a focused feature branch locally and commit clean, logical changes without touching main.',
        cmd: 'git checkout -b add-about-page && git commit -m "Add about page"',
        output: '[add-about-page 9c41f2a] Add about page',
        diagram: { kind: 'pr-demo', step: 0 },
      },
      {
        label: 'Push Feature Branch',
        why: 'Publish your feature branch to your Remote Repository so GitHub can compare it against main.',
        cmd: 'git push origin add-about-page',
        output: 'remote: Create a pull request for add-about-page on GitHub\n * [new branch] add-about-page -> add-about-page',
        diagram: { kind: 'pr-demo', step: 1 },
      },
      {
        label: 'Open Pull Request',
        why: 'Open a Pull Request on GitHub explaining what changed and why. Teammates inspect your diff line by line and approve.',
        cmd: '# On GitHub: Compare & pull request → Request review',
        output: 'PR #12: Add about page\nStatus: Approved by 1 reviewer · All checks passing ✓',
        diagram: { kind: 'pr-demo', step: 2 },
      },
      {
        label: 'Merge and Pull Locally',
        why: 'Merge the Pull Request into main on GitHub, then switch to local main and run git pull so your laptop catches up!',
        cmd: 'git checkout main && git pull origin main',
        output: 'Updating a10f2c1..9c41f2a\nFast-forward\n about.html | 32 ++++++++++++++++++++++++++++++++',
        diagram: { kind: 'pr-demo', step: 3 },
      },
    ],
  },
}

export function getDemoForVisual(visualType) {
  return GUIDED_DEMOS[visualType] || null
}
