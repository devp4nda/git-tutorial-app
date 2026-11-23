import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, GitBranch, GitMerge, RotateCcw } from 'lucide-react'

const FAST_FORWARD_STEPS = [
  {
    cmd: 'Starting on main (C1 → C2)',
    desc: 'main points to C2. No feature branch exists yet.',
  },
  {
    cmd: 'git branch feature-nav && git checkout feature-nav',
    desc: 'Created feature-nav at C2 and switched HEAD onto feature-nav.',
  },
  {
    cmd: 'git commit -m "Add navbar" (on feature-nav)',
    desc: 'Only feature-nav advanced to C3—main stayed untouched at C2.',
  },
  {
    cmd: 'git checkout main',
    desc: 'Switched HEAD back to main (still pointing at C2).',
  },
  {
    cmd: 'git merge feature-nav  # Fast-forward',
    desc: 'Because main did not diverge, Git performs a fast-forward merge: it simply moves the main label forward to existing commit C3—no new merge commit is created.',
  },
]

const DIVERGED_MERGE_STEPS = [
  {
    cmd: 'Starting on main (C1 → C2)',
    desc: 'Both branches will share C2 as their common ancestor.',
  },
  {
    cmd: 'git checkout -b feature-nav && git commit -m "Add navbar"',
    desc: 'feature-nav advances independently to C3.',
  },
  {
    cmd: 'git checkout main && git commit -m "Fix header typo"',
    desc: 'main also advances independently to C4. Both branches now have unique commits.',
  },
  {
    cmd: 'git merge feature-nav  # 3-way merge commit',
    desc: 'Because both branches diverged, Git creates a new merge commit M1 with two parents (C4 and C3) to join their histories, and moves main to M1.',
  },
]

