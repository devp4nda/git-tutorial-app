import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, ArrowRight, CheckCircle2, Cloud, Laptop, RotateCcw } from 'lucide-react'

export function PushVisual() {
  const [pushed, setPushed] = useState(false)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-200 dark:border-indigo-500/40 space-y-2.5">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
            <Laptop className="w-4 h-4" /> Local Repository
          </div>
          <div className="flex flex-wrap gap-2">
            {['C1', 'C2', 'C3 (new!)'].map((c) => (
              <span
                key={c}
                className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <ArrowRight className={`w-6 h-6 transition-colors ${pushed ? 'text-emerald-500' : 'text-slate-400'}`} />
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-200 dark:border-emerald-500/40 space-y-2.5">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
            <Cloud className="w-4 h-4" /> Remote Repository (GitHub)
          </div>
          <div className="flex flex-wrap gap-2">
            {['C1', 'C2'].map((c) => (
              <span
                key={c}
                className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
              >
                {c}
              </span>
            ))}
            {pushed && (
              <motion.span
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-600 text-white"
              >
                C3 (live! ✓)
              </motion.span>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => setPushed((v) => !v)}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-bold cursor-pointer"
        >
          {pushed ? 'Reset Demo' : 'Run: git push origin main'}
        </button>
        <span className="text-sm text-slate-600 dark:text-slate-300">
          {pushed
            ? '✓ Commit C3 is now safely uploaded to your Remote Repository on GitHub!'
            : 'Push uploads any local Commits that GitHub does not have yet.'}
        </span>
      </div>
    </div>
  )
}

export function FetchVsPullLab() {
  const [local, setLocal] = useState(['C1', 'C2'])
  const [origin, setOrigin] = useState(['C1', 'C2'])
  const [remote, setRemote] = useState(['C1', 'C2'])
  const [nextNum, setNextNum] = useState(3)
  const [highlight, setHighlight] = useState('')
  const [msg, setMsg] = useState(
    'All 3 views start synced at C2. Click "1. Teammate Pushes to GitHub" to compare git fetch vs. git pull!',
  )

  const teammatePush = () => {
    const id = `T${nextNum}`
    setNextNum((n) => n + 1)
    setRemote((r) => [...r, id])
    setHighlight('remote')
    setMsg(`Teammate pushed ${id} to GitHub! Notice Local main and origin/main do not know yet. Try git fetch vs. git pull.`)
  }

  const runFetch = () => {
    setOrigin([...remote])
    setHighlight('origin')
    setMsg('git fetch updated origin/main ONLY—your Local main files were NOT modified so you can inspect safely first!')
  }

  const runPull = () => {
    setOrigin([...remote])
    setLocal((l) => {
      const merged = [...l]
      remote.forEach((c) => {
        if (!merged.includes(c)) merged.push(c)
      })
      return merged
    })
    setHighlight('local origin')
    setMsg('git pull ran fetch + merge! Both origin/main and your Local main now have GitHub’s latest Commits.')
  }

  const addLocal = () => {
    const id = `L${nextNum}`
    setNextNum((n) => n + 1)
    setLocal((l) => [...l, id])
    setHighlight('local')
    setMsg(`Created local Commit ${id}. Try clicking git push now!`)
  }

  const runPush = () => {
    const missing = remote.filter((c) => !local.includes(c))
    if (missing.length) {
      setHighlight('remote')
      setMsg(`PUSH REJECTED! GitHub has newer Commit(s) (${missing.join(', ')}). Run git pull first, then git push!`)
    } else {
      setRemote([...local])
      setOrigin([...local])
      setHighlight('local origin remote')
      setMsg('✓ git push succeeded! All 3 views are fully in sync.')
    }
  }

  const reset = () => {
    setLocal(['C1', 'C2'])
    setOrigin(['C1', 'C2'])
    setRemote(['C1', 'C2'])
    setNextNum(3)
    setHighlight('')
    setMsg('Reset! Click "1. Teammate Pushes to GitHub" to compare git fetch vs. git pull.')
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { key: 'local', title: 'Local main', sub: 'Your active branch', list: local, pill: 'bg-indigo-600 text-white' },
          { key: 'origin', title: 'origin/main', sub: 'PC’s remote bookmark', list: origin, pill: 'bg-amber-500 text-white' },
          { key: 'remote', title: 'GitHub Remote', sub: 'Hosted online', list: remote, pill: 'bg-emerald-600 text-white' },
        ].map((col) => (
          <div
            key={col.key}
            className={`p-4 rounded-2xl border-2 transition-colors space-y-2 ${
              highlight.includes(col.key)
                ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-500/10'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
            }`}
          >
            <div>
              <div className="font-mono text-xs font-extrabold text-slate-900 dark:text-white">{col.title}</div>
              <div className="text-[11px] text-slate-400">{col.sub}</div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {col.list.map((c) => (
                <span key={c} className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md ${col.pill}`}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={teammatePush}
          className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
        >
          1. Teammate Pushes
        </button>
        <button
          onClick={runFetch}
          className="px-3.5 py-2 rounded-xl text-xs font-bold font-mono bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
        >
          git fetch
        </button>
        <button
          onClick={runPull}
          className="px-3.5 py-2 rounded-xl text-xs font-bold font-mono bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
        >
          git pull
        </button>
        <button
          onClick={addLocal}
          className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 cursor-pointer"
        >
          + Local Commit
        </button>
        <button
          onClick={runPush}
          className="px-3.5 py-2 rounded-xl text-xs font-bold font-mono border-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 cursor-pointer"
        >
          git push
        </button>
        <button
          onClick={reset}
          className="ml-auto p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 cursor-pointer"
          aria-label="Reset sync simulator"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-l-4 border-indigo-500 text-sm font-medium text-slate-700 dark:text-slate-200">
        {msg}
      </div>
    </div>
  )
}

export function RejectedPushVisual() {
  const [step, setStep] = useState(0) // 0: rejected, 1: pulled, 2: pushed

  return (
    <div className="space-y-4">
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          {step === 0 ? (
            <AlertCircle className="w-6 h-6 text-rose-500 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <div className="text-base font-bold text-slate-900 dark:text-white">
              {step === 0
                ? 'Push Rejected: Remote contains work you do not have locally'
                : step === 1
                  ? 'Step 1 Complete: Pulled teammate’s Commit locally!'
                  : 'Step 2 Complete: Push Accepted & Fully Synced!'}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {step === 0
                ? 'GitHub blocked your push to protect your teammate’s Commit. Click Step 1 to sync first.'
                : step === 1
                  ? 'Your Local Repository now includes both commits. Click Step 2 to upload!'
                  : 'Whenever git push is rejected, calmly run git pull → git push.'}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          {step === 0 && (
            <button
              onClick={() => setStep(1)}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-mono text-xs font-bold cursor-pointer"
            >
              1. Run git pull
            </button>
          )}
          {step === 1 && (
            <button
              onClick={() => setStep(2)}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-mono text-xs font-bold cursor-pointer"
            >
              2. Run git push
            </button>
          )}
          {step === 2 && (
            <button
              onClick={() => setStep(0)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
            >
              Replay Demo
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
