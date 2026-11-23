import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Archive,
  ArrowRight,
  CheckCircle2,
  CloudUpload,
  FileCode2,
  FolderOpen,
  History,
  RotateCcw,
  ShoppingCart,
} from 'lucide-react'

export function VersionControlVisual() {
  const [mode, setMode] = useState('without')

  return (
    <div className="space-y-4">
      <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <button
          onClick={() => setMode('without')}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            mode === 'without'
              ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          Without Version Control
        </button>
        <button
          onClick={() => setMode('with')}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            mode === 'with'
              ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          With Git (Version Control)
        </button>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'without' ? (
          <motion.div
            key="without"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="p-6 rounded-2xl bg-rose-50/50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 space-y-3"
          >
            <div className="text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Cluttered Duplicate Copies
            </div>
            <div className="flex flex-wrap gap-2.5">
              {[
                'Project_v1.docx',
                'Project_v2_fixed.docx',
                'Project_FINAL.docx',
                'Project_FINAL_v2.docx',
                'Project_FINAL_REAL_USE_THIS.docx',
              ].map((name) => (
                <div
                  key={name}
                  className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-500/40 font-mono text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  {name}
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Hard to tell what changed, who edited what, or which copy is actually safe to submit.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="with"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="p-6 rounded-2xl bg-emerald-50/50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                1 Clean Repository + Full Commit History
              </span>
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300">
                Project/ (1 clean folder)
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'c1', label: 'Initial draft' },
                { id: 'c2', label: 'Add navbar' },
                { id: 'c3', label: 'Fix layout bug' },
                { id: 'c4', label: 'Ready to submit' },
              ].map((c, idx) => (
                <div key={c.id} className="flex items-center gap-2">
                  <div className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-500/40 flex items-center gap-2">
                    <History className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">{c.id}</span>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{c.label}</span>
                  </div>
                  {idx < 3 && <ArrowRight className="w-4 h-4 text-emerald-500" />}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const ARCH_STAGES = [
  {
    id: 0,
    name: 'Working Directory',
    scope: 'Local · Your PC',
    icon: FolderOpen,
    desc: 'Live files you edit on your computer.',
  },
  {
    id: 1,
    name: 'Staging Area',
    scope: 'Local · Your PC',
    icon: ShoppingCart,
    desc: 'Changes selected for your next Commit.',
  },
  {
    id: 2,
    name: 'Local Repository',
    scope: 'Local · .git/',
    icon: Archive,
    desc: 'Permanent Commits saved on your PC.',
  },
  {
    id: 3,
    name: 'Remote Repository',
    scope: 'Cloud · GitHub',
    icon: CloudUpload,
    desc: 'Online backup & team collaboration hub.',
  },
]

const STEP_INFO = [
  { cmd: 'Edit file', title: 'Modified in Working Directory', detail: 'Git detects your edit to index.html, but nothing is staged or committed yet.' },
  { cmd: 'git add index.html', title: 'Moved to Staging Area', detail: 'index.html is now staged and ready to be included in your next Commit.' },
  { cmd: 'git commit -m "Update homepage"', title: 'Saved in Local Repository', detail: 'A permanent, timestamped Commit now lives safely inside your local .git folder.' },
  { cmd: 'git push', title: 'Uploaded to Remote Repository (GitHub)', detail: 'Your Commit is now safely backed up online on GitHub for you and your team.' },
]

export function GitArchitectureVisual() {
  const [stage, setStage] = useState(0)
  const info = STEP_INFO[stage]

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {ARCH_STAGES.map((z) => {
          const Icon = z.icon
          const active = z.id === stage
          const passed = z.id < stage
          return (
            <div
              key={z.id}
              className={`relative p-4 rounded-2xl border-2 transition-all flex flex-col justify-between min-h-[146px] ${
                active
                  ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-500/15 shadow-sm'
                  : passed
                    ? 'border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/30 dark:bg-emerald-500/5'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {z.scope}
                  </span>
                  <Icon
                    className={`w-4 h-4 ${
                      active
                        ? 'text-indigo-600 dark:text-indigo-400'
                        : passed
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-400'
                    }`}
                  />
                </div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">{z.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 leading-snug">{z.desc}</div>
              </div>

              <div className="pt-3 min-h-[38px] flex items-center">
                {active ? (
                  <motion.div
                    layoutId="git-file-token"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-mono text-xs font-bold shadow-sm"
                  >
                    <FileCode2 className="w-3.5 h-3.5" />
                    index.html
                  </motion.div>
                ) : passed ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Passed
                  </span>
                ) : (
                  <span className="text-xs text-slate-300 dark:text-slate-700 font-mono">Waiting...</span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { label: '1. Edit File', target: 0 },
          { label: '2. git add', target: 1 },
          { label: '3. git commit', target: 2 },
          { label: '4. git push', target: 3 },
        ].map((btn) => {
          const isCurrent = stage === btn.target
          const isNext = stage < 3 && btn.target === stage + 1
          return (
            <button
              type="button"
              key={btn.label}
              aria-pressed={isCurrent}
              onClick={() => setStage(btn.target)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                isCurrent
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : isNext
                    ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-2 border-indigo-400 dark:border-indigo-500'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <span>{btn.label}</span>
              {isNext && (
                <span className="font-sans text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-indigo-600 text-white">
                  Next
                </span>
              )}
            </button>
          )
        })}
        <button
          type="button"
          onClick={() => setStage(0)}
          className="ml-auto px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset
        </button>
      </div>

      {/* Explanation Strip */}
      <div
        role="status"
        aria-live="polite"
        className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-l-4 border-indigo-500 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <div className="text-sm font-bold text-slate-900 dark:text-white">{info.title}</div>
          <div className="text-sm text-slate-600 dark:text-slate-300">{info.detail}</div>
        </div>
        <code className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
          $ {info.cmd}
        </code>
      </div>
    </div>
  )
}

export function SelectiveStagingVisual() {
  const [stagedIndex, setStagedIndex] = useState(false)
  const [stagedNotes, setStagedNotes] = useState(false)
  const [committed, setCommitted] = useState(false)

  const handleCommit = () => {
    if (!stagedIndex && !stagedNotes) return
    setCommitted(true)
  }

  const reset = () => {
    setStagedIndex(false)
    setStagedNotes(false)
    setCommitted(false)
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">index.html</span>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
              Finished!
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Completed navigation bar and hero section.</p>
          <button
            disabled={committed}
            onClick={() => setStagedIndex((v) => !v)}
            className={`w-full py-2 rounded-xl text-xs font-bold font-mono transition-colors cursor-pointer disabled:opacity-50 ${
              stagedIndex
                ? 'bg-emerald-600 text-white'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {stagedIndex ? '✓ In Staging Area (click to unstage)' : '+ git add index.html'}
          </button>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">scratch-notes.txt</span>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
              Half-Done Draft
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Messy rough notes you do NOT want in this Commit yet.</p>
          <button
            disabled={committed}
            onClick={() => setStagedNotes((v) => !v)}
            className={`w-full py-2 rounded-xl text-xs font-bold font-mono transition-colors cursor-pointer disabled:opacity-50 ${
              stagedNotes
                ? 'bg-amber-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {stagedNotes ? 'In Staging Area (click to remove)' : '+ git add scratch-notes.txt'}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
        <div className="text-sm font-medium text-slate-700 dark:text-slate-200">
          {!committed ? (
            <>
              Staging Area contains:{' '}
              <strong className="font-mono text-indigo-600 dark:text-indigo-400">
                {[stagedIndex && 'index.html', stagedNotes && 'scratch-notes.txt'].filter(Boolean).join(', ') || 'nothing yet'}
              </strong>
            </>
          ) : stagedIndex && !stagedNotes ? (
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
              ✓ Clean Commit created with ONLY index.html! scratch-notes.txt stayed safely untouched in your Working Directory.
            </span>
          ) : (
            <span className="text-amber-600 dark:text-amber-400 font-bold">
              Commit created—notice you included the half-done draft! Try resetting and staging ONLY index.html.
            </span>
          )}
        </div>
        <div className="flex gap-2">
          {!committed ? (
            <button
              onClick={handleCommit}
              disabled={!stagedIndex && !stagedNotes}
              className="px-4 py-2 rounded-xl text-xs font-bold font-mono bg-indigo-600 text-white disabled:opacity-40 cursor-pointer"
            >
              git commit -m "Add homepage"
            </button>
          ) : (
            <button
              onClick={reset}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
