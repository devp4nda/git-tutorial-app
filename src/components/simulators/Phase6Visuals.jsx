import { useState } from 'react'
import { motion } from 'framer-motion'
import { Archive, CheckCircle2, GitPullRequest, Layers, RotateCcw, ShieldAlert } from 'lucide-react'

export function StashDrawerVisual() {
  const [branch, setBranch] = useState('feature-ui')
  const [dirty, setDirty] = useState(false)
  const [stashes, setStashes] = useState([])
  const [note, setNote] = useState('Click "1. Make Half-Done Edit" to simulate a mid-task interruption.')

  const reset = () => {
    setBranch('feature-ui')
    setDirty(false)
    setStashes([])
    setNote('Reset! Click "1. Make Half-Done Edit" to try the stash workflow again.')
  }

  const makeEdit = () => {
    setDirty(true)
    setNote('You edited navbar.css halfway—suddenly an urgent fix is needed on main! Click "2. git stash".')
  }
  const doStash = () => {
    if (!dirty) return setNote('Working Directory is already clean—make a draft edit first.')
    setStashes((s) => [`WIP on ${branch}: navbar.css`, ...s])
    setDirty(false)
    setNote('Stashed! Your Working Directory is clean—now switch branches safely.')
  }
  const switchBranch = () => {
    if (dirty) return setNote('Run "git stash" first so uncommitted edits don’t clash with the other branch!')
    const next = branch === 'feature-ui' ? 'main (hotfix)' : 'feature-ui'
    setBranch(next)
    setNote(
      next === 'feature-ui'
        ? 'Back on feature-ui! Click "4. git stash pop" to bring your unfinished work right back.'
        : 'Switched cleanly to main! Imagine you fixed the bug—click "3. Switch Branch" again to return.',
    )
  }
  const doPop = () => {
    if (!stashes.length) return setNote('Stash stack is empty!')
    setStashes((s) => s.slice(1))
    setDirty(true)
    setNote('✓ Popped! Your navbar.css edits are right back in your Working Directory.')
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              Working Directory (<code className="font-mono text-indigo-600 dark:text-indigo-400">{branch}</code>)
            </span>
            <span
              className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full ${
                dirty
                  ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300'
                  : 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
              }`}
            >
              {dirty ? 'Uncommitted Edits' : 'Clean'}
            </span>
          </div>
          <div className="min-h-[36px] flex items-center">
            {dirty ? (
              <motion.span
                layoutId="stash-chip"
                className="font-mono text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-500 text-white"
              >
                ~ navbar.css (half-finished)
              </motion.span>
            ) : (
              <span className="text-xs text-slate-400">Clean &amp; safe to switch branches ✓</span>
            )}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Archive className="w-4 h-4 text-indigo-500" /> Stash Stack (git stash list)
            </span>
            <span className="font-mono text-xs text-slate-400">{stashes.length} saved</span>
          </div>
          <div className="min-h-[36px] flex flex-col justify-center gap-1">
            {stashes.length ? (
              stashes.map((s, i) => (
                <motion.span
                  key={i}
                  layoutId={i === 0 ? 'stash-chip' : undefined}
                  className="font-mono text-xs font-bold px-3 py-1.5 rounded-xl bg-indigo-600 text-white w-fit"
                >
                  stash@{'{' + i + '}'}: {s}
                </motion.span>
              ))
            ) : (
              <span className="text-xs text-slate-400">Empty stash stack</span>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={makeEdit} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 cursor-pointer">
          1. Make Half-Done Edit
        </button>
        <button type="button" onClick={doStash} className="px-3.5 py-2 rounded-xl text-xs font-bold font-mono bg-indigo-600 text-white cursor-pointer">
          2. git stash
        </button>
        <button type="button" onClick={switchBranch} className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 cursor-pointer">
          3. Switch Branch
        </button>
        <button type="button" onClick={doPop} className="px-3.5 py-2 rounded-xl text-xs font-bold font-mono bg-emerald-600 text-white cursor-pointer">
          4. git stash pop
        </button>
        <button
          type="button"
          onClick={reset}
          className="ml-auto px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset
        </button>
      </div>

      <div
        role="status"
        aria-live="polite"
        className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-l-4 border-indigo-500 text-sm font-medium text-slate-700 dark:text-slate-200"
      >
        {note}
      </div>
    </div>
  )
}

export function RevertVsResetVisual() {
  const [mode, setMode] = useState('revert')

  return (
    <div className="space-y-4">
      <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <button
          onClick={() => setMode('revert')}
          className={`px-4 py-2 rounded-lg font-mono text-xs font-bold cursor-pointer ${
            mode === 'revert' ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs' : 'text-slate-500'
          }`}
        >
          git revert (Shared Safe)
        </button>
        <button
          onClick={() => setMode('reset')}
          className={`px-4 py-2 rounded-lg font-mono text-xs font-bold cursor-pointer ${
            mode === 'reset' ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs' : 'text-slate-500'
          }`}
        >
          git reset (Local Only)
        </button>
      </div>

      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700">C1</span>
          <span className="text-slate-400">→</span>
          {mode === 'revert' ? (
            <>
              <span className="font-mono text-xs font-bold px-3 py-1.5 rounded-xl bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300">
                C2 (buggy commit)
              </span>
              <span className="text-slate-400">→</span>
              <span className="font-mono text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-600 text-white">
                C3 (Revert C2 ✓)
              </span>
            </>
          ) : (
            <span className="font-mono text-xs font-bold px-3 py-1.5 rounded-xl border-2 border-dashed border-rose-400 text-rose-500 line-through">
              C2 erased from history
            </span>
          )}
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-200 font-medium">
          {mode === 'revert'
            ? 'Safe for GitHub: History stays intact and a brand-new Commit cancels C2 cleanly—teammates never hit sync conflicts.'
            : 'Local Only: Rewrites history by deleting C2. Useful for cleaning private local commits BEFORE pushing—avoid on shared branches!'}
        </p>
      </div>
    </div>
  )
}

export function RebaseVsMergeVisual() {
  const [mode, setMode] = useState('merge')

  return (
    <div className="space-y-4">
      <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <button
          onClick={() => setMode('merge')}
          className={`px-4 py-2 rounded-lg font-mono text-xs font-bold cursor-pointer ${
            mode === 'merge' ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-slate-500'
          }`}
        >
          git merge
        </button>
        <button
          onClick={() => setMode('rebase')}
          className={`px-4 py-2 rounded-lg font-mono text-xs font-bold cursor-pointer ${
            mode === 'rebase' ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs' : 'text-slate-500'
          }`}
        >
          git rebase
        </button>
      </div>

      <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs sm:text-sm text-slate-100 overflow-x-auto">
        {mode === 'merge' ? (
          <pre className="leading-relaxed text-indigo-200">{`main:    C1 ── C2 ─────────── M1 (merge commit)
                  \\          /
feature:           F1 ── F2`}</pre>
        ) : (
          <pre className="leading-relaxed text-emerald-300">{`main:    C1 ── C2 ── F1' ── F2'   (clean linear history!)`}</pre>
        )}
      </div>

      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="text-sm text-amber-900 dark:text-amber-200">
          <strong>Golden Rule of Rebase:</strong> Rebase rewrites commit hashes. Use it to tidy up your own{' '}
          <strong>local, unpushed</strong> commits—never rebase commits already pushed to a shared branch!
        </div>
      </div>
    </div>
  )
}

const PR_STEPS = [
  { label: '1. Branch', cmd: 'git checkout -b add-about-page', desc: 'Build and commit your feature on a new local Branch.' },
  { label: '2. Push', cmd: 'git push origin add-about-page', desc: 'Upload your Branch to GitHub without modifying main.' },
  { label: '3. Open PR', cmd: 'GitHub → Compare & pull request', desc: 'Explain what changed and why, then request teammate review.' },
  { label: '4. Merge & Sync', cmd: 'Merge Pull Request → git pull', desc: 'Once approved, merge into main and sync your Local Repository!' },
]

const CAPSTONE = [
  'Create a new Remote Repository on GitHub with a README.md',
  'Clone it locally (git clone <url>)',
  'Create & switch to a feature Branch (git checkout -b bio)',
  'Add a new file & stage it (git add .)',
  'Commit with a clear message (git commit -m "Add bio page")',
  'Push your Branch (git push origin bio)',
  'Open & merge a Pull Request on GitHub into main',
  'Switch to local main & run git pull to confirm full sync',
]

export function PullRequestCapstoneVisual({ checked, onToggle, onRestart }) {
  const [step, setStep] = useState(0)
  const [localCapDone, setLocalCapDone] = useState(Array(CAPSTONE.length).fill(false))
  const capDone = Array.isArray(checked) ? checked : localCapDone

  const toggleCap = (i) => {
    if (onToggle) onToggle(i)
    else setLocalCapDone((p) => p.map((v, idx) => (idx === i ? !v : v)))
  }

  const restartCap = () => {
    if (onRestart) onRestart()
    else setLocalCapDone(Array(CAPSTONE.length).fill(false))
  }

  const doneCount = capDone.filter(Boolean).length

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PR_STEPS.map((st, i) => (
            <button
              type="button"
              key={st.label}
              aria-pressed={i === step}
              onClick={() => setStep(i)}
              className={`p-3 rounded-xl border-2 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                i === step
                  ? 'border-indigo-500 bg-indigo-600 text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
              }`}
            >
              <GitPullRequest className="w-4 h-4 shrink-0" aria-hidden="true" />
              {st.label}
            </button>
          ))}
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-l-4 border-indigo-500 space-y-1">
          <code className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
            {PR_STEPS[step].cmd}
          </code>
          <p className="text-sm text-slate-700 dark:text-slate-200">{PR_STEPS[step].desc}</p>
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Layers className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              8-Step End-to-End Capstone Checklist
            </div>
            <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {doneCount} / {CAPSTONE.length} completed
            </span>
          </div>
          <button
            type="button"
            onClick={restartCap}
            disabled={doneCount === 0}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-40 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Restart practice
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {CAPSTONE.map((item, i) => (
            <button
              type="button"
              role="checkbox"
              aria-checked={capDone[i]}
              key={i}
              onClick={() => toggleCap(i)}
              className={`text-left p-2.5 rounded-xl border flex items-start gap-2.5 text-xs cursor-pointer transition-colors ${
                capDone[i]
                  ? 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/40 text-slate-400 line-through'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium'
              }`}
            >
              <CheckCircle2
                aria-hidden="true"
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  capDone[i] ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-300 dark:text-slate-600'
                }`}
              />
              <span>
                {i + 1}. {item}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
