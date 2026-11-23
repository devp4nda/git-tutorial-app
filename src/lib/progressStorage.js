export const STORAGE_KEY = 'git-tutorial-app-v1'
export const SETUP_CHECKLIST_LENGTH = 5
export const CAPSTONE_CHECKLIST_LENGTH = 8

export function createDefaultPractice() {
  return {
    setupChecklist: Array(SETUP_CHECKLIST_LENGTH).fill(false),
    terminalMissions: { status: false, add: false, commit: false, push: false },
    capstoneChecklist: Array(CAPSTONE_CHECKLIST_LENGTH).fill(false),
  }
}

function normalizeBooleanArray(arr, length) {
  const out = Array(length).fill(false)
  if (!Array.isArray(arr)) return out
  for (let i = 0; i < length; i += 1) {
    out[i] = Boolean(arr[i])
  }
  return out
}

function normalizeTerminalMissions(m) {
  if (!m || typeof m !== 'object') {
    return { status: false, add: false, commit: false, push: false }
  }
  return {
    status: Boolean(m.status),
    add: Boolean(m.add),
    commit: Boolean(m.commit),
    push: Boolean(m.push),
  }
}

function normalizeThemePreference(parsed) {
  if (parsed.themePreference === 'light' || parsed.themePreference === 'dark' || parsed.themePreference === 'system') {
    return parsed.themePreference
  }
  // Backward compatibility: preserve an explicit legacy darkMode boolean if saved previously
  if (typeof parsed.darkMode === 'boolean') {
    return parsed.darkMode ? 'dark' : 'light'
  }
  return 'system'
}

export function resolveEffectiveTheme(themePreference, systemPrefersDark) {
  if (themePreference === 'dark') return 'dark'
  if (themePreference === 'light') return 'light'
  return systemPrefersDark ? 'dark' : 'light'
}

export function parseSavedProgress(raw, totalSlides) {
  const defaults = {
    themePreference: 'system',
    darkMode: false,
    slideIdx: 0,
    demoStep: 0,
    visited: [0],
    quizAnswers: {},
    practice: createDefaultPractice(),
  }

  if (!raw) return defaults

  try {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw
    if (!parsed || typeof parsed !== 'object') return defaults

    const slideIdx =
      typeof parsed.slideIdx === 'number' &&
      parsed.slideIdx >= 0 &&
      (typeof totalSlides !== 'number' || parsed.slideIdx < totalSlides)
        ? parsed.slideIdx
        : 0

    const demoStep =
      typeof parsed.demoStep === 'number' && parsed.demoStep >= 0 ? Math.floor(parsed.demoStep) : 0

    const visited =
      Array.isArray(parsed.visited) && parsed.visited.length > 0
        ? Array.from(
            new Set(
              parsed.visited.filter(
                (v) => typeof v === 'number' && v >= 0 && (typeof totalSlides !== 'number' || v < totalSlides),
              ),
            ),
          )
        : [0]

    const quizAnswers =
      parsed.quizAnswers && typeof parsed.quizAnswers === 'object' && !Array.isArray(parsed.quizAnswers)
        ? { ...parsed.quizAnswers }
        : {}

    const practiceRaw = parsed.practice && typeof parsed.practice === 'object' ? parsed.practice : {}
    const themePreference = normalizeThemePreference(parsed)

    return {
      themePreference,
      darkMode: themePreference === 'dark' || parsed.darkMode === true,
      slideIdx,
      demoStep,
      visited: visited.length ? visited : [0],
      quizAnswers,
      practice: {
        setupChecklist: normalizeBooleanArray(practiceRaw.setupChecklist, SETUP_CHECKLIST_LENGTH),
        terminalMissions: normalizeTerminalMissions(practiceRaw.terminalMissions),
        capstoneChecklist: normalizeBooleanArray(practiceRaw.capstoneChecklist, CAPSTONE_CHECKLIST_LENGTH),
      },
    }
  } catch {
    return defaults
  }
}

export function loadProgress(storage, totalSlides) {
  try {
    const raw = storage.getItem(STORAGE_KEY)
    return parseSavedProgress(raw, totalSlides)
  } catch {
    return parseSavedProgress(null, totalSlides)
  }
}

export function saveProgress(storage, state) {
  try {
    const payload = {
      themePreference: state.themePreference || (state.darkMode ? 'dark' : 'system'),
      slideIdx: state.slideIdx,
      demoStep: typeof state.demoStep === 'number' ? state.demoStep : 0,
      visited: Array.isArray(state.visited) ? state.visited : Array.from(state.visited),
      quizAnswers: state.quizAnswers || {},
      practice: {
        setupChecklist: normalizeBooleanArray(state.practice?.setupChecklist, SETUP_CHECKLIST_LENGTH),
        terminalMissions: normalizeTerminalMissions(state.practice?.terminalMissions),
        capstoneChecklist: normalizeBooleanArray(state.practice?.capstoneChecklist, CAPSTONE_CHECKLIST_LENGTH),
      },
    }
    if (typeof state.darkMode === 'boolean') {
      payload.darkMode = state.darkMode
    }
    storage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // ignore storage errors
  }
}

