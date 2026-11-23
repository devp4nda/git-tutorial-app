import { motion } from 'framer-motion'
import { Archive, GitBranch, GitMerge, ShieldCheck } from 'lucide-react'
import {
  AnimatedCommandBridge,
  CodeEditorWindow,
  GitHubPRMockup,
  GitHubRepoMockup,
  StatusPill,
} from './DiagramPrimitives'

function GraphNode({ x, y, label, color = 'var(--accent)', dashed = false, ghost = false, delay = 0 }) {
  return (
    <motion.g
      initial={{ scale: 0.72, opacity: 0 }}
      animate={{ scale: 1, opacity: ghost ? 0.42 : 1 }}
      transition={{ duration: 0.25, delay }}
    >
      <circle
        cx={x}
        cy={y}
        r="15"
        fill="var(--surface)"
        stroke={color}
        strokeWidth="3"
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      <text x={x} y={y + 4} textAnchor="middle" fill="var(--ink)" fontSize="10" fontWeight="700" fontFamily="monospace">
        {label}
      </text>
    </motion.g>
  )
}

function PointerTag({ x, y, text, color = 'var(--accent)', bg = 'var(--accent-soft)' }) {
  const width = Math.max(54, text.length * 6.4 + 14)
  return (
    <motion.g initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }}>
      <rect x={x - width / 2} y={y} width={width} height="20" rx="6" fill={bg} stroke={color} strokeWidth="1.5" />
      <text x={x} y={y + 13} textAnchor="middle" fill={color} fontSize="10" fontWeight="700" fontFamily="monospace">
        {text}
      </text>
    </motion.g>
  )
}

export function BranchGraphDiagram({ scenario = 'ff', step = 0 }) {
  const isFF = scenario === 'ff'

  return (
    <div className="space-y-3">
      <div className="rounded-xl border p-3.5" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--ink)' }}>
            <GitBranch className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <span>{isFF ? 'Scenario A · Linear Feature -> Fast-Forward' : 'Scenario B · Diverged Branches -> Merge Commit'}</span>
          </span>
          <StatusPill
            label={
              isFF
                ? step >= 4
                  ? 'Fast-forward: main moved to C3 ✓'
                  : `Step ${step + 1} of 5`
                : step >= 3
                  ? '3-way merge commit M1 created ✓'
                  : 'Diverged history'
            }
            tone={isFF ? (step >= 4 ? 'success' : 'accent') : step >= 3 ? 'branch' : 'warning'}
          />
        </div>

        {isFF ? (
          <svg viewBox="0 0 540 135" className="w-full h-auto" role="img" aria-label="Branch fast-forward commit graph">
            <motion.line
              x1="70"
              y1="62"
              x2="195"
              y2="62"
              stroke="var(--accent)"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
            />
            {step >= 2 && (
              <motion.line
                x1="195"
                y1="62"
                x2="345"
                y2="62"
                stroke={step >= 4 ? 'var(--accent)' : 'var(--branch)'}
                strokeWidth="3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35 }}
              />
            )}
            <GraphNode x={70} y={62} label="C1" color="var(--accent)" />
            <GraphNode x={195} y={62} label="C2" color="var(--accent)" />
            {step >= 2 && <GraphNode x={345} y={62} label="C3" color={step >= 4 ? 'var(--accent)' : 'var(--branch)'} delay={0.08} />}

            {step === 0 && <PointerTag x={195} y={20} text="HEAD -> main" />}
            {step === 1 && (
              <>
                <PointerTag x={195} y={16} text="main" />
                <PointerTag x={195} y={92} text="HEAD -> feature-nav" color="var(--branch)" bg="var(--branch-soft)" />
              </>
            )}
            {step === 2 && (
              <>
                <PointerTag x={195} y={20} text="main" />
                <PointerTag x={345} y={92} text="HEAD -> feature-nav" color="var(--branch)" bg="var(--branch-soft)" />
              </>
            )}
            {step === 3 && (
              <>
                <PointerTag x={195} y={20} text="HEAD -> main" />
                <PointerTag x={345} y={92} text="feature-nav" color="var(--branch)" bg="var(--branch-soft)" />
              </>
            )}
            {step >= 4 && (
              <>
                <PointerTag x={345} y={18} text="HEAD -> main" color="var(--success)" bg="var(--success-soft)" />
                <PointerTag x={345} y={92} text="feature-nav" color="var(--branch)" bg="var(--branch-soft)" />
              </>
            )}
          </svg>
        ) : (
          <svg viewBox="0 0 540 165" className="w-full h-auto" role="img" aria-label="Three-way merge commit graph">
            <motion.path
              d={step === 1 ? 'M 65 58 L 175 58' : 'M 65 58 L 175 58 L 315 58'}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
            />
            <motion.path
              d="M 175 58 C 215 58 220 116 260 116 L 315 116"
              fill="none"
              stroke="var(--branch)"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4 }}
            />
            {step >= 3 && (
              <>
                <motion.path
                  d="M 315 58 L 445 58"
                  fill="none"
                  stroke="var(--success)"
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                />
                <motion.path
                  d="M 315 116 C 365 116 390 58 445 58"
                  fill="none"
                  stroke="var(--branch)"
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                />
              </>
            )}

            <GraphNode x={65} y={58} label="C1" />
            <GraphNode x={175} y={58} label="C2" />
            {step >= 2 && <GraphNode x={315} y={58} label="C4" delay={0.08} />}
            <GraphNode x={315} y={116} label="C3" color="var(--branch)" />
            {step >= 3 && (
              <GraphNode
                x={445}
                y={58}
                label="M1"
                color="var(--success)"
                delay={0.12}
              />
            )}

            {step === 1 && (
              <>
                <PointerTag x={175} y={16} text="main" />
                <PointerTag x={315} y={140} text="HEAD -> feature-nav" color="var(--branch)" bg="var(--branch-soft)" />
              </>
            )}
            {step === 2 && (
              <>
                <PointerTag x={315} y={16} text="HEAD -> main" />
                <PointerTag x={315} y={140} text="feature-nav" color="var(--branch)" bg="var(--branch-soft)" />
              </>
            )}
            {step >= 3 && (
              <>
                <PointerTag x={315} y={16} text="C4 (parent 1)" />
                <PointerTag x={315} y={140} text="feature-nav" color="var(--branch)" bg="var(--branch-soft)" />
                <PointerTag x={445} y={16} text="HEAD -> main (M1)" color="var(--success)" bg="var(--success-soft)" />
              </>
            )}
          </svg>
        )}
      </div>
    </div>
  )
}

