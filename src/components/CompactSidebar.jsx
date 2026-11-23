import {
  BookOpen,
  Calendar,
  CheckCircle2,
  GitBranch,
  Map as MapIcon,
  Monitor,
  Moon,
  Presentation,
  Sun,
} from 'lucide-react'
import { PHASES } from '../data/curriculum'

function ThemeIcon({ themePreference, effectiveTheme }) {
  if (themePreference === 'system') return <Monitor className="w-4 h-4" aria-hidden="true" />
  return effectiveTheme === 'dark' ? (
    <Moon className="w-4 h-4" aria-hidden="true" />
  ) : (
    <Sun className="w-4 h-4" aria-hidden="true" />
  )
}

export default function CompactSidebar({
  currentSlide,
  slideIdx,
  totalSlides,
  stats,
  onOpenMap,
  onJumpToPhase,
  onOpenWorkshop,
  onOpenGlossary,
  themePreference,
  effectiveTheme,
  onCycleTheme,
  presenterMode,
  onTogglePresenter,
}) {
  const currentTitle =
    currentSlide.kind === 'lesson'
      ? currentSlide.screen.title
      : `Phase ${currentSlide.phase.id}: Quick Check-In`

  const themeLabel =
    themePreference === 'system'
      ? `Theme: Auto (${effectiveTheme})`
      : themePreference === 'dark'
        ? 'Theme: GitHub Dark'
        : 'Theme: GitHub Light'

  return (
    <>
      {/* Phone / Tablet Compact Course-Map Header Bar (< lg) */}
      <header
        className="lg:hidden sticky top-1 z-20 border-b px-3.5 py-2.5 flex items-center justify-between gap-2 backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--surface) 92%, transparent)',
          borderColor: 'var(--border)',
        }}
      >
        <button
          type="button"
          onClick={onOpenMap}
          className="min-w-0 flex-1 flex items-center gap-2 px-3 py-1.5 rounded-xl border text-left cursor-pointer"
          style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
          aria-label="Open course map"
        >
          <MapIcon className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider truncate" style={{ color: 'var(--accent)' }}>
              Course Map · {slideIdx + 1}/{totalSlides}
            </div>
            <div className="text-xs font-bold truncate" style={{ color: 'var(--ink)' }}>
              {currentTitle}
            </div>
          </div>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={(e) => onOpenWorkshop(e.currentTarget)}
            className="p-2 rounded-xl border cursor-pointer"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--accent-border)', color: 'var(--accent)' }}
            aria-label="Open workshop guide"
            title="Workshop Guide (W)"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(e) => onOpenGlossary(e.currentTarget)}
            className="p-2 rounded-xl border cursor-pointer"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
            aria-label="Open glossary"
            title="Glossary (G)"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onCycleTheme}
            className="p-2 rounded-xl border cursor-pointer"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
            aria-label={`Switch theme (currently ${themeLabel})`}
            title={themeLabel}
          >
            <ThemeIcon themePreference={themePreference} effectiveTheme={effectiveTheme} />
          </button>
        </div>
      </header>

      {/* Desktop Compact Workbench Sidebar (lg+) */}
      {!presenterMode && (
        <aside
          aria-label="Course workbench sidebar"
          className="hidden lg:flex flex-col w-68 shrink-0 border-r sticky top-1 h-[calc(100vh-4px)] overflow-y-auto px-4 py-5 justify-between gap-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="space-y-5">
            {/* Brand */}
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <GitBranch className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-extrabold tracking-tight leading-tight">Git Field Guide</div>
                <div className="font-mono text-[11px]" style={{ color: 'var(--ink-faint)' }}>
                  Developer Workbench
                </div>
              </div>
            </div>

            {/* Current Place Summary */}
            <div
              className="p-3.5 rounded-xl border space-y-2"
              style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
            >
              <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                <span style={{ color: 'var(--accent)' }}>Phase {currentSlide.phase.id}</span>
                <span style={{ color: 'var(--ink-muted)' }}>
                  Topic {slideIdx + 1} / {totalSlides}
                </span>
              </div>
              <div className="text-sm font-extrabold leading-snug">{currentTitle}</div>
              <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${Math.round((stats.slidesVisited / stats.totalSlides) * 100)}%`,
                    backgroundColor: 'var(--accent)',
                  }}
                />
              </div>
              <div className="text-[11px] flex items-center justify-between" style={{ color: 'var(--ink-muted)' }}>
                <span>Visited {stats.slidesVisited}/{stats.totalSlides}</span>
                <span>Quiz {stats.totalCorrect}/{stats.totalQuestions}</span>
              </div>
            </div>

            {/* Expand Course Map CTA */}
            <button
              type="button"
              onClick={onOpenMap}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 text-xs font-extrabold flex items-center justify-between gap-2 cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent)',
                color: 'var(--accent)',
              }}
            >
              <span className="flex items-center gap-2">
                <MapIcon className="w-4 h-4" aria-hidden="true" />
                Expand Course Map
              </span>
              <kbd
                className="font-mono text-[10px] px-1.5 py-0.5 rounded"
                style={{ backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
              >
                ↑
              </kbd>
            </button>

            {/* Compact Connected Phase Route Preview */}
            <nav aria-label="Course phases overview" className="space-y-1">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider px-1 pb-1" style={{ color: 'var(--ink-faint)' }}>
                Course Route
              </div>
              {PHASES.map((p, idx) => {
                const isCurrent = p.id === currentSlide.phase.id
                const pStatus = stats.phaseStatuses.find((s) => s.phaseId === p.id)
                const isDone = Boolean(pStatus?.isComplete)
                return (
                  <button
                    type="button"
                    key={p.id}
                    aria-current={isCurrent ? 'step' : undefined}
                    onClick={() => onJumpToPhase(p.id)}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer"
                    style={{
                      backgroundColor: isCurrent ? 'var(--surface-subtle)' : 'transparent',
                      color: isCurrent ? 'var(--ink)' : 'var(--ink-muted)',
                    }}
                  >
                    <span className="relative flex items-center justify-center w-4 h-4 shrink-0">
                      {idx < PHASES.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute top-3.5 w-0.5 h-5"
                          style={{ backgroundColor: 'var(--border)' }}
                        />
                      )}
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 relative z-10" style={{ color: 'var(--success)' }} aria-hidden="true" />
                      ) : isCurrent ? (
                        <span
                          className="w-3 h-3 rounded-xs rotate-45 relative z-10"
                          style={{ backgroundColor: 'var(--accent)' }}
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          className="w-2.5 h-2.5 rounded-full border-2 relative z-10"
                          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <span className="truncate flex-1">
                      {p.id}. {p.shortTitle}
                    </span>
                    {isCurrent && (
                      <span className="font-mono text-[10px] font-bold" style={{ color: 'var(--accent)' }}>
                        Here
                      </span>
                    )}
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Bottom Utility Controls */}
          <div className="space-y-2 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
            <button
              type="button"
              onClick={(e) => onOpenWorkshop(e.currentTarget)}
              className="w-full px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-between cursor-pointer"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--accent-border)', color: 'var(--ink)' }}
            >
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                Workshop Guide
              </span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>W</kbd>
            </button>

            <button
              type="button"
              onClick={(e) => onOpenGlossary(e.currentTarget)}
              className="w-full px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-between cursor-pointer"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                Glossary
              </span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--surface-subtle)' }}>G</kbd>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onCycleTheme}
                className="px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                title={themeLabel}
                aria-label={`Switch theme (${themeLabel})`}
              >
                <ThemeIcon themePreference={themePreference} effectiveTheme={effectiveTheme} />
                <span className="truncate">
                  {themePreference === 'system' ? 'Auto' : themePreference === 'dark' ? 'Dark' : 'Light'}
                </span>
              </button>

              <button
                type="button"
                aria-pressed={presenterMode}
                onClick={onTogglePresenter}
                className="px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                title="Toggle Presenter Mode (P)"
              >
                <Presentation className="w-4 h-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <span>Present</span>
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  )
}
