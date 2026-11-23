import { motion } from 'framer-motion'
import { Cloud, Laptop, ShieldCheck, Sparkles, Terminal } from 'lucide-react'
import {
  AnimatedCommandBridge,
  CodeEditorWindow,
  FileTreeWindow,
  GitHubPRMockup,
  GitHubRepoMockup,
  StatusPill,
} from './DiagramPrimitives'

export function TimelineDiagram({ activeIndex = 0 }) {
  const milestones = [
    { year: '2005', title: 'Git Born', badge: 'Local CLI' },
    { year: '2008', title: 'GitHub Launches', badge: 'Cloud Host' },
    { year: '2018', title: 'Free Private Repos', badge: 'Students' },
    { year: 'Today', title: '100M+ Developers', badge: 'Standard' },
  ]
  const fillPercent = [8, 38, 68, 100][activeIndex] ?? 100

  return (
    <div className="space-y-4">
      {/* Animated Milestone Track */}
      <div className="rounded-xl border p-3.5 sm:p-4" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="relative h-2 rounded-full mb-4 overflow-hidden" style={{ backgroundColor: 'var(--surface-subtle)' }}>
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: 'var(--accent)' }}
            initial={{ width: '0%' }}
            animate={{ width: `${fillPercent}%` }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {milestones.map((item, idx) => {
            const isActive = idx === activeIndex
            const isPast = idx < activeIndex
            return (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.05 }}
                className="rounded-lg border p-2.5"
                style={{
                  backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                  borderColor: isActive ? 'var(--accent)' : isPast ? 'var(--success-border)' : 'var(--border)',
                }}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span
                    className="font-mono text-xs font-bold"
                    style={{ color: isActive ? 'var(--accent)' : isPast ? 'var(--success)' : 'var(--ink-muted)' }}
                  >
                    {item.year}
                  </span>
                  <span
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: isActive ? 'var(--surface)' : 'transparent',
                      color: isActive ? 'var(--accent)' : 'var(--ink-faint)',
                    }}
                  >
                    {item.badge}
                  </span>
                </div>
                <div className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                  {item.title}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Authentic Artifact Preview for Selected Era */}
      {activeIndex === 0 && (
        <FileTreeWindow
          rootLabel="~/linux-kernel"
          badge="2005 · Local .git engine"
          badgeTone="accent"
          highlight
          items={[
            { name: '.git/', kind: 'gitdir', status: 'objects & history', tone: 'branch', active: true },
            { name: 'HEAD', kind: 'file', indent: 1, status: 'ref: refs/heads/main', tone: 'neutral' },
            { name: 'Makefile', kind: 'file', status: 'a1b2c3d tracked', tone: 'success' },
          ]}
        />
      )}

      {activeIndex === 1 && (
        <GitHubRepoMockup
          owner="octocat"
          repo="hello-world"
          visibility="Public"
          stars={2480}
          commitMessage="feat: share code on the web"
          commitSha="2008hub"
          syncBadge="Web Collaboration"
          syncTone="accent"
          highlight
          files={[
            { name: 'README.md', note: 'Rendered in browser', updated: true },
            { name: 'src/app.rb', note: 'Review diffs online' },
          ]}
        />
      )}

      {activeIndex === 2 && (
        <GitHubRepoMockup
          owner="alex-student"
          repo="cs101-capstone"
          visibility="Private"
          stars={3}
          commitMessage="chore: invite lab partner privately"
          commitSha="f7e8d91"
          syncBadge="Free Private Repo"
          syncTone="warning"
          highlight
          files={[
            { name: 'README.md', note: 'Team setup notes', updated: true },
            { name: 'main.py', note: 'Private until grading' },
          ]}
        />
      )}

      {activeIndex === 3 && (
        <GitHubPRMockup
          number={1042}
          title="feat: collaborative open-source workflow"
          status="merged"
          sourceBranch="feat/docs-guide"
          targetBranch="main"
          checksText="CI tests & preview build passed"
          diffStats="+48 -12"
          reviewAuthor="@maintainer"
          reviewComment="100M+ developers ship code daily using this exact Branch -> Commit -> Pull Request loop."
        />
      )}
    </div>
  )
}

