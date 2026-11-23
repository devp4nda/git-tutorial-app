export const GLOSSARY = [
  {
    term: 'Version Control',
    category: 'Fundamentals',
    definition:
      'A system that records changes to your files over time so you can inspect or restore any past version.',
    example: 'Git',
  },
  {
    term: 'Repository (Repo)',
    category: 'Fundamentals',
    definition:
      'A project folder tracked by Git that holds your files and their complete change history.',
    example: 'git init / git clone',
  },
  {
    term: 'Working Directory',
    category: 'Architecture',
    definition:
      'The live project folder on your computer where you create, edit, and delete files.',
    example: 'git status',
  },
  {
    term: 'Staging Area',
    category: 'Architecture',
    definition:
      'The holding area where you select which modified files to include in your next commit.',
    example: 'git add .',
  },
  {
    term: 'Commit',
    category: 'Core Workflow',
    definition:
      'A permanent, labeled snapshot of your staged changes recorded in your project history.',
    example: 'git commit -m "Add header"',
  },
  {
    term: 'Local Repository',
    category: 'Architecture',
    definition:
      'The hidden .git database on your own computer that stores all your commits and branches.',
    example: 'git log --oneline',
  },
  {
    term: 'Remote Repository',
    category: 'GitHub',
    definition:
      'A hosted copy of your repository stored online (such as on GitHub) for backup and collaboration.',
    example: 'git push / git pull',
  },
  {
    term: 'Branch',
    category: 'Collaboration',
    definition:
      'An independent line of development where you can build and test changes without affecting main.',
    example: 'git branch feature-nav',
  },
  {
    term: 'Merge Conflict',
    category: 'Collaboration',
    definition:
      'A pause during a merge when two branches edited the same lines differently, asking you which version to keep.',
    example: '<<<<<<< / ======= / >>>>>>>',
  },
  {
    term: 'Pull Request (PR)',
    category: 'GitHub',
    definition:
      'A GitHub feature used to submit your branch for code review and discussion before merging it into main.',
    example: 'GitHub → Open Pull Request',
  },
]

