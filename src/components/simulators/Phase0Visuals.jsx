import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeftRight,
  Briefcase,
  CheckCircle2,
  Cloud,
  Globe,
  HardDrive,
  Laptop,
  Rocket,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Users,
} from 'lucide-react'

const MILESTONES = [
  {
    year: '2005',
    short: 'Git Born',
    title: 'Linus Torvalds creates Git',
    tag: 'The Local Engine',
    icon: Terminal,
    points: [
      'Built in weeks to manage thousands of Linux contributors.',
      'Fast, free, and tracks full history offline on your own computer.',
    ],
  },
  {
    year: '2008',
    short: 'GitHub',
    title: 'GitHub launches in San Francisco',
    tag: 'The Cloud Platform',
    icon: Cloud,
    points: [
      'Wrapped Git in a welcoming website for sharing Repositories.',
      'Popularized Pull Requests and visual team code review.',
    ],
  },
  {
    year: '2018',
    short: 'Free Private',
    title: 'Unlimited Private Repos Go Free',
    tag: 'Student Friendly',
    icon: ShieldCheck,
    points: [
      'Following Microsoft’s acquisition, private repositories became free for individuals.',
      'Students can store private class projects and assignments at zero cost.',
    ],
  },
  {
    year: 'Today',
    short: '100M+ Devs',
    title: 'Global Industry Standard',
    tag: 'Essential Literacy',
    icon: Globe,
    points: [
      'Over 100 million developers, students, and researchers use GitHub daily.',
      'Core workflow expected across startups, universities, and tech companies.',
    ],
  },
]