export function GitVsGithubDiagram({ focus = 'both' }) {
  const gitActive = focus === 'git' || focus === 'both'
  const githubActive = focus === 'github' || focus === 'both'

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-center">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--ink)' }}>
            <Laptop className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <span>Git (Local Tool)</span>
          </span>
          <StatusPill label="Offline · .git/" tone={gitActive ? 'accent' : 'neutral'} />
        </div>
        <FileTreeWindow
          rootLabel="~/my-app"
          badge="HEAD -> main"
          badgeTone={gitActive ? 'success' : 'neutral'}
          highlight={gitActive}
          items={[
            { name: '.git/', kind: 'gitdir', status: 'C1 -> C2 history', tone: 'branch', active: gitActive },
            { name: 'index.html', kind: 'file', status: 'committed', tone: 'success' },
            { name: 'styles.css', kind: 'file', status: 'committed', tone: 'success' },
          ]}
        />
      </div>

      <AnimatedCommandBridge
        command="git push / fetch"
        direction="bidirectional"
        label={focus === 'both' ? 'Sync commits' : 'Optional sync'}
        tone={focus === 'both' ? 'accent' : 'neutral'}
        active={focus === 'both'}
      />

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--ink)' }}>
            <Cloud className="w-3.5 h-3.5" style={{ color: 'var(--branch)' }} aria-hidden="true" />
            <span>GitHub (Web Platform)</span>
          </span>
          <StatusPill label="origin/main" tone={githubActive ? 'branch' : 'neutral'} />
        </div>
        <GitHubRepoMockup
          owner="you"
          repo="my-app"
          visibility="Public"
          stars={14}
          commitMessage="feat: homepage layout (C2)"
          commitSha="9b3c4d2"
          syncBadge={githubActive ? 'Cloud Host' : 'Remote Backup'}
          syncTone={githubActive ? 'branch' : 'neutral'}
          highlight={githubActive}
          files={[
            { name: 'index.html', note: '2 commits · Reviewable', updated: githubActive },
            { name: 'styles.css', note: '2 commits' },
          ]}
        />
      </div>
    </div>
  )
}

export function StudentCaseDiagram({ activeIndex = 0 }) {
  const cases = [
    { title: 'Time Machine', tag: 'Undo safely' },
    { title: 'Team Sync', tag: 'Zero overwrite' },
    { title: 'Portfolio', tag: 'Live proof' },
    { title: 'Real Workflow', tag: 'PR reviews' },
  ]

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {cases.map((c, idx) => {
          const active = idx === activeIndex
          return (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="rounded-lg border p-2.5"
              style={{
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                borderColor: active ? 'var(--accent)' : 'var(--border)',
              }}
            >
              <div className="font-mono text-[10px] font-semibold" style={{ color: active ? 'var(--accent)' : 'var(--ink-faint)' }}>
                {c.tag}
              </div>
              <div className="text-xs font-bold mt-0.5" style={{ color: 'var(--ink)' }}>
                {c.title}
              </div>
            </motion.div>
          )
        })}
      </div>

      {activeIndex === 0 && (
        <CodeEditorWindow
          filename="lab3.py"
          statusBadge="Restored via git restore"
          statusTone="success"
          highlight
          lines={[
            { num: 12, kind: 'del', text: 'def compute_gpa(grades): pass  # broken edit' },
            { num: 12, kind: 'add', text: 'def compute_gpa(grades): return sum(grades) / len(grades)' },
          ]}
          footerNote="Every committed snapshot stays safe in .git — roll back mistakes in seconds."
        />
      )}

      {activeIndex === 1 && (
        <div className="rounded-xl border p-3.5" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold" style={{ color: 'var(--ink)' }}>
              Parallel Feature Branches (No ZIP Overwrites)
            </span>
            <StatusPill label="Clean merge" tone="success" />
          </div>
          <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="Team branches merging cleanly into main">
            <motion.path
              d="M 55 45 L 220 45 L 430 45"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45 }}
            />
            <motion.path
              d="M 150 45 C 185 45 190 88 230 88 L 340 88 C 380 88 390 45 430 45"
              fill="none"
              stroke="var(--branch)"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            />
            {[
              { x: 60, y: 45, label: 'C1', color: 'var(--accent)' },
              { x: 150, y: 45, label: 'C2', color: 'var(--accent)' },
              { x: 260, y: 45, label: 'UI', color: 'var(--accent)' },
              { x: 285, y: 88, label: 'API', color: 'var(--branch)' },
              { x: 430, y: 45, label: 'M1', color: 'var(--success)' },
            ].map((node, i) => (
              <motion.g
                key={node.label}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.08 }}
              >
                <circle cx={node.x} cy={node.y} r="14" fill="var(--surface)" stroke={node.color} strokeWidth="3" />
                <text x={node.x} y={node.y + 4} textAnchor="middle" fill="var(--ink)" fontSize="10" fontWeight="700" fontFamily="monospace">
                  {node.label}
                </text>
              </motion.g>
            ))}
            <text x="60" y="22" fill="var(--accent)" fontSize="10" fontWeight="700" fontFamily="monospace">
              Partner A: main / UI
            </text>
            <text x="240" y="114" fill="var(--branch)" fontSize="10" fontWeight="700" fontFamily="monospace">
              Partner B: feat/api
            </text>
            <text x="412" y="22" fill="var(--success)" fontSize="10" fontWeight="700" fontFamily="monospace">
              Merged ✓
            </text>
          </svg>
        </div>
      )}

      {activeIndex === 2 && (
        <GitHubRepoMockup
          owner="maya-codes"
          repo="study-tracker"
          visibility="Public"
          stars={27}
          commitMessage="docs: add live screenshots and benchmarks"
          commitSha="4a9f01e"
          syncBadge="Pinned on Profile"
          syncTone="success"
          highlight
          files={[
            { name: 'README.md', note: 'Explains architecture clearly', updated: true },
            { name: 'src/scheduler.js', note: '14 commits this semester' },
          ]}
        />
      )}

      {activeIndex === 3 && (
        <GitHubPRMockup
          number={42}
          title="fix: validate CSV header case sensitivity"
          status="merged"
          sourceBranch="fix/csv-header"
          targetBranch="main"
          checksText="All 18 unit tests passing"
          diffStats="+19 -4"
          reviewAuthor="@senior-dev"
          reviewComment="Great catch and clean test coverage — merging into main!"
        />
      )}
    </div>
  )
}

