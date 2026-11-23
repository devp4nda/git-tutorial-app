import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FlaskConical,
  Lightbulb,
  RotateCcw,
  SearchCheck,
  ShieldAlert,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'
import {
  AFTERNOON_LABS,
  SHARED_PC_CLEANUP_STEPS,
  WORKSHOP_META,
  WORKSHOP_SCHEDULE,
} from '../data/workshopSchedule'
import {
  COMMAND_DRILL_ROUNDS,
  GIT_INVESTIGATIONS,
  checkCommandDrillAnswer,
} from '../data/gitChallenges'

const CLEANUP_STORAGE_KEY = 'git-tutorial-lab-cleanup-v1'

function getFocusableElements(container) {
  if (!container) return []
  return Array.from(
    container.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  )
}

function loadCleanupChecks() {
  try {
    const raw = window.localStorage.getItem(CLEANUP_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

export default function WorkshopGuideModal({
  open,
  initialTab = 'labs',
  openRequestId = 0,
  onClose,
  returnFocusRef,
  onJumpToPhase,
  onJumpToScreen,
}) {
  const [activeTab, setActiveTab] = useState('labs') // 'labs' | 'challenges' | 'schedule' | 'cleanup'
  const [challengeMode, setChallengeMode] = useState('drill') // 'drill' | 'investigations'
  const [copiedId, setCopiedId] = useState(null)
  const [cleanupDone, setCleanupDone] = useState(loadCleanupChecks)

  // Mode A: Complete the Command state
  const [drillIdx, setDrillIdx] = useState(0)
  const [drillInput, setDrillInput] = useState('')
  const [drillAnswers, setDrillAnswers] = useState({}) // { [roundId]: { value, correct } }
  const [drillShowHint, setDrillShowHint] = useState(false)

  // Mode B: Git Investigations state
  const [caseSelections, setCaseSelections] = useState({}) // { [caseId]: choiceIdx }
  const [caseClues, setCaseClues] = useState({}) // { [caseId]: boolean }

  const dialogRef = useRef(null)
  const closeBtnRef = useRef(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    if (open && initialTab) {
      setActiveTab(initialTab)
    }
  }, [open, initialTab, openRequestId])

  useEffect(() => {
    try {
      window.localStorage.setItem(CLEANUP_STORAGE_KEY, JSON.stringify(cleanupDone))
    } catch {
      // ignore storage quota / private mode failures
    }
  }, [cleanupDone])

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true
      const timer = setTimeout(() => {
        closeBtnRef.current?.focus()
      }, 60)
      return () => clearTimeout(timer)
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false
      const opener = returnFocusRef?.current
      if (opener && typeof opener.focus === 'function' && document.contains(opener)) {
        opener.focus()
      }
    }
  }, [open, returnFocusRef])

  // Trap Tab / Shift+Tab inside the dialog while open
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e) => {
      if (e.key !== 'Tab') return
      const focusables = getFocusableElements(dialogRef.current)
      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (e.shiftKey) {
        if (active === first || !dialogRef.current?.contains(active)) {
          e.preventDefault()
          last.focus()
        }
      } else if (active === last || !dialogRef.current?.contains(active)) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(key)
      setTimeout(() => {
        setCopiedId((cur) => (cur === key ? null : cur))
      }, 1800)
    } catch {
      setCopiedId(null)
    }
  }

  const toggleCleanup = (id) => {
    setCleanupDone((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const resetCleanup = () => {
    setCleanupDone({})
  }

  // Complete the Command handlers
  const currentRound = COMMAND_DRILL_ROUNDS[drillIdx] || COMMAND_DRILL_ROUNDS[0]
  const currentRoundResult = drillAnswers[currentRound.id]
  const drillCorrectCount = COMMAND_DRILL_ROUNDS.filter((r) => drillAnswers[r.id]?.correct).length

  const submitDrillAnswer = (rawVal) => {
    const val = rawVal.trim()
    if (!val) return
    const isCorrect = checkCommandDrillAnswer(currentRound, val)
    setDrillAnswers((prev) => ({
      ...prev,
      [currentRound.id]: { value: val, correct: isCorrect },
    }))
    setDrillInput(val)
  }

  const selectDrillRound = (nextIdx) => {
    const clamped = Math.max(0, Math.min(COMMAND_DRILL_ROUNDS.length - 1, nextIdx))
    const targetRound = COMMAND_DRILL_ROUNDS[clamped]
    setDrillIdx(clamped)
    setDrillInput(drillAnswers[targetRound.id]?.value || '')
    setDrillShowHint(false)
  }

  const restartDrill = () => {
    setDrillIdx(0)
    setDrillInput('')
    setDrillAnswers({})
    setDrillShowHint(false)
  }

  // Git Investigations handlers
  const solvedCasesCount = GIT_INVESTIGATIONS.filter((item) => {
    const picked = caseSelections[item.id]
    return picked !== undefined && item.choices[picked]?.isCorrect
  }).length

  const restartInvestigations = () => {
    setCaseSelections({})
    setCaseClues({})
  }

  const cleanupCount = SHARED_PC_CLEANUP_STEPS.filter((s) => cleanupDone[s.id]).length

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/45 backdrop-blur-xs"
          />

          <motion.aside
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="workshop-guide-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-xl border-l shadow-2xl flex flex-col"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 border-b space-y-3" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                    {WORKSHOP_META.institution} · {WORKSHOP_META.hours}
                  </div>
                  <h2 id="workshop-guide-title" className="text-base sm:text-lg font-extrabold tracking-tight mt-0.5">
                    {WORKSHOP_META.title}
                  </h2>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                    {WORKSHOP_META.format}
                  </p>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close workshop guide"
                  className="p-2 rounded-xl border cursor-pointer shrink-0"
                  style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* 4 Compact Tabs (fit cleanly at 390px phone width without truncating) */}
              <div
                role="tablist"
                aria-label="Workshop guide sections"
                className="grid grid-cols-4 gap-1 p-1 rounded-xl border"
                style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
              >
                {[
                  { id: 'labs', label: 'Labs', icon: FlaskConical },
                  { id: 'challenges', label: 'Challenges', icon: Sparkles },
                  { id: 'schedule', label: 'Schedule', icon: Calendar },
                  { id: 'cleanup', label: `Cleanup ${cleanupCount}/${SHARED_PC_CLEANUP_STEPS.length}`, icon: ClipboardCheck },
                ].map((tab) => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className="px-2 py-2 rounded-lg text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      style={{
                        backgroundColor: isActive ? 'var(--surface)' : 'transparent',
                        color: isActive ? 'var(--accent)' : 'var(--ink-muted)',
                        boxShadow: isActive ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
                      }}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0 hidden sm:inline" aria-hidden="true" />
                      <span className=" whitespace-nowrap">{tab.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4">
              {activeTab === 'labs' && (
                <>
                  <div
                    className="p-3.5 rounded-xl border text-xs flex items-start gap-2.5"
                    style={{
                      backgroundColor: 'var(--warning-soft)',
                      borderColor: 'var(--warning-border)',
                      color: 'var(--ink)',
                    }}
                  >
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--warning)' }} aria-hidden="true" />
                    <div>
                      <strong className="font-bold">Shared Computer Lab Tip:</strong> Always use{' '}
                      <code className="font-mono font-semibold">git config --local</code> inside your repo folder so commits credit your name, and complete the{' '}
                      <strong>Cleanup</strong> tab before leaving at 5:00 PM.
                    </div>
                  </div>

                  {AFTERNOON_LABS.map((lab) => (
                    <section
                      key={lab.id}
                      className="rounded-2xl border p-4 space-y-3"
                      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                    >
                      <div>
                        <span
                          className="inline-block font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            borderColor: 'var(--accent-border)',
                            color: 'var(--accent)',
                          }}
                        >
                          {lab.badge}
                        </span>
                        <h3 className="text-sm font-extrabold mt-1.5">{lab.title}</h3>
                        <p className="text-xs mt-0.5 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                          {lab.goal}
                        </p>
                      </div>

                      <ol className="space-y-1.5 text-xs pl-4 list-decimal" style={{ color: 'var(--ink)' }}>
                        {lab.steps.map((st, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {st}
                          </li>
                        ))}
                      </ol>

                      {lab.commands.length > 0 && (
                        <div className="space-y-2 pt-1">
                          {lab.commands.map((c, idx) => {
                            const copyKey = `${lab.id}-${idx}`
                            const isCopied = copiedId === copyKey
                            return (
                              <div
                                key={copyKey}
                                className="rounded-xl border overflow-hidden"
                                style={{ backgroundColor: 'var(--terminal-bg)', borderColor: 'var(--terminal-border)' }}
                              >
                                <div
                                  className="px-3 py-1.5 border-b flex items-center justify-between gap-2"
                                  style={{ backgroundColor: 'var(--terminal-bar)', borderColor: 'var(--terminal-border)' }}
                                >
                                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px]" style={{ color: 'var(--terminal-muted)' }}>
                                    <Terminal className="w-3 h-3" style={{ color: '#79c0ff' }} aria-hidden="true" />
                                    <span>{c.label}</span>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleCopy(copyKey, c.cmd)}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[10px] font-semibold cursor-pointer"
                                    style={{
                                      backgroundColor: isCopied ? 'rgba(63, 185, 80, 0.2)' : 'rgba(255,255,255,0.08)',
                                      color: isCopied ? '#3fb950' : '#e6edf3',
                                    }}
                                  >
                                    {isCopied ? (
                                      <>
                                        <Check className="w-3 h-3" aria-hidden="true" /> Copied
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3 h-3" aria-hidden="true" /> Copy
                                      </>
                                    )}
                                  </button>
                                </div>
                                <pre className="px-3 py-2.5 font-mono text-[11px] overflow-x-auto leading-relaxed" style={{ color: '#e6edf3' }}>
                                  {c.cmd}
                                </pre>
                              </div>
                            )
                          })}
                        </div>
                      )}

                      {lab.simulatorLinks.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {lab.simulatorLinks.map((link) => (
                            <button
                              key={`${lab.id}-${link.screenId}`}
                              type="button"
                              onClick={() => {
                                onJumpToScreen(link.screenId, link.openPractice)
                                onClose()
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer"
                              style={{
                                backgroundColor: 'var(--surface)',
                                borderColor: 'var(--accent-border)',
                                color: 'var(--accent)',
                              }}
                            >
                              <span>{link.label}</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          ))}
                        </div>
                      )}
                    </section>
                  ))}
                </>
              )}

              {activeTab === 'challenges' && (
                <div className="space-y-4">
                  {/* Sub-mode switcher: Complete the Command vs. Git Investigations */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div
                      role="group"
                      aria-label="Challenge mode selector"
                      className="inline-flex items-center gap-1 p-1 rounded-xl border"
                      style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
                    >
                      <button
                        type="button"
                        aria-pressed={challengeMode === 'drill'}
                        onClick={() => setChallengeMode('drill')}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        style={{
                          backgroundColor: challengeMode === 'drill' ? 'var(--accent)' : 'transparent',
                          color: challengeMode === 'drill' ? 'var(--accent-ink)' : 'var(--ink-muted)',
                        }}
                      >
                        <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Complete the Command ({drillCorrectCount}/{COMMAND_DRILL_ROUNDS.length})</span>
                      </button>
                      <button
                        type="button"
                        aria-pressed={challengeMode === 'investigations'}
                        onClick={() => setChallengeMode('investigations')}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        style={{
                          backgroundColor: challengeMode === 'investigations' ? 'var(--accent)' : 'transparent',
                          color: challengeMode === 'investigations' ? 'var(--accent-ink)' : 'var(--ink-muted)',
                        }}
                      >
                        <SearchCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Git Investigations ({solvedCasesCount}/{GIT_INVESTIGATIONS.length})</span>
                      </button>
                    </div>

                    {challengeMode === 'drill' ? (
                      <button
                        type="button"
                        onClick={restartDrill}
                        disabled={Object.keys(drillAnswers).length === 0}
                        className="px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Restart drill
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={restartInvestigations}
                        disabled={Object.keys(caseSelections).length === 0}
                        className="px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Restart cases
                      </button>
                    )}
                  </div>

                  {challengeMode === 'drill' ? (
                    <div className="rounded-2xl border p-4 space-y-4" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}>
                      {/* Round number selector pills */}
                      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Command drill rounds">
                        {COMMAND_DRILL_ROUNDS.map((r, idx) => {
                          const res = drillAnswers[r.id]
                          const isCurrent = idx === drillIdx
                          return (
                            <button
                              key={r.id}
                              type="button"
                              aria-label={`Round ${idx + 1}`}
                              aria-current={isCurrent ? 'step' : undefined}
                              onClick={() => selectDrillRound(idx)}
                              className="w-7 h-7 rounded-lg font-mono text-xs font-bold border flex items-center justify-center cursor-pointer"
                              style={{
                                backgroundColor: isCurrent
                                  ? 'var(--accent)'
                                  : res?.correct
                                    ? 'var(--success-soft)'
                                    : res
                                      ? 'var(--danger-soft)'
                                      : 'var(--surface)',
                                borderColor: isCurrent
                                  ? 'var(--accent)'
                                  : res?.correct
                                    ? 'var(--success-border)'
                                    : res
                                      ? 'var(--danger-border)'
                                      : 'var(--border)',
                                color: isCurrent
                                  ? 'var(--accent-ink)'
                                  : res?.correct
                                    ? 'var(--success)'
                                    : res
                                      ? 'var(--danger)'
                                      : 'var(--ink-muted)',
                              }}
                            >
                              {idx + 1}
                            </button>
                          )
                        })}
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                            Round {drillIdx + 1} of {COMMAND_DRILL_ROUNDS.length} · {currentRound.phase}
                          </span>
                          <button
                            type="button"
                            onClick={() => setDrillShowHint((h) => !h)}
                            className="inline-flex items-center gap-1 text-xs font-bold cursor-pointer"
                            style={{ color: 'var(--warning)' }}
                          >
                            <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{drillShowHint ? 'Hide hint' : 'Need a hint?'}</span>
                          </button>
                        </div>
                        <p className="text-sm font-bold leading-snug">{currentRound.prompt}</p>
                      </div>

                      {drillShowHint && (
                        <div
                          className="p-3 rounded-xl border text-xs"
                          style={{
                            backgroundColor: 'var(--warning-soft)',
                            borderColor: 'var(--warning-border)',
                            color: 'var(--ink)',
                          }}
                        >
                          <strong>Hint:</strong> {currentRound.hint}
                        </div>
                      )}

                      {/* Terminal Fill-in-the-Blank Prompt */}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          submitDrillAnswer(drillInput)
                        }}
                        className="rounded-xl border p-3.5 space-y-3"
                        style={{ backgroundColor: 'var(--terminal-bg)', borderColor: 'var(--terminal-border)' }}
                      >
                        <div className="font-mono text-xs sm:text-sm flex flex-wrap items-center gap-1.5" style={{ color: '#e6edf3' }}>
                          <span style={{ color: '#3fb950' }}>$</span>
                          <span>{currentRound.prefix}</span>
                          <label htmlFor="drill-blank-input" className="sr-only">
                            Missing command or flag
                          </label>
                          <input
                            id="drill-blank-input"
                            type="text"
                            value={drillInput}
                            onChange={(e) => setDrillInput(e.target.value)}
                            placeholder={currentRound.blankPlaceholder}
                            className="px-2 py-1 rounded border font-mono text-xs sm:text-sm font-bold w-28 text-center focus:outline-none"
                            style={{
                              backgroundColor: '#161b22',
                              borderColor: '#58a6ff',
                              color: '#79c0ff',
                            }}
                          />
                          <span>{currentRound.suffix}</span>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t" style={{ borderColor: 'var(--terminal-border)' }}>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[10px]" style={{ color: 'var(--terminal-muted)' }}>
                              Choices:
                            </span>
                            {currentRound.options.map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => submitDrillAnswer(opt)}
                                className="px-2 py-0.5 rounded font-mono text-xs font-bold cursor-pointer"
                                style={{
                                  backgroundColor:
                                    currentRoundResult?.value === opt
                                      ? currentRoundResult.correct
                                        ? 'rgba(63, 185, 80, 0.25)'
                                        : 'rgba(248, 81, 73, 0.25)'
                                      : 'rgba(255,255,255,0.08)',
                                  color: '#e6edf3',
                                }}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                          <button
                            type="submit"
                            className="px-3 py-1 rounded-lg font-mono text-xs font-bold cursor-pointer"
                            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                          >
                            Check
                          </button>
                        </div>
                      </form>

                      {currentRoundResult && (
                        <div
                          role="status"
                          aria-live="polite"
                          className="p-3.5 rounded-xl border text-xs space-y-2"
                          style={{
                            backgroundColor: currentRoundResult.correct ? 'var(--success-soft)' : 'var(--danger-soft)',
                            borderColor: currentRoundResult.correct ? 'var(--success-border)' : 'var(--danger-border)',
                            color: 'var(--ink)',
                          }}
                        >
                          <div className="font-extrabold flex items-center justify-between gap-2">
                            <span style={{ color: currentRoundResult.correct ? 'var(--success)' : 'var(--danger)' }}>
                              {currentRoundResult.correct
                                ? `✓ Correct! (${currentRound.prefix}${currentRound.answer}${currentRound.suffix})`
                                : `Not quite — try "${currentRound.answer}"`}
                            </span>
                            {drillIdx < COMMAND_DRILL_ROUNDS.length - 1 && (
                              <button
                                type="button"
                                onClick={() => selectDrillRound(drillIdx + 1)}
                                className="px-2.5 py-1 rounded-lg font-bold inline-flex items-center gap-1 cursor-pointer"
                                style={{ backgroundColor: 'var(--surface)', color: 'var(--accent)' }}
                              >
                                Next round <ArrowRight className="w-3 h-3" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                          <p className="leading-relaxed">{currentRound.explanation}</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {GIT_INVESTIGATIONS.map((item) => {
                        const selectedIdx = caseSelections[item.id]
                        const selectedChoice = selectedIdx !== undefined ? item.choices[selectedIdx] : null
                        const clueOpen = Boolean(caseClues[item.id])

                        return (
                          <section
                            key={item.id}
                            className="rounded-2xl border p-4 space-y-3"
                            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span
                                className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border"
                                style={{
                                  backgroundColor: 'var(--accent-soft)',
                                  borderColor: 'var(--accent-border)',
                                  color: 'var(--accent)',
                                }}
                              >
                                {item.badge}
                              </span>
                              <button
                                type="button"
                                onClick={() => setCaseClues((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                                className="inline-flex items-center gap-1 text-xs font-bold cursor-pointer"
                                style={{ color: 'var(--warning)' }}
                              >
                                <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{clueOpen ? 'Hide detective clue' : 'Reveal detective clue'}</span>
                              </button>
                            </div>

                            <div>
                              <h3 className="text-sm font-extrabold">{item.title}</h3>
                              <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                                {item.scenario}
                              </p>
                            </div>

                            <pre
                              className="p-3 rounded-xl border font-mono text-[11px] overflow-x-auto leading-relaxed"
                              style={{
                                backgroundColor: 'var(--terminal-bg)',
                                borderColor: 'var(--terminal-border)',
                                color: '#e6edf3',
                              }}
                            >
                              {item.terminalLog}
                            </pre>

                            {clueOpen && (
                              <div
                                className="p-3 rounded-xl border text-xs"
                                style={{
                                  backgroundColor: 'var(--warning-soft)',
                                  borderColor: 'var(--warning-border)',
                                  color: 'var(--ink)',
                                }}
                              >
                                <strong>Detective Clue:</strong> {item.clue}
                              </div>
                            )}

                            <div className="space-y-2">
                              <div className="text-xs font-bold">{item.question}</div>
                              {item.choices.map((ch, idx) => {
                                const isPicked = selectedIdx === idx
                                return (
                                  <button
                                    key={ch.cmd}
                                    type="button"
                                    onClick={() => setCaseSelections((prev) => ({ ...prev, [item.id]: idx }))}
                                    className="w-full text-left p-2.5 rounded-xl border font-mono text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors"
                                    style={{
                                      backgroundColor: isPicked
                                        ? ch.isCorrect
                                          ? 'var(--success-soft)'
                                          : 'var(--danger-soft)'
                                        : 'var(--surface)',
                                      borderColor: isPicked
                                        ? ch.isCorrect
                                          ? 'var(--success-border)'
                                          : 'var(--danger-border)'
                                        : 'var(--border)',
                                      color: 'var(--ink)',
                                    }}
                                  >
                                    <span className="font-bold">$ {ch.cmd}</span>
                                    {isPicked && (
                                      <span
                                        className="font-sans text-[11px] font-extrabold shrink-0"
                                        style={{ color: ch.isCorrect ? 'var(--success)' : 'var(--danger)' }}
                                      >
                                        {ch.isCorrect ? '✓ Solved' : 'Try again'}
                                      </span>
                                    )}
                                  </button>
                                )
                              })}
                            </div>

                            {selectedChoice && (
                              <div
                                role="status"
                                aria-live="polite"
                                className="p-3 rounded-xl border text-xs space-y-2"
                                style={{
                                  backgroundColor: selectedChoice.isCorrect ? 'var(--success-soft)' : 'var(--danger-soft)',
                                  borderColor: selectedChoice.isCorrect ? 'var(--success-border)' : 'var(--danger-border)',
                                }}
                              >
                                <p className="font-medium leading-relaxed">{selectedChoice.outcome}</p>
                                {selectedChoice.isCorrect && (
                                  <pre
                                    className="p-2.5 rounded-lg font-mono text-[11px] overflow-x-auto"
                                    style={{ backgroundColor: 'var(--terminal-bg)', color: '#3fb950' }}
                                  >
                                    {item.aftermathLog}
                                  </pre>
                                )}
                              </div>
                            )}
                          </section>
                        )
                      })}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'schedule' && (
                <div className="space-y-3">
                  {WORKSHOP_SCHEDULE.map((slot) => {
                    const isBreak = slot.session === 'break'
                    const isAfternoon = slot.session === 'afternoon'
                    return (
                      <div
                        key={slot.id}
                        className="rounded-xl border p-3.5 flex flex-wrap items-start justify-between gap-3"
                        style={{
                          backgroundColor: isBreak ? 'var(--surface-subtle)' : 'var(--bg)',
                          borderColor: isAfternoon ? 'var(--accent-border)' : 'var(--border)',
                        }}
                      >
                        <div className="space-y-1 flex-1 min-w-[200px]">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono text-[11px] font-bold" style={{ color: isAfternoon ? 'var(--accent)' : 'var(--ink-muted)' }}>
                              {slot.time}
                            </span>
                            <span
                              className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border"
                              style={{
                                backgroundColor: isAfternoon
                                  ? 'var(--accent-soft)'
                                  : isBreak
                                    ? 'var(--surface)'
                                    : 'var(--success-soft)',
                                borderColor: isAfternoon
                                  ? 'var(--accent-border)'
                                  : isBreak
                                    ? 'var(--border)'
                                    : 'var(--success-border)',
                                color: isAfternoon
                                  ? 'var(--accent)'
                                  : isBreak
                                    ? 'var(--ink-muted)'
                                    : 'var(--success)',
                              }}
                            >
                              {isBreak ? 'Break' : isAfternoon ? 'Afternoon Lab' : 'Morning Talk'}
                            </span>
                          </div>
                          <div className="text-sm font-extrabold">{slot.title}</div>
                          <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                            {slot.summary}
                          </p>
                        </div>

                        {(slot.screenId || slot.phaseId !== null) && (
                          <button
                            type="button"
                            onClick={() => {
                              if (slot.screenId) {
                                onJumpToScreen(slot.screenId, Boolean(slot.openPractice))
                              } else {
                                onJumpToPhase(slot.phaseId)
                              }
                              onClose()
                            }}
                            className="px-2.5 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                            style={{
                              backgroundColor: 'var(--surface)',
                              borderColor: 'var(--border)',
                              color: 'var(--accent)',
                            }}
                          >
                            <span>Open</span>
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}

              {activeTab === 'cleanup' && (
                <div className="space-y-4">
                  <div
                    className="p-4 rounded-2xl border space-y-2"
                    style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-extrabold">Mandatory Shared Lab PC Cleanup (4:50 – 5:00 PM)</h3>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                          Complete all {SHARED_PC_CLEANUP_STEPS.length} items before leaving your workstation so the next student cannot access your GitHub account.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={resetCleanup}
                        disabled={cleanupCount === 0}
                        className="px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset
                      </button>
                    </div>

                    <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${Math.round((cleanupCount / SHARED_PC_CLEANUP_STEPS.length) * 100)}%`,
                          backgroundColor: 'var(--success)',
                        }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {SHARED_PC_CLEANUP_STEPS.map((item, idx) => {
                      const checked = Boolean(cleanupDone[item.id])
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleCleanup(item.id)}
                          className="w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer"
                          style={{
                            backgroundColor: checked ? 'var(--success-soft)' : 'var(--bg)',
                            borderColor: checked ? 'var(--success-border)' : 'var(--border)',
                          }}
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="w-5 h-5 shrink-0 mt-0.5"
                            style={{ color: checked ? 'var(--success)' : 'var(--ink-faint)' }}
                          />
                          <div className="space-y-0.5">
                            <div
                              className={`text-sm font-bold ${checked ? 'line-through opacity-70' : ''}`}
                              style={{ color: 'var(--ink)' }}
                            >
                              {idx + 1}. {item.title}
                            </div>
                            <div className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                              {item.detail}
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div
              className="px-4 sm:px-6 py-3 border-t flex items-center justify-between text-[11px] font-mono"
              style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
            >
              <span>{WORKSHOP_META.audience}</span>
              <span>Press Esc to close</span>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