export function MergeFlowDiagram({ kindMode = 'ff' }) {
  const isFF = kindMode === 'ff'
  return (
    <div className="rounded-xl border p-3.5 space-y-2.5" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--ink)' }}>
          <GitMerge className="w-3.5 h-3.5" style={{ color: isFF ? 'var(--accent)' : 'var(--branch)' }} aria-hidden="true" />
          <span>{isFF ? 'Fast-Forward Merge (Linear)' : '3-Way Merge Commit (Joined History)'}</span>
        </span>
        <StatusPill label={isFF ? '0 merge commits' : '2-parent merge commit M1'} tone={isFF ? 'success' : 'branch'} />
      </div>

      {isFF ? (
        <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="Fast-forward merge pointer shift">
          <motion.path d="M 75 62 L 215 62 L 365 62" fill="none" stroke="var(--accent)" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
          <motion.path
            d="M 215 38 Q 290 8 365 38"
            fill="none"
            stroke="var(--success)"
            strokeWidth="2"
            strokeDasharray="4 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
          />
          <GraphNode x={75} y={62} label="C1" />
          <GraphNode x={215} y={62} label="C2" />
          <GraphNode x={365} y={62} label="C3" color="var(--success)" />
          <PointerTag x={365} y={88} text="HEAD -> main, feature-nav" color="var(--success)" bg="var(--success-soft)" />
        </svg>
      ) : (
        <BranchGraphDiagram scenario="merge-commit" step={3} />
      )}
    </div>
  )
}

