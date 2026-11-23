import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { PHASES } from '../src/data/curriculum.js'
import { GUIDED_DEMOS, getDemoForVisual } from '../src/data/guidedDemos.js'

const SUPPORTED_DIAGRAM_KINDS = new Set([
  'timeline',
  'git-vs-github',
  'student-case',
  'setup',
  'version-control',
  'readme-flow',
  'selective-staging',
  'init-clone',
  'three-snapshot',
  'unstage',
  'history-diff',
  'undo-safety',
  'branch-graph',
  'merge-flow',
  'conflict-demo',
  'push-demo',
  'sync-demo',
  'rejected-push',
  'stash-demo',
  'revert-reset',
  'rebase-merge',
  'pr-demo',
])

describe('guidedDemos curriculum coverage', () => {
  it('provides synchronized guided demonstration steps for every lesson screen', () => {
    const allScreens = PHASES.flatMap((p) => p.screens)
    assert.equal(allScreens.length, 22)

    for (const screen of allScreens) {
      const demo = getDemoForVisual(screen.visual)
      assert.ok(demo, `Missing guided demo for ${screen.visual}`)
      assert.ok(demo.steps.length >= 2, `Expected >=2 steps for ${screen.visual}`)
      for (const step of demo.steps) {
        assert.ok(step.label && step.why && step.cmd && step.output, `Incomplete step in ${screen.visual}`)
        assert.ok(
          SUPPORTED_DIAGRAM_KINDS.has(step.diagram?.kind),
          `Unsupported diagram kind "${step.diagram?.kind}" in ${screen.visual}`,
        )
      }
    }
  })

  it('tracks one README.md edit from laptop to GitHub across 4 synchronized stages', () => {
    const demo = GUIDED_DEMOS['p1-architecture']
    assert.equal(demo.steps.length, 4)
    assert.match(demo.steps[0].why, /README\.md/)
    assert.match(demo.steps[1].cmd, /git add README\.md/)
    assert.match(demo.steps[2].cmd, /git commit/)
    assert.match(demo.steps[2].why, /Remote stays at previous commit/i)
    assert.match(demo.steps[3].cmd, /git push/)
    assert.match(demo.steps[3].why, /catches up/i)
  })

  it('covers both fast-forward merge and diverged 3-way merge commit in branching demo', () => {
    const demo = GUIDED_DEMOS['p4-branch-graph']
    const hasFastForward = demo.steps.some(
      (s) => s.diagram.scenario === 'ff' && s.diagram.step === 4 && /fast-forward/i.test(s.why),
    )
    const hasDivergedMerge = demo.steps.some(
      (s) => s.diagram.scenario === 'merge-commit' && s.diagram.step === 3 && /Merge Commit M1/i.test(s.why),
    )
    assert.equal(hasFastForward, true)
    assert.equal(hasDivergedMerge, true)
  })

  it('uses clean, uniform step button labels without redundant prefixes or middle-dot separators across all 22 screens', () => {
    for (const [visual, demo] of Object.entries(GUIDED_DEMOS)) {
      for (const step of demo.steps) {
        assert.doesNotMatch(
          step.label,
          /^\d+\./,
          `Step label "${step.label}" in ${visual} should not start with a redundant number prefix`,
        )
        assert.doesNotMatch(
          step.label,
          /^(FF|Diverged)\s+\d+/,
          `Step label "${step.label}" in ${visual} should not start with a branch step prefix`,
        )
        assert.doesNotMatch(
          step.label,
          /·/,
          `Step label "${step.label}" in ${visual} should not contain raw middle-dot separators`,
        )
      }
    }
  })
})