export function SetupDiagram({ focus = 0 }) {
  const items = [
    { icon: ShieldCheck, title: 'GitHub Account', desc: 'github.com/signup (Free)' },
    { icon: Terminal, title: 'Git CLI Installed', desc: 'git --version 2.47+' },
    { icon: Sparkles, title: 'Six Folder Commands', desc: 'pwd, ls, cd, mkdir' },
  ]

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {items.map((item, idx) => {
          const Icon = item.icon
          const active = idx === focus
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="rounded-xl border p-3 flex items-start gap-2.5"
              style={{
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                borderColor: active ? 'var(--accent)' : 'var(--border)',
              }}
            >
              <Icon
                className="w-4 h-4 shrink-0 mt-0.5"
                style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}
                aria-hidden="true"
              />
              <div>
                <div className="text-xs font-bold" style={{ color: 'var(--ink)' }}>
                  {item.title}
                </div>
                <div className="text-[11px] font-mono mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  {item.desc}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {focus === 0 && (
        <div
          className="rounded-xl border p-3.5 flex items-center justify-between gap-3 flex-wrap"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--accent-border)' }}
        >
          <div className="space-y-0.5">
            <div className="text-xs font-bold" style={{ color: 'var(--ink)' }}>
              github.com/signup · GitHub Free Plan
            </div>
            <div className="text-[11px] font-mono" style={{ color: 'var(--ink-muted)' }}>
              Unlimited public & private repositories for students and developers
            </div>
          </div>
          <StatusPill label="Account ready ✓" tone="success" />
        </div>
      )}

      {focus === 1 && (
        <CodeEditorWindow
          filename="terminal-check.sh"
          statusBadge="git 2.47.0 detected"
          statusTone="success"
          highlight
          lines={[
            { num: 1, kind: 'context', text: '$ git --version' },
            { num: 2, kind: 'add', text: 'git version 2.47.0.windows.1' },
            { num: 3, kind: 'comment', text: '# Git CLI is installed and ready in your shell PATH' },
          ]}
        />
      )}

      {focus === 2 && (
        <FileTreeWindow
          rootLabel="/Users/student/Git-Tutorial"
          badge="pwd && ls"
          badgeTone="accent"
          highlight
          items={[
            { name: 'README.md', kind: 'file', status: 'listed by ls', tone: 'success', active: true },
            { name: 'index.html', kind: 'file', status: 'listed by ls', tone: 'success' },
            { name: 'style.css', kind: 'file', status: 'listed by ls', tone: 'success' },
          ]}
        />
      )}
    </div>
  )
}

