import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Map as MapIcon,
  RotateCcw,
  X,
} from 'lucide-react'
import { PHASES } from './data/curriculum'
import { getDemoForVisual } from './data/guidedDemos'
import { filterMapSlides } from './data/workshopSchedule'
import CompactSidebar from './components/CompactSidebar'
import CourseMapView from './components/CourseMapView'
import GuidedWorkbench from './components/GuidedWorkbench'
import PracticeView from './components/PracticeView'
import GlossaryDrawer from './components/GlossaryDrawer'
import WorkshopGuideModal from './components/WorkshopGuideModal'
import PhaseQuiz from './components/PhaseQuiz'
import {
  buildSlides,
  computeCompletionStats,
  createDefaultPractice,
  findFirstUnfinishedActivity,
  loadProgress,
  resolveEffectiveTheme,
  restartPracticeActivity,
  saveProgress,
} from './lib/progressStorage'
import { createInitialStagingState } from './lib/stagingSimulator'

function getSystemPrefersDark() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function isInteractiveInputFocused() {
  const el = document.activeElement
  if (!el) return false
  const tag = el.tagName?.toLowerCase()
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true
  if (el.isContentEditable) return true
  const role = el.getAttribute?.('role')
  if (role === 'slider' || role === 'spinbutton' || role === 'combobox') return true
  return false
}

