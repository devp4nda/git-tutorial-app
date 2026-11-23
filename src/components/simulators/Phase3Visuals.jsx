import { useState } from 'react'
import { AlertTriangle, ShieldAlert, ShieldCheck } from 'lucide-react'

const COMMITS = [
  {
    hash: 'a1b2c3d',
    msg: 'Initial commit',
    latest: false,
    note: 'Peeking at the first Commit (detached HEAD). Read safely—run git checkout main anytime to return.',
    diff: [
      { kind: '+', line: '<h1>Hello World</h1>' },
      { kind: '+', line: '<p>My first Git Repository</p>' },
    ],
  },
  {
    hash: 'b2c3d4e',
    msg: 'Add navigation bar',
    latest: false,
    note: 'Green + lines show exact additions introduced in this Commit.',
    diff: [
      { kind: ' ', line: '<h1>Hello World</h1>' },
      { kind: '+', line: '<nav>Home | Lessons | About</nav>' },
    ],
  },
  {
    hash: 'c3d4e5f',
    msg: 'Refine intro copy',
    latest: false,
    note: 'Red - marks removed lines; green + marks the replacement lines.',
    diff: [
      { kind: '-', line: '<p>My first Git Repository</p>' },
      { kind: '+', line: '<p>Welcome to Git & GitHub!</p>' },
    ],
  },
  {
    hash: 'd4e5f6a',
    msg: 'Add footer copyright',
    latest: true,
    note: 'You are on the latest Commit (HEAD → main).',
    diff: [
      { kind: ' ', line: '<p>Welcome to Git & GitHub!</p>' },
      { kind: '+', line: '<footer>© 2026 Git Tutorial</footer>' },
    ],
  },
]

export function HistoryDiffVisual() {
  const [selected, setSelected] = useState(3)
  const cur = COMMITS[selected]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {COMMITS.map((c, idx) => {
          const active = idx === selected
          return (
            <button
              key={c.hash}
              onClick={() => setSelected(idx)}
              className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                active
                  ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-500/15'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {c.hash}
                </span>
                {c.latest && (
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                    main
                  </span>
                )}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-1 truncate">
                {c.msg}
              </div>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Command &amp; Status
          </div>
          <code className="block font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
            $ {cur.latest ? 'git checkout main' : `git checkout ${cur.hash}`}
          </code>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{cur.note}</p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-xs font-mono font-bold text-slate-400">
            git diff (Changes in {cur.hash})
          </div>
          <div className="font-mono text-xs space-y-1">
            {cur.diff.map((d, idx) => (
              <div
                key={idx}
                className={`px-2 py-1 rounded ${
                  d.kind === '+'
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : d.kind === '-'
                      ? 'bg-rose-500/15 text-rose-300'
                      : 'text-slate-400'
                }`}
              >
                {d.kind} {d.line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const UNDO_COMMANDS = [
  {
    cmd: 'git restore --staged <file>',
    level: 'safe',
    label: 'Safe',
    when: 'Pulls a file back out of the Staging Area without touching your code edits.',
    disk: 'Edits Kept ✓',
    stage: 'Unstaged',
    history: 'Unchanged',
  },
  {
    cmd: 'git rm --cached <file>',
    level: 'safe',
    label: 'Safe',
    when: 'Stops Git from tracking a private/temp file while keeping the file on your PC.',
    disk: 'File Kept on PC ✓',
    stage: 'Untracked',
    history: 'Untracked Next',
  },
  {
    cmd: 'git restore <file>',
    level: 'caution',
    label: 'Caution',
    when: 'Discards uncommitted edits in your Working Directory back to the last Commit.',
    disk: 'Edits Reverted',
    stage: 'Unchanged',
    history: 'Unchanged',
  },
  {
    cmd: 'git rm <file>',
    level: 'caution',
    label: 'Caution',
    when: 'Deletes the file from your computer AND stages the deletion for your next Commit.',
    disk: 'Deleted',
    stage: 'Deletion Staged',
    history: 'Removed Next',
  },
  {
    cmd: 'git reset HEAD~',
    level: 'caution',
    label: 'Caution',
    when: 'Undoes your last local Commit, keeping all your code edits in the Working Directory.',
    disk: 'Edits Kept ✓',
    stage: 'Cleared',
    history: '1 Commit Undone',
  },
  {
    cmd: 'git reset --hard HEAD~',
    level: 'destructive',
    label: 'Destructive',
    when: 'Permanently wipes BOTH your last Commit AND all Working Directory edits!',
    disk: 'WIPED!',
    stage: 'Cleared',
    history: 'Erased!',
  },
]

export function UndoSafetyExplorer() {
  const [selected, setSelected] = useState(0)
  const item = UNDO_COMMANDS[selected]

  const badgeStyle =
    item.level === 'safe'
      ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40'
      : item.level === 'caution'
        ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-500/40'
        : 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-500/40'

  const Icon =
    item.level === 'safe' ? ShieldCheck : item.level === 'caution' ? AlertTriangle : ShieldAlert

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {UNDO_COMMANDS.map((u, idx) => {
          const active = idx === selected
          const tagStyle =
            u.level === 'safe'
              ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
              : u.level === 'caution'
                ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300'
                : 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
          return (
            <button
              type="button"
              key={u.cmd}
              aria-pressed={active}
              onClick={() => setSelected(idx)}
              className={`px-3 py-2 rounded-xl font-mono text-xs font-bold border-2 flex items-center gap-2 transition-all cursor-pointer ${
                active
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-slate-300'
              }`}
            >
              <span>{u.cmd}</span>
              <span className={`font-sans text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${tagStyle}`}>
                {u.label}
              </span>
            </button>
          )
        })}
      </div>

      <div
        role="status"
        aria-live="polite"
        className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <code className="font-mono text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            $ {item.cmd}
          </code>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border ${badgeStyle}`}>
            <Icon className="w-3.5 h-3.5" /> {item.label}
          </span>
        </div>

        <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{item.when}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: 'Working Directory', val: item.disk },
            { label: 'Staging Area', val: item.stage },
            { label: 'Commit History', val: item.history },
          ].map((col) => (
            <div
              key={col.label}
              className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
            >
              <div className="text-xs font-semibold text-slate-400">{col.label}</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-1">{col.val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