export function VersionControlDiagram({ mode = 'without' }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold" style={{ color: mode === 'without' ? 'var(--danger)' : 'var(--ink-muted)' }}>
            Without Version Control
          </span>
          <StatusPill label="Duplicate chaos" tone={mode === 'without' ? 'danger' : 'neutral'} />
        </div>
        <FileTreeWindow
          rootLabel="~/project-folder"
          badge="4 messy copies"
          badgeTone="danger"
          highlight={mode === 'without'}
          items={[
            { name: 'Project_v1.docx', status: 'Mon 9am', tone: 'neutral', dimmed: true },
            { name: 'Project_v2_fixed.docx', status: 'Tue 4pm', tone: 'warning', active: mode === 'without' },
            { name: 'Project_FINAL.docx', status: 'Wed 1am', tone: 'danger', active: mode === 'without' },
            { name: 'Project_FINAL_REAL.docx', status: '???', tone: 'danger', active: mode === 'without' },
          ]}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold" style={{ color: mode === 'with' ? 'var(--success)' : 'var(--ink-muted)' }}>
            With Git Snapshots
          </span>
          <StatusPill label="1 folder + history" tone={mode === 'with' ? 'success' : 'neutral'} />
        </div>
        <FileTreeWindow
          rootLabel="~/project-repo"
          badge="HEAD -> main (c4)"
          badgeTone="success"
          highlight={mode === 'with'}
          items={[
            { name: '.git/', kind: 'gitdir', status: 'c1 -> c2 -> c3 -> c4', tone: 'branch', active: mode === 'with' },
            { name: 'Project.docx', kind: 'file', status: 'c4 Ready to submit', tone: 'success', active: mode === 'with' },
          ]}
        />
      </div>
    </div>
  )
}

