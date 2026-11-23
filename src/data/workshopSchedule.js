export const WORKSHOP_META = {
  title: 'Git & GitHub Fundamentals Workshop',
  institution: 'University of Mindanao Tagum College (UMTC)',
  hours: '9:00 AM – 5:00 PM',
  format: 'Morning Discussion & Presentation · Afternoon Hands-On Lab',
  audience: '30–40 Participants · Computer Laboratory',
}

export const WORKSHOP_SCHEDULE = [
  {
    id: 'm1',
    session: 'morning',
    time: '9:00 – 9:15 AM',
    title: 'Welcome, Icebreaker & Course Roadmap',
    summary: 'Preview the 7-phase journey and how morning concepts connect to the afternoon labs.',
    phaseId: 0,
  },
  {
    id: 'm2',
    session: 'morning',
    time: '9:15 – 10:00 AM',
    title: 'Block 1 · Mental Model First (Phases 0 & 1)',
    summary: 'Git vs. GitHub, version control, the 4-stage README flow, selective staging, and Quizzes 0–1.',
    phaseId: 1,
  },
  {
    id: 'b1',
    session: 'break',
    time: '10:00 – 10:15 AM',
    title: 'Morning Break',
    summary: 'Optional preview of Screen 0.4 setup steps.',
    phaseId: null,
  },
  {
    id: 'm3',
    session: 'morning',
    time: '10:15 – 11:00 AM',
    title: 'Block 2 · Daily Commands & Safe Undoing (Phases 2 & 3)',
    summary: 'git init vs. git clone, Version A/B staging, unstaging, git log/diff, undo safety, and Quizzes 2–3.',
    phaseId: 2,
  },
  {
    id: 'm4',
    session: 'morning',
    time: '11:00 AM – 12:00 PM',
    title: 'Block 3 · Branches, Syncing & Pull Requests (Phases 4–6)',
    summary: 'Fast-forward vs. 3-way merges, conflicts, fetch vs. pull, rejected pushes, stash, revert, PR preview, and Quizzes 4–6.',
    phaseId: 4,
  },
  {
    id: 'b2',
    session: 'break',
    time: '12:00 – 1:00 PM',
    title: 'Lunch Break',
    summary: 'Return promptly for afternoon hands-on activities on the lab PCs.',
    phaseId: null,
  },
  {
    id: 'a0',
    session: 'afternoon',
    time: '1:00 – 1:35 PM',
    title: 'Lab 0 · Shared Lab PC Setup & GitHub Accounts',
    summary: 'Create/verify free GitHub accounts, confirm git --version, and set up personal desktop workspace folders.',
    phaseId: 0,
    screenId: '0-4',
    openPractice: true,
  },
  {
    id: 'a1',
    session: 'afternoon',
    time: '1:35 – 2:30 PM',
    title: 'Lab 1 · Safe In-Browser Simulators & Quizzes',
    summary: 'Practice selective staging, terminal staging, conflict resolution, fetch/pull, stash, and finish all 7 quizzes.',
    phaseId: 2,
    screenId: '2-2',
    openPractice: true,
  },
  {
    id: 'b3',
    session: 'break',
    time: '2:30 – 2:45 PM',
    title: 'Afternoon Break',
    summary: 'Stretch and prepare for live GitHub pushes.',
    phaseId: null,
  },
  {
    id: 'a2',
    session: 'afternoon',
    time: '2:45 – 3:35 PM',
    title: 'Lab 2 · First Real Repository & Live GitHub Push',
    summary: 'Run real Git commands on the lab PC with --local identity, make 2 commits, inspect git diff, and push live.',
    phaseId: 2,
    screenId: '2-1',
    openPractice: false,
  },
  {
    id: 'a3',
    session: 'afternoon',
    time: '3:35 – 4:35 PM',
    title: 'Lab 3 · UMTC Class Roster Pull Request Capstone',
    summary: 'Fork the shared workshop roster repo, branch add-<username>, add participants/<username>.md, and open a real PR.',
    phaseId: 6,
    screenId: '6-4',
    openPractice: true,
  },
  {
    id: 'a4',
    session: 'afternoon',
    time: '4:35 – 5:00 PM',
    title: 'Live PR Showcase & Shared Lab PC Cleanup',
    summary: 'Watch student PRs merge live on the projector, then clear GitHub logins & credentials before leaving.',
    phaseId: 6,
    screenId: '6-4',
    openPractice: false,
  },
]

