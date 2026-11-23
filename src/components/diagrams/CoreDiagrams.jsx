import { motion } from 'framer-motion'
import { AlertTriangle, Check, History, RotateCcw, Shield } from 'lucide-react'
import {
  AnimatedCommandBridge,
  CodeEditorWindow,
  FileTreeWindow,
  GitHubRepoMockup,
  StatusPill,
} from './DiagramPrimitives'

export function InitCloneDiagram({ mode = 'init' }) {
  if (mode === 'clone') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-center">
        <GitHubRepoMockup
          owner="team"
          repo="starter-app"
          visibility="Public"
          stars={32}
          commitMessage="feat: starter project template"
          commitSha="8c2e10a"
          syncBadge="Remote Source"
          syncTone="accent"
          showCodePopover
          cloneUrl="https://github.com/team/starter-app.git"
          highlight
          files={[
            { name: 'README.md', note: 'Setup instructions' },
            { name: 'index.html', note: 'Main page' },
          ]}
        />

        <AnimatedCommandBridge command="git clone <url>" direction="right" label="Downloads files + history" tone="accent" active />

        <FileTreeWindow
          rootLabel="~/starter-app"
          badge="origin auto-linked ✓"
          badgeTone="success"
          highlight
          items={[
            { name: '.git/', kind: 'gitdir', status: 'full history cloned', tone: 'branch', active: true },
            { name: 'README.md', kind: 'file', status: 'clean', tone: 'success' },
            { name: 'index.html', kind: 'file', status: 'clean', tone: 'success' },
          ]}
        />
      </div>
    )
  }

  if (mode === 'config') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-center">
        <CodeEditorWindow
          filename="~/.gitconfig"
          statusBadge="Global Identity"
          statusTone="accent"
          highlight
          lines={[
            { num: 1, kind: 'hunk', text: '[user]' },
            { num: 2, kind: 'add', text: '  name = Your Name' },
            { num: 3, kind: 'add', text: '  email = you@email.com' },
          ]}
          footerNote="Set once globally — stamped onto every future commit."
        />

        <AnimatedCommandBridge command="git config --global" direction="right" label="Links commits to profile" tone="accent" active />

        <GitHubRepoMockup
          owner="you"
          repo="demo"
          visibility="Public"
          stars={4}
          commitMessage="Initial commit · authored by Your Name"
          commitSha="a10f2c1"
          syncBadge="Author Verified ✓"
          syncTone="success"
          cloneUrl="https://github.com/you/demo.git"
        />
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
      <FileTreeWindow
        rootLabel="~/my-project (Laptop)"
        badge=".git/ initialized"
        badgeTone="success"
        highlight
        items={[
          { name: '.git/', kind: 'gitdir', status: 'new!', tone: 'branch', active: true },
          { name: 'HEAD', kind: 'file', indent: 1, status: 'ref: main', tone: 'accent' },
          { name: 'objects/', kind: 'dir', indent: 1, status: 'snapshots', tone: 'neutral' },
          { name: 'refs/heads/', kind: 'dir', indent: 1, status: 'branches', tone: 'neutral' },
        ]}
      />

      <CodeEditorWindow
        filename=".git/HEAD"
        statusBadge="Local Repo Created"
        statusTone="accent"
        highlight
        lines={[
          { num: 1, kind: 'add', text: 'ref: refs/heads/main' },
          { num: 2, kind: 'comment', text: '# git init turns my-project into a Git repository' },
          { num: 3, kind: 'comment', text: '# Tracks all version snapshots locally inside .git/' },
        ]}
        footerNote="No internet required — Git tracks versions inside hidden .git/"
      />
    </div>
  )
}