export function ReadmeFlowDiagram({ stage = 0 }) {
  const staged = stage === 1
  const committed = stage >= 2
  const pushed = stage >= 3

  return (
    <div className="space-y-3.5">
      {/* Stage Track */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
        <CodeEditorWindow
          filename="README.md (Working Copy)"
          statusBadge={stage === 0 ? 'Unstaged edit' : staged ? 'Matches Staged' : 'Clean vs HEAD'}
          statusTone={stage === 0 ? 'warning' : 'success'}
          highlight={stage === 0}
          lines={[
            { num: 1, kind: 'context', text: '# Student Project' },
            { num: 2, kind: stage === 0 || staged ? 'add' : 'context', text: '## Setup Steps' },
            { num: 3, kind: stage === 0 || staged ? 'add' : 'context', text: 'Run `npm install && npm run dev`' },
          ]}
          footerNote={
            stage === 0
              ? 'Modified on disk — Git sees a change, while history is still at c1a2b3'
              : staged
                ? 'Snapshot queued in Staging Area (Index)'
                : 'Working copy matches local commit d4e5f6'
          }
        />

        <div className="space-y-2.5">
          {/* Staging + Local Commit Card */}
          <div className="grid grid-cols-2 gap-2.5">
            <motion.div
              animate={{
                borderColor: staged ? 'var(--success)' : 'var(--border)',
                backgroundColor: staged ? 'var(--success-soft)' : 'var(--surface)',
              }}
              className="rounded-xl border p-3"
            >
              <div className="font-mono text-[10px] font-semibold uppercase" style={{ color: staged ? 'var(--success)' : 'var(--ink-muted)' }}>
                Staging Area
              </div>
              <div className="text-xs font-bold mt-1" style={{ color: 'var(--ink)' }}>
                {staged ? 'README.md queued' : 'Empty'}
              </div>
              <div className="text-[10px] mt-0.5 font-mono" style={{ color: 'var(--ink-muted)' }}>
                {staged ? 'Ready for next commit' : committed ? 'Saved into d4e5f6' : 'Waiting for git add'}
              </div>
            </motion.div>

            <motion.div
              animate={{
                borderColor: stage === 2 ? 'var(--accent)' : 'var(--border)',
                backgroundColor: committed ? 'var(--accent-soft)' : 'var(--surface)',
              }}
              className="rounded-xl border p-3"
            >
              <div className="font-mono text-[10px] font-semibold uppercase" style={{ color: committed ? 'var(--accent)' : 'var(--ink-muted)' }}>
                Local History
              </div>
              <div className="text-xs font-bold mt-1 font-mono" style={{ color: 'var(--ink)' }}>
                {committed ? 'c1a2b3 -> d4e5f6' : 'c1a2b3 [main]'}
              </div>
              <div className="text-[10px] mt-0.5 font-mono" style={{ color: committed ? 'var(--accent)' : 'var(--ink-muted)' }}>
                {committed ? 'd4e5f6 Add setup steps' : 'At c1a2b3'}
              </div>
            </motion.div>
          </div>

          {/* GitHub Remote Result */}
          <GitHubRepoMockup
            owner="student"
            repo="project"
            visibility="Public"
            stars={9}
            commitMessage={pushed ? 'Add setup steps to README (d4e5f6)' : 'Initial commit (c1a2b3)'}
            commitSha={pushed ? 'd4e5f6' : 'c1a2b3'}
            syncBadge={pushed ? 'origin/main at d4e5f6 ✓' : committed ? 'Still at c1a2b3 (1 behind)' : 'At c1a2b3'}
            syncTone={pushed ? 'success' : committed ? 'warning' : 'neutral'}
            highlight={pushed}
            files={[
              {
                name: 'README.md',
                note: pushed ? 'Updated to d4e5f6' : 'Still showing c1a2b3',
                updated: pushed,
              },
            ]}
          />
        </div>
      </div>

      {/* Synchronized Local vs Remote Track */}
      <div
        className="rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 flex-wrap text-xs"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <span className="font-semibold" style={{ color: 'var(--ink)' }}>
          Pipeline state:
        </span>
        <div className="flex items-center gap-2 flex-wrap font-mono text-[11px]">
          <StatusPill label="1. Edit" tone={stage >= 0 ? 'accent' : 'neutral'} />
          <span style={{ color: 'var(--ink-faint)' }}>→</span>
          <StatusPill label="2. Stage" tone={stage >= 1 ? 'success' : 'neutral'} />
          <span style={{ color: 'var(--ink-faint)' }}>→</span>
          <StatusPill label="3. Commit (d4e5f6)" tone={stage >= 2 ? 'accent' : 'neutral'} />
          <span style={{ color: 'var(--ink-faint)' }}>→</span>
          <StatusPill label="4. Push to GitHub" tone={stage >= 3 ? 'branch' : 'neutral'} />
        </div>
      </div>
    </div>
  )
}

export function SelectiveStagingDiagram({ stage = 0 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
      {/* Working Tree */}
      <FileTreeWindow
        rootLabel="1. Working Directory"
        badge={stage === 0 ? '2 modified files' : '1 draft kept out'}
        badgeTone="warning"
        highlight={stage === 0}
        items={[
          {
            name: 'index.html',
            status: stage === 0 ? 'modified' : 'staged / committed',
            tone: stage === 0 ? 'warning' : 'success',
            dimmed: stage >= 1,
          },
          {
            name: 'scratch-notes.txt',
            status: 'modified (unstaged)',
            tone: 'warning',
            active: stage >= 1,
          },
        ]}
      />

      {/* Staging Area */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border p-3.5 flex flex-col justify-between"
        style={{
          backgroundColor: stage === 1 ? 'var(--success-soft)' : 'var(--surface)',
          borderColor: stage === 1 ? 'var(--success)' : 'var(--border)',
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="font-mono text-xs font-bold" style={{ color: 'var(--ink)' }}>
            2. Staging Area
          </span>
          <StatusPill label={stage === 1 ? 'Ready for commit' : stage === 2 ? 'Committed' : 'Empty'} tone={stage === 1 ? 'success' : 'neutral'} />
        </div>
        <div className="text-xs space-y-1.5 font-mono" style={{ color: 'var(--ink-muted)' }}>
          {stage === 0 && <div>Run `git add index.html` to stage only finished work.</div>}
          {stage === 1 && (
            <div className="p-2 rounded border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--success-border)', color: 'var(--success)' }}>
              + index.html (finished homepage)
            </div>
          )}
          {stage === 2 && <div>Staging Area cleared after commit 7e3c91b!</div>}
        </div>
      </motion.div>

      {/* Commit Result */}
      <CodeEditorWindow
        filename="3. Commit History"
        statusBadge={stage === 2 ? 'Commit 7e3c91b' : 'Pending'}
        statusTone={stage === 2 ? 'accent' : 'neutral'}
        highlight={stage === 2}
        lines={
          stage === 2
            ? [
                { num: 1, kind: 'add', text: 'Complete homepage layout (index.html)' },
                { num: 2, kind: 'comment', text: '# scratch-notes.txt stays unstaged in Working Directory' },
              ]
            : [{ num: 1, kind: 'comment', text: '# Stage only finished files with git add <file>' }]
        }
        footerNote={stage === 2 ? 'Only index.html entered commit 7e3c91b ✓' : 'Select files deliberately with git add'}
      />
    </div>
  )
}
