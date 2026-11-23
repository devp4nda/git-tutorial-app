import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  Check,
  Code2,
  Copy,
  FileCode2,
  FileText,
  Folder,
  FolderGit2,
  GitBranch,
  GitCommitHorizontal,
  GitMerge,
  GitPullRequest,
  Lock,
  MessageSquare,
  Star,
  XCircle,
} from 'lucide-react'

const TONE_MAP = {
  accent: {
    fg: 'var(--accent)',
    bg: 'var(--accent-soft)',
    border: 'var(--accent-border)',
  },
  success: {
    fg: 'var(--success)',
    bg: 'var(--success-soft)',
    border: 'var(--success-border)',
  },
  warning: {
    fg: 'var(--warning)',
    bg: 'var(--warning-soft)',
    border: 'var(--warning-border)',
  },
  danger: {
    fg: 'var(--danger)',
    bg: 'var(--danger-soft)',
    border: 'var(--danger-border)',
  },
  branch: {
    fg: 'var(--branch)',
    bg: 'var(--branch-soft)',
    border: 'var(--branch)',
  },
  neutral: {
    fg: 'var(--ink-muted)',
    bg: 'var(--surface-subtle)',
    border: 'var(--border)',
  },
}

export function StatusPill({ label, tone = 'neutral', className = '' }) {
  const palette = TONE_MAP[tone] || TONE_MAP.neutral
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono text-[10px] font-semibold tracking-tight ${className}`}
      style={{
        color: palette.fg,
        backgroundColor: palette.bg,
        borderColor: palette.border,
      }}
    >
      {label}
    </span>
  )
}

export function CodeEditorWindow({
  filename,
  statusBadge,
  statusTone = 'neutral',
  lines = [],
  footerNote,
  highlight = false,
  className = '',
}) {
  const palette = TONE_MAP[statusTone] || TONE_MAP.neutral

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
      className={`rounded-xl border overflow-hidden shadow-xs ${className}`}
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: highlight ? 'var(--accent)' : 'var(--border)',
        boxShadow: highlight ? '0 0 0 1px var(--accent-soft)' : undefined,
      }}
    >
      <div
        className="px-3 py-2 border-b flex items-center justify-between gap-2 flex-wrap"
        style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <FileCode2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
          <span className="font-mono text-xs font-semibold truncate" style={{ color: 'var(--ink)' }}>
            {filename}
          </span>
        </div>
        {statusBadge && <StatusPill label={statusBadge} tone={statusTone} />}
      </div>

      <div className="divide-y font-mono text-[11px] sm:text-xs" style={{ borderColor: 'var(--border)' }}>
        {lines.map((line, i) => {
          const kind = line.kind || 'context'
          let rowBg = 'transparent'
          let prefix = ' '
          let prefixColor = 'var(--ink-faint)'
          let textColor = 'var(--ink)'

          if (kind === 'add') {
            rowBg = 'var(--success-soft)'
            prefix = '+'
            prefixColor = 'var(--success)'
          } else if (kind === 'del') {
            rowBg = 'var(--danger-soft)'
            prefix = '-'
            prefixColor = 'var(--danger)'
          } else if (kind === 'conflict-head') {
            rowBg = 'var(--accent-soft)'
            prefix = '!'
            prefixColor = 'var(--accent)'
            textColor = 'var(--accent)'
          } else if (kind === 'conflict-sep') {
            rowBg = 'var(--warning-soft)'
            prefix = '='
            prefixColor = 'var(--warning)'
            textColor = 'var(--warning)'
          } else if (kind === 'conflict-incoming') {
            rowBg = 'var(--branch-soft)'
            prefix = '>'
            prefixColor = 'var(--branch)'
            textColor = 'var(--branch)'
          } else if (kind === 'hunk') {
            rowBg = 'var(--surface-subtle)'
            prefix = '@'
            prefixColor = 'var(--ink-muted)'
            textColor = 'var(--ink-muted)'
          } else if (kind === 'comment') {
            textColor = 'var(--ink-muted)'
          }

          return (
            <motion.div
              key={`${i}-${line.text}`}
              initial={{ opacity: 0, x: kind === 'add' ? 8 : 0 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: i * 0.05 }}
              className="flex items-start px-3 py-1 gap-2.5 leading-relaxed overflow-x-auto"
              style={{ backgroundColor: rowBg }}
            >
              <span className="select-none w-4 text-right shrink-0 text-[10px] pt-0.5" style={{ color: 'var(--ink-faint)' }}>
                {line.num ?? i + 1}
              </span>
              <span className="select-none w-3 shrink-0 font-bold" style={{ color: prefixColor }}>
                {prefix}
              </span>
              <code className="whitespace-pre" style={{ color: textColor }}>
                {line.text}
              </code>
            </motion.div>
          )
        })}
      </div>

      {footerNote && (
        <div
          className="px-3 py-1.5 border-t text-[11px] flex items-center gap-1.5"
          style={{
            backgroundColor: palette.bg,
            borderColor: 'var(--border)',
            color: palette.fg,
          }}
        >
          <span className="font-medium">{footerNote}</span>
        </div>
      )}
    </motion.div>
  )
}

export function FileTreeWindow({ rootLabel, badge, badgeTone = 'neutral', items = [], highlight = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
      className="rounded-xl border overflow-hidden"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: highlight ? 'var(--accent)' : 'var(--border)',
      }}
    >
      <div
        className="px-3 py-2 border-b flex items-center justify-between gap-2"
        style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Folder className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
          <span className="font-mono text-xs font-semibold truncate" style={{ color: 'var(--ink)' }}>
            {rootLabel}
          </span>
        </div>
        {badge && <StatusPill label={badge} tone={badgeTone} />}
      </div>

      <div className="p-2.5 space-y-1 font-mono text-[11px] sm:text-xs">
        {items.map((item, idx) => {
          const isGitDir = item.kind === 'gitdir'
          const isDir = item.kind === 'dir' || isGitDir
          const statusTone = item.tone || 'neutral'
          const dimmed = Boolean(item.dimmed)
          return (
            <motion.div
              key={`${item.name}-${idx}`}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: dimmed ? 0.55 : 1, x: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.05 }}
              className="flex items-center justify-between gap-2 px-2 py-1 rounded-md"
              style={{
                paddingLeft: `${(item.indent || 0) * 14 + 8}px`,
                backgroundColor: item.active ? 'var(--accent-soft)' : 'transparent',
                border: item.active ? '1px solid var(--accent-border)' : '1px solid transparent',
              }}
            >
              <div className="flex items-center gap-2 min-w-0">
                {isGitDir ? (
                  <FolderGit2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--branch)' }} aria-hidden="true" />
                ) : isDir ? (
                  <Folder className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                ) : (
                  <FileText className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
                )}
                <span
                  className={`truncate ${dimmed ? 'line-through' : ''}`}
                  style={{ color: isGitDir ? 'var(--branch)' : 'var(--ink)' }}
                >
                  {item.name}
                </span>
              </div>
              {item.status && <StatusPill label={item.status} tone={statusTone} />}
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

export function GitHubRepoMockup({
  owner = 'student',
  repo = 'my-project',
  visibility = 'Public',
  branch = 'main',
  stars = 12,
  commitMessage = 'Initial commit',
  commitSha = 'a1b2c3d',
  syncBadge,
  syncTone = 'neutral',
  files = [],
  showCodePopover = false,
  cloneUrl = 'https://github.com/student/my-project.git',
  highlight = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-xl border overflow-hidden shadow-xs"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: highlight ? 'var(--accent)' : 'var(--border)',
      }}
    >
      {/* Top GitHub Repo Header Bar */}
      <div
        className="px-3.5 py-2.5 border-b flex items-center justify-between gap-2 flex-wrap"
        style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-1.5 min-w-0 text-xs">
          {visibility === 'Private' ? (
            <Lock className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--warning)' }} aria-hidden="true" />
          ) : (
            <FolderGit2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
          )}
          <span className="truncate font-semibold" style={{ color: 'var(--accent)' }}>
            {owner}/{repo}
          </span>
          <span
            className="px-1.5 py-0.5 rounded-full border text-[10px] font-medium"
            style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)', backgroundColor: 'var(--surface)' }}
          >
            {visibility}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {syncBadge && <StatusPill label={syncBadge} tone={syncTone} />}
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-medium"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink-muted)' }}
          >
            <Star className="w-3 h-3" style={{ color: 'var(--warning)' }} aria-hidden="true" />
            <span>{stars}</span>
          </span>
        </div>
      </div>

      {/* Action Strip: Branch + <> Code button */}
      <div className="px-3.5 py-2 flex items-center justify-between gap-2 flex-wrap border-b" style={{ borderColor: 'var(--border)' }}>
        <span
          className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md border font-mono text-[11px] font-medium"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)', color: 'var(--ink)' }}
        >
          <GitBranch className="w-3 h-3" style={{ color: 'var(--accent)' }} aria-hidden="true" />
          <span>{branch}</span>
        </span>

        <span
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold"
          style={{ backgroundColor: 'var(--success)', color: '#ffffff' }}
        >
          <Code2 className="w-3 h-3" aria-hidden="true" />
          <span>Code</span>
        </span>
      </div>

      {/* Optional HTTPS Clone Popover */}
      {showCodePopover && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.22, delay: 0.1 }}
          className="mx-3.5 mt-2.5 p-2.5 rounded-lg border"
          style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}
        >
          <div className="text-[10px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--accent)' }}>
            Clone · HTTPS URL
          </div>
          <div
            className="flex items-center justify-between gap-2 px-2 py-1 rounded border font-mono text-[11px]"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
          >
            <span className="truncate">{cloneUrl}</span>
            <Copy className="w-3 h-3 shrink-0" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
          </div>
        </motion.div>
      )}

      {/* Latest Commit Header + File Rows */}
      <div className="p-3.5 space-y-2">
        <div
          className="px-2.5 py-1.5 rounded-lg border flex items-center justify-between gap-2 text-[11px]"
          style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <GitCommitHorizontal className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--success)' }} aria-hidden="true" />
            <span className="font-medium truncate" style={{ color: 'var(--ink)' }}>
              {commitMessage}
            </span>
          </div>
          <span className="font-mono text-[10px] shrink-0" style={{ color: 'var(--ink-muted)' }}>
            {commitSha}
          </span>
        </div>

        {files.length > 0 && (
          <div className="rounded-lg border divide-y" style={{ borderColor: 'var(--border)' }}>
            {files.map((file, i) => (
              <motion.div
                key={`${file.name}-${i}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.08 + i * 0.05 }}
                className="px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11px]"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
                  <span className="font-mono truncate" style={{ color: file.updated ? 'var(--accent)' : 'var(--ink)' }}>
                    {file.name}
                  </span>
                </div>
                <span className="truncate text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                  {file.note}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function GitHubPRMockup({
  number = 14,
  title = 'feat: add responsive navbar',
  status = 'open',
  sourceBranch = 'feat/navbar',
  targetBranch = 'main',
  checksText = '3 / 3 checks passed',
  diffStats = '+24 -6',
  reviewAuthor = '@mentor',
  reviewComment = 'Clean layout and keyboard focus states. Ready to merge!',
}) {
  const isMerged = status === 'merged'
  const pillColor = isMerged ? 'var(--branch)' : 'var(--success)'
  const pillBg = isMerged ? 'var(--branch-soft)' : 'var(--success-soft)'
  const pillBorder = isMerged ? 'var(--branch)' : 'var(--success-border)'

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-xl border overflow-hidden shadow-xs"
      style={{ backgroundColor: 'var(--surface)', borderColor: isMerged ? 'var(--branch)' : 'var(--border)' }}
    >
      <div
        className="px-3.5 py-2.5 border-b flex items-start justify-between gap-2 flex-wrap"
        style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs sm:text-sm font-bold" style={{ color: 'var(--ink)' }}>
              {title}
            </span>
            <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
              #{number}
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
            <motion.span
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.22 }}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-semibold"
              style={{ color: pillColor, backgroundColor: pillBg, borderColor: pillBorder }}
            >
              {isMerged ? (
                <GitMerge className="w-3 h-3" aria-hidden="true" />
              ) : (
                <GitPullRequest className="w-3 h-3" aria-hidden="true" />
              )}
              <span>{isMerged ? 'Merged' : 'Open'}</span>
            </motion.span>
            <span className="font-mono px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
              {targetBranch}
            </span>
            <span style={{ color: 'var(--ink-muted)' }}>←</span>
            <span className="font-mono px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--branch-soft)', color: 'var(--branch)' }}>
              {sourceBranch}
            </span>
          </div>
        </div>

        <StatusPill label={diffStats} tone="accent" />
      </div>

      <div className="p-3.5 space-y-2.5">
        <div
          className="px-2.5 py-2 rounded-lg border flex items-center justify-between gap-2 text-xs"
          style={{ backgroundColor: 'var(--success-soft)', borderColor: 'var(--success-border)' }}
        >
          <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: 'var(--success)' }}>
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{checksText}</span>
          </span>
          <span className="font-mono text-[10px]" style={{ color: 'var(--success)' }}>
            CI build
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: 0.12 }}
          className="px-3 py-2 rounded-lg border text-xs space-y-1"
          style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: 'var(--ink)' }}>
            <MessageSquare className="w-3 h-3" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <span>{reviewAuthor}</span>
            <span className="font-normal" style={{ color: 'var(--ink-muted)' }}>
              reviewed
            </span>
          </div>
          <p className="text-[11px] leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            {reviewComment}
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