export function ThreeSnapshotDiagram({ stage = 0 }) {
  const hasVersionB = stage >= 2
  const indexHasA = stage === 1 || stage === 2
  const localHasA = stage >= 3
  const remoteHasA = stage >= 4

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        <CodeEditorWindow
          filename="1. Working Directory"
          statusBadge={hasVersionB ? 'Version B (unstaged)' : 'Version A'}
          statusTone={stage === 0 || hasVersionB ? 'warning' : 'success'}
          highlight={stage === 0 || stage === 2}
          lines={
            hasVersionB
              ? [
                  { num: 1, kind: 'context', text: '<h1>Version A</h1>' },
                  { num: 2, kind: 'add', text: '<p>Version B edit</p>' },
                ]
              : [
                  { num: 1, kind: 'add', text: '<h1>Version A</h1>' },
                  { num: 2, kind: 'comment', text: '<!-- index.html -->' },
                ]
          }
        />

        <motion.div
          animate={{
            borderColor: indexHasA ? 'var(--success)' : 'var(--border)',
            backgroundColor: indexHasA ? 'var(--success-soft)' : 'var(--surface)',
          }}
          className="rounded-xl border p-3 flex flex-col justify-between gap-2"
        >
          <div className="flex items-center justify-between gap-1">
            <span className="font-mono text-xs font-bold" style={{ color: 'var(--ink)' }}>
              2. Staging Area
            </span>
            <StatusPill label={indexHasA ? 'Version A staged' : localHasA ? 'Committed' : 'Empty'} tone={indexHasA ? 'success' : 'neutral'} />
          </div>
          <div className="font-mono text-[11px] p-2 rounded border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: indexHasA ? 'var(--success)' : 'var(--ink-muted)' }}>
            {indexHasA ? 'index.html (Version A)' : localHasA ? 'Matches 5b29e4a (Version A)' : 'No staged files yet'}
          </div>
          <div className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
            Holds exact snapshot for your next commit.
          </div>
        </motion.div>

        <motion.div
          animate={{
            borderColor: stage === 3 ? 'var(--accent)' : 'var(--border)',
            backgroundColor: localHasA ? 'var(--accent-soft)' : 'var(--surface)',
          }}
          className="rounded-xl border p-3 flex flex-col justify-between gap-2"
        >
          <div className="flex items-center justify-between gap-1">
            <span className="font-mono text-xs font-bold" style={{ color: 'var(--ink)' }}>
              3. Last Commit (HEAD)
            </span>
            <StatusPill label={localHasA ? '5b29e4a' : 'a10f2c1'} tone={localHasA ? 'accent' : 'neutral'} />
          </div>
          <div className="font-mono text-[11px] p-2 rounded border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}>
            {localHasA ? 'index.html (Version A) ✓' : 'No index.html in HEAD yet'}
          </div>
          <div className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
            {localHasA ? 'Committed Version A while Version B stays in Working Dir!' : 'Permanent local commit snapshots.'}
          </div>
        </motion.div>

        <motion.div
          animate={{
            borderColor: remoteHasA ? 'var(--branch)' : 'var(--border)',
            backgroundColor: remoteHasA ? 'var(--branch-soft)' : 'var(--surface)',
          }}
          className="rounded-xl border p-3 flex flex-col justify-between gap-2"
        >
          <div className="flex items-center justify-between gap-1">
            <span className="font-mono text-xs font-bold" style={{ color: 'var(--ink)' }}>
              4. Remote (GitHub)
            </span>
            <StatusPill label={remoteHasA ? '5b29e4a' : 'a10f2c1'} tone={remoteHasA ? 'branch' : 'neutral'} />
          </div>
          <div className="font-mono text-[11px] p-2 rounded border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}>
            {remoteHasA ? '5b29e4a pushed to origin/main ✓' : 'Waiting for git push origin main'}
          </div>
          <div className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
            Cloud copy updated only on explicit push.
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export function UnstageDiagram({ unstaged = false }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-center">
      <CodeEditorWindow
        filename="Working Directory (Your Disk)"
        statusBadge={unstaged ? 'secrets.txt unstaged ✓' : 'Waiting on disk'}
        statusTone={unstaged ? 'success' : 'neutral'}
        highlight={unstaged}
        lines={[
          { num: 1, kind: unstaged ? 'add' : 'comment', text: '# secrets.txt' },
          { num: 2, kind: unstaged ? 'add' : 'context', text: 'API_KEY=dev_local_9941' },
        ]}
        footerNote={
          unstaged
            ? 'Edits preserved in Working Directory! Only removed from Staging.'
            : 'git reset secrets.txt unstages one file without losing your work.'
        }
      />

      <AnimatedCommandBridge
        command="git reset secrets.txt"
        direction={unstaged ? 'right' : 'left'}
        label={unstaged ? 'Unstaged safely' : 'Pull out of Staging'}
        tone={unstaged ? 'success' : 'warning'}
        active={unstaged}
      />

      <FileTreeWindow
        rootLabel="Staging Area (Next Commit)"
        badge={unstaged ? 'index.html stays staged' : 'Oops: secrets.txt staged'}
        badgeTone={unstaged ? 'success' : 'warning'}
        highlight={!unstaged}
        items={[
          { name: 'index.html', status: 'staged ✓', tone: 'success', active: true },
          {
            name: 'secrets.txt',
            status: unstaged ? 'removed from staging' : 'staged by mistake!',
            tone: unstaged ? 'neutral' : 'danger',
            dimmed: unstaged,
          },
        ]}
      />
    </div>
  )
}

