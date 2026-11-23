import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Archive,
  CheckCircle2,
  CloudDownload,
  FilePenLine,
  FolderOpen,
  FolderPlus,
  Lightbulb,
  RotateCcw,
  ShoppingCart,
  Terminal as TerminalIcon,
  Undo2,
  UserCheck,
} from 'lucide-react'
import {
  createInitialStagingState,
  editWorkingFile,
  getFileStatuses,
  getNextTerminalHint,
  runGitCommand,
} from '../../lib/stagingSimulator'

export function InitVsCloneVisual() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-200 dark:border-indigo-500/40 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <FolderPlus className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Path A · Start Locally
              </div>
              <div className="text-base font-bold text-slate-900 dark:text-white">git init</div>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Initializes a hidden <code className="font-mono font-semibold">.git</code> database inside an existing folder on your computer.
          </p>
          <pre className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
{`mkdir my-project
cd my-project
git init`}
          </pre>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-200 dark:border-emerald-500/40 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
              <CloudDownload className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Path B · Start from GitHub
              </div>
              <div className="text-base font-bold text-slate-900 dark:text-white">git clone</div>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Downloads a GitHub Remote Repository onto your PC—already linked for <code className="font-mono font-semibold">push</code> &amp; <code className="font-mono font-semibold">pull</code>.
          </p>
          <pre className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
{`git clone https://github.com/you/demo.git
cd demo
git status`}
          </pre>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">One-Time Identity Configuration</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Run once so Git knows who authored each Commit.</div>
          </div>
        </div>
        <pre className="p-3 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs overflow-x-auto">
{`git config --global user.name "Your Name"
git config --global user.email "you@email.com"`}
        </pre>
      </div>
    </div>
  )
}