export function ConflictDemoDiagram({ stage = 0 }) {
  if (stage === 0) {
    return (
      <CodeEditorWindow
        filename="welcome.txt · CONFLICT (content)"
        statusBadge="Action needed"
        statusTone="danger"
        highlight
        lines={[
          { num: 1, kind: 'context', text: 'Welcome to our classroom project!' },
          { num: 2, kind: 'conflict-head', text: '<<<<<<< HEAD (main)' },
          { num: 3, kind: 'context', text: 'Hello everyone! Ready to learn Git?' },
          { num: 4, kind: 'conflict-sep', text: '=======' },
          { num: 5, kind: 'conflict-incoming', text: 'Hey Team! Ready to master GitHub?' },
          { num: 6, kind: 'conflict-incoming', text: '>>>>>>> feature-greeting' },
          { num: 7, kind: 'context', text: 'Happy coding.' },
        ]}
        footerNote="Both branches changed Line 2 of welcome.txt — choose the final line and delete markers."
      />
    )
  }

  if (stage === 1) {
    return (
      <CodeEditorWindow
        filename="welcome.txt · Conflict Markers Removed"
        statusBadge="Ready to stage"
        statusTone="warning"
        highlight
        lines={[
          { num: 1, kind: 'context', text: 'Welcome to our classroom project!' },
          { num: 2, kind: 'add', text: 'Hey Team! Ready to master GitHub?' },
          { num: 3, kind: 'context', text: 'Happy coding.' },
        ]}
        footerNote="Markers removed — next run: git add welcome.txt && git commit"
      />
    )
  }

  return (
    <CodeEditorWindow
      filename="welcome.txt · Merged Cleanly"
      statusBadge="Merge commit m9a31c2 ✓"
      statusTone="success"
      highlight
      lines={[
        { num: 1, kind: 'context', text: 'Welcome to our classroom project!' },
        { num: 2, kind: 'add', text: 'Hey Team! Ready to master GitHub?' },
        { num: 3, kind: 'context', text: 'Happy coding.' },
      ]}
      footerNote="git add welcome.txt + git commit sealed the resolution in merge commit m9a31c2!"
    />
  )
}

export function PushDemoDiagram({ pushed = false }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-center">
      <div className="rounded-xl border p-3.5 space-y-2" style={{ backgroundColor: 'var(--surface)', borderColor: pushed ? 'var(--border)' : 'var(--accent)' }}>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold" style={{ color: 'var(--ink)' }}>
            Laptop (.git Local)
          </span>
          <StatusPill label={pushed ? 'Synced at C3' : 'C3 ahead of GitHub'} tone={pushed ? 'success' : 'warning'} />
        </div>
        <svg viewBox="0 0 280 95" className="w-full h-auto" role="img" aria-label="Local commit history before and after push">
          <motion.line x1="35" y1="48" x2="215" y2="48" stroke="var(--accent)" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
          <GraphNode x={35} y={48} label="C1" />
          <GraphNode x={125} y={48} label="C2" />
          <GraphNode x={215} y={48} label="C3" color="var(--success)" />
          <PointerTag x={215} y={6} text="HEAD -> main" />
          <PointerTag x={pushed ? 215 : 125} y={70} text="origin/main" color="var(--branch)" bg="var(--branch-soft)" />
        </svg>
      </div>

      <AnimatedCommandBridge
        command="git push origin main"
        direction="right"
        label={pushed ? 'Uploaded C3 ✓' : 'Upload C2..C3'}
        tone={pushed ? 'success' : 'accent'}
        active={pushed}
      />

      <GitHubRepoMockup
        owner="student"
        repo="project"
        visibility="Public"
        stars={6}
        commitMessage={pushed ? 'C3: Latest local commit pushed' : 'C2: Previous shared commit'}
        commitSha={pushed ? 'C3' : 'C2'}
        syncBadge={pushed ? 'Up to date (C3)' : 'Behind (at C2)'}
        syncTone={pushed ? 'success' : 'warning'}
        highlight={pushed}
        files={[
          { name: 'index.html', note: pushed ? 'Updated to C3' : 'Still at C2', updated: pushed },
        ]}
      />
    </div>
  )
}