export function HistoryTimelineVisual() {
  const [idx, setIdx] = useState(0)
  const current = MILESTONES[idx]
  const Icon = current.icon

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {MILESTONES.map((m, i) => {
          const active = i === idx
          return (
            <button
              key={m.year}
              onClick={() => setIdx(i)}
              className={`relative p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                active
                  ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-500/15 shadow-xs'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className={`font-mono text-base font-extrabold ${active ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-900 dark:text-slate-100'}`}>
                {m.year}
              </div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                {m.short}
              </div>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.year}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-5 items-start"
        >
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Icon className="w-6 h-6" />
          </div>
          <div className="space-y-2.5 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">{current.title}</h4>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                {current.tag}
              </span>
            </div>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {current.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-indigo-500 font-bold mt-0.5">•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

const ANALOGIES = [
  {
    label: 'Camera vs. Google Photos',
    gitBadge: 'Camera App',
    gitDesc: 'Takes and saves snapshots directly on your device—works completely offline.',
    ghBadge: 'Google Photos',
    ghDesc: 'Cloud website where you upload snapshots to back them up and share with others.',
  },
  {
    label: 'Email vs. Gmail',
    gitBadge: 'Email System',
    gitDesc: 'The underlying open-source engine installed on your PC that tracks your history.',
    ghBadge: 'Gmail (Service)',
    ghDesc: 'The most popular online hosting platform built around Git (like GitLab or Bitbucket).',
  },
  {
    label: 'Kitchen vs. Cookbook Hub',
    gitBadge: 'Your Kitchen',
    gitDesc: 'Where you privately test recipe edits and log each version on your own counter.',
    ghBadge: 'Shared Cookbook',
    ghDesc: 'Where chefs publish recipes, review improvements, and collaborate together.',
  },
]

export function GitVsGithubVisual() {
  const [anIdx, setAnIdx] = useState(0)
  const a = ANALOGIES[anIdx]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Analogy:</span>
        {ANALOGIES.map((item, i) => (
          <button
            key={item.label}
            onClick={() => setAnIdx(i)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              i === anIdx
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
        <div className="p-6 rounded-2xl bg-indigo-50/60 dark:bg-indigo-500/10 border-2 border-indigo-200 dark:border-indigo-500/40 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                <Laptop className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-extrabold text-indigo-700 dark:text-indigo-300">Git</div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Local Engine · Offline</div>
              </div>
            </div>
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300">
              {a.gitBadge}
            </span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{a.gitDesc}</p>
        </div>

        <div className="hidden md:flex flex-col items-center gap-1 text-slate-400">
          <ArrowLeftRight className="w-6 h-6 text-indigo-500" />
          <span className="font-mono text-[11px] font-semibold">push / pull</span>
        </div>

        <div className="p-6 rounded-2xl bg-emerald-50/60 dark:bg-emerald-500/10 border-2 border-emerald-200 dark:border-emerald-500/40 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <Cloud className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-extrabold text-emerald-700 dark:text-emerald-300">GitHub</div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Cloud Platform · Online</div>
              </div>
            </div>
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300">
              {a.ghBadge}
            </span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{a.ghDesc}</p>
        </div>
      </div>
    </div>
  )
}

const STUDENT_CASES = [
  {
    title: 'Backup Safety',
    icon: HardDrive,
    withoutTitle: 'One crash wipes the project',
    withoutText: 'Your "Final_v4.zip" disappears if your laptop breaks right before submission.',
    withTitle: 'Instant cloud recovery',
    withText: 'Every Commit lives safely on GitHub—download onto any computer in seconds.',
  },
  {
    title: 'Group Projects',
    icon: Users,
    withoutTitle: 'Zip-file & copy-paste chaos',
    withoutText: 'Teammates send files in group chat and accidentally overwrite each other’s code.',
    withTitle: 'Clean parallel collaboration',
    withText: 'Each member works on a Branch; GitHub merges edits cleanly and tracks contributions.',
  },
  {
    title: 'Job Portfolio',
    icon: Briefcase,
    withoutTitle: 'Unverified resume bullets',
    withoutText: 'Saying "I know Python" gives recruiters zero proof of what you can build.',
    withTitle: 'Living proof of skill',
    withText: 'Your public GitHub profile showcases real projects, clean code, and consistent growth.',
  },
  {
    title: 'Industry Ready',
    icon: Rocket,
    withoutTitle: 'Day-one internship shock',
    withoutText: 'New grads freeze when asked to clone a Repository and open a Pull Request.',
    withTitle: 'Fluent from day one',
    withText: 'Practicing in class builds the exact workflow used on real engineering teams.',
  },
]

export function WhyStudentsVisual() {
  const [selected, setSelected] = useState(0)
  const cur = STUDENT_CASES[selected]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {STUDENT_CASES.map((item, i) => {
          const Icon = item.icon
          const active = i === selected
          return (
            <button
              key={item.title}
              onClick={() => setSelected(i)}
              className={`p-3.5 rounded-2xl border-2 flex items-center gap-2.5 text-left transition-all cursor-pointer ${
                active
                  ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-sm font-bold">{item.title}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={cur.title}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div className="p-5 rounded-2xl bg-rose-50/60 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Without GitHub
            </span>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">{cur.withoutTitle}</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{cur.withoutText}</p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              With GitHub
            </span>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">{cur.withTitle}</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{cur.withText}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

const SETUP_STEPS = [
  'Open github.com/signup — enter email, password, and a clean username.',
  'Complete the verification puzzle and enter the 8-digit email code.',
  'Click "Continue for free" (unlimited public & private repositories).',
  'Install Git from git-scm.com (default Windows options work great).',
  'Open Terminal and run git --version to confirm Git responds.',
]

const TERMINAL_CMDS = [
  { cmd: 'pwd', desc: 'Print current folder path' },
  { cmd: 'ls', desc: 'List files in this folder' },
  { cmd: 'cd demo', desc: 'Move into folder "demo"' },
  { cmd: 'cd ..', desc: 'Go up one parent folder' },
  { cmd: 'mkdir app', desc: 'Create a new folder "app"' },
  { cmd: 'clear', desc: 'Clear the terminal screen' },
]

export function SetupChecklistVisual({ checked, onToggle, onRestart }) {
  const [localChecked, setLocalChecked] = useState([false, false, false, false, false])
  const items = Array.isArray(checked) ? checked : localChecked

  const toggle = (i) => {
    if (onToggle) onToggle(i)
    else setLocalChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
  }

  const restart = () => {
    if (onRestart) onRestart()
    else setLocalChecked([false, false, false, false, false])
  }

  const doneCount = items.filter(Boolean).length

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-5">
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">5-Step Setup Checklist</h4>
            <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {doneCount} / {SETUP_STEPS.length} completed
            </span>
          </div>
          <button
            type="button"
            onClick={restart}
            disabled={doneCount === 0}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-40 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Restart practice
          </button>
        </div>
        <div className="space-y-2">
          {SETUP_STEPS.map((step, i) => (
            <button
              type="button"
              role="checkbox"
              aria-checked={items[i]}
              key={i}
              onClick={() => toggle(i)}
              className={`w-full text-left p-3 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                items[i]
                  ? 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/40'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
              }`}
            >
              <CheckCircle2
                aria-hidden="true"
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  items[i] ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-300 dark:text-slate-600'
                }`}
              />
              <span
                className={`text-sm ${
                  items[i]
                    ? 'line-through text-slate-400 dark:text-slate-500'
                    : 'text-slate-700 dark:text-slate-200 font-medium'
                }`}
              >
                {step}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">6 Essential Terminal Commands</h4>
        <div className="grid grid-cols-2 gap-2.5">
          {TERMINAL_CMDS.map((item) => (
            <div
              key={item.cmd}
              className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
            >
              <div className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
                {item.cmd}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.desc}</div>
            </div>
          ))}
        </div>

        <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-300 dark:border-amber-500/40 space-y-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            Shared Computer Lab Reminder
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
            On a shared lab PC, use <code className="font-mono font-bold">git config --local user.name</code> inside your own folder so commits credit you—and complete the <strong>Workshop Guide (W) → Cleanup</strong> checklist before leaving.
          </p>
        </div>
      </div>
    </div>
  )
}
