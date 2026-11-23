// GitQuest-inspired interactive challenges:
// 1. "Complete the Command" 10-round speed drill
// 2. Story-driven "Git Investigations" (4 detective troubleshooting cases)

export const COMMAND_DRILL_ROUNDS = [
  {
    id: 'cmd-1',
    phase: 'Phase 2',
    prompt: 'Inspect which files are modified, staged, or untracked in your repository.',
    prefix: 'git ',
    blankPlaceholder: '______',
    suffix: '',
    answer: 'status',
    accepted: ['status'],
    options: ['status', 'check', 'info', 'state'],
    hint: 'This is the safe read-only command you should run before and after almost every Git action.',
    explanation: 'git status reports the current branch, staged changes, unstaged edits, and untracked files.',
  },
  {
    id: 'cmd-2',
    phase: 'Phase 4',
    prompt: 'Create and immediately switch to a new branch named add-about-page.',
    prefix: 'git checkout ',
    blankPlaceholder: '__',
    suffix: ' add-about-page',
    answer: '-b',
    accepted: ['-b'],
    options: ['-b', '-m', '-u', '--new'],
    hint: 'The short flag stands for "branch" when used with git checkout.',
    explanation: 'git checkout -b <branch> (or git switch -c <branch>) creates the branch and switches to it in one command.',
  },
  {
    id: 'cmd-3',
    phase: 'Phase 3',
    prompt: 'Unstage index.html from the Staging Area while keeping all your file edits safe in the Working Directory.',
    prefix: 'git restore ',
    blankPlaceholder: '________',
    suffix: ' index.html',
    answer: '--staged',
    accepted: ['--staged', '-S'],
    options: ['--staged', '--hard', '--cached', '--clean'],
    hint: 'Without this flag, git restore discards Working Directory edits; with it, it only touches the Staging Area.',
    explanation: 'git restore --staged <file> (or git reset <file>) pulls the file out of the Staging Area without modifying your file on disk.',
  },
  {
    id: 'cmd-4',
    phase: 'Phase 3',
    prompt: 'Stop Git from tracking config.env while keeping the actual file safely on your hard drive.',
    prefix: 'git rm ',
    blankPlaceholder: '________',
    suffix: ' config.env',
    answer: '--cached',
    accepted: ['--cached'],
    options: ['--cached', '--staged', '--local', '--keep'],
    hint: 'Think of the Staging Area / Index as Git’s cache.',
    explanation: 'git rm --cached <file> removes the file from Git tracking while leaving your local copy untouched on disk.',
  },
  {
    id: 'cmd-5',
    phase: 'Phase 3',
    prompt: 'Display commit history in a compact format with one commit (short hash + message) per line.',
    prefix: 'git log ',
    blankPlaceholder: '_________',
    suffix: '',
    answer: '--oneline',
    accepted: ['--oneline'],
    options: ['--oneline', '--short', '--compact', '--single'],
    hint: 'A single word flag combining "one" and "line".',
    explanation: 'git log --oneline prints each commit as a 7-character short hash followed by its commit title.',
  },
  {
    id: 'cmd-6',
    phase: 'Phase 2',
    prompt: 'Record a commit with an inline commit message without launching the Vim text editor.',
    prefix: 'git commit ',
    blankPlaceholder: '__',
    suffix: ' "Add bio section"',
    answer: '-m',
    accepted: ['-m', '--message'],
    options: ['-m', '-c', '-a', '-t'],
    hint: 'Short flag that stands for "message".',
    explanation: 'Always pass -m "Your message" to git commit so Git records your message immediately instead of opening Vim.',
  },
  {
    id: 'cmd-7',
    phase: 'Phase 5',
    prompt: 'Push your branch to GitHub for the first time and link it to origin/main as its upstream tracking branch.',
    prefix: 'git push ',
    blankPlaceholder: '__',
    suffix: ' origin main',
    answer: '-u',
    accepted: ['-u', '--set-upstream'],
    options: ['-u', '-b', '-m', '--track'],
    hint: 'Short flag for --set-upstream.',
    explanation: 'git push -u origin <branch> uploads your branch and links it so future pushes and pulls only need git push or git pull.',
  },
  {
    id: 'cmd-8',
    phase: 'Phase 5',
    prompt: 'Download new commits from GitHub into origin/main so you can inspect them WITHOUT modifying your local working files.',
    prefix: 'git ',
    blankPlaceholder: '_____',
    suffix: ' origin',
    answer: 'fetch',
    accepted: ['fetch'],
    options: ['fetch', 'pull', 'clone', 'sync'],
    hint: 'Remember the formula: git pull = git _____ + git merge.',
    explanation: 'git fetch updates your remote-tracking bookmark (origin/main) safely without altering your Working Directory.',
  },
  {
    id: 'cmd-9',
    phase: 'Phase 6',
    prompt: 'Temporarily shelf your uncommitted edits onto a stack so you can switch branches with a clean Working Directory.',
    prefix: 'git ',
    blankPlaceholder: '_____',
    suffix: '',
    answer: 'stash',
    accepted: ['stash'],
    options: ['stash', 'shelf', 'hold', 'pause'],
    hint: 'You can later bring the shelved draft back with git _____ pop.',
    explanation: 'git stash tucks unfinished edits away safely; git stash pop restores them when you return.',
  },
  {
    id: 'cmd-10',
    phase: 'Phase 6',
    prompt: 'Safely undo buggy commit C2 after it has ALREADY been pushed to a shared GitHub repository.',
    prefix: 'git ',
    blankPlaceholder: '______',
    suffix: ' C2',
    answer: 'revert',
    accepted: ['revert'],
    options: ['revert', 'reset', 'restore', 'rebase'],
    hint: 'Unlike git reset, this command creates a brand-new commit that reverses C2 without erasing shared history.',
    explanation: 'git revert <commit> records a new inverse commit (C3), keeping shared history intact for all teammates.',
  },
]