export const PHASES = [
  {
    id: 0,
    shortTitle: 'GitHub & Setup',
    title: 'Phase 0: What Is GitHub, Why It Matters & Setup',
    chapters: 'Chapters 1, 3, 5, 6',
    screens: [
      {
        id: '0-1',
        tag: 'Screen 0.1',
        title: 'What Is GitHub? (History & Purpose)',
        headline: 'The online platform for hosting, backing up, and collaborating on code.',
        bullets: [
          { lead: '2005 — Git:', text: 'Linus Torvalds created Git to track code changes fast and offline.' },
          { lead: '2008 — GitHub:', text: 'Launched to give Git a friendly website for sharing repositories and teamwork.' },
          { lead: 'Today:', text: '100M+ developers use it—and public & private repositories are 100% free.' },
        ],
        terms: ['Version Control', 'Repository (Repo)'],
        visual: 'p0-timeline',
      },
      {
        id: '0-2',
        tag: 'Screen 0.2',
        title: 'Git vs. GitHub',
        headline: 'Git runs locally on your computer. GitHub runs online in the cloud.',
        bullets: [
          { lead: 'Git (Local Engine):', text: 'Installed on your PC; tracks edits and commits even without internet.' },
          { lead: 'GitHub (Cloud Platform):', text: 'Web service built around Git for online backups, reviews, and teamwork.' },
        ],
        terms: ['Local Repository', 'Remote Repository'],
        visual: 'p0-git-vs-github',
      },
      {
        id: '0-3',
        tag: 'Screen 0.3',
        title: 'Why Students Should Learn GitHub',
        headline: 'Four real-world headaches GitHub solves from day one.',
        bullets: [
          { lead: 'Backup Safety:', text: 'A crashed laptop never destroys your coursework.' },
          { lead: 'Smooth Teamwork:', text: 'Collaborate on group projects without zip-file chaos.' },
          { lead: 'Career Readiness:', text: 'Build a public portfolio using the exact tool engineering teams expect.' },
        ],
        terms: ['Remote Repository'],
        visual: 'p0-why-students',
      },
      {
        id: '0-4',
        tag: 'Screen 0.4',
        title: 'Setup & Basic Terminal Commands',
        headline: 'Create your free GitHub account, verify Git, and learn 6 tiny folder commands.',
        bullets: [
          { lead: 'Free Account:', text: 'Sign up at github.com/signup and select "Continue for free" (no credit card).' },
          { lead: 'Local Git:', text: 'Install from git-scm.com and check with git --version.' },
          { lead: '6 Terminal Basics:', text: 'Navigate folders effortlessly with pwd, ls, cd, cd .., mkdir, and clear.' },
        ],
        terms: [],
        visual: 'p0-setup',
      },
    ],
    quiz: [
      {
        q: 'What is the real difference between Git and GitHub?',
        options: [
          'They are two names for the exact same website.',
          'Git is the local version-control tool on your PC; GitHub is an online platform that hosts Git repositories.',
          'You must have internet access for Git to save commits locally.',
        ],
        answer: 1,
        explanation: 'Git works locally on your computer (even offline), while GitHub hosts repositories online for backup and collaboration.',
      },
      {
        q: 'What does a free individual GitHub account include today?',
        options: [
          'Only 1 public repository.',
          'Unlimited public and private repositories.',
          'Read-only access until you pay for a plan.',
        ],
        answer: 1,
        explanation: 'Free GitHub accounts include unlimited public and private repositories—everything learners and students need.',
      },
    ],
  },
  {
    id: 1,
    shortTitle: 'Git Architecture',
    title: 'Phase 1: How Git Works (Version Control & Architecture)',
    chapters: 'Chapters 2, 3, 4',
    screens: [
      {
        id: '1-1',
        tag: 'Screen 1.1',
        title: 'What Is Version Control?',
        headline: 'Stop naming files Project_FINAL_v2_REAL.docx.',
        bullets: [
          { lead: 'The Problem:', text: 'Pressing Ctrl+S overwrites old versions, while duplicating folders creates clutter.' },
          { lead: 'The Git Solution:', text: 'Keep one clean Repository with an unlimited timeline of labeled Commits.' },
        ],
        terms: ['Version Control', 'Repository (Repo)', 'Commit'],
        visual: 'p1-version-control',
      },
      {
        id: '1-2',
        tag: 'Screen 1.2',
        title: 'Git Architecture: Local vs. Remote',
        headline: 'Watch how a file moves across Git’s local stages and up to GitHub.',
        bullets: [
          { lead: 'Working Directory → Staging Area:', text: 'Edit live files, then choose changes with git add.' },
          { lead: 'Local Repository → Remote Repository:', text: 'Save permanently with git commit, then upload with git push.' },
        ],
        terms: ['Working Directory', 'Staging Area', 'Local Repository', 'Remote Repository'],
        visual: 'p1-architecture',
      },
      {
        id: '1-3',
        tag: 'Screen 1.3',
        title: 'Why Does the Staging Area Exist?',
        headline: 'Think of the Staging Area like an online shopping cart before checkout.',
        bullets: [
          { lead: 'Selective Saving:', text: 'Editing 3 files doesn’t mean you have to commit all 3 together.' },
          { lead: 'Clean Commits:', text: 'Stage only finished files for your next Commit, leaving half-done drafts untouched.' },
        ],
        terms: ['Staging Area', 'Commit'],
        visual: 'p1-selective-staging',
      },
    ],
    quiz: [
      {
        q: 'In what exact order do changes travel from your computer to GitHub?',
        options: [
          'Working Directory → Staging Area → Local Repository → Remote Repository',
          'Staging Area → Working Directory → Remote Repository → Local Repository',
          'Working Directory → Remote Repository → Staging Area',
        ],
        answer: 0,
        explanation: 'Edit in Working Directory → git add (Staging Area) → git commit (Local Repository) → git push (Remote Repository).',
      },
      {
        q: 'Why is the Staging Area helpful?',
        options: [
          'It automatically deletes backup files.',
          'It lets you pick exactly which finished edits belong in your next Commit.',
          'It pushes code straight to GitHub without committing.',
        ],
        answer: 1,
        explanation: 'The Staging Area lets you craft clean, focused Commits even when you have multiple unfinished edits in your Working Directory.',
      },
    ],
  },
  {
    id: 2,
    shortTitle: 'First Repo & Commits',
    title: 'Phase 2: Your First Repository, Staging & Commits',
    chapters: 'Chapters 7–16, 28',
    screens: [
      {
        id: '2-1',
        tag: 'Screen 2.1',
        title: 'Creating a Repository (git init vs. git clone)',
        headline: 'Two ways to start a Repository—plus signing your name once.',
        bullets: [
          { lead: 'git init:', text: 'Turns an existing folder on your computer into a new Git Repository.' },
          { lead: 'git clone <url>:', text: 'Downloads an existing Remote Repository from GitHub (already connected).' },
          { lead: 'git config:', text: 'Configure user.name and user.email once so every Commit shows your author info.' },
        ],
        terms: ['Repository (Repo)', 'Remote Repository'],
        visual: 'p2-init-clone',
      },
      {
        id: '2-2',
        tag: 'Screen 2.2',
        title: 'The Daily Workflow (Interactive Practice Terminal)',
        headline: 'Type or click the 4 commands behind 80% of everyday Git work.',
        bullets: [
          { lead: 'git status & git add:', text: 'Inspect changed files and stage them with git add <file> or git add .' },
          { lead: 'git commit & git push:', text: 'Lock in a labeled snapshot locally, then upload it to GitHub.' },
        ],
        terms: ['Working Directory', 'Staging Area', 'Commit'],
        visual: 'p2-terminal-lab',
      },
      {
        id: '2-3',
        tag: 'Screen 2.3',
        title: 'Unstaging Files (git reset)',
        headline: 'Put the wrong file in the Staging Area? Take it back out safely.',
        bullets: [
          { lead: 'git reset <file>:', text: 'Removes a file from the Staging Area before you commit.' },
          { lead: 'Zero Data Loss:', text: 'Your edits inside the Working Directory stay 100% intact.' },
        ],
        terms: ['Staging Area', 'Working Directory'],
        visual: 'p2-unstage',
      },
    ],
    quiz: [
      {
        q: 'Which command stages all new, modified, and deleted files in your current folder?',
        options: ['git status', 'git add .', 'git init'],
        answer: 1,
        explanation: 'git add . (or git add -A across the whole repo) moves changes into the Staging Area for your next Commit.',
      },
      {
        q: 'You accidentally staged secrets.txt. How do you unstage it without deleting the file?',
        options: ['git reset secrets.txt', 'git commit -m "undo"', 'git push'],
        answer: 0,
        explanation: 'git reset <file> (or git restore --staged <file>) unstages the file while keeping your Working Directory file untouched.',
      },
    ],
  },
  {
    id: 3,
    shortTitle: 'History & Undo',
    title: 'Phase 3: Viewing History, Removing Files & Undoing Changes',
    chapters: 'Chapters 17–20, 25–26, 30',
    screens: [
      {
        id: '3-1',
        tag: 'Screen 3.1',
        title: 'Inspecting History (git log, git diff, git checkout)',
        headline: 'Browse every past Commit, compare lines, and peek back in time safely.',
        bullets: [
          { lead: 'git log --oneline:', text: 'Lists every Commit with its short hash ID and message.' },
          { lead: 'git diff:', text: 'Shows added lines in green (+) and removed lines in red (-).' },
          { lead: 'git checkout <hash>:', text: 'Inspect an older Commit; run git checkout main to return.' },
        ],
        terms: ['Commit', 'Local Repository'],
        visual: 'p3-history-diff',
      },
      {
        id: '3-2',
        tag: 'Screen 3.2',
        title: 'Removing Files & Undoing Local Mistakes',
        headline: 'Always check the safety level before running an undo or remove command.',
        bullets: [
          { lead: 'Safe (Green):', text: 'git restore --staged and git rm --cached never delete files from disk.' },
          { lead: 'Caution (Amber):', text: 'git restore, git rm, and git reset HEAD~ alter files or undo a local commit.' },
          { lead: 'Destructive (Red):', text: 'git reset --hard HEAD~ permanently erases both the commit and disk edits.' },
        ],
        terms: ['Working Directory', 'Staging Area'],
        visual: 'p3-undo-safety',
      },
    ],
    quiz: [
      {
        q: 'How do you stop Git from tracking config.env while keeping the file on your PC?',
        options: ['git rm config.env', 'git rm --cached config.env', 'git reset --hard HEAD~'],
        answer: 1,
        explanation: 'Adding --cached untracks the file from Git while leaving the actual file safely on your hard drive.',
      },
      {
        q: 'Which command permanently erases BOTH your last Commit and your Working Directory edits?',
        options: ['git reset HEAD~', 'git log --oneline', 'git reset --hard HEAD~'],
        answer: 2,
        explanation: 'The --hard flag wipes Working Directory changes permanently—only use it when you are 100% sure.',
      },
    ],
  },
  {
    id: 4,
    shortTitle: 'Branches & Conflicts',
    title: 'Phase 4: Branching, Merging & Resolving Merge Conflicts',
    chapters: 'Chapters 21–24',
    screens: [
      {
        id: '4-1',
        tag: 'Screen 4.1',
        title: 'Creating, Switching & Merging Branches',
        headline: 'Protect main on a Branch—then see how fast-forward and 3-way merges differ.',
        bullets: [
          { lead: 'Fast-Forward Merge:', text: 'When only your feature branch advanced, Git moves main forward to the existing commit.' },
          { lead: 'Merge Commit:', text: 'When both branches advanced independently, Git creates a merge commit joining both histories.' },
        ],
        terms: ['Branch', 'Commit'],
        visual: 'p4-branch-graph',
      },
      {
        id: '4-2',
        tag: 'Screen 4.2',
        title: 'Combining Branches (git merge)',
        headline: 'Switch to main and run git merge—Git handles non-overlapping edits automatically.',
        bullets: [
          { lead: 'Step 1:', text: 'Switch to the receiving branch with git checkout main.' },
          { lead: 'Step 2:', text: 'Run git merge <branch-name>—fast-forwards if linear, or creates a merge commit if diverged.' },
        ],
        terms: ['Branch'],
        visual: 'p4-merge-flow',
      },
      {
        id: '4-3',
        tag: 'Screen 4.3',
        title: 'Resolving a Merge Conflict',
        headline: 'A Merge Conflict is not an error—it is Git asking which edit you prefer.',
        bullets: [
          { lead: 'Why It Happens:', text: 'Two branches changed the exact same lines differently.' },
          { lead: 'How to Resolve:', text: 'Pick what to keep, remove <<<, ===, >>> markers, then git add . and git commit.' },
        ],
        terms: ['Merge Conflict'],
        visual: 'p4-conflict-lab',
      },
    ],
    quiz: [
      {
        q: 'Why do developers build new features on a separate Branch?',
        options: [
          'To keep the main branch clean and working while experimenting safely.',
          'Because Git only permits 10 Commits on main.',
          'Because GitHub deletes main after every push.',
        ],
        answer: 0,
        explanation: 'Branches isolate work in progress so your main branch stays stable and bug-free.',
      },
      {
        q: 'When does a Merge Conflict happen?',
        options: [
          'Every time you create a new Branch.',
          'When two branches modify the exact same lines of a file differently.',
          'Whenever you run git status twice.',
        ],
        answer: 1,
        explanation: 'Git merges changes in different areas automatically and only pauses when overlapping edits require your human decision.',
      },
    ],
  },
  {
    id: 5,
    shortTitle: 'Syncing with GitHub',
    title: 'Phase 5: Syncing with GitHub (push, fetch, and pull)',
    chapters: 'Chapters 27–29',
    screens: [
      {
        id: '5-1',
        tag: 'Screen 5.1',
        title: 'Uploading Commits & Branches (git push)',
        headline: 'Publish your local Commits and feature branches to your Remote Repository.',
        bullets: [
          { lead: 'git push:', text: 'Uploads local commits on your current branch to GitHub (origin).' },
          { lead: 'git push origin <branch>:', text: 'Publishes a brand-new local branch to GitHub for teammates to see.' },
        ],
        terms: ['Local Repository', 'Remote Repository', 'Branch'],
        visual: 'p5-push',
      },
      {
        id: '5-2',
        tag: 'Screen 5.2',
        title: 'git fetch vs. git pull (Interactive Sync Lab)',
        headline: 'Remember one simple formula: git pull = git fetch + git merge.',
        bullets: [
          { lead: 'git fetch (Look Safely):', text: 'Updates origin/main without modifying your Working Directory files.' },
          { lead: 'git pull (Download & Merge):', text: 'Fetches remote commits and merges them straight into your current branch.' },
        ],
        terms: ['Remote Repository', 'Local Repository'],
        visual: 'p5-sync-lab',
      },
      {
        id: '5-3',
        tag: 'Screen 5.3',
        title: 'Handling a Rejected Push',
        headline: 'GitHub rejected your push? Sync first with git pull, then push again.',
        bullets: [
          { lead: 'Why It Happens:', text: 'GitHub has newer commits that your Local Repository does not have yet.' },
          { lead: '2-Step Fix:', text: 'Run git pull to merge GitHub’s commits locally → then run git push!' },
        ],
        terms: ['Remote Repository'],
        visual: 'p5-rejected-push',
      },
    ],
    quiz: [
      {
        q: 'What is the exact difference between git fetch and git pull?',
        options: [
          'git fetch downloads remote info without changing local files; git pull runs fetch + merge right away.',
          'git fetch uploads code; git pull deletes it.',
          'They do the exact same thing.',
        ],
        answer: 0,
        explanation: 'Remember: git pull = git fetch + git merge. Use fetch when you want to inspect before merging.',
      },
      {
        q: 'GitHub rejects your git push because a teammate pushed first. What is the clean fix?',
        options: [
          'Delete your repository and start over.',
          'Run git pull first to sync their commits, then run git push.',
          'Run git init again.',
        ],
        answer: 1,
        explanation: 'Pulling brings your local branch up to date with GitHub so your push succeeds without overwriting teammate work.',
      },
    ],
  },
  {
    id: 6,
    shortTitle: 'Pro Tools & PRs',
    title: 'Phase 6: Stashing, Reverting, Rebasing & Pull Requests',
    chapters: 'Chapters 31–35',
    screens: [
      {
        id: '6-1',
        tag: 'Screen 6.1',
        title: 'Saving Unfinished Work (git stash)',
        headline: 'Switch branches cleanly without committing half-done work.',
        bullets: [
          { lead: 'git stash:', text: 'Temporarily shelves uncommitted edits and gives you a clean Working Directory.' },
          { lead: 'git stash list & pop:', text: 'View shelved drafts and bring them right back when you return.' },
        ],
        terms: ['Working Directory', 'Branch'],
        visual: 'p6-stash',
      },
      {
        id: '6-2',
        tag: 'Screen 6.2',
        title: 'Undoing Shared Commits (git revert vs. git reset)',
        headline: 'Always use git revert once a Commit has been pushed to GitHub.',
        bullets: [
          { lead: 'git reset (Local Only):', text: 'Rewrites history by removing commits—never use on shared GitHub branches.' },
          { lead: 'git revert <commit> (Shared Safe):', text: 'Creates a brand-new Commit that cleanly reverses the unwanted change.' },
        ],
        terms: ['Commit', 'Remote Repository'],
        visual: 'p6-revert-reset',
      },
      {
        id: '6-3',
        tag: 'Screen 6.3',
        title: 'Cleaning Up History (git rebase vs. git merge)',
        headline: 'Straight linear history—with one strict Golden Rule.',
        bullets: [
          { lead: 'git merge:', text: 'Preserves the exact branching fork with a merge commit (always safe).' },
          { lead: 'git rebase:', text: 'Replays local branch commits neatly on top of main in a straight line.' },
          { lead: 'Golden Rule:', text: 'Never rebase Commits that have already been pushed to a shared branch!' },
        ],
        terms: ['Branch', 'Commit'],
        visual: 'p6-rebase-merge',
      },
      {
        id: '6-4',
        tag: 'Screen 6.4',
        title: 'Pull Requests (PRs) & Full Capstone Recap',
        headline: 'How real software teams review, discuss, and ship code on GitHub.',
        bullets: [
          { lead: 'Branch → Commit → Push:', text: 'Build changes on a branch and push it to GitHub.' },
          { lead: 'Open a Pull Request (PR):', text: 'Teammates inspect your diff, leave feedback, approve, and merge into main.' },
        ],
        terms: ['Pull Request (PR)', 'Branch', 'Remote Repository'],
        visual: 'p6-pr-capstone',
      },
    ],
    quiz: [
      {
        q: 'You are mid-edit and need to switch branches urgently without making a messy Commit. Which command helps?',
        options: ['git stash', 'git rebase', 'git clone'],
        answer: 0,
        explanation: 'git stash shelves your unfinished edits temporarily so you can switch branches cleanly and pop them back later.',
      },
      {
        q: 'Which command safely undoes a buggy Commit that was ALREADY pushed to a shared GitHub repo?',
        options: ['git reset --hard', 'git revert', 'git rm -r'],
        answer: 1,
        explanation: 'git revert adds a safe new reversal Commit without rewriting history that teammates already downloaded.',
      },
    ],
  },
]
