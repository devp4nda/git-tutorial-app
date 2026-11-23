import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { PHASES } from '../src/data/curriculum.js'
import {
  STORAGE_KEY,
  buildSlides,
  computeCompletionStats,
  createDefaultPractice,
  findFirstUnfinishedActivity,
  loadProgress,
  resolveEffectiveTheme,
  restartPracticeActivity,
  saveProgress,
} from '../src/lib/progressStorage.js'

function createMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial))
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
  }
}

describe('progressStorage and completion metrics', () => {
  const slides = buildSlides(PHASES)

  it('preserves previously saved slide visits and quiz answers while adding practice progress', () => {
    const legacyPayload = JSON.stringify({
      darkMode: true,
      slideIdx: 5,
      visited: [0, 1, 2, 5],
      quizAnswers: { '0-0': 1, '0-1': 1 },
    })
    const storage = createMemoryStorage({ [STORAGE_KEY]: legacyPayload })

    const loaded = loadProgress(storage, slides.length)
    assert.equal(loaded.darkMode, true)
    assert.equal(loaded.slideIdx, 5)
    assert.deepEqual(loaded.visited, [0, 1, 2, 5])
    assert.deepEqual(loaded.quizAnswers, { '0-0': 1, '0-1': 1 })
    assert.deepEqual(loaded.practice.setupChecklist, [false, false, false, false, false])

    // Check an item, save, reload
    loaded.practice.setupChecklist[0] = true
    loaded.practice.terminalMissions.status = true
    loaded.practice.capstoneChecklist[2] = true
    saveProgress(storage, loaded)

    const reloaded = loadProgress(storage, slides.length)
    assert.equal(reloaded.practice.setupChecklist[0], true)
    assert.equal(reloaded.practice.terminalMissions.status, true)
    assert.equal(reloaded.practice.capstoneChecklist[2], true)
    assert.deepEqual(reloaded.visited, [0, 1, 2, 5])
    assert.deepEqual(reloaded.quizAnswers, { '0-0': 1, '0-1': 1 })
  })

  it('restarting one practice activity leaves all other progress intact', () => {
    const practice = createDefaultPractice()
    practice.setupChecklist[0] = true
    practice.setupChecklist[1] = true
    practice.terminalMissions = { status: true, add: true, commit: false, push: false }
    practice.capstoneChecklist[0] = true

    const afterRestartSetup = restartPracticeActivity(practice, 'setupChecklist')
    assert.deepEqual(afterRestartSetup.setupChecklist, [false, false, false, false, false])
    assert.deepEqual(afterRestartSetup.terminalMissions, {
      status: true,
      add: true,
      commit: false,
      push: false,
    })
    assert.equal(afterRestartSetup.capstoneChecklist[0], true)
  })

  it('reports zero quiz answers and points to first unfinished activity on fresh jump to final slide', () => {
    const visited = new Set([0, slides.length - 1])
    const quizAnswers = {}
    const practice = createDefaultPractice()

    const stats = computeCompletionStats(PHASES, slides, visited, quizAnswers, practice)
    assert.equal(stats.slidesVisited, 2)
    assert.equal(stats.totalSlides, slides.length)
    assert.equal(stats.totalAnswered, 0)
    assert.equal(stats.totalCorrect, 0)
    assert.equal(stats.totalQuestions, 14)
    assert.equal(
      stats.phaseStatuses.every((p) => p.isComplete === false),
      true,
    )

    const first = findFirstUnfinishedActivity(PHASES, slides, visited, quizAnswers, practice)
    assert.ok(first)
    assert.equal(first.label, 'Phase 0: Setup Checklist')
    assert.equal(slides[first.slideIdx].screen.visual, 'p0-setup')

    // After finishing Setup Checklist, next unfinished should be Phase 0 Quick Check-In
    practice.setupChecklist = [true, true, true, true, true]
    const second = findFirstUnfinishedActivity(PHASES, slides, visited, quizAnswers, practice)
    assert.equal(second.label, 'Phase 0: Quick Check-In')
    assert.equal(slides[second.slideIdx].kind, 'quiz')
    assert.equal(slides[second.slideIdx].phase.id, 0)
  })

  it('separates quiz questions answered from quiz answers correct', () => {
    const visited = new Set([0])
    const practice = createDefaultPractice()
    // Answer 2 questions: 1 right (Phase 0 Q1 = 1), 1 wrong (Phase 0 Q2 = 0)
    const quizAnswers = { '0-0': 1, '0-1': 0 }

    const stats = computeCompletionStats(PHASES, slides, visited, quizAnswers, practice)
    assert.equal(stats.totalAnswered, 2)
    assert.equal(stats.totalCorrect, 1)
  })

  it('matches device theme on first use, supports manual override, and resumes saved demoStep', () => {
    const storage = createMemoryStorage()
    const fresh = loadProgress(storage, slides.length)
    assert.equal(fresh.themePreference, 'system')
    assert.equal(resolveEffectiveTheme(fresh.themePreference, true), 'dark')
    assert.equal(resolveEffectiveTheme(fresh.themePreference, false), 'light')

    // Manual override + demoStep persistence
    saveProgress(storage, {
      ...fresh,
      themePreference: 'dark',
      darkMode: true,
      slideIdx: 6,
      demoStep: 2,
      visited: [0, 6],
    })
    const resumed = loadProgress(storage, slides.length)
    assert.equal(resumed.themePreference, 'dark')
    assert.equal(resolveEffectiveTheme(resumed.themePreference, false), 'dark')
    assert.equal(resumed.slideIdx, 6)
    assert.equal(resumed.demoStep, 2)
  })
})
