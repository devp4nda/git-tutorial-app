import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  COMMAND_DRILL_ROUNDS,
  GIT_INVESTIGATIONS,
  checkCommandDrillAnswer,
} from '../src/data/gitChallenges.js'

describe('gitChallenges (Complete the Command & Git Investigations)', () => {
  it('defines 10 Complete-the-Command rounds with valid options, hints, and explanations', () => {
    assert.equal(COMMAND_DRILL_ROUNDS.length, 10)
    for (const round of COMMAND_DRILL_ROUNDS) {
      assert.ok(round.id && round.prompt && round.answer && round.hint && round.explanation)
      assert.ok(Array.isArray(round.options) && round.options.includes(round.answer))
      assert.equal(checkCommandDrillAnswer(round, round.answer), true)
      assert.equal(checkCommandDrillAnswer(round, `  ${round.answer}  `), true)
      assert.equal(checkCommandDrillAnswer(round, 'wrong-flag'), false)
    }
  })

  it('defines 4 story-driven Git Investigations each with exactly one correct recovery choice', () => {
    assert.equal(GIT_INVESTIGATIONS.length, 4)
    for (const item of GIT_INVESTIGATIONS) {
      assert.ok(item.id && item.title && item.scenario && item.terminalLog && item.clue && item.aftermathLog)
      const correctChoices = item.choices.filter((c) => c.isCorrect)
      assert.equal(correctChoices.length, 1, `Expected 1 correct choice in ${item.id}`)
    }
  })
})
