import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { PHASES } from '../src/data/curriculum.js'
import { getDemoForVisual } from '../src/data/guidedDemos.js'
import { buildSlides } from '../src/lib/progressStorage.js'
import {
  AFTERNOON_LABS,
  SHARED_PC_CLEANUP_STEPS,
  WORKSHOP_META,
  WORKSHOP_SCHEDULE,
  filterMapSlides,
} from '../src/data/workshopSchedule.js'

describe('workshopSchedule and Course Map session filters', () => {
  const slides = buildSlides(PHASES)

  it('defines UMTC 9:00 AM – 5:00 PM metadata, schedule blocks, afternoon labs, and shared PC cleanup steps', () => {
    assert.match(WORKSHOP_META.institution, /University of Mindanao Tagum College/i)
    assert.equal(WORKSHOP_META.hours, '9:00 AM – 5:00 PM')
    assert.ok(WORKSHOP_SCHEDULE.some((s) => s.session === 'morning'))
    assert.ok(WORKSHOP_SCHEDULE.some((s) => s.session === 'afternoon'))
    assert.equal(AFTERNOON_LABS.length, 4)
    assert.equal(SHARED_PC_CLEANUP_STEPS.length, 5)
  })

  it('references only valid screen IDs in schedule and afternoon lab shortcuts', () => {
    const validScreenIds = new Set(
      slides.filter((s) => s.kind === 'lesson').map((s) => s.screen.id),
    )

    for (const slot of WORKSHOP_SCHEDULE) {
      if (slot.screenId) {
        assert.ok(validScreenIds.has(slot.screenId), `Invalid schedule screenId: ${slot.screenId}`)
      }
    }

    for (const lab of AFTERNOON_LABS) {
      for (const link of lab.simulatorLinks) {
        assert.ok(validScreenIds.has(link.screenId), `Invalid lab screenId: ${link.screenId}`)
      }
    }
  })

  it('filters Course Map slides cleanly into All (29), Morning Discussion (22), and Afternoon Hands-On Labs (7)', () => {
    const all = filterMapSlides(slides, 'all', getDemoForVisual)
    const morning = filterMapSlides(slides, 'morning', getDemoForVisual)
    const afternoon = filterMapSlides(slides, 'afternoon', getDemoForVisual)

    assert.equal(all.length, 29)
    assert.equal(morning.length, 22)
    assert.equal(afternoon.length, 7)

    assert.ok(morning.every(({ slide }) => slide.kind === 'lesson'))
    assert.ok(
      afternoon.every(
        ({ slide }) => slide.kind === 'lesson' && Boolean(getDemoForVisual(slide.screen.visual)?.practiceLabel),
      ),
    )
  })
})
