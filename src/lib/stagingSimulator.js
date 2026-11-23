export const FILE_NAMES = ['index.html', 'style.css', 'README.md']

const INITIAL_HEAD = {
  'index.html': null,
  'style.css': 'Theme v1',
  'README.md': 'Docs v1',
}

export function createInitialStagingState(preservedMissions) {
  const head = { ...INITIAL_HEAD }
  return {
    working: {
      'index.html': 'Initial draft',
      'style.css': 'Theme v2 (edited)',
      'README.md': 'Docs v1',
    },
    staged: { ...INITIAL_HEAD },
    head,
    versionCounters: {
      'index.html': 0,
      'style.css': 2,
      'README.md': 1,
    },
    commits: [
      {
        hash: 'a10f2c1',
        msg: 'Initial commit',
        files: ['style.css', 'README.md'],
        snapshot: { ...INITIAL_HEAD },
      },
    ],
    pushedCount: 1,
    missions: preservedMissions
      ? {
          status: Boolean(preservedMissions.status),
          add: Boolean(preservedMissions.add),
          commit: Boolean(preservedMissions.commit),
          push: Boolean(preservedMissions.push),
        }
      : { status: false, add: false, commit: false, push: false },
    history: [
      {
        type: 'info',
        text: 'Welcome! Edit files, run git status / git add / git commit / git push, and watch Working Directory, Staging Area, and Last Commit update.',
      },
    ],
  }
}

export function getFileStatuses(state) {
  return FILE_NAMES.map((name) => {
    const working = state.working[name]
    const staged = state.staged[name]
    const head = state.head[name]

    const isUntracked = staged === null && head === null && working !== null
    const hasStagedChange = staged !== head
    const hasUnstagedEdit = !isUntracked && working !== staged
    const isClean = !isUntracked && !hasStagedChange && !hasUnstagedEdit

    return {
      name,
      working,
      staged,
      head,
      isUntracked,
      hasStagedChange,
      hasUnstagedEdit,
      isClean,
    }
  })
}

function nextVersionLabel(filename, currentCount) {
  if (filename === 'index.html') {
    const letterIndex = currentCount
    if (letterIndex < 26) {
      return `Version ${String.fromCharCode(65 + letterIndex)}`
    }
    return `Version ${currentCount + 1}`
  }
  if (filename === 'style.css') {
    return `Theme v${currentCount + 1}`
  }
  return `Docs v${currentCount + 1}`
}

export function editWorkingFile(state, filename, customContent) {
  if (!FILE_NAMES.includes(filename)) return state
  const currentCount = state.versionCounters[filename] ?? 0
  const nextContent =
    typeof customContent === 'string' && customContent.trim().length > 0
      ? customContent.trim()
      : nextVersionLabel(filename, currentCount)

  return {
    ...state,
    working: {
      ...state.working,
      [filename]: nextContent,
    },
    versionCounters: {
      ...state.versionCounters,
      [filename]: currentCount + 1,
    },
    history: [
      ...state.history.slice(-13),
      {
        type: 'info',
        text: `Edited ${filename} in Working Directory → "${nextContent}" (unstaged).`,
      },
    ],
  }
}

function appendLog(state, entries) {
  return [...state.history, ...entries].slice(-16)
}

function parseResetTarget(cmd) {
  const tokens = cmd.split(/\s+/).filter(Boolean)
  // tokens[0] === 'git', tokens[1] === 'reset'
  const rest = tokens.slice(2)

  // Unsupported flags like --hard, --soft, --mixed, or revision syntax like HEAD~ / HEAD^
  if (rest.some((t) => t.startsWith('-') && t !== '--')) {
    return { supported: false }
  }

  if (rest.length === 0) {
    return { supported: true, target: 'ALL' }
  }

  if (rest.length === 1) {
    if (rest[0] === 'HEAD') {
      return { supported: true, target: 'ALL' }
    }
    if (rest[0].includes('~') || rest[0].includes('^')) {
      return { supported: false }
    }
    return { supported: true, target: 'FILE', file: rest[0] }
  }

  // git reset -- <file>
  if (rest.length === 2 && rest[0] === '--') {
    return { supported: true, target: 'FILE', file: rest[1] }
  }

  // git reset HEAD <file>
  if (rest.length === 2 && rest[0] === 'HEAD') {
    return { supported: true, target: 'FILE', file: rest[1] }
  }

  // git reset HEAD -- <file>
  if (rest.length === 3 && rest[0] === 'HEAD' && rest[1] === '--') {
    return { supported: true, target: 'FILE', file: rest[2] }
  }

  return { supported: false }
}