export function restartPracticeActivity(practice, activityKey) {
  const base = {
    setupChecklist: [...practice.setupChecklist],
    terminalMissions: { ...practice.terminalMissions },
    capstoneChecklist: [...practice.capstoneChecklist],
  }

  if (activityKey === 'setupChecklist') {
    base.setupChecklist = Array(SETUP_CHECKLIST_LENGTH).fill(false)
  } else if (activityKey === 'terminalMissions') {
    base.terminalMissions = { status: false, add: false, commit: false, push: false }
  } else if (activityKey === 'capstoneChecklist') {
    base.capstoneChecklist = Array(CAPSTONE_CHECKLIST_LENGTH).fill(false)
  }

  return base
}

export function isTerminalComplete(missions) {
  return Boolean(missions?.status && missions?.add && missions?.commit && missions?.push)
}

export function isSetupComplete(setupChecklist) {
  return Array.isArray(setupChecklist) && setupChecklist.length === SETUP_CHECKLIST_LENGTH && setupChecklist.every(Boolean)
}

export function isCapstoneComplete(capstoneChecklist) {
  return (
    Array.isArray(capstoneChecklist) &&
    capstoneChecklist.length === CAPSTONE_CHECKLIST_LENGTH &&
    capstoneChecklist.every(Boolean)
  )
}

export function buildSlides(phases) {
  const list = []
  phases.forEach((phase) => {
    phase.screens.forEach((screen, screenIndex) => {
      list.push({ kind: 'lesson', phase, screen, screenIndex })
    })
    list.push({ kind: 'quiz', phase })
  })
  return list
}

export function computeCompletionStats(phases, slides, visitedSet, quizAnswers, practice) {
  let totalQuestions = 0
  let totalAnswered = 0
  let totalCorrect = 0

  phases.forEach((phase) => {
    phase.quiz.forEach((q, idx) => {
      totalQuestions += 1
      const ans = quizAnswers[`${phase.id}-${idx}`]
      if (ans !== undefined) {
        totalAnswered += 1
        if (ans === q.answer) totalCorrect += 1
      }
    })
  })

  const phaseStatuses = phases.map((phase) => {
    const phaseSlideIndices = slides
      .map((s, idx) => (s.phase.id === phase.id ? idx : -1))
      .filter((i) => i !== -1)
    const allSlidesVisited = phaseSlideIndices.every((idx) => visitedSet.has(idx))
    const allQuizAnswered = phase.quiz.every((_, idx) => quizAnswers[`${phase.id}-${idx}`] !== undefined)

    let practiceComplete = true
    if (phase.id === 0) practiceComplete = isSetupComplete(practice.setupChecklist)
    if (phase.id === 2) practiceComplete = isTerminalComplete(practice.terminalMissions)
    if (phase.id === 6) practiceComplete = isCapstoneComplete(practice.capstoneChecklist)

    return {
      phaseId: phase.id,
      allSlidesVisited,
      allQuizAnswered,
      practiceComplete,
      isComplete: allSlidesVisited && allQuizAnswered && practiceComplete,
    }
  })

  return {
    slidesVisited: visitedSet.size,
    totalSlides: slides.length,
    totalQuestions,
    totalAnswered,
    totalCorrect,
    phaseStatuses,
  }
}

export function findFirstUnfinishedActivity(phases, slides, visitedSet, quizAnswers, practice) {
  for (let i = 0; i < slides.length; i += 1) {
    const slide = slides[i]
    if (slide.kind === 'lesson') {
      if (slide.screen.visual === 'p0-setup' && !isSetupComplete(practice.setupChecklist)) {
        return { slideIdx: i, label: 'Phase 0: Setup Checklist' }
      }
      if (slide.screen.visual === 'p2-terminal-lab' && !isTerminalComplete(practice.terminalMissions)) {
        return { slideIdx: i, label: 'Phase 2: Guided Practice Terminal' }
      }
      if (slide.screen.visual === 'p6-pr-capstone' && !isCapstoneComplete(practice.capstoneChecklist)) {
        return { slideIdx: i, label: 'Phase 6: Capstone Checklist' }
      }
    } else if (slide.kind === 'quiz') {
      const unanswered = slide.phase.quiz.some(
        (_, qIdx) => quizAnswers[`${slide.phase.id}-${qIdx}`] === undefined,
      )
      if (unanswered) {
        return { slideIdx: i, label: `Phase ${slide.phase.id}: Quick Check-In` }
      }
    }
  }

  for (let i = 0; i < slides.length; i += 1) {
    if (!visitedSet.has(i)) {
      const slide = slides[i]
      return {
        slideIdx: i,
        label:
          slide.kind === 'lesson'
            ? `${slide.screen.tag}: ${slide.screen.title}`
            : `Phase ${slide.phase.id}: Quick Check-In`,
      }
    }
  }

  return null
}