export function BranchGraphVisual() {
  const [scenario, setScenario] = useState('ff') // 'ff' | 'merge-commit'
  const [step, setStep] = useState(0)

  const steps = scenario === 'ff' ? FAST_FORWARD_STEPS : DIVERGED_MERGE_STEPS

  const switchScenario = (next) => {
    setScenario(next)
    setStep(0)
  }

  return (
    <div className="space-y-4">
      {/* Scenario Switcher: Fast-Forward vs 3-Way Merge Commit */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Merge examples"
          className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
        >
          <button
            type="button"
            role="tab"
            aria-selected={scenario === 'ff'}
            onClick={() => switchScenario('ff')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              scenario === 'ff'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            1. Fast-Forward Merge
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scenario === 'merge-commit'}
            onClick={() => switchScenario('merge-commit')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              scenario === 'merge-commit'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            2. Merge Commit (Diverged)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <GitBranch className="w-4 h-4 text-indigo-500" aria-hidden="true" />
            Step {step + 1} / {steps.length}
          </span>
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            ← Back
          </button>
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
            disabled={step === steps.length - 1}
            className="px-4 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            Next Step →
          </button>
        </div>
      </div>

      {/* SVG Commit Graph */}
      <div className="p-4 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 overflow-x-auto">
        {scenario === 'ff' ? (
          <FastForwardSvg step={step} />
        ) : (
          <DivergedMergeSvg step={step} />
        )}
      </div>

      <div
        role="status"
        aria-live="polite"
        className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-l-4 border-indigo-500 space-y-1"
      >
        <code className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
          $ {steps[step].cmd}
        </code>
        <div className="text-sm text-slate-700 dark:text-slate-200">{steps[step].desc}</div>
      </div>
    </div>
  )
}

function FastForwardSvg({ step }) {
  const onFeature = step === 1 || step === 2
  const fastForwarded = step >= 4
  const mainX = fastForwarded ? 380 : 230
  const featureX = step >= 2 ? 380 : 230

  return (
    <svg viewBox="0 0 600 155" className="w-full max-w-2xl mx-auto block" aria-label="Fast-forward merge graph">
      {/* C1 -> C2 */}
      <line x1="80" y1="78" x2="230" y2="78" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" />

      {/* C2 -> C3 (linear history, no merge commit!) */}
      {step >= 2 && (
        <motion.line
          x1="230"
          y1="78"
          x2="380"
          y2="78"
          stroke={fastForwarded ? '#4f46e5' : '#10b981'}
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.35 }}
        />
      )}

      {/* Commit circles */}
      {[
        { cx: 80, label: 'C1', fill: '#4f46e5', show: true },
        { cx: 230, label: 'C2', fill: '#4f46e5', show: true },
        { cx: 380, label: 'C3', fill: fastForwarded ? '#4f46e5' : '#10b981', show: step >= 2 },
      ].map(
        (n) =>
          n.show && (
            <motion.g
              key={n.label}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            >
              <circle cx={n.cx} cy={78} r="20" fill={n.fill} stroke="white" strokeWidth="4" />
              <text
                x={n.cx}
                y={83}
                textAnchor="middle"
                fill="white"
                fontSize="13"
                fontWeight="bold"
                fontFamily="monospace"
              >
                {n.label}
              </text>
            </motion.g>
          ),
      )}

      {/* main pointer moves from C2 directly onto existing C3 */}
      <motion.g animate={{ x: mainX - 230 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
        <rect x={230 - 40} y="16" width="80" height="24" rx="8" fill="#4f46e5" />
        <text
          x={230}
          y="32"
          textAnchor="middle"
          fill="white"
          fontSize="12"
          fontWeight="bold"
          fontFamily="monospace"
        >
          {!onFeature ? '★ main' : 'main'}
        </text>
        <line x1={230} y1="40" x2={230} y2="56" stroke="#4f46e5" strokeWidth="2" />
      </motion.g>

      {/* feature-nav pointer */}
      {step >= 1 && (
        <motion.g animate={{ x: featureX - 230 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
          <line x1={230} y1="100" x2={230} y2="116" stroke="#10b981" strokeWidth="2" />
          <rect x={230 - 58} y="116" width="116" height="24" rx="8" fill="#10b981" />
          <text
            x={230}
            y="132"
            textAnchor="middle"
            fill="white"
            fontSize="12"
            fontWeight="bold"
            fontFamily="monospace"
          >
            {onFeature ? '★ feature-nav' : 'feature-nav'}
          </text>
        </motion.g>
      )}

      {fastForwarded && (
        <text
          x="495"
          y="82"
          textAnchor="middle"
          fill="#10b981"
          fontSize="12"
          fontWeight="bold"
          fontFamily="monospace"
        >
          Fast-forward ✓
        </text>
      )}
    </svg>
  )
}

function DivergedMergeSvg({ step }) {
  const onFeature = step === 1
  const mainX = step >= 3 ? 520 : step >= 2 ? 370 : 210

  return (
    <svg viewBox="0 0 640 170" className="w-full max-w-2xl mx-auto block" aria-label="Diverged 3-way merge commit graph">
      {/* Base main line C1 -> C2 */}
      <line x1="80" y1="58" x2="210" y2="58" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" />

      {/* Feature branch curve C2 -> C3 */}
      {step >= 1 && (
        <motion.path
          d="M 210 58 C 258 58, 278 122, 370 122"
          fill="none"
          stroke="#10b981"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.35 }}
        />
      )}

      {/* Main advances independently C2 -> C4 */}
      {step >= 2 && (
        <motion.line
          x1="210"
          y1="58"
          x2="370"
          y2="58"
          stroke="#4f46e5"
          strokeWidth="4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.35 }}
        />
      )}

      {/* Merge commit M1 joining C4 and C3 */}
      {step >= 3 && (
        <>
          <motion.line
            x1="370"
            y1="58"
            x2="520"
            y2="58"
            stroke="#4f46e5"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.path
            d="M 370 122 C 445 122, 472 58, 520 58"
            fill="none"
            stroke="#10b981"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4 }}
          />
        </>
      )}

      {/* Commit nodes */}
      {[
        { cx: 80, cy: 58, label: 'C1', fill: '#4f46e5', show: true },
        { cx: 210, cy: 58, label: 'C2', fill: '#4f46e5', show: true },
        { cx: 370, cy: 122, label: 'C3', fill: '#10b981', show: step >= 1 },
        { cx: 370, cy: 58, label: 'C4', fill: '#4f46e5', show: step >= 2 },
        { cx: 520, cy: 58, label: 'M1', fill: '#6366f1', show: step >= 3 },
      ].map(
        (n) =>
          n.show && (
            <motion.g
              key={n.label}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            >
              <circle cx={n.cx} cy={n.cy} r="20" fill={n.fill} stroke="white" strokeWidth="4" />
              <text
                x={n.cx}
                y={n.cy + 5}
                textAnchor="middle"
                fill="white"
                fontSize="13"
                fontWeight="bold"
                fontFamily="monospace"
              >
                {n.label}
              </text>
            </motion.g>
          ),
      )}

      {/* main badge */}
      <motion.g animate={{ x: mainX - 210 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
        <rect x={210 - 38} y="8" width="76" height="24" rx="8" fill="#4f46e5" />
        <text
          x={210}
          y="24"
          textAnchor="middle"
          fill="white"
          fontSize="12"
          fontWeight="bold"
          fontFamily="monospace"
        >
          {!onFeature ? '★ main' : 'main'}
        </text>
      </motion.g>

      {/* feature-nav badge */}
      {step >= 1 && (
        <g>
          <rect x={370 - 58} y="144" width="116" height="24" rx="8" fill="#10b981" />
          <text
            x={370}
            y="160"
            textAnchor="middle"
            fill="white"
            fontSize="12"
            fontWeight="bold"
            fontFamily="monospace"
          >
            {onFeature ? '★ feature-nav' : 'feature-nav'}
          </text>
        </g>
      )}
    </svg>
  )
}

export function MergeFlowVisual() {
  const [mergeKind, setMergeKind] = useState('ff') // 'ff' | '3way'
  const [merged, setMerged] = useState(false)

  const selectKind = (kind) => {
    setMergeKind(kind)
    setMerged(false)
  }

  return (
    <div className="space-y-4">
      <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <button
          type="button"
          onClick={() => selectKind('ff')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
            mergeKind === 'ff'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Only feature advanced (Fast-Forward)
        </button>
        <button
          type="button"
          onClick={() => selectKind('3way')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
            mergeKind === '3way'
              ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Both branches advanced (Merge Commit)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-200 dark:border-indigo-500/40 space-y-2.5">
          <div className="font-mono text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            main branch {merged ? (mergeKind === 'ff' ? '→ moved to C3' : '→ new M1') : mergeKind === 'ff' ? '(at C2)' : '(at C4)'}
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 font-mono text-xs space-y-1 text-slate-700 dark:text-slate-200">
            <div>index.html (existing homepage)</div>
            <div>style.css (base theme)</div>
            {mergeKind === '3way' && (
              <div className="text-indigo-600 dark:text-indigo-400 font-semibold">
                + footer.html (added on main in C4)
              </div>
            )}
            {merged && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-emerald-600 dark:text-emerald-400 font-bold"
              >
                + navbar.html (from feature-nav C3 ✓)
              </motion.div>
            )}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-200 dark:border-emerald-500/40 space-y-2.5">
          <div className="font-mono text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            feature-nav branch (at C3)
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 font-mono text-xs space-y-1 text-slate-700 dark:text-slate-200">
            <div className="text-emerald-600 dark:text-emerald-400 font-semibold">+ navbar.html (new menu)</div>
            <div className="text-slate-400">Did not edit the same lines as main</div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setMerged((v) => !v)}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-bold flex items-center gap-2 cursor-pointer"
        >
          <GitMerge className="w-4 h-4" aria-hidden="true" />
          {merged ? 'Reset Demo' : 'Run: git checkout main && git merge feature-nav'}
        </button>
        <span role="status" aria-live="polite" className="text-sm font-medium text-slate-600 dark:text-slate-300">
          {!merged
            ? 'Click to run git merge and see how Git updates main.'
            : mergeKind === 'ff'
              ? '✓ Fast-forward merge! Because main stayed at C2, Git moved main directly to C3 with no extra merge commit.'
              : '✓ 3-way merge commit M1 created! Both C4 (footer.html) and C3 (navbar.html) are joined cleanly.'}
        </span>
      </div>
    </div>
  )
}

export function MergeConflictLab() {
  const [resolution, setResolution] = useState(null) // null | current | incoming | both
  const [committed, setCommitted] = useState(false)

  const reset = () => {
    setResolution(null)
    setCommitted(false)
  }

  const lineCountBeforeFooter = resolution === 'both' ? 4 : 3

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden">
        <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold text-slate-200">welcome.txt</span>
          <span
            role="status"
            aria-live="polite"
            className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full ${
              !resolution
                ? 'bg-rose-500/20 text-rose-300'
                : committed
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-amber-500/20 text-amber-300'
            }`}
          >
            {!resolution
              ? 'CONFLICT (both modified line 2)'
              : committed
                ? 'MERGED CLEANLY ✓'
                : 'Markers Cleared — Ready to Commit'}
          </span>
        </div>

        <div className="p-4 font-mono text-xs sm:text-sm space-y-1.5">
          <div className="text-slate-400">1 | Welcome to our classroom project!</div>

          {!resolution ? (
            <>
              <div className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">
                {'<<<<<<< HEAD (main)'}
              </div>
              <div className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-200">
                2 | Hello Students! Let&apos;s learn Git today.
              </div>
              <div className="text-slate-500 font-bold">=======</div>
              <div className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-200">
                2 | Hey Team! Ready to master GitHub?
              </div>
              <div className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                {'>>>>>>> feature-greeting'}
              </div>
            </>
          ) : (
            <>
              {(resolution === 'current' || resolution === 'both') && (
                <div className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-200 font-semibold">
                  2 | Hello Students! Let&apos;s learn Git today.
                </div>
              )}
              {(resolution === 'incoming' || resolution === 'both') && (
                <div className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-200 font-semibold">
                  {resolution === 'both' ? '3' : '2'} | Hey Team! Ready to master GitHub?
                </div>
              )}
            </>
          )}

          <div className="text-slate-400">{lineCountBeforeFooter} | Happy coding.</div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {[
          {
            id: 'current',
            label: 'Keep Current (main)',
            activeCls: 'bg-indigo-600 text-white border-indigo-600',
            idleCls: 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/40',
          },
          {
            id: 'incoming',
            label: 'Keep Incoming (feature)',
            activeCls: 'bg-emerald-600 text-white border-emerald-600',
            idleCls: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/40',
          },
          {
            id: 'both',
            label: 'Keep Both',
            activeCls: 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 border-slate-800 dark:border-slate-200',
            idleCls: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700',
          },
        ].map((opt) => (
          <button
            type="button"
            key={opt.id}
            disabled={committed}
            aria-pressed={resolution === opt.id}
            onClick={() => setResolution(opt.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border-2 transition-colors disabled:opacity-45 cursor-pointer ${
              resolution === opt.id ? opt.activeCls : opt.idleCls
            }`}
          >
            {opt.label}
          </button>
        ))}

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            disabled={!resolution || committed}
            onClick={() => setCommitted(true)}
            className="px-4 py-2 rounded-xl text-xs font-bold font-mono bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 flex items-center gap-1.5 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            {committed ? 'Merge Committed ✓' : 'git add . && git commit'}
          </button>
          <button
            type="button"
            onClick={reset}
            className="px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 cursor-pointer"
            aria-label="Reset conflict lab"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset
          </button>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className="text-sm font-medium text-slate-600 dark:text-slate-300"
      >
        {!resolution
          ? 'Step 1: Choose which version of Line 2 to keep—Git will clear the <<<, ===, and >>> markers.'
          : !committed
            ? 'Step 2: Conflict markers are cleared! Click "git add . && git commit" to finalize the merge.'
            : '✓ Merge complete! Your exact chosen resolution was staged and committed into main.'}
      </div>
    </div>
  )
}