export const AFTERNOON_LABS = [
  {
    id: 'lab-0',
    badge: 'Lab 0 · 1:00–1:35 PM',
    title: 'Shared Lab PC Setup & GitHub Sign-In',
    goal: 'Verify Git on your lab computer, sign into GitHub, and create your own personal folder so files stay organized.',
    steps: [
      'Open github.com/signup (or github.com/login) and sign into your free GitHub account.',
      'Open PowerShell or Git Bash and run git --version to verify Git responds.',
      'Create your own working folder on Desktop (replace yourname with your first name).',
    ],
    commands: [
      { label: 'Check Git version', cmd: 'git --version' },
      { label: 'Create personal folder', cmd: 'cd Desktop\nmkdir git-workshop-yourname\ncd git-workshop-yourname' },
    ],
    simulatorLinks: [{ label: 'Open Screen 0.4 Setup Checklist', screenId: '0-4', openPractice: true }],
  },
  {
    id: 'lab-1',
    badge: 'Lab 1 · 1:35–2:30 PM',
    title: 'In-Browser Simulators & Quizzes Warm-Up',
    goal: 'Build muscle memory inside the app’s safe simulators before running real commands against GitHub.',
    steps: [
      'Try Selective Staging (Screen 1.3) and complete all 4 terminal missions in Screen 2.2.',
      'Practice resolving conflict markers (Screen 4.3), fetch vs. pull (Screen 5.2), and git stash (Screen 6.1).',
      'Answer all 7 Phase Quizzes and check your score in the Course Map.',
    ],
    commands: [],
    simulatorLinks: [
      { label: '1.3 Selective Staging', screenId: '1-3', openPractice: true },
      { label: '2.2 Staging Terminal', screenId: '2-2', openPractice: true },
      { label: '4.3 Merge Conflict', screenId: '4-3', openPractice: true },
      { label: '5.2 Fetch vs. Pull', screenId: '5-2', openPractice: true },
      { label: '6.1 Stash Drawer', screenId: '6-1', openPractice: true },
    ],
  },
  {
    id: 'lab-2',
    badge: 'Lab 2 · 2:45–3:35 PM',
    title: 'Your First Real Repo & Live GitHub Push',
    goal: 'Initialize a real Git repository on the lab PC using --local author config and publish 2 commits to GitHub.',
    steps: [
      'On github.com, click + → New repository, name it umtc-git-bio (Public, leave README unchecked), and copy its HTTPS URL.',
      'Initialize locally and set your --local name/email so commits credit you on this shared PC.',
      'Create README.md, commit it, add a second line, inspect git diff, commit again, and push to GitHub.',
    ],
    commands: [
      {
        label: 'Initialize + set shared-PC safe identity',
        cmd: 'mkdir umtc-git-bio && cd umtc-git-bio\ngit init -b main\ngit config --local user.name "Your Full Name"\ngit config --local user.email "your-email@example.com"',
      },
      {
        label: 'Create README.md & Commit #1 (PowerShell)',
        cmd: 'Set-Content README.md "# Hi, I am Your Name`nUMTC Git & GitHub Workshop"\ngit add README.md\ngit commit -m "Add initial bio README"',
      },
      {
        label: 'Edit, inspect diff, & Commit #2',
        cmd: 'Add-Content README.md "`n- Favorite command: git status"\ngit diff\ngit add README.md\ngit commit -m "Add favorite Git command"\ngit log --oneline',
      },
      {
        label: 'Connect remote & push to GitHub',
        cmd: 'git remote add origin https://github.com/<your-username>/umtc-git-bio.git\ngit push -u origin main',
      },
    ],
    simulatorLinks: [{ label: 'Review Screen 2.1 Commands', screenId: '2-1', openPractice: false }],
  },
  {
    id: 'lab-3',
    badge: 'Lab 3 · 3:35–4:35 PM',
    title: 'UMTC Class Roster Pull Request Capstone',
    goal: 'Fork the shared workshop roster repo, add your own unique file on a feature branch, and submit a real Pull Request.',
    steps: [
      'Open the facilitator’s Class Roster repo URL on GitHub and click Fork → Create fork.',
      'Clone YOUR fork locally, set --local user.name/email, and create branch add-<your-username>.',
      'Copy participants/TEMPLATE.md to participants/<your-username>.md (do NOT edit README.md), fill in your profile, commit, push, and open a Pull Request!',
    ],
    commands: [
      {
        label: 'Clone your fork & configure local identity',
        cmd: 'git clone https://github.com/<your-username>/umtc-git-workshop-roster.git\ncd umtc-git-workshop-roster\ngit config --local user.name "Your Full Name"\ngit config --local user.email "your-email@example.com"',
      },
      {
        label: 'Create feature branch & add your unique profile file',
        cmd: 'git checkout -b add-<your-username>\ncp participants/TEMPLATE.md participants/<your-username>.md',
      },
      {
        label: 'Stage, commit & push branch for Pull Request',
        cmd: 'git add participants/<your-username>.md\ngit commit -m "Add <your-username> to UMTC roster"\ngit push -u origin add-<your-username>',
      },
    ],
    simulatorLinks: [{ label: 'Open Screen 6.4 Capstone Checklist', screenId: '6-4', openPractice: true }],
  },
]

export const SHARED_PC_CLEANUP_STEPS = [
  {
    id: 'signout-browser',
    title: 'Sign out of GitHub in Chrome / Edge',
    detail: 'Click your profile avatar in the top-right corner of github.com and select Sign out.',
  },
  {
    id: 'clear-credential-manager',
    title: 'Remove cached Git login in Windows Credential Manager',
    detail: 'Open Start → Credential Manager → Windows Credentials → expand git:https://github.com → Remove.',
  },
  {
    id: 'close-editors',
    title: 'Close VS Code, Notepad, and Terminal windows',
    detail: 'Ensures no open tabs keep file locks or logged-in GitHub extensions active.',
  },
  {
    id: 'delete-temp-folder',
    title: 'Delete your Desktop practice folder',
    detail: 'Remove Desktop\\git-workshop-yourname (your pushed commits are safely stored on GitHub!).',
  },
  {
    id: 'confirm-clean',
    title: 'Double-check your live repo on your phone or browser before leaving',
    detail: 'Verify your umtc-git-bio repo and Class Roster Pull Request appear under your GitHub profile.',
  },
]

export function filterMapSlides(slides, filterMode, getDemoFn) {
  if (!Array.isArray(slides)) return []
  const indexed = slides.map((slide, idx) => ({ slide, idx }))

  if (filterMode === 'morning') {
    return indexed.filter(({ slide }) => slide.kind === 'lesson')
  }

  if (filterMode === 'afternoon') {
    return indexed.filter(({ slide }) => {
      if (slide.kind !== 'lesson') return false
      const demo = typeof getDemoFn === 'function' ? getDemoFn(slide.screen.visual) : null
      return Boolean(demo?.practiceLabel)
    })
  }

  return indexed
}