export const GIT_INVESTIGATIONS = [
  {
    id: 'case-1',
    badge: 'Case #1 · Phase 2 Mystery',
    title: 'The Missing Version B Edit',
    scenario:
      'You edited index.html to Version A and ran git add index.html. Right before committing, you edited index.html again to Version B, then immediately ran git commit -m "Add homepage". When you inspect the commit, Version B is missing!',
    terminalLog: `$ git status
On branch main
Changes not staged for commit:
  modified:   index.html (Version B)
# Last commit (HEAD) only contains index.html (Version A)!`,
    clue: 'Remember: git commit snapshots what is currently in the Staging Area (Version A), NOT newer unstaged edits in your Working Directory.',
    question: 'Which command sequence stages Version B and records it in a new commit?',
    choices: [
      {
        cmd: 'git add index.html && git commit -m "Update homepage to Version B"',
        isCorrect: true,
        outcome:
          'Solved! Because git add stages a snapshot at the exact moment you run it, any edit made AFTER git add must be staged again before committing.',
      },
      {
        cmd: 'git push origin main',
        isCorrect: false,
        outcome:
          'Not quite — git push only uploads committed snapshots (Version A). Version B is still sitting unstaged in your Working Directory.',
      },
      {
        cmd: 'git reset --hard HEAD',
        isCorrect: false,
        outcome:
          'Watch out! git reset --hard would permanently wipe your unstaged Version B edit from your computer.',
      },
    ],
    aftermathLog: `$ git add index.html && git commit -m "Update homepage to Version B"
[main 8f4e2a1] Update homepage to Version B
 1 file changed, 1 insertion(+)
# Both Working Directory and HEAD now match at Version B ✓`,
  },
  {
    id: 'case-2',
    badge: 'Case #2 · Phase 2 & 3 Mystery',
    title: 'The Leaked secrets.txt in Staging',
    scenario:
      'You finished styling index.html, ran git add . out of habit, and suddenly realized secrets.txt (containing your local API key) is now staged for the next commit!',
    terminalLog: `$ git status
Changes to be committed:
  modified:   index.html
  new file:   secrets.txt`,
    clue: 'You want to pull ONLY secrets.txt out of the Staging Area while keeping the file on your disk and leaving index.html staged.',
    question: 'Which command safely unstages secrets.txt without deleting the file?',
    choices: [
      {
        cmd: 'git rm secrets.txt',
        isCorrect: false,
        outcome:
          'Careful! git rm deletes secrets.txt from your computer hard drive as well.',
      },
      {
        cmd: 'git reset secrets.txt',
        isCorrect: true,
        outcome:
          'Solved! git reset secrets.txt (or git restore --staged secrets.txt) removes only secrets.txt from the Staging Area while preserving the file on disk and keeping index.html staged.',
      },
      {
        cmd: 'git reset --hard',
        isCorrect: false,
        outcome:
          'Danger! git reset --hard wipes all uncommitted work in both Staging and Working Directory, destroying your index.html edits too.',
      },
    ],
    aftermathLog: `$ git reset secrets.txt
Unstaged changes after reset:
  secrets.txt (kept on disk)
# index.html remains staged and ready to commit ✓`,
  },
  {
    id: 'case-3',
    badge: 'Case #3 · Phase 5 Mystery',
    title: 'The Rejected Push (! [rejected] fetch first)',
    scenario:
      'During the afternoon team lab, your partner pushed commit C3 to GitHub while you were committing C4 on your lab PC. When you run git push origin main, GitHub rejects it with a red error!',
    terminalLog: `$ git push origin main
To https://github.com/student/project.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs`,
    clue: 'GitHub is protecting your teammate’s commit C3 from being overwritten because your local main does not include C3 yet.',
    question: 'What is the clean 2-step workflow to publish your work without losing C3?',
    choices: [
      {
        cmd: 'git pull origin main && git push origin main',
        isCorrect: true,
        outcome:
          'Solved! git pull downloads your teammate’s C3 and merges it with your C4 locally (creating M1). Then git push uploads the combined history cleanly.',
      },
      {
        cmd: 'git init && git push origin main',
        isCorrect: false,
        outcome: 'Re-running git init does not download the missing remote commit C3 from GitHub.',
      },
      {
        cmd: 'Delete your local folder and re-type your code',
        isCorrect: false,
        outcome: 'Never necessary! Git is designed to merge parallel teammate commits with git pull.',
      },
    ],
    aftermathLog: `$ git pull origin main
Merge made by the 'ort' strategy. (Joined C3 + C4 -> M1)
$ git push origin main
   C3..M1  main -> main ✓`,
  },
  {
    id: 'case-4',
    badge: 'Case #4 · Phase 6 Mystery',
    title: 'The Shared-Branch Bug (Revert vs. Reset)',
    scenario:
      'Commit C2 ("Add experimental script") was already pushed to main on GitHub, and 10 classmates have already pulled it. You discover C2 has a bug and needs to be undone immediately.',
    terminalLog: `$ git log --oneline -n 2
c2d91f4 (HEAD -> main, origin/main) Add experimental script (C2)
a10f2c1 Initial commit (C1)`,
    clue: 'Never rewrite or erase commit history that teammates have already pulled from a shared branch.',
    question: 'Which command safely undoes C2 on a shared GitHub branch?',
    choices: [
      {
        cmd: 'git reset --hard HEAD~',
        isCorrect: false,
        outcome:
          'Dangerous on shared branches! Erasing C2 locally causes history divergence for every classmate who already pulled C2.',
      },
      {
        cmd: 'git revert C2 && git push origin main',
        isCorrect: true,
        outcome:
          'Solved! git revert C2 creates a brand-new commit C3 that inverses C2’s changes. Because history moves forward (C1 -> C2 -> C3), teammates can git pull cleanly!',
      },
      {
        cmd: 'git stash pop',
        isCorrect: false,
        outcome: 'git stash only deals with uncommitted local drafts, not pushed commits.',
      },
    ],
    aftermathLog: `$ git revert C2 && git push origin main
[main C3] Revert "Add experimental script"
   C2..C3  main -> main ✓`,
  },
]

export function checkCommandDrillAnswer(round, userInput) {
  if (!round || typeof userInput !== 'string') return false
  const cleaned = userInput.trim()
  if (!cleaned) return false
  return round.accepted.some((ans) => ans.toLowerCase() === cleaned.toLowerCase())
}