export default function App() {
  const slides = useMemo(() => buildSlides(PHASES), [])
  const saved = useMemo(() => loadProgress(window.localStorage, slides.length), [slides.length])

  const lastGlossaryOpenerRef = useRef(null)
  const lastWorkshopOpenerRef = useRef(null)

  // Theme: matches device setting on first use ('system'), with manual override ('light' | 'dark')
  const [systemPrefersDark, setSystemPrefersDark] = useState(getSystemPrefersDark)
  const [themePreference, setThemePreference] = useState(() => saved.themePreference || 'system')
  const effectiveTheme = resolveEffectiveTheme(themePreference, systemPrefersDark)
  const darkMode = effectiveTheme === 'dark'

  const [viewMode, setViewMode] = useState('lesson') // 'lesson' | 'map' | 'practice'
  const [mapFilter, setMapFilter] = useState('all') // 'all' | 'morning' | 'afternoon'
  const [presenterMode, setPresenterMode] = useState(false)
  const [glossaryOpen, setGlossaryOpen] = useState(false)
  const [glossaryHighlight, setGlossaryHighlight] = useState(null)
  const [glossaryOpenReqId, setGlossaryOpenReqId] = useState(0)
  const [workshopOpen, setWorkshopOpen] = useState(false)
  const [workshopTab, setWorkshopTab] = useState('labs')
  const [workshopOpenReqId, setWorkshopOpenReqId] = useState(0)
  const [confirmingReset, setConfirmingReset] = useState(false)

  const [slideIdx, setSlideIdx] = useState(() => saved.slideIdx)
  const [demoStep, setDemoStep] = useState(() => {
    const initialSlide = slides[saved.slideIdx]
    const initialDemo =
      initialSlide?.kind === 'lesson' ? getDemoForVisual(initialSlide.screen.visual) : null
    if (!initialDemo) return 0
    return Math.max(0, Math.min(initialDemo.steps.length - 1, saved.demoStep || 0))
  })
  const [mapSelectedIdx, setMapSelectedIdx] = useState(() => saved.slideIdx)

  const [visited, setVisited] = useState(() => new Set(saved.visited))
  const [quizAnswers, setQuizAnswers] = useState(() => saved.quizAnswers)
  const [practice, setPractice] = useState(() => saved.practice)
  const [terminalLabState, setTerminalLabState] = useState(() =>
    createInitialStagingState(saved.practice.terminalMissions),
  )

  const current = slides[slideIdx]
  const currentDemo = current.kind === 'lesson' ? getDemoForVisual(current.screen.visual) : null
  const totalDemoSteps = currentDemo ? currentDemo.steps.length : 1
  const safeDemoStep = Math.max(0, Math.min(totalDemoSteps - 1, demoStep))
  const hasPractice = Boolean(currentDemo?.practiceLabel)
  const isFinalSlide = slideIdx === slides.length - 1

  const stats = useMemo(
    () => computeCompletionStats(PHASES, slides, visited, quizAnswers, practice),
    [slides, visited, quizAnswers, practice],
  )

  const firstUnfinished = useMemo(
    () => findFirstUnfinishedActivity(PHASES, slides, visited, quizAnswers, practice),
    [slides, visited, quizAnswers, practice],
  )

  // Listen for OS prefers-color-scheme changes
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => setSystemPrefersDark(e.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  // Sync dark class on <html>
  useEffect(() => {
    const root = document.documentElement
    if (darkMode) root.classList.add('dark')
    else root.classList.remove('dark')
  }, [darkMode])

  // Persist progress & theme preference into existing git-tutorial-app-v1 storage key
  useEffect(() => {
    saveProgress(window.localStorage, {
      themePreference,
      darkMode: themePreference === 'system' ? undefined : darkMode,
      slideIdx,
      demoStep: safeDemoStep,
      visited,
      quizAnswers,
      practice,
    })
  }, [themePreference, darkMode, slideIdx, safeDemoStep, visited, quizAnswers, practice])

  const goToTopic = (nextIdx, initialStep = 0) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, nextIdx))
    const targetSlide = slides[clamped]
    const targetDemo = targetSlide.kind === 'lesson' ? getDemoForVisual(targetSlide.screen.visual) : null
    const targetMaxStep = targetDemo ? targetDemo.steps.length - 1 : 0
    const nextStep = initialStep === 'last' ? targetMaxStep : Math.max(0, Math.min(targetMaxStep, initialStep))

    setSlideIdx(clamped)
    setDemoStep(nextStep)
    setMapSelectedIdx(clamped)
    setVisited((prev) => new Set(prev).add(clamped))
    setViewMode('lesson')
    setConfirmingReset(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNextStep = () => {
    if (currentDemo && safeDemoStep < currentDemo.steps.length - 1) {
      setDemoStep(safeDemoStep + 1)
    } else if (slideIdx < slides.length - 1) {
      goToTopic(slideIdx + 1, 0)
    }
  }

  const handlePrevStep = () => {
    if (currentDemo && safeDemoStep > 0) {
      setDemoStep(safeDemoStep - 1)
    } else if (slideIdx > 0) {
      goToTopic(slideIdx - 1, 'last')
    }
  }

  const jumpToPhase = (phaseId) => {
    const target = slides.findIndex((s) => s.phase.id === phaseId && s.kind === 'lesson')
    if (target !== -1) goToTopic(target, 0)
  }

  const openMap = () => {
    setMapSelectedIdx(slideIdx)
    setViewMode('map')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openPractice = () => {
    if (!hasPractice) return
    setViewMode('practice')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const returnFromPractice = () => {
    setViewMode('lesson')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openFromMap = (targetIdx) => {
    if (targetIdx === slideIdx) {
      // Resume exact step
      setViewMode('lesson')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      goToTopic(targetIdx, 0)
    }
  }

  const openPracticeFromMap = (targetIdx) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx))
    const targetSlide = slides[clamped]
    const targetDemo = targetSlide.kind === 'lesson' ? getDemoForVisual(targetSlide.screen.visual) : null
    setSlideIdx(clamped)
    if (targetIdx !== slideIdx) setDemoStep(0)
    setMapSelectedIdx(clamped)
    setVisited((prev) => new Set(prev).add(clamped))
    setConfirmingReset(false)
    setViewMode(targetDemo?.practiceLabel ? 'practice' : 'lesson')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const jumpToScreen = (screenId, openPracticeImmediately = false) => {
    const targetIdx = slides.findIndex((s) => s.kind === 'lesson' && s.screen.id === screenId)
    if (targetIdx === -1) return
    if (openPracticeImmediately) {
      openPracticeFromMap(targetIdx)
    } else {
      goToTopic(targetIdx, 0)
    }
  }

  const handleChangeMapFilter = (nextFilter) => {
    setMapFilter(nextFilter)
    const filtered = filterMapSlides(slides, nextFilter, getDemoForVisual)
    if (filtered.length > 0 && !filtered.some((entry) => entry.idx === mapSelectedIdx)) {
      setMapSelectedIdx(filtered[0].idx)
    }
  }

  const openGlossary = (term = null, triggerElement = null) => {
    setWorkshopOpen(false)
    lastGlossaryOpenerRef.current = triggerElement || document.activeElement
    setGlossaryHighlight(term)
    setGlossaryOpenReqId((n) => n + 1)
    setGlossaryOpen(true)
  }

  const openWorkshop = (triggerElement = null, initialTab = 'labs') => {
    setGlossaryOpen(false)
    lastWorkshopOpenerRef.current = triggerElement || document.activeElement
    setWorkshopTab(initialTab)
    setWorkshopOpenReqId((n) => n + 1)
    setWorkshopOpen(true)
  }

  const handleToggleTheme = () => {
    // Manual override toggles cleanly to the opposite of the currently visible theme
    setThemePreference(darkMode ? 'light' : 'dark')
  }

  // Practice progress handlers
  const handleToggleSetup = (idx) => {
    setPractice((prev) => ({
      ...prev,
      setupChecklist: prev.setupChecklist.map((v, i) => (i === idx ? !v : v)),
    }))
  }

  const handleRestartSetup = () => {
    setPractice((prev) => restartPracticeActivity(prev, 'setupChecklist'))
  }

  const handleTerminalLabStateChange = (nextLabState) => {
    setTerminalLabState(nextLabState)
    setPractice((prev) => ({
      ...prev,
      terminalMissions: {
        status: prev.terminalMissions.status || nextLabState.missions.status,
        add: prev.terminalMissions.add || nextLabState.missions.add,
        commit: prev.terminalMissions.commit || nextLabState.missions.commit,
        push: prev.terminalMissions.push || nextLabState.missions.push,
      },
    }))
  }

  const handleRestartTerminal = () => {
    setPractice((prev) => restartPracticeActivity(prev, 'terminalMissions'))
    setTerminalLabState(createInitialStagingState())
  }

  const handleToggleCapstone = (idx) => {
    setPractice((prev) => ({
      ...prev,
      capstoneChecklist: prev.capstoneChecklist.map((v, i) => (i === idx ? !v : v)),
    }))
  }

  const handleRestartCapstone = () => {
    setPractice((prev) => restartPracticeActivity(prev, 'capstoneChecklist'))
  }

  const resetAllProgress = () => {
    const freshPractice = createDefaultPractice()
    setSlideIdx(0)
    setDemoStep(0)
    setMapSelectedIdx(0)
    setVisited(new Set([0]))
    setQuizAnswers({})
    setPractice(freshPractice)
    setTerminalLabState(createInitialStagingState())
    setConfirmingReset(false)
    setViewMode('lesson')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Keyboard navigation:
  // - Glossary open: ONLY Escape closes it; all navigation shortcuts suspended.
  // - Map view: ↑/↓ select topic, → opens/resumes it, ← or Escape returns to lesson.
  // - Practice view: normal arrow keys preserved; Escape returns to exact lesson step.
  // - Lesson view: ←/→ move through demonstration steps, ↑ opens map, ↓ opens practice (if available).
  useEffect(() => {
    const onKeyDown = (e) => {
      if (glossaryOpen) {
        if (e.key === 'Escape') {
          e.preventDefault()
          setGlossaryOpen(false)
        }
        return
      }

      if (workshopOpen) {
        if (e.key === 'Escape') {
          e.preventDefault()
          setWorkshopOpen(false)
        }
        return
      }

      if (e.key === 'Escape') {
        if (confirmingReset) {
          e.preventDefault()
          setConfirmingReset(false)
        } else if (viewMode === 'practice') {
          e.preventDefault()
          setViewMode('lesson')
        } else if (viewMode === 'map') {
          e.preventDefault()
          setViewMode('lesson')
        } else if (presenterMode) {
          e.preventDefault()
          setPresenterMode(false)
        }
        return
      }

      // Preserve normal arrow-key / typing behavior inside inputs, terminals, or native controls
      if (isInteractiveInputFocused()) return

      if (viewMode === 'map') {
        const visibleEntries = filterMapSlides(slides, mapFilter, getDemoForVisual)
        const currentPos = visibleEntries.findIndex((entry) => entry.idx === mapSelectedIdx)

        if (e.key === 'ArrowDown') {
          e.preventDefault()
          if (visibleEntries.length > 0) {
            const nextPos = currentPos === -1 ? 0 : Math.min(visibleEntries.length - 1, currentPos + 1)
            setMapSelectedIdx(visibleEntries[nextPos].idx)
          }
        } else if (e.key === 'ArrowUp') {
          e.preventDefault()
          if (visibleEntries.length > 0) {
            const prevPos = currentPos === -1 ? 0 : Math.max(0, currentPos - 1)
            setMapSelectedIdx(visibleEntries[prevPos].idx)
          }
        } else if (e.key === 'ArrowRight') {
          e.preventDefault()
          if (mapFilter === 'afternoon') {
            openPracticeFromMap(mapSelectedIdx)
          } else {
            openFromMap(mapSelectedIdx)
          }
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault()
          setViewMode('lesson')
        } else if (e.key.toLowerCase() === 'g') {
          e.preventDefault()
          openGlossary(null, document.activeElement)
        } else if (e.key.toLowerCase() === 'w') {
          e.preventDefault()
          openWorkshop(document.activeElement)
        }
        return
      }

      if (viewMode === 'practice') {
        if (e.key.toLowerCase() === 'g') {
          e.preventDefault()
          openGlossary(null, document.activeElement)
        } else if (e.key.toLowerCase() === 'w') {
          e.preventDefault()
          openWorkshop(document.activeElement)
        }
        return
      }

      // Lesson view shortcuts
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        handleNextStep()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        handlePrevStep()
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        openMap()
      } else if (e.key === 'ArrowDown') {
        if (hasPractice) {
          e.preventDefault()
          openPractice()
        }
      } else if (e.key.toLowerCase() === 'p') {
        e.preventDefault()
        setPresenterMode((v) => !v)
      } else if (e.key.toLowerCase() === 'g') {
        e.preventDefault()
        openGlossary(null, document.activeElement)
      } else if (e.key.toLowerCase() === 'w') {
        e.preventDefault()
        openWorkshop(document.activeElement)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    glossaryOpen,
    workshopOpen,
    confirmingReset,
    viewMode,
    mapFilter,
    presenterMode,
    slideIdx,
    safeDemoStep,
    mapSelectedIdx,
    hasPractice,
    slides,
    currentDemo,
  ])

  const handleQuizAnswer = (key, optionIdx) => {
    setQuizAnswers((prev) => ({ ...prev, [key]: optionIdx }))
  }

  const practiceProps = {
    setupChecklist: practice.setupChecklist,
    onToggleSetup: handleToggleSetup,
    onRestartSetup: handleRestartSetup,
    terminalLabState,
    onTerminalLabStateChange: handleTerminalLabStateChange,
    onRestartTerminal: handleRestartTerminal,
    capstoneChecklist: practice.capstoneChecklist,
    onToggleCapstone: handleToggleCapstone,
    onRestartCapstone: handleRestartCapstone,
  }

  const progressPct = Math.round(((slideIdx + 1) / slides.length) * 100)
  const canGoPrev = slideIdx > 0 || (currentDemo && safeDemoStep > 0)
  const canGoNext = !isFinalSlide || (currentDemo && safeDemoStep < currentDemo.steps.length - 1)

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
      {/* Top Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 z-30 h-1" style={{ backgroundColor: 'var(--border)' }} aria-hidden="true">
        <div
          className="h-full transition-all duration-300"
          style={{ width: `${progressPct}%`, backgroundColor: 'var(--accent)' }}
        />
      </div>

      {/* Full-App Expanded Course Map View */}
      {viewMode === 'map' ? (
        <CourseMapView
          slides={slides}
          currentSlideIdx={slideIdx}
          currentDemoStep={safeDemoStep}
          selectedIdx={mapSelectedIdx}
          onSelectIdx={setMapSelectedIdx}
          onOpenSlide={openFromMap}
          onOpenPracticeSlide={openPracticeFromMap}
          onOpenWorkshop={(triggerEl, tab = 'labs') => openWorkshop(triggerEl, tab)}
          mapFilter={mapFilter}
          onChangeMapFilter={handleChangeMapFilter}
          onClose={() => setViewMode('lesson')}
          visited={visited}
          stats={stats}
          firstUnfinished={firstUnfinished}
        />
      ) : (
        <div className="flex-1 flex flex-col lg:flex-row">
          {/* Compact Sidebar (Desktop) + Collapsed Course-Map Header (Phone) */}
          <CompactSidebar
            currentSlide={current}
            slideIdx={slideIdx}
            totalSlides={slides.length}
            stats={stats}
            onOpenMap={openMap}
            onJumpToPhase={jumpToPhase}
            onOpenWorkshop={(triggerEl) => openWorkshop(triggerEl)}
            onOpenGlossary={(triggerEl) => openGlossary(null, triggerEl)}
            themePreference={themePreference}
            effectiveTheme={effectiveTheme}
            onCycleTheme={handleToggleTheme}
            presenterMode={presenterMode}
            onTogglePresenter={() => setPresenterMode((v) => !v)}
          />

          {/* Main Workbench Column */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Presenter Floating Exit Strip */}
            {presenterMode && (
              <div
                className="sticky top-1 z-20 border-b px-4 py-2 flex items-center justify-between text-xs"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <span className="font-mono font-bold" style={{ color: 'var(--accent)' }}>
                  Presenter Mode · Topic {slideIdx + 1}/{slides.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={openMap}
                    className="px-2.5 py-1 rounded-lg border font-bold flex items-center gap-1 cursor-pointer"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <MapIcon className="w-3.5 h-3.5" aria-hidden="true" /> Map (↑)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPresenterMode(false)}
                    className="px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" /> Exit (P)
                  </button>
                </div>
              </div>
            )}

            {/* Lesson or Optional Practice Stage */}
            <main className={`flex-1 w-full mx-auto px-4 sm:px-7 ${presenterMode ? 'max-w-5xl py-8' : 'max-w-4xl py-6'}`}>
              <AnimatePresence mode="wait">
                {viewMode === 'practice' && current.kind === 'lesson' ? (
                  <motion.div
                    key={`practice-${slideIdx}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.14 }}
                  >
                    <PracticeView
                      slide={current}
                      demoStep={safeDemoStep}
                      practiceLabel={currentDemo?.practiceLabel}
                      practiceProps={practiceProps}
                      onReturnToLesson={returnFromPractice}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key={`lesson-${slideIdx}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.14 }}
                    className="space-y-6"
                  >
                    {current.kind === 'lesson' ? (
                      <>
                        {/* Field Guide Topic Header */}
                        <div className="space-y-3.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className="font-mono text-xs font-bold px-3 py-1 rounded-full border"
                              style={{
                                backgroundColor: 'var(--accent-soft)',
                                borderColor: 'var(--accent-border)',
                                color: 'var(--accent)',
                              }}
                            >
                              {current.screen.tag} · Phase {current.phase.id}: {current.phase.shortTitle}
                            </span>

                            {current.screen.terms?.length > 0 && (
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
                                  Official terms:
                                </span>
                                {current.screen.terms.map((t) => (
                                  <button
                                    type="button"
                                    key={t}
                                    onClick={(e) => openGlossary(t, e.currentTarget)}
                                    className="text-xs font-semibold px-2.5 py-0.5 rounded-full border transition-colors cursor-pointer"
                                    style={{
                                      backgroundColor: 'var(--surface)',
                                      borderColor: 'var(--border)',
                                      color: 'var(--ink)',
                                    }}
                                  >
                                    {t}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>

                          <h1
                            className={`${
                              presenterMode ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
                            } font-extrabold tracking-tight leading-tight`}
                          >
                            {current.screen.title}
                          </h1>

                          {/* Editorial Big Idea Callout */}
                          <div
                            className="pl-4 py-2.5 pr-4 rounded-r-xl border-l-4"
                            style={{
                              borderLeftColor: 'var(--accent)',
                              backgroundColor: 'var(--surface)',
                              borderTop: '1px solid var(--border)',
                              borderRight: '1px solid var(--border)',
                              borderBottom: '1px solid var(--border)',
                            }}
                          >
                            <p className={`${presenterMode ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'} font-semibold leading-snug`}>
                              {current.screen.headline}
                            </p>
                          </div>

                          {/* Concise Why-It-Matters Bullets */}
                          <ul className={`space-y-1.5 ${presenterMode ? 'text-base sm:text-lg' : 'text-sm'}`}>
                            {current.screen.bullets.map((b, i) => (
                              <li key={i} className="flex items-start gap-2.5" style={{ color: 'var(--ink-muted)' }}>
                                <span
                                  className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                                  style={{ backgroundColor: 'var(--accent)' }}
                                  aria-hidden="true"
                                />
                                <span>
                                  <strong style={{ color: 'var(--ink)' }}>{b.lead}</strong> {b.text}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Synchronized Guided Demonstration Workbench */}
                        <GuidedWorkbench
                          demo={currentDemo}
                          demoStep={safeDemoStep}
                          onSelectStep={setDemoStep}
                          onPrevStep={handlePrevStep}
                          onNextStep={handleNextStep}
                          onOpenPractice={openPractice}
                          canGoPrev={canGoPrev}
                          canGoNext={canGoNext}
                          isLastStepOfTopic={safeDemoStep === totalDemoSteps - 1}
                          isFinalSlide={isFinalSlide}
                          presenterMode={presenterMode}
                        />
                      </>
                    ) : (
                      <div className="space-y-6">
                        <div
                          className="p-6 sm:p-7 rounded-2xl border shadow-xs"
                          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                        >
                          <PhaseQuiz
                            phase={current.phase}
                            answers={quizAnswers}
                            onAnswer={handleQuizAnswer}
                            presenterMode={presenterMode}
                          />
                        </div>

                        {/* Accurate End-of-Tutorial Summary & Safe Reset on Final Slide */}
                        {isFinalSlide && (
                          <section
                            aria-labelledby="end-of-tutorial-heading"
                            className="p-6 rounded-2xl border-2 space-y-5"
                            style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-4">
                              <div className="flex items-center gap-3">
                                <div
                                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                                >
                                  <Award className="w-6 h-6" aria-hidden="true" />
                                </div>
                                <div>
                                  <h3 id="end-of-tutorial-heading" className="text-lg font-extrabold">
                                    End of tutorial.
                                  </h3>
                                  <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
                                    {firstUnfinished
                                      ? `You still have unfinished work — next up: ${firstUnfinished.label}.`
                                      : 'All slides, practice activities, and quiz questions are complete!'}
                                  </p>
                                </div>
                              </div>

                              {!confirmingReset && (
                                <button
                                  type="button"
                                  onClick={() => setConfirmingReset(true)}
                                  className="px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                                >
                                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset Course Progress
                                </button>
                              )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
                                <div className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                                  Slides visited
                                </div>
                                <div className="font-mono text-xl font-extrabold mt-1">
                                  {stats.slidesVisited} / {stats.totalSlides}
                                </div>
                              </div>
                              <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
                                <div className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                                  Quiz questions answered
                                </div>
                                <div className="font-mono text-xl font-extrabold mt-1" style={{ color: 'var(--accent)' }}>
                                  {stats.totalAnswered} / {stats.totalQuestions}
                                </div>
                              </div>
                              <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
                                <div className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                                  Quiz answers correct
                                </div>
                                <div className="font-mono text-xl font-extrabold mt-1" style={{ color: 'var(--success)' }}>
                                  {stats.totalCorrect} / {stats.totalQuestions}
                                </div>
                              </div>
                            </div>

                            {firstUnfinished && (
                              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                                <span className="text-xs sm:text-sm font-medium">
                                  Next unfinished activity: <strong>{firstUnfinished.label}</strong>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => goToTopic(firstUnfinished.slideIdx, 0)}
                                  className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer"
                                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                                >
                                  Continue first unfinished activity
                                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </button>
                              </div>
                            )}

                            {confirmingReset && (
                              <div
                                role="alertdialog"
                                aria-labelledby="reset-confirm-title"
                                className="p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3"
                                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--danger)' }}
                              >
                                <div>
                                  <div id="reset-confirm-title" className="text-sm font-bold" style={{ color: 'var(--danger)' }}>
                                    Reset all visited slides, practice progress, and quiz answers?
                                  </div>
                                  <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                                    This clears your saved progress and returns you to Topic 1. This cannot be undone.
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => setConfirmingReset(false)}
                                    className="px-3.5 py-2 rounded-xl border text-xs font-bold cursor-pointer"
                                    style={{ borderColor: 'var(--border)' }}
                                  >
                                    Cancel
                                  </button>
                                  <button
                                    type="button"
                                    onClick={resetAllProgress}
                                    className="px-3.5 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                                    style={{ backgroundColor: 'var(--danger)' }}
                                  >
                                    Confirm Reset
                                  </button>
                                </div>
                              </div>
                            )}
                          </section>
                        )}

                        {/* Quiz Prev/Next Topic Controls */}
                        <div className="flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={handlePrevStep}
                            disabled={slideIdx === 0}
                            className="px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold disabled:opacity-35 flex items-center gap-1.5 cursor-pointer"
                            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                          >
                            <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Previous topic
                          </button>
                          <button
                            type="button"
                            onClick={handleNextStep}
                            disabled={isFinalSlide}
                            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold disabled:opacity-35 flex items-center gap-1.5 cursor-pointer"
                            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                          >
                            {isFinalSlide ? 'End of tutorial' : 'Next phase'} <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </main>

            {/* Compact Context-Aware Key Hint Bar */}
            <footer
              className="sticky bottom-0 z-10 border-t px-4 py-2.5 backdrop-blur-md"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--surface) 92%, transparent)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono" style={{ color: 'var(--ink-muted)' }}>
                <span>
                  Topic {slideIdx + 1} / {slides.length}
                  {current.kind === 'lesson' && currentDemo ? ` · Step ${safeDemoStep + 1} / ${currentDemo.steps.length}` : ''}
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {viewMode === 'practice' ? (
                    <>
                      <span><kbd className="px-1 rounded" style={{ backgroundColor: 'var(--surface-subtle)' }}>Esc</kbd> back to lesson</span>
                      <span><kbd className="px-1 rounded" style={{ backgroundColor: 'var(--surface-subtle)' }}>W</kbd> workshop</span>
                      <span><kbd className="px-1 rounded" style={{ backgroundColor: 'var(--surface-subtle)' }}>G</kbd> glossary</span>
                    </>
                  ) : (
                    <>
                      <span><kbd className="px-1 rounded" style={{ backgroundColor: 'var(--surface-subtle)' }}>←</kbd>/<kbd className="px-1 rounded" style={{ backgroundColor: 'var(--surface-subtle)' }}>→</kbd> step</span>
                      <span><kbd className="px-1 rounded" style={{ backgroundColor: 'var(--surface-subtle)' }}>↑</kbd> course map</span>
                      {hasPractice && (
                        <span style={{ color: 'var(--accent)' }}>
                          <kbd className="px-1 rounded" style={{ backgroundColor: 'var(--accent-soft)' }}>↓</kbd> try it yourself
                        </span>
                      )}
                      <span className="hidden sm:inline"><kbd className="px-1 rounded" style={{ backgroundColor: 'var(--surface-subtle)' }}>W</kbd> workshop</span>
                      <span className="hidden sm:inline"><kbd className="px-1 rounded" style={{ backgroundColor: 'var(--surface-subtle)' }}>G</kbd> glossary</span>
                    </>
                  )}
                </div>
              </div>
            </footer>
          </div>
        </div>
      )}

      <GlossaryDrawer
        open={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        highlightTerm={glossaryHighlight}
        openRequestId={glossaryOpenReqId}
        returnFocusRef={lastGlossaryOpenerRef}
      />

      <WorkshopGuideModal
        open={workshopOpen}
        initialTab={workshopTab}
        openRequestId={workshopOpenReqId}
        onClose={() => setWorkshopOpen(false)}
        returnFocusRef={lastWorkshopOpenerRef}
        onJumpToPhase={jumpToPhase}
        onJumpToScreen={jumpToScreen}
      />
    </div>
  )
}
