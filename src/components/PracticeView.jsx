import { ArrowLeft, FlaskConical } from 'lucide-react'
import ScreenVisual from './ScreenVisual'

export default function PracticeView({
  slide,
  demoStep,
  practiceLabel,
  practiceProps,
  onReturnToLesson,
}) {
  return (
    <div className="space-y-5">
      {/* Top Practice Header Banner */}
      <div
        className="p-4 sm:p-5 rounded-2xl border flex flex-wrap items-center justify-between gap-3"
        style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            <FlaskConical className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-[11px] font-extrabold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              Try It Yourself · Optional Hands-On Practice
            </div>
            <h2 className="text-base sm:text-lg font-extrabold truncate" style={{ color: 'var(--ink)' }}>
              {practiceLabel || slide.screen.title}
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onReturnToLesson}
          className="px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to guided lesson (Step {demoStep + 1})</span>
        </button>
      </div>

      {/* Practice Workbench Body */}
      <div
        className="p-5 sm:p-6 rounded-2xl border shadow-xs"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <ScreenVisual type={slide.screen.visual} practiceProps={practiceProps} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
        <span>Your practice progress is saved automatically.</span>
        <span className="font-mono">Press Esc or click Back to return to Step {demoStep + 1}</span>
      </div>
    </div>
  )
}
