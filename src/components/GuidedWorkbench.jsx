import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronLeft, ChevronRight, FlaskConical, RotateCcw, Terminal as TerminalIcon } from 'lucide-react'
import GuidedDiagram from './GuidedDiagram'

export default function GuidedWorkbench({
  demo,
  demoStep,
  onSelectStep,
  onPrevStep,
  onNextStep,
  onOpenPractice,
  canGoPrev,
  canGoNext,
  isLastStepOfTopic,
  isFinalSlide,
  presenterMode,
}) {
  const [replayCount, setReplayCount] = useState(0)

  if (!demo || !demo.steps.length) return null

  const safeStep = Math.max(0, Math.min(demo.steps.length - 1, demoStep))
  const currentStep = demo.steps[safeStep]

  return (
    <div className="space-y-4">
      {/* Step Route Strip + Try It Yourself Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Demonstration steps">
          {demo.steps.map((s, idx) => {
            const active = idx === safeStep
            const passed = idx < safeStep
            return (
              <button
                type="button"
                role="tab"
                aria-selected={active}
                key={s.label}
                onClick={() => onSelectStep(idx)}
                className="group px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-2.5 shadow-2xs"
                style={{
                  backgroundColor: active
                    ? 'var(--accent-soft)'
                    : passed
                      ? 'var(--surface)'
                      : 'var(--surface-subtle)',
                  borderColor: active
                    ? 'var(--accent)'
                    : passed
                      ? 'var(--border-strong)'
                      : 'var(--border)',
                  color: active || passed ? 'var(--ink)' : 'var(--ink-muted)',
                  boxShadow: active ? '0 0 0 1px var(--accent)' : undefined,
                }}
              >
                <span
                  className="w-5 h-5 rounded-full font-mono text-[11px] font-bold flex items-center justify-center shrink-0 transition-colors"
                  style={{
                    backgroundColor: active
                      ? 'var(--accent)'
                      : passed
                        ? 'var(--success-soft)'
                        : 'var(--surface)',
                    color: active
                      ? '#ffffff'
                      : passed
                        ? 'var(--success)'
                        : 'var(--ink-muted)',
                    border: active
                      ? 'none'
                      : passed
                        ? '1px solid var(--success-border)'
                        : '1px solid var(--border)',
                  }}
                >
                  {passed ? (
                    <>
                      <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                      <span className="sr-only">Step {idx + 1} completed: </span>
                    </>
                  ) : (
                    <>
                      {idx + 1}
                      <span className="sr-only">. </span>
                    </>
                  )}
                </span>
                <span className="font-bold tracking-tight">{s.label}</span>
              </button>
            )
          })}
        </div>

        {demo.practiceLabel && (
          <button
            type="button"
            onClick={onOpenPractice}
            className="px-3.5 py-1.5 rounded-xl text-xs font-bold border-2 flex items-center gap-1.5 cursor-pointer transition-colors"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--accent)',
              color: 'var(--accent)',
            }}
          >
            <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Try it yourself</span>
            <kbd
              className="hidden sm:inline font-mono text-[10px] px-1.5 py-0.5 rounded"
              style={{ backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
            >
              ↓
            </kbd>
          </button>
        )}
      </div>

      {/* Synchronized Field Guide + Developer Workbench Surface */}
      <div
        className="rounded-2xl border overflow-hidden shadow-xs"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        {/* 1. Synchronized "Why & What Changed" Explanation Bar */}
        <div
          role="status"
          aria-live="polite"
          className="px-5 py-4 border-b space-y-1"
          style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              Step {safeStep + 1} of {demo.steps.length} · {currentStep.label}
            </span>
            {safeStep > 0 && (
              <span className="text-[11px] font-medium" style={{ color: 'var(--ink-faint)' }}>
                Press ← to compare before state
              </span>
            )}
          </div>
          <p className={`${presenterMode ? 'text-base sm:text-lg' : 'text-sm sm:text-base'} font-medium leading-relaxed`} style={{ color: 'var(--ink)' }}>
            {currentStep.why}
          </p>
        </div>

        {/* 2. Illustrated Field-Guide Diagram Canvas */}
        <div className="p-5 sm:p-6 field-grid">
          <div className="flex items-center justify-end mb-2.5">
            <button
              type="button"
              onClick={() => setReplayCount((c) => c + 1)}
              aria-label="Replay diagram animation"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-medium bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--ink-muted)] hover:text-[var(--ink)] border-[var(--border)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Replay</span>
            </button>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${safeStep}-${currentStep.label}-${replayCount}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.14 }}
            >
              <GuidedDiagram diagram={currentStep.diagram} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3. Synchronized Developer Terminal */}
        <div
          className="border-t"
          style={{ backgroundColor: 'var(--terminal-bg)', borderColor: 'var(--terminal-border)', color: 'var(--terminal-ink)' }}
        >
          <div
            className="px-4 py-2 flex items-center justify-between border-b"
            style={{ backgroundColor: 'var(--terminal-bar)', borderColor: 'var(--terminal-border)' }}
          >
            <div className="flex items-center gap-2 font-mono text-[11px]" style={{ color: 'var(--terminal-muted)' }}>
              <TerminalIcon className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
              <span>workbench · ~/Git-Tutorial (main)</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--terminal-muted)' }}>
              Synced Command
            </span>
          </div>
          <div className="px-4 py-3.5 font-mono text-xs sm:text-sm space-y-1.5 overflow-x-auto">
            <div className="font-bold whitespace-pre-wrap" style={{ color: '#79c0ff' }}>
              <span style={{ color: '#3fb950' }}>$ </span>
              {currentStep.cmd}
            </div>
            <div className="whitespace-pre-wrap leading-relaxed" style={{ color: '#e6edf3' }}>
              {currentStep.output}
            </div>
          </div>
        </div>
      </div>

      {/* Mouse / Touch Step Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
        <button
          type="button"
          onClick={onPrevStep}
          disabled={!canGoPrev}
          className="px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold disabled:opacity-35 flex items-center gap-1.5 cursor-pointer transition-colors"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>{safeStep > 0 ? 'Previous step' : 'Previous topic'}</span>
        </button>

        <div className="text-center font-mono text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
          Step {safeStep + 1} / {demo.steps.length}
        </div>

        <button
          type="button"
          onClick={onNextStep}
          disabled={!canGoNext}
          className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold disabled:opacity-35 flex items-center gap-1.5 cursor-pointer transition-colors"
          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
        >
          <span>
            {isFinalSlide && isLastStepOfTopic
              ? 'End of tutorial'
              : isLastStepOfTopic
                ? 'Next topic'
                : 'Next step'}
          </span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