export function SyncDemoDiagram({ stage = 0 }) {
  const fetched = stage >= 1
  const pulled = stage >= 2

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--branch)' }}>
          <div className="text-[10px] font-mono font-semibold uppercase" style={{ color: 'var(--branch)' }}>
            GitHub Remote main
          </div>
          <div className="text-xs font-bold mt-1 font-mono" style={{ color: 'var(--ink)' }}>
            C1 → C2 → C3
          </div>
          <div className="text-[11px] mt-1" style={{ color: 'var(--ink-muted)' }}>
            Teammate pushed new commit C3 to GitHub.
          </div>
        </div>

        <motion.div
          animate={{
            borderColor: stage === 1 ? 'var(--accent)' : 'var(--border)',
            backgroundColor: fetched ? 'var(--accent-soft)' : 'var(--surface)',
          }}
          className="rounded-xl border p-3"
        >
          <div className="text-[10px] font-mono font-semibold uppercase" style={{ color: 'var(--accent)' }}>
            Your PC origin/main
          </div>
          <div className="text-xs font-bold mt-1 font-mono" style={{ color: 'var(--ink)' }}>
            {fetched ? 'C1 → C2 → C3 ✓' : 'C1 → C2'}
          </div>
          <div className="text-[11px] mt-1" style={{ color: 'var(--ink-muted)' }}>
            {fetched ? 'git fetch updated origin/main to C3!' : 'Bookmark does not know about C3 yet.'}
          </div>
        </motion.div>

        <motion.div
          animate={{
            borderColor: pulled ? 'var(--success)' : 'var(--border)',
            backgroundColor: pulled ? 'var(--success-soft)' : 'var(--surface)',
          }}
          className="rounded-xl border p-3"
        >
          <div className="text-[10px] font-mono font-semibold uppercase" style={{ color: pulled ? 'var(--success)' : 'var(--ink-muted)' }}>
            Your PC Local main
          </div>
          <div className="text-xs font-bold mt-1 font-mono" style={{ color: 'var(--ink)' }}>
            {pulled ? 'C1 → C2 → C3 ✓' : 'C1 → C2'}
          </div>
          <div className="text-[11px] mt-1" style={{ color: 'var(--ink-muted)' }}>
            {pulled ? 'git pull merged C3 into local files!' : stage === 1 ? 'Local files untouched until git pull' : 'Still working on C2.'}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export function RejectedPushDiagram({ step = 0 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-center">
      <div className="rounded-xl border p-3.5 space-y-2" style={{ backgroundColor: 'var(--surface)', borderColor: step === 1 ? 'var(--accent)' : 'var(--border)' }}>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold" style={{ color: 'var(--ink)' }}>
            Your Local Repo
          </span>
          <StatusPill
            label={step === 0 ? 'Diverged (C4)' : step === 1 ? 'Pulled C3 -> M1' : 'Synced (M1)'}
            tone={step === 0 ? 'warning' : 'success'}
          />
        </div>
        <CodeEditorWindow
          filename="local-commits"
          lines={
            step === 0
              ? [
                  { num: 1, kind: 'context', text: 'C2: Shared base commit' },
                  { num: 2, kind: 'add', text: 'C4: Your local commit (missing C3)' },
                ]
              : [
                  { num: 1, kind: 'context', text: 'C2 -> C3 (teammate) + C4 (yours)' },
                  { num: 2, kind: 'add', text: 'M1: Combined cleanly via git pull' },
                ]
          }
        />
      </div>

      <AnimatedCommandBridge
        command={step === 0 ? 'git push (blocked)' : step === 1 ? 'git pull origin main' : 'git push origin main'}
        direction={step === 0 ? 'rejected' : step === 1 ? 'bidirectional' : 'right'}
        label={step === 0 ? 'Fetch remote C3 first' : step === 1 ? 'Merged C3 + C4 -> M1' : 'C3..M1 pushed ✓'}
        tone={step === 0 ? 'danger' : step >= 1 ? 'success' : 'accent'}
        active
      />

      <GitHubRepoMockup
        owner="student"
        repo="project"
        visibility="Public"
        stars={15}
        commitMessage={step < 2 ? 'C3: Teammate commit pushed earlier' : 'M1: Teammate C3 + your C4 merged'}
        commitSha={step < 2 ? 'C3' : 'M1'}
        syncBadge={step < 2 ? 'Remote at C3' : 'Synced at M1 ✓'}
        syncTone={step < 2 ? 'warning' : 'success'}
        highlight={step === 2}
      />
    </div>
  )
}