export function HistoryDiffDiagram({ selected = 0 }) {
  const panels = [
    { key: 0, cmd: 'a1b2c3d', label: 'Initial Commit' },
    { key: 1, cmd: 'a1b2c3d..b2c3d4e', label: 'Add Navbar' },
    { key: 2, cmd: 'b2c3d4e..c3d4e5f', label: 'Refine Intro' },
    { key: 3, cmd: 'd4e5f6a (main)', label: 'Latest Commit' },
  ]

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {panels.map((p) => {
          const active = p.key === selected
          return (
            <div
              key={p.key}
              className="rounded-lg border px-2.5 py-2"
              style={{
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface)',
                borderColor: active ? 'var(--accent)' : 'var(--border)',
              }}
            >
              <div className="font-mono text-[11px] font-bold truncate" style={{ color: active ? 'var(--accent)' : 'var(--ink)' }}>
                {p.cmd}
              </div>
              <div className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                {p.label}
              </div>
            </div>
          )
        })}
      </div>

      {selected === 0 && (
        <CodeEditorWindow
          filename="index.html · Commit a1b2c3d (detached HEAD)"
          statusBadge="git checkout a1b2c3d"
          statusTone="accent"
          highlight
          lines={[
            { num: 1, kind: 'add', text: '<h1>Hello World</h1>' },
            { num: 2, kind: 'add', text: '<p>My first Git Repository</p>' },
          ]}
          footerNote="Inspecting historical snapshot a1b2c3d safely without changing main."
        />
      )}

      {selected === 1 && (
        <CodeEditorWindow
          filename="index.html · git diff a1b2c3d b2c3d4e"
          statusBadge="+1 insertion"
          statusTone="success"
          highlight
          lines={[
            { num: 1, kind: 'context', text: '<h1>Hello World</h1>' },
            { num: 2, kind: 'add', text: '<nav>Home | Lessons | About</nav>' },
            { num: 3, kind: 'context', text: '<p>My first Git Repository</p>' },
          ]}
          footerNote="Green (+) highlights the navigation bar introduced in b2c3d4e."
        />
      )}

      {selected === 2 && (
        <CodeEditorWindow
          filename="index.html · git diff b2c3d4e c3d4e5f"
          statusBadge="+1 -1 line"
          statusTone="warning"
          highlight
          lines={[
            { num: 1, kind: 'context', text: '<h1>Hello World</h1>' },
            { num: 2, kind: 'context', text: '<nav>Home | Lessons | About</nav>' },
            { num: 3, kind: 'del', text: '<p>My first Git Repository</p>' },
            { num: 3, kind: 'add', text: '<p>Welcome to Git & GitHub!</p>' },
          ]}
          footerNote="Red (-) shows the removed line; green (+) shows the replacement in c3d4e5f."
        />
      )}

      {selected === 3 && (
        <div className="rounded-xl border p-3.5 space-y-2" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--accent)' }}>
          <div className="flex items-center justify-between text-xs font-bold" style={{ color: 'var(--ink)' }}>
            <span className="inline-flex items-center gap-1.5">
              <History className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
              <span>Full Branch Log (git checkout main && git log --oneline)</span>
            </span>
            <StatusPill label="HEAD -> main" tone="accent" />
          </div>
          {[
            { sha: 'd4e5f6a', badge: 'HEAD -> main', tone: 'accent', msg: 'Add footer copyright' },
            { sha: 'c3d4e5f', badge: null, tone: 'neutral', msg: 'Refine intro copy' },
            { sha: 'b2c3d4e', badge: null, tone: 'neutral', msg: 'Add navigation bar' },
            { sha: 'a1b2c3d', badge: null, tone: 'neutral', msg: 'Initial commit' },
          ].map((c, idx) => (
            <motion.div
              key={c.sha}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.06 }}
              className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border font-mono text-xs"
              style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-bold" style={{ color: 'var(--warning)' }}>
                  {c.sha}
                </span>
                <span className="truncate" style={{ color: 'var(--ink)' }}>
                  {c.msg}
                </span>
              </div>
              {c.badge && <StatusPill label={c.badge} tone={c.tone} />}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export function UndoSafetyDiagram({ index = 0 }) {
  const tools = [
    { cmd: 'git restore --staged index.html', scope: 'Unstage File', risk: 'Safe: keeps edits in Working Dir', tone: 'success', icon: Check },
    { cmd: 'git rm --cached config.env', scope: 'Untrack File', risk: 'Safe: file kept on disk', tone: 'success', icon: Shield },
    { cmd: 'git restore index.html', scope: 'Discard Edits', risk: 'Caution: overwrites unsaved edits', tone: 'warning', icon: RotateCcw },
    { cmd: 'git rm old-draft.txt', scope: 'Delete File', risk: 'Caution: removes file + stages deletion', tone: 'warning', icon: AlertTriangle },
    { cmd: 'git reset HEAD~', scope: 'Undo Local Commit', risk: 'Caution: moves HEAD back, keeps edits', tone: 'warning', icon: RotateCcw },
    { cmd: 'git reset --hard HEAD~', scope: 'Hard Reset', risk: 'Destructive: wipes commit & disk edits!', tone: 'danger', icon: AlertTriangle },
  ]

  const active = tools[Math.max(0, Math.min(tools.length - 1, index))]

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {tools.map((tool, i) => {
          const isCurrent = i === index
          const Icon = tool.icon
          return (
            <motion.div
              key={tool.cmd}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="rounded-lg border p-2.5 flex items-start gap-2"
              style={{
                backgroundColor: isCurrent ? `var(--${tool.tone}-soft)` : 'var(--surface)',
                borderColor: isCurrent ? `var(--${tool.tone})` : 'var(--border)',
              }}
            >
              <Icon className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: `var(--${tool.tone})` }} aria-hidden="true" />
              <div className="min-w-0">
                <div className="font-mono text-[11px] font-bold truncate" style={{ color: 'var(--ink)' }}>
                  {tool.cmd}
                </div>
                <div className="text-[10px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  {tool.scope}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div
        className="rounded-xl border p-3 flex items-center justify-between gap-3 flex-wrap"
        style={{ backgroundColor: 'var(--surface)', borderColor: `var(--${active.tone}-border, var(--border))` }}
      >
        <div className="space-y-0.5">
          <div className="font-mono text-xs font-bold" style={{ color: 'var(--ink)' }}>
            Selected: {active.cmd}
          </div>
          <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
            Target: <strong style={{ color: 'var(--ink)' }}>{active.scope}</strong>
          </div>
        </div>
        <StatusPill label={active.risk} tone={active.tone} />
      </div>
    </div>
  )
}