export function runGitCommand(state, rawInput) {
  const cmd = rawInput.trim()
  if (!cmd) {
    return { state, succeeded: false, message: '' }
  }

  const cmdEntry = { type: 'cmd', text: `$ ${cmd}` }
  const statuses = getFileStatuses(state)

  // 1. git status
  if (cmd === 'git status') {
    const stagedList = statuses.filter((f) => f.hasStagedChange)
    const unstagedList = statuses.filter((f) => f.hasUnstagedEdit)
    const untrackedList = statuses.filter((f) => f.isUntracked)

    const lines = ['On branch main']
    if (!stagedList.length && !unstagedList.length && !untrackedList.length) {
      lines.push('nothing to commit, working tree clean')
    } else {
      if (stagedList.length) {
        lines.push(
          'Changes to be committed:\n' +
            stagedList
              .map((f) => `  staged:   ${f.name} (${f.staged})`)
              .join('\n'),
        )
      }
      if (unstagedList.length) {
        lines.push(
          'Changes not staged for commit:\n' +
            unstagedList
              .map((f) => `  modified: ${f.name} (${f.working})`)
              .join('\n'),
        )
      }
      if (untrackedList.length) {
        lines.push(
          'Untracked files:\n' +
            untrackedList
              .map((f) => `  untracked: ${f.name} (${f.working})`)
              .join('\n'),
        )
      }
    }

    const message = lines.join('\n')
    const nextState = {
      ...state,
      missions: { ...state.missions, status: true },
      history: appendLog(state, [cmdEntry, { type: 'out', text: message }]),
    }
    return { state: nextState, succeeded: true, message }
  }

  // 2. git add . / -A / --all
  if (cmd === 'git add .' || cmd === 'git add -A' || cmd === 'git add --all') {
    const toStage = statuses.filter((f) => f.isUntracked || f.hasUnstagedEdit)
    if (toStage.length === 0) {
      const message = 'Nothing new to stage — Working Directory already matches the Staging Area.'
      return {
        state: {
          ...state,
          history: appendLog(state, [cmdEntry, { type: 'out', text: message }]),
        },
        succeeded: true,
        message,
      }
    }

    const nextStaged = { ...state.staged }
    toStage.forEach((f) => {
      nextStaged[f.name] = state.working[f.name]
    })
    const message = `Staged ${toStage.map((f) => `${f.name} (${state.working[f.name]})`).join(', ')}.`
    return {
      state: {
        ...state,
        staged: nextStaged,
        missions: { ...state.missions, add: true },
        history: appendLog(state, [cmdEntry, { type: 'ok', text: message }]),
      },
      succeeded: true,
      message,
    }
  }

  // 3. git add <file>
  if (cmd.startsWith('git add ')) {
    const target = cmd.slice('git add '.length).trim()
    if (!FILE_NAMES.includes(target)) {
      const message = `pathspec '${target}' did not match any file (try index.html, style.css, or README.md).`
      return {
        state: {
          ...state,
          history: appendLog(state, [cmdEntry, { type: 'err', text: message }]),
        },
        succeeded: false,
        message,
      }
    }
    if (state.working[target] === state.staged[target]) {
      const message = `${target} (${state.working[target]}) is already staged with its latest edits.`
      return {
        state: {
          ...state,
          history: appendLog(state, [cmdEntry, { type: 'out', text: message }]),
        },
        succeeded: true,
        message,
      }
    }

    const nextStaged = { ...state.staged, [target]: state.working[target] }
    const message = `Staged ${target} (${state.working[target]}) into the Staging Area.`
    return {
      state: {
        ...state,
        staged: nextStaged,
        missions: { ...state.missions, add: true },
        history: appendLog(state, [cmdEntry, { type: 'ok', text: message }]),
      },
      succeeded: true,
      message,
    }
  }

  // 4. git restore --staged <file> (supported single-file unstage)
  if (cmd.startsWith('git restore --staged ')) {
    const target = cmd.slice('git restore --staged '.length).trim()
    if (!FILE_NAMES.includes(target)) {
      const message = `pathspec '${target}' did not match any file.`
      return {
        state: {
          ...state,
          history: appendLog(state, [cmdEntry, { type: 'err', text: message }]),
        },
        succeeded: false,
        message,
      }
    }
    if (state.staged[target] === state.head[target]) {
      const message = `${target} has no staged changes to unstage.`
      return {
        state: {
          ...state,
          history: appendLog(state, [cmdEntry, { type: 'out', text: message }]),
        },
        succeeded: true,
        message,
      }
    }
    const nextStaged = { ...state.staged, [target]: state.head[target] }
    const message = `Unstaged ${target}. Your Working Directory edit ("${state.working[target]}") is preserved and other staged files were left alone.`
    return {
      state: {
        ...state,
        staged: nextStaged,
        history: appendLog(state, [cmdEntry, { type: 'out', text: message }]),
      },
      succeeded: true,
      message,
    }
  }

  // 5. git reset (only supported unstage forms; reject --hard, HEAD~, etc.)
  if (cmd === 'git reset' || cmd.startsWith('git reset ')) {
    const parsed = parseResetTarget(cmd)
    if (!parsed.supported) {
      const message = 'This command isn’t supported in this lab'
      return {
        state: {
          ...state,
          history: appendLog(state, [
            cmdEntry,
            {
              type: 'err',
              text: `${message}. Only unstaging ("git reset" or "git reset <file>") is simulated here — your files and commits were left intact.`,
            },
          ]),
        },
        succeeded: false,
        message,
      }
    }

    if (parsed.target === 'ALL') {
      const hadStaged = statuses.some((f) => f.hasStagedChange)
      if (!hadStaged) {
        const message = 'Staging Area already matches the last commit — nothing to unstage.'
        return {
          state: {
            ...state,
            history: appendLog(state, [cmdEntry, { type: 'out', text: message }]),
          },
          succeeded: true,
          message,
        }
      }
      const message = 'Unstaged all files from the Staging Area. Your Working Directory edits are preserved.'
      return {
        state: {
          ...state,
          staged: { ...state.head },
          history: appendLog(state, [cmdEntry, { type: 'out', text: message }]),
        },
        succeeded: true,
        message,
      }
    }

    const file = parsed.file
    if (!FILE_NAMES.includes(file)) {
      const message = `pathspec '${file}' did not match any file (try index.html, style.css, or README.md).`
      return {
        state: {
          ...state,
          history: appendLog(state, [cmdEntry, { type: 'err', text: message }]),
        },
        succeeded: false,
        message,
      }
    }
    if (state.staged[file] === state.head[file]) {
      const message = `${file} has no staged changes to unstage.`
      return {
        state: {
          ...state,
          history: appendLog(state, [cmdEntry, { type: 'out', text: message }]),
        },
        succeeded: true,
        message,
      }
    }
    const nextStaged = { ...state.staged, [file]: state.head[file] }
    const message = `Unstaged ${file}. Working Directory edit ("${state.working[file]}") preserved; other staged files untouched.`
    return {
      state: {
        ...state,
        staged: nextStaged,
        history: appendLog(state, [cmdEntry, { type: 'out', text: message }]),
      },
      succeeded: true,
      message,
    }
  }

  // 6. git commit
  if (cmd === 'git commit' || cmd.startsWith('git commit ')) {
    const stagedFiles = statuses.filter((f) => f.hasStagedChange)
    if (stagedFiles.length === 0) {
      const message = 'nothing added to commit — stage changes with "git add <file>" or "git add ." first.'
      return {
        state: {
          ...state,
          history: appendLog(state, [cmdEntry, { type: 'err', text: message }]),
        },
        succeeded: false,
        message,
      }
    }

    const match = cmd.match(/-m\s+["']([^"']+)["']/)
    const msg = match ? match[1] : 'Save staged updates'
    const hash = Math.random().toString(16).slice(2, 9)
    const snapshot = { ...state.staged }
    const newCommit = {
      hash,
      msg,
      files: stagedFiles.map((f) => `${f.name} (${f.staged})`),
      snapshot,
    }

    const stillUnstaged = FILE_NAMES.filter(
      (name) => state.working[name] !== snapshot[name] && !(snapshot[name] === null && state.staged[name] === null),
    )

    const extraNote = stillUnstaged.length
      ? ` Newer unstaged edits remain in Working Directory: ${stillUnstaged.map((n) => `${n} (${state.working[n]})`).join(', ')}.`
      : ''

    const message = `[main ${hash}] ${msg} — committed ${newCommit.files.join(', ')}.${extraNote}`
    return {
      state: {
        ...state,
        head: snapshot,
        commits: [newCommit, ...state.commits],
        missions: { ...state.missions, commit: true },
        history: appendLog(state, [cmdEntry, { type: 'ok', text: message }]),
      },
      succeeded: true,
      message,
    }
  }

  // 7. git push
  if (cmd === 'git push' || cmd === 'git push origin main') {
    const newCommitCount = state.commits.length - state.pushedCount
    if (newCommitCount <= 0) {
      if (state.commits.length <= 1) {
        const message = 'Nothing new to push yet — stage and commit a change first!'
        return {
          state: {
            ...state,
            history: appendLog(state, [cmdEntry, { type: 'err', text: message }]),
          },
          succeeded: false,
          message,
        }
      }
      const message = 'Everything up-to-date on origin/main ✓'
      return {
        state: {
          ...state,
          history: appendLog(state, [cmdEntry, { type: 'out', text: message }]),
        },
        succeeded: true,
        message,
      }
    }

    const message = `Pushed ${newCommitCount} new commit(s) to origin/main on GitHub!`
    return {
      state: {
        ...state,
        pushedCount: state.commits.length,
        missions: { ...state.missions, push: true },
        history: appendLog(state, [cmdEntry, { type: 'ok', text: message }]),
      },
      succeeded: true,
      message,
    }
  }

  // Unsupported or unknown command
  const isOtherGitCmd = cmd.startsWith('git ')
  const message = isOtherGitCmd
    ? 'This command isn’t supported in this lab'
    : `Unknown command "${cmd}". Try: git status, git add index.html, git add ., git reset <file>, git commit -m "First commit", or git push.`
  return {
    state: {
      ...state,
      history: appendLog(state, [
        cmdEntry,
        {
          type: 'err',
          text: isOtherGitCmd
            ? `${message}. Try: git status, git add <file>, git add ., git reset <file>, git commit -m "msg", or git push.`
            : message,
        },
      ]),
    },
    succeeded: false,
    message,
  }
}