export function StashDemoDiagram({ stage = 0 }) {
  const hasStash = stage === 1 || stage === 2

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <CodeEditorWindow
        filename={stage === 2 ? 'main (Switched branch cleanly)' : 'navbar.css (branch: feature-ui)'}
        statusBadge={stage === 0 ? 'Unfinished draft' : stage === 1 ? 'Clean working tree' : stage === 2 ? 'Switched branches' : 'Draft popped back ✓'}
        statusTone={stage === 0 ? 'warning' : stage === 1 ? 'success' : stage === 2 ? 'accent' : 'success'}
        highlight
        lines={
          stage === 0 || stage === 3
            ? [
                { num: 1, kind: 'add', text: '/* WIP on feature-ui: navbar.css */' },
                { num: 2, kind: 'add', text: '.nav-shell { display: flex; gap: 12px; }' },
              ]
            : stage === 1
              ? [{ num: 1, kind: 'comment', text: '/* Working Directory spotless — draft is in stash@{0} */' }]
              : [
                  { num: 1, kind: 'add', text: "Switched to branch 'main' -> fixed urgent bug" },
                  { num: 2, kind: 'comment', text: "Switched back to 'feature-ui' ready for git stash pop" },
                ]
        }
      />

      <motion.div
        animate={{
          borderColor: hasStash ? 'var(--branch)' : 'var(--border)',
          backgroundColor: hasStash ? 'var(--branch-soft)' : 'var(--surface)',
        }}
        className="rounded-xl border p-3.5 flex flex-col justify-between gap-2"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--ink)' }}>
            <Archive className="w-3.5 h-3.5" style={{ color: 'var(--branch)' }} aria-hidden="true" />
            <span>Git Stash Stack</span>
          </span>
          <StatusPill label={hasStash ? '1 item shelved' : 'Empty'} tone={hasStash ? 'branch' : 'neutral'} />
        </div>

        {hasStash ? (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border p-2.5 font-mono text-xs space-y-1"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--branch)' }}
          >
            <div className="font-bold" style={{ color: 'var(--branch)' }}>
              stash@{'{'}0{'}'}: WIP on feature-ui
            </div>
            <div style={{ color: 'var(--ink-muted)' }}>Saved: navbar.css (uncommitted draft)</div>
          </motion.div>
        ) : (
          <div className="rounded-lg border border-dashed p-3 text-xs font-mono" style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}>
            {stage === 3 ? 'Dropped refs/stash@{0} — navbar.css restored ✓' : 'No temporary edits shelved yet'}
          </div>
        )}
      </motion.div>
    </div>
  )
}

export function RevertResetDiagram({ mode = 'revert' }) {
  const isRevert = mode === 'revert'

  return (
    <div className="rounded-xl border p-3.5 space-y-2.5" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--ink)' }}>
          <ShieldCheck className="w-3.5 h-3.5" style={{ color: isRevert ? 'var(--success)' : 'var(--danger)' }} aria-hidden="true" />
          <span>{isRevert ? 'git revert C2 (Safe Shared Undo -> New Commit C3)' : 'git reset HEAD~ (Erases C2 Locally)'}</span>
        </span>
        <StatusPill
          label={isRevert ? 'Preserves C2 + adds inverse C3' : 'Removes C2 from branch history'}
          tone={isRevert ? 'success' : 'danger'}
        />
      </div>

      <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="Revert vs Reset commit graph">
        {isRevert ? (
          <>
            <motion.line x1="85" y1="64" x2="415" y2="64" stroke="var(--accent)" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
            <GraphNode x={85} y={64} label="C1" />
            <GraphNode x={250} y={64} label="C2" color="var(--warning)" />
            <GraphNode x={415} y={64} label="C3" color="var(--success)" delay={0.14} />
            <PointerTag x={415} y={14} text='C3 Revert "C2" · HEAD -> main' color="var(--success)" bg="var(--success-soft)" />
          </>
        ) : (
          <>
            <line x1="85" y1="64" x2="250" y2="64" stroke="var(--border-strong)" strokeWidth="3" strokeDasharray="5 4" />
            <GraphNode x={85} y={64} label="C1" color="var(--danger)" />
            <GraphNode x={250} y={64} label="C2" color="var(--ink-faint)" dashed ghost />
            <PointerTag x={85} y={14} text="HEAD -> main (reset to C1)" color="var(--danger)" bg="var(--danger-soft)" />
          </>
        )}
      </svg>
    </div>
  )
}

