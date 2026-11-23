import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  createInitialStagingState,
  editWorkingFile,
  getFileStatuses,
  getNextTerminalHint,
  runGitCommand,
} from '../src/lib/stagingSimulator.js'

describe('stagingSimulator', () => {
  it('commits staged Version A while keeping newer Version B unstaged in working copy', () => {
    let state = createInitialStagingState()

    // 1. Edit index.html to Version A and stage it
    state = editWorkingFile(state, 'index.html', 'Version A')
    let res = runGitCommand(state, 'git add index.html')
    assert.equal(res.succeeded, true)
    state = res.state

    // 2. Edit the same file again to Version B (unstaged)
    state = editWorkingFile(state, 'index.html', 'Version B')

    // 3. Before committing: Version A is staged and Version B is a newer unstaged edit
    const beforeStatuses = getFileStatuses(state)
    const indexBefore = beforeStatuses.find((f) => f.name === 'index.html')
    assert.equal(indexBefore.staged, 'Version A')
    assert.equal(indexBefore.working, 'Version B')
    assert.equal(indexBefore.head, null)
    assert.equal(indexBefore.hasStagedChange, true)
    assert.equal(indexBefore.hasUnstagedEdit, true)

    // Verify git status reports both staged Version A and modified Version B
    const statusRes = runGitCommand(state, 'git status')
    assert.match(statusRes.message, /Changes to be committed:[\s\S]*index\.html \(Version A\)/)
    assert.match(statusRes.message, /Changes not staged for commit:[\s\S]*index\.html \(Version B\)/)

    // 4. Commit: commit contains A, and B remains in working copy as unstaged change
    res = runGitCommand(state, 'git commit -m "Commit Version A"')
    assert.equal(res.succeeded, true)
    state = res.state

    assert.equal(state.commits[0].snapshot['index.html'], 'Version A')
    assert.equal(state.head['index.html'], 'Version A')
    assert.equal(state.staged['index.html'], 'Version A')
    assert.equal(state.working['index.html'], 'Version B')

    const afterStatuses = getFileStatuses(state)
    const indexAfter = afterStatuses.find((f) => f.name === 'index.html')
    assert.equal(indexAfter.hasStagedChange, false)
    assert.equal(indexAfter.hasUnstagedEdit, true)
  })

  it('unstages one file while preserving its working edits and leaving other staged files intact', () => {
    let state = createInitialStagingState()
    state = editWorkingFile(state, 'index.html', 'Version A')
    state = runGitCommand(state, 'git add .').state

    // Both index.html and style.css are now staged
    assert.equal(state.staged['index.html'], 'Version A')
    assert.equal(state.staged['style.css'], 'Theme v2 (edited)')

    // Unstage only index.html
    const res = runGitCommand(state, 'git reset index.html')
    assert.equal(res.succeeded, true)
    state = res.state

    assert.equal(state.staged['index.html'], null)
    assert.equal(state.working['index.html'], 'Version A')
    assert.equal(state.staged['style.css'], 'Theme v2 (edited)')
  })

  it('rejects unsupported reset forms like git reset --hard HEAD without mutating state', () => {
    let state = createInitialStagingState()
    state = editWorkingFile(state, 'index.html', 'Version A')
    state = runGitCommand(state, 'git add index.html').state

    const beforeSnapshot = structuredClone({
      working: state.working,
      staged: state.staged,
      head: state.head,
      commits: state.commits,
      pushedCount: state.pushedCount,
      missions: state.missions,
    })

    for (const unsupported of [
      'git reset --hard HEAD',
      'git reset --hard',
      'git reset --soft HEAD~',
      'git reset HEAD~1',
    ]) {
      const res = runGitCommand(state, unsupported)
      assert.equal(res.succeeded, false, `Expected ${unsupported} to be rejected`)
      assert.equal(res.message, 'This command isn’t supported in this lab')
      assert.deepEqual(
        {
          working: res.state.working,
          staged: res.state.staged,
          head: res.state.head,
          commits: res.state.commits,
          pushedCount: res.state.pushedCount,
          missions: res.state.missions,
        },
        beforeSnapshot,
      )
      // Never describe hard reset as harmless unstaging
      const latestLog = res.state.history.at(-1).text
      assert.doesNotMatch(latestLog, /Unstaged changes back/i)
    }
  })

  it('reports up-to-date on duplicate git push', () => {
    let state = createInitialStagingState()
    state = runGitCommand(state, 'git add .').state
    state = runGitCommand(state, 'git commit -m "Update"').state
    const firstPush = runGitCommand(state, 'git push')
    assert.equal(firstPush.succeeded, true)
    assert.match(firstPush.message, /Pushed 1 new commit/)

    const secondPush = runGitCommand(firstPush.state, 'git push')
    assert.equal(secondPush.succeeded, true)
    assert.match(secondPush.message, /Everything up-to-date/)
  })

  it('provides progressive hints across all 4 missions and the Version A/B bonus scenario', () => {
    let state = createInitialStagingState()
    assert.equal(getNextTerminalHint(state).missionKey, 'status')
    assert.equal(getNextTerminalHint(state).command, 'git status')

    state = runGitCommand(state, 'git status').state
    assert.equal(getNextTerminalHint(state).missionKey, 'add')

    state = runGitCommand(state, 'git add index.html').state
    assert.equal(getNextTerminalHint(state).missionKey, 'commit')

    state = runGitCommand(state, 'git commit -m "First"').state
    assert.equal(getNextTerminalHint(state).missionKey, 'push')

    state = runGitCommand(state, 'git push').state
    assert.equal(getNextTerminalHint(state).missionKey, 'bonus')

    // Stage Version A then edit to Version B -> triggers bonus-commit hint
    state = editWorkingFile(state, 'index.html', 'Version A')
    state = runGitCommand(state, 'git add index.html').state
    state = editWorkingFile(state, 'index.html', 'Version B')
    assert.equal(getNextTerminalHint(state).missionKey, 'bonus-commit')
  })
})