export function getNextTerminalHint(state) {
  const statuses = getFileStatuses(state)
  const hasAnyStaged = statuses.some((f) => f.hasStagedChange)
  const hasSplitVersion = statuses.some((f) => f.hasStagedChange && f.hasUnstagedEdit)

  if (!state.missions.status) {
    return {
      missionKey: 'status',
      title: 'Mission 1 · Inspect Working Directory',
      nudge:
        'Before changing anything, ask Git which files are modified, staged, or untracked in your repository.',
      command: 'git status',
    }
  }

  if (!state.missions.add || (!state.missions.commit && !hasAnyStaged)) {
    return {
      missionKey: 'add',
      title: 'Mission 2 · Stage Changes for Commit',
      nudge:
        'Your edits are sitting in the Working Directory. Copy index.html (or all modified files) into the Staging Area so Git knows what to include in the next commit.',
      command: 'git add index.html',
    }
  }

  if (!state.missions.commit) {
    return {
      missionKey: 'commit',
      title: 'Mission 3 · Record a Permanent Snapshot',
      nudge:
        'You have changes waiting in the Staging Area! Save that exact staged snapshot into your Local Repository (HEAD) with a descriptive message.',
      command: 'git commit -m "Add index.html"',
    }
  }

  if (!state.missions.push) {
    return {
      missionKey: 'push',
      title: 'Mission 4 · Upload Local Commits to GitHub',
      nudge:
        'Your commit is saved locally in HEAD, while GitHub (origin/main) is still 1 commit behind. Push your branch to sync.',
      command: 'git push',
    }
  }

  if (hasSplitVersion) {
    return {
      missionKey: 'bonus-commit',
      title: 'Bonus Experiment · Commit Staged Version A',
      nudge:
        'Notice the Staging Area holds the older staged snapshot while Working Directory holds a newer unstaged edit! Commit now to verify that only the staged version enters HEAD.',
      command: 'git commit -m "Commit staged snapshot"',
    }
  }

  if (hasAnyStaged) {
    return {
      missionKey: 'bonus-edit',
      title: 'Bonus Experiment · Edit After Staging',
      nudge:
        'A file is currently staged! Try clicking "+ Edit" on that same file in 1. Working Directory, then run git status to see a file be both staged and modified at once.',
      command: 'git status',
    }
  }

  return {
    missionKey: 'bonus',
    title: 'All 4 Missions Complete · Try Unstaging or Split Versions',
    nudge:
      'Experiment freely: click "+ Edit" on index.html, stage it, then unstage it safely with git reset index.html (your edits stay intact!).',
    command: 'git add index.html',
  }
}
