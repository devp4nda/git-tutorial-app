import { useEffect, useRef } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  FlaskConical,
  HelpCircle,
  Play,
  Sparkles,
} from 'lucide-react'
import { PHASES } from '../data/curriculum'
import { getDemoForVisual } from '../data/guidedDemos'
import { filterMapSlides } from '../data/workshopSchedule'

export default function CourseMapView({
  slides,
  currentSlideIdx,
  currentDemoStep,
  selectedIdx,
  onSelectIdx,
  onOpenSlide,
  onOpenPracticeSlide,
  onOpenWorkshop,
  mapFilter = 'all',
  onChangeMapFilter,
  onClose,
  visited,
  stats,
  firstUnfinished,
}) {
  const itemRefs = useRef({})

  useEffect(() => {
    const el = itemRefs.current[selectedIdx]
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [selectedIdx])

  const currentSlide = slides[currentSlideIdx]
  const currentTopicTitle =
    currentSlide.kind === 'lesson'
      ? currentSlide.screen.title
      : `Phase ${currentSlide.phase.id}: Quick Check-In`

  const filteredEntries = filterMapSlides(slides, mapFilter, getDemoForVisual)
  const allCount = slides.length
  const morningCount = filterMapSlides(slides, 'morning', getDemoForVisual).length
  const afternoonCount = filterMapSlides(slides, 'afternoon', getDemoForVisual).length

  // Group filtered slide indices by phase for connected route rendering
  const phaseGroups = PHASES.map((phase) => {
    const entries = filteredEntries.filter(({ slide }) => slide.phase.id === phase.id)
    const status = stats.phaseStatuses.find((p) => p.phaseId === phase.id)
    return { phase, entries, status }
  }).filter(({ entries }) => entries.length > 0)

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
      {/* Top Map Header Answering: Where am I? What can I explore? Where can I resume? */}
      <header
        className="sticky top-1 z-20 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--surface) 94%, transparent)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <Compass className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">Course Map</h1>
                <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
                  Choose any topic directly or resume right where you left off.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onOpenWorkshop && (
                <>
                  <button
                    type="button"
                    onClick={(e) => onOpenWorkshop(e.currentTarget, 'challenges')}
                    className="px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent-border)', color: 'var(--accent)' }}
                  >
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Challenges
                  </button>
                  <button
                    type="button"
                    onClick={(e) => onOpenWorkshop(e.currentTarget, 'labs')}
                    className="px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--accent-border)', color: 'var(--accent)' }}
                  >
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    Workshop Guide
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Resume lesson
              </button>
              {firstUnfinished && (
                <button
                  type="button"
                  onClick={() => onOpenSlide(firstUnfinished.slideIdx)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  Continue first unfinished
                </button>
              )}
            </div>
          </div>

          {/* Workshop Session Filter Bar */}
          {onChangeMapFilter && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                role="group"
                aria-label="Filter topics by workshop session"
                className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl border"
                style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
              >
                {[
                  { id: 'all', label: `All Topics (${allCount})` },
                  { id: 'morning', label: `Morning: Discussion (${morningCount})` },
                  { id: 'afternoon', label: `Afternoon: Hands-On Labs (${afternoonCount})` },
                ].map((opt) => {
                  const active = mapFilter === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChangeMapFilter(opt.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--accent)' : 'transparent',
                        color: active ? 'var(--accent-ink)' : 'var(--ink-muted)',
                      }}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
              {mapFilter === 'afternoon' && (
                <span className="text-[11px] font-medium" style={{ color: 'var(--accent)' }}>
                  Clicking any item opens its interactive lab directly
                </span>
              )}
            </div>
          )}

          {/* 3-Question At-a-Glance Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="p-3 rounded-xl border" style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                Where am I?
              </div>
              <div className="font-bold mt-0.5 truncate">
                Topic {currentSlideIdx + 1}/{slides.length}: {currentTopicTitle}
              </div>
              {currentSlide.kind === 'lesson' && (
                <div className="font-mono text-[11px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  Paused at Step {currentDemoStep + 1}
                </div>
              )}
            </div>

            <div className="p-3 rounded-xl border" style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-faint)' }}>
                What can I explore?
              </div>
              <div className="font-bold mt-0.5">
                7 Phases · {slides.length} topics (free navigation)
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                Visited {stats.slidesVisited}/{stats.totalSlides} · Quiz {stats.totalAnswered}/{stats.totalQuestions} answered ({stats.totalCorrect} correct)
              </div>
            </div>

            <div className="p-3 rounded-xl border" style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-faint)' }}>
                Where can I resume?
              </div>
              <div className="font-bold mt-0.5 truncate">
                {firstUnfinished ? firstUnfinished.label : 'All activities finished ✓'}
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                Progress auto-saves across refreshes
              </div>
            </div>
          </div>

          {/* Shape + Label Legend (never color alone) */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <span className="w-3 h-3 rounded-xs rotate-45 inline-block" style={{ backgroundColor: 'var(--accent)' }} aria-hidden="true" />
                Current topic
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--success)' }} aria-hidden="true" />
                Visited topic
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <span className="w-3 h-3 rounded-full border-2 border-dashed inline-block" style={{ borderColor: 'var(--border-strong)' }} aria-hidden="true" />
                Upcoming topic
              </span>
            </div>
            <div className="font-mono">
              ↑/↓ select · → open · ← back to lesson
            </div>
          </div>
        </div>
      </header>

      {/* Connected Visual Route Body */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {phaseGroups.map(({ phase, entries, status }) => (
          <section
            key={phase.id}
            aria-label={phase.title}
            className="p-5 rounded-2xl border space-y-4"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  Phase {phase.id} · {phase.chapters}
                </span>
                <h2 className="text-base font-extrabold">{phase.title.replace(/^Phase \d+:\s*/, '')}</h2>
              </div>
              <span
                className="font-mono text-xs font-bold px-2.5 py-1 rounded-full border"
                style={{
                  backgroundColor: status?.isComplete ? 'var(--success-soft)' : 'var(--surface-subtle)',
                  borderColor: status?.isComplete ? 'var(--success-border)' : 'var(--border)',
                  color: status?.isComplete ? 'var(--success)' : 'var(--ink-muted)',
                }}
              >
                {status?.isComplete ? '✓ Phase Complete' : `${entries.filter((e) => visited.has(e.idx)).length}/${entries.length} visited`}
              </span>
            </div>

            {/* Connected Node Track */}
            <ol className="relative pl-5 space-y-2.5">
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-3 bottom-3 w-0.5"
                style={{ backgroundColor: 'var(--border)' }}
              />
              {entries.map(({ slide, idx }) => {
                const isCurrent = idx === currentSlideIdx
                const isSelected = idx === selectedIdx
                const isVisited = visited.has(idx)
                const title =
                  slide.kind === 'lesson'
                    ? slide.screen.title
                    : `Phase ${phase.id} Quick Check-In`
                const subtitle =
                  slide.kind === 'lesson'
                    ? slide.screen.headline
                    : `${phase.quiz.length} self-check questions`
                const demo = slide.kind === 'lesson' ? getDemoForVisual(slide.screen.visual) : null
                const hasPractice = Boolean(demo?.practiceLabel)

                const stateLabel = isCurrent ? 'Current' : isVisited ? 'Visited' : 'Upcoming'

                return (
                  <li key={idx} className="relative">
                    {/* Route Node Marker (Shape + Color) */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[22px] top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full"
                      style={{ backgroundColor: 'var(--surface)' }}
                    >
                      {isCurrent ? (
                        <span className="w-3.5 h-3.5 rounded-xs rotate-45" style={{ backgroundColor: 'var(--accent)' }} />
                      ) : isVisited ? (
                        <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--success)' }} />
                      ) : (
                        <span className="w-3 h-3 rounded-full border-2 border-dashed" style={{ borderColor: 'var(--border-strong)' }} />
                      )}
                    </span>

                    <button
                      ref={(el) => {
                        itemRefs.current[idx] = el
                      }}
                      type="button"
                      onMouseEnter={() => onSelectIdx(idx)}
                      onFocus={() => onSelectIdx(idx)}
                      onClick={() => {
                        if (mapFilter === 'afternoon' && onOpenPracticeSlide) {
                          onOpenPracticeSlide(idx)
                        } else {
                          onOpenSlide(idx)
                        }
                      }}
                      aria-current={isCurrent ? 'step' : undefined}
                      className="w-full text-left px-4 py-3 rounded-xl border-2 transition-all flex flex-wrap items-center justify-between gap-3 cursor-pointer"
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--accent-soft)'
                          : isCurrent
                            ? 'var(--surface-subtle)'
                            : 'var(--bg)',
                        borderColor: isSelected
                          ? 'var(--accent)'
                          : isCurrent
                            ? 'var(--accent-border)'
                            : 'var(--border)',
                      }}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] font-bold" style={{ color: 'var(--ink-faint)' }}>
                            {slide.kind === 'lesson' ? slide.screen.tag : `Check-In ${phase.id}`}
                          </span>
                          <span className="text-sm font-bold">{title}</span>
                          {hasPractice && (
                            <span
                              className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--ink-muted)' }}
                            >
                              <FlaskConical className="w-3 h-3" aria-hidden="true" /> Try it yourself
                            </span>
                          )}
                          {slide.kind === 'quiz' && (
                            <span
                              className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--ink-muted)' }}
                            >
                              <HelpCircle className="w-3 h-3" aria-hidden="true" /> Quiz
                            </span>
                          )}
                        </div>
                        <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--ink-muted)' }}>
                          {subtitle}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                          style={{
                            backgroundColor: isCurrent
                              ? 'var(--accent)'
                              : isVisited
                                ? 'var(--success-soft)'
                                : 'var(--surface)',
                            color: isCurrent
                              ? 'var(--accent-ink)'
                              : isVisited
                                ? 'var(--success)'
                                : 'var(--ink-faint)',
                            border: isCurrent ? 'none' : '1px solid var(--border)',
                          }}
                        >
                          {stateLabel}
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 font-mono text-xs font-bold" style={{ color: 'var(--accent)' }}>
                            {mapFilter === 'afternoon' ? 'Open Lab' : 'Open'} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        )}
                      </div>
                    </button>
                  </li>
                )
              })}
            </ol>
          </section>
        ))}
      </main>
    </div>
  )
}