export function GuidedTerminalLab({
  labState,
  onLabStateChange,
  onRestartPractice,
}) {
  const [localState, setLocalState] = useState(() => createInitialStagingState())
  const state = labState || localState
  const setState = onLabStateChange || setLocalState

  const [input, setInput] = useState('')
  const [hintLevel, setHintLevel] = useState(0) // 0 = hidden, 1 = conceptual nudge, 2 = exact command
  const logContainerRef = useRef(null)

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight
    }
  }, [state.history])

  const execute = (raw, fromChip = false) => {
    const result = runGitCommand(state, raw)
    setState(result.state)
    setHintLevel(0)
    if (result.succeeded || fromChip) {
      setInput('')
    }
  }

  const handleEdit = (filename) => {
    setState(editWorkingFile(state, filename))
  }

  const handleRestart = () => {
    setInput('')
    setHintLevel(0)
    if (onRestartPractice) onRestartPractice()
    else setLocalState(createInitialStagingState())
  }

  const fileStatuses = getFileStatuses(state)
  const latestCommit = state.commits[0]
  const unpushed = state.commits.length - state.pushedCount
  const allComplete =
    state.missions.status && state.missions.add && state.missions.commit && state.missions.push
  const currentHint = getNextTerminalHint(state)

  return (
    <div className="space-y-4">
      {/* 4-Step Mission Strip + Progressive Hint + Restart Practice */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { k: 'status', label: '1. git status' },
            { k: 'add', label: '2. git add' },
            { k: 'commit', label: '3. git commit' },
            { k: 'push', label: '4. git push' },
          ].map((m) => (
            <span
              key={m.k}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs font-bold border ${
                state.missions[m.k]
                  ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-400 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" /> {m.label}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setHintLevel((lvl) => (lvl === 0 ? 1 : lvl === 1 ? 2 : 0))}
            className="px-3 py-1.5 rounded-lg text-xs font-bold text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/15 hover:bg-amber-100 dark:hover:bg-amber-500/25 flex items-center gap-1.5 cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {hintLevel === 0 ? 'Need a hint?' : hintLevel === 1 ? 'Show exact command' : 'Hide hint'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Restart practice
          </button>
        </div>
      </div>

      {hintLevel > 0 && (
        <div
          role="region"
          aria-label="Progressive practice hint"
          className="p-3.5 rounded-xl bg-amber-50/90 dark:bg-amber-500/10 border border-amber-300 dark:border-amber-500/40 space-y-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
              {currentHint.title} · Hint {hintLevel} of 2
            </span>
            {hintLevel === 1 && (
              <button
                type="button"
                onClick={() => setHintLevel(2)}
                className="text-xs font-bold text-amber-900 dark:text-amber-200 underline cursor-pointer"
              >
                Reveal exact command →
              </button>
            )}
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
            {currentHint.nudge}
          </p>
          {hintLevel >= 2 && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <code className="px-2.5 py-1 rounded-lg bg-slate-900 text-emerald-300 font-mono text-xs font-bold">
                $ {currentHint.command}
              </code>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInput(currentHint.command)}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-500/40 text-slate-800 dark:text-slate-100 cursor-pointer"
                >
                  Fill in terminal
                </button>
                <button
                  type="button"
                  onClick={() => execute(currentHint.command, true)}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white cursor-pointer"
                >
                  Run command
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {allComplete && (
        <div
          role="status"
          aria-live="polite"
          className="px-4 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-300 dark:border-emerald-500/40 text-sm font-semibold text-emerald-800 dark:text-emerald-200 flex items-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          Mission complete! Try editing index.html again after staging to see how Working Directory, Staging Area, and Last Commit stay separate.
        </div>
      )}

      {/* Three Separate Live Views: Working Directory | Staging Area | Last Commit */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* 1. Working Directory */}
        <section
          aria-label="Working Directory snapshot"
          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              <FolderOpen className="w-4 h-4 text-amber-500" aria-hidden="true" />
              1. Working Directory
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Live edits</span>
          </div>

          <div className="space-y-2">
            {fileStatuses.map((f) => {
              const badge = f.isUntracked
                ? { text: 'Untracked', cls: 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300' }
                : f.hasUnstagedEdit
                  ? {
                      text: f.hasStagedChange ? 'Newer unstaged edit' : 'Unstaged edit',
                      cls: 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300',
                    }
                  : { text: 'Matches staged', cls: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' }

              return (
                <div
                  key={f.name}
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">{f.name}</span>
                    <button
                      type="button"
                      onClick={() => handleEdit(f.name)}
                      className="px-2 py-0.5 rounded-md text-[11px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/15 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 flex items-center gap-1 cursor-pointer"
                    >
                      <FilePenLine className="w-3 h-3" aria-hidden="true" /> Edit
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                    <span className="font-mono text-slate-700 dark:text-slate-200 font-semibold">{f.working}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badge.cls}`}>
                      {badge.text}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* 2. Staging Area */}
        <section
          aria-label="Staging Area snapshot"
          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              <ShoppingCart className="w-4 h-4 text-indigo-500" aria-hidden="true" />
              2. Staging Area
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Next commit</span>
          </div>

          <div className="space-y-2">
            {fileStatuses.map((f) => {
              const badge = f.hasStagedChange
                ? { text: 'Staged for commit', cls: 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300' }
                : f.staged === null
                  ? { text: 'Not staged', cls: 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400' }
                  : { text: 'Same as HEAD', cls: 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400' }

              return (
                <div
                  key={f.name}
                  className={`p-2.5 rounded-xl border space-y-1.5 ${
                    f.hasStagedChange
                      ? 'bg-indigo-50/50 dark:bg-indigo-500/10 border-indigo-300 dark:border-indigo-500/40'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">{f.name}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badge.cls}`}>
                      {badge.text}
                    </span>
                  </div>
                  <div className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {f.staged ?? <span className="text-slate-400 italic font-sans font-normal">— empty —</span>}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* 3. Last Commit (HEAD) */}
        <section
          aria-label="Last Commit snapshot"
          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              <Archive className="w-4 h-4 text-emerald-500" aria-hidden="true" />
              3. Last Commit (HEAD)
            </div>
            <span
              className={`font-mono text-[11px] font-bold ${
                unpushed > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {unpushed > 0 ? `${unpushed} local` : 'GitHub ✓'}
            </span>
          </div>

          {latestCommit && (
            <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs flex items-center justify-between gap-2">
              <span className="truncate">
                <strong className="font-mono text-indigo-600 dark:text-indigo-400">{latestCommit.hash}</strong>{' '}
                <span className="text-slate-700 dark:text-slate-200 font-medium">{latestCommit.msg}</span>
              </span>
              <span className="font-mono text-[10px] text-slate-400 shrink-0">
                {state.commits.length} total
              </span>
            </div>
          )}

          <div className="space-y-2">
            {fileStatuses.map((f) => (
              <div
                key={f.name}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2"
              >
                <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">{f.name}</span>
                <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {f.head ?? <span className="text-slate-400 italic font-sans font-normal">Not in commit</span>}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Interactive Mini-Terminal */}
      <div className="rounded-2xl bg-slate-950 text-slate-100 border border-slate-800 overflow-hidden flex flex-col">
        <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <TerminalIcon className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
            <span>~/Git-Tutorial (main)</span>
          </div>
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
        </div>

        <div
          ref={logContainerRef}
          role="log"
          aria-live="polite"
          aria-label="Terminal output"
          className="p-4 font-mono text-xs space-y-2 min-h-[140px] max-h-[195px] overflow-y-auto"
        >
          {state.history.map((entry, idx) => (
            <div
              key={idx}
              className={`whitespace-pre-wrap leading-relaxed ${
                entry.type === 'cmd'
                  ? 'text-indigo-300 font-bold'
                  : entry.type === 'ok'
                    ? 'text-emerald-400'
                    : entry.type === 'err'
                      ? 'text-rose-400'
                      : 'text-slate-300'
              }`}
            >
              {entry.text}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            execute(input, false)
          }}
          className="px-4 py-2.5 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2"
        >
          <label htmlFor="practice-terminal-input" className="sr-only">
            Enter a Git command
          </label>
          <span className="font-mono text-xs font-bold text-emerald-400" aria-hidden="true">$</span>
          <input
            id="practice-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Try: git status, git add index.html, git reset index.html, git commit -m "Save"'
            className="flex-1 bg-transparent font-mono text-xs text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-bold cursor-pointer"
          >
            Run
          </button>
        </form>

        {/* Clickable Quick Chips */}
        <div className="px-4 py-2 bg-slate-900/60 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-slate-400 mr-1">Quick run:</span>
          {[
            'git status',
            'git add index.html',
            'git add .',
            'git reset index.html',
            'git commit -m "Save changes"',
            'git push',
          ].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => execute(chip, true)}
              className="px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-[11px] cursor-pointer transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function UnstageVisual() {
  const [isStaged, setIsStaged] = useState(true)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div
          className={`p-5 rounded-2xl border-2 transition-colors min-h-[120px] flex flex-col justify-between ${
            !isStaged
              ? 'border-indigo-500 bg-indigo-50/60 dark:bg-indigo-500/15'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
          }`}
        >
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Working Directory
          </div>
          {!isStaged ? (
            <motion.div
              layoutId="unstage-pill"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-600 text-white font-mono text-xs font-bold w-fit"
            >
              secrets.txt · Edits 100% Safe ✓
            </motion.div>
          ) : (
            <span className="text-xs text-slate-400">File currently staged →</span>
          )}
        </div>

        <div
          className={`p-5 rounded-2xl border-2 transition-colors min-h-[120px] flex flex-col justify-between ${
            isStaged
              ? 'border-amber-500 bg-amber-50/60 dark:bg-amber-500/15'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
          }`}
        >
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Staging Area
          </div>
          {isStaged ? (
            <motion.div
              layoutId="unstage-pill"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-600 text-white font-mono text-xs font-bold w-fit"
            >
              secrets.txt · Staged by mistake!
            </motion.div>
          ) : (
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
              Empty &amp; clean ✓
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsStaged((v) => !v)}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-bold flex items-center gap-2 cursor-pointer"
        >
          <Undo2 className="w-4 h-4" aria-hidden="true" />
          {isStaged ? 'Run: git reset secrets.txt' : 'Stage again: git add secrets.txt'}
        </button>
        <span role="status" aria-live="polite" className="text-sm text-slate-600 dark:text-slate-300">
          {isStaged
            ? 'Click the button to pull secrets.txt back out of the Staging Area.'
            : 'Unstaged safely! Your edits inside secrets.txt were not touched.'}
        </span>
      </div>
    </div>
  )
}