export function AnimatedCommandBridge({
  command,
  label,
  direction = 'right',
  tone = 'accent',
  active = true,
}) {
  const isRejected = direction === 'rejected'
  const palette = TONE_MAP[isRejected ? 'danger' : tone] || TONE_MAP.accent

  return (
    <div className="flex flex-col items-center justify-center gap-1.5 py-1 px-1">
      {command && (
        <span
          className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded border whitespace-nowrap"
          style={{
            backgroundColor: palette.bg,
            borderColor: palette.border,
            color: palette.fg,
          }}
        >
          {command}
        </span>
      )}

      <div className="flex items-center gap-1.5">
        {isRejected ? (
          <motion.div
            initial={{ x: -8, opacity: 0 }}
            animate={{ x: [0, 8, -3, 0], opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-full border text-[10px] font-mono font-bold"
            style={{ backgroundColor: 'var(--danger-soft)', borderColor: 'var(--danger-border)', color: 'var(--danger)' }}
          >
            <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>rejected</span>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: active ? 0.3 : 0.4, scale: 0.9 }}
            animate={active ? { opacity: 1, scale: 1, x: [0, 4, 0] } : { opacity: 0.45, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border"
            style={{
              backgroundColor: active ? palette.bg : 'var(--surface-subtle)',
              borderColor: active ? palette.border : 'var(--border)',
              color: active ? palette.fg : 'var(--ink-faint)',
            }}
          >
            {direction === 'bidirectional' ? (
              <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            ) : direction === 'down' ? (
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <>
                <ArrowRight className="w-3.5 h-3.5 hidden sm:block" aria-hidden="true" />
                <ArrowDown className="w-3.5 h-3.5 sm:hidden" aria-hidden="true" />
              </>
            )}
          </motion.div>
        )}
      </div>

      {label && (
        <span className="text-[10px] text-center font-medium" style={{ color: 'var(--ink-muted)' }}>
          {label}
        </span>
      )}
    </div>
  )
}