export function RebaseMergeDiagram({ mode = 'merge' }) {
  const isRebase = mode === 'rebase'

  return (
    <div className="rounded-xl border p-3.5 space-y-2.5" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="text-xs font-bold" style={{ color: 'var(--ink)' }}>
          {isRebase ? 'git rebase main (Replay Commits Linearly)' : 'git merge feature (Preserve Branch Fork + M1)'}
        </span>
        <StatusPill
          label={isRebase ? "Linear C1 -> C2 -> F1' -> F2'" : 'Preserves branch fork + M1'}
          tone={isRebase ? 'warning' : 'branch'}
        />
      </div>

      {isRebase ? (
        <svg viewBox="0 0 560 148" className="w-full h-auto" role="img" aria-label="Git rebase replaying commits onto main">
          <path d="M 100 48 C 145 48 155 108 200 108 L 295 108" fill="none" stroke="var(--border-strong)" strokeWidth="2.5" strokeDasharray="5 4" />
          <GraphNode x={200} y={108} label="F1" color="var(--ink-faint)" dashed ghost />
          <GraphNode x={295} y={108} label="F2" color="var(--ink-faint)" dashed ghost />

          <motion.path d="M 100 48 L 245 48 L 485 48" fill="none" stroke="var(--accent)" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
          <GraphNode x={100} y={48} label="C1" />
          <GraphNode x={245} y={48} label="C2" />
          <GraphNode x={370} y={48} label="F1'" color="var(--branch)" delay={0.14} />
          <GraphNode x={485} y={48} label="F2'" color="var(--branch)" delay={0.22} />

          <PointerTag x={245} y={10} text="main" />
          <PointerTag x={485} y={84} text="HEAD -> feature" color="var(--branch)" bg="var(--branch-soft)" />
        </svg>
      ) : (
        <svg viewBox="0 0 560 148" className="w-full h-auto" role="img" aria-label="Git merge joining branches with M1">
          <motion.path d="M 90 48 L 235 48 L 445 48" fill="none" stroke="var(--accent)" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
          <motion.path
            d="M 90 48 C 135 48 145 108 195 108 L 315 108 C 365 108 395 48 445 48"
            fill="none"
            stroke="var(--branch)"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45 }}
          />
          <GraphNode x={90} y={48} label="C1" />
          <GraphNode x={235} y={48} label="C2" />
          <GraphNode x={195} y={108} label="F1" color="var(--branch)" />
          <GraphNode x={315} y={108} label="F2" color="var(--branch)" />
          <GraphNode x={445} y={48} label="M1" color="var(--success)" delay={0.15} />
          <PointerTag x={445} y={10} text="HEAD -> main (M1)" color="var(--success)" bg="var(--success-soft)" />
        </svg>
      )}
    </div>
  )
}

export function PrDemoDiagram({ step = 0 }) {
  if (step === 0) {
    return (
      <div className="space-y-3">
        <div className="rounded-xl border p-3.5" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--accent)' }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold" style={{ color: 'var(--ink)' }}>
              Step 1 · Create Branch & Commit Locally
            </span>
            <StatusPill label="HEAD -> add-about-page" tone="branch" />
          </div>
          <svg viewBox="0 0 540 115" className="w-full h-auto" role="img" aria-label="Local feature branch forked off main">
            <line x1="65" y1="42" x2="195" y2="42" stroke="var(--accent)" strokeWidth="3" />
            <motion.path d="M 195 42 C 235 42 245 86 290 86 L 360 86" fill="none" stroke="var(--branch)" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
            <GraphNode x={65} y={42} label="C1" />
            <GraphNode x={195} y={42} label="C2" />
            <GraphNode x={360} y={86} label="9c4" color="var(--branch)" />
            <PointerTag x={195} y={4} text="main (a10f2c1)" />
            <PointerTag x={360} y={10} text="HEAD -> add-about-page" color="var(--branch)" bg="var(--branch-soft)" />
          </svg>
        </div>
      </div>
    )
  }

  if (step === 1) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-center">
        <CodeEditorWindow
          filename="about.html"
          statusBadge="Committed 9c41f2a"
          statusTone="branch"
          lines={[
            { num: 1, kind: 'add', text: '<main>' },
            { num: 2, kind: 'add', text: '  <h1>About Our Team</h1>' },
          ]}
        />
        <AnimatedCommandBridge command="git push origin add-about-page" direction="right" label="Publishes branch to GitHub" tone="branch" active />
        <GitHubRepoMockup
          owner="student"
          repo="project"
          branch="add-about-page"
          commitMessage="Add about page (9c41f2a)"
          commitSha="9c41f2a"
          syncBadge="Compare & pull request"
          syncTone="success"
          highlight
        />
      </div>
    )
  }

  if (step === 2) {
    return (
      <GitHubPRMockup
        number={12}
        title="Add about page"
        status="open"
        sourceBranch="add-about-page"
        targetBranch="main"
        checksText="Approved by 1 reviewer · All checks passing ✓"
        diffStats="+32 -0"
        reviewAuthor="@teammate"
        reviewComment="about.html structure and links look clean. Approved!"
      />
    )
  }

  return (
    <GitHubPRMockup
      number={12}
      title="Add about page"
      status="merged"
      sourceBranch="add-about-page"
      targetBranch="main"
      checksText="Merged 9c41f2a into main · Local pulled a10f2c1..9c41f2a"
      diffStats="+32 -0"
      reviewAuthor="@github"
      reviewComment="Merged on GitHub and pulled down to local main (about.html | 32 +++)."
    />
  )
}
