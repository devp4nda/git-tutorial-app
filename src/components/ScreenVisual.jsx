import {
  GitVsGithubVisual,
  HistoryTimelineVisual,
  SetupChecklistVisual,
  WhyStudentsVisual,
} from './simulators/Phase0Visuals'
import {
  GitArchitectureVisual,
  SelectiveStagingVisual,
  VersionControlVisual,
} from './simulators/Phase1Visuals'
import {
  GuidedTerminalLab,
  InitVsCloneVisual,
  UnstageVisual,
} from './simulators/Phase2Visuals'
import { HistoryDiffVisual, UndoSafetyExplorer } from './simulators/Phase3Visuals'
import {
  BranchGraphVisual,
  MergeConflictLab,
  MergeFlowVisual,
} from './simulators/Phase4Visuals'
import {
  FetchVsPullLab,
  PushVisual,
  RejectedPushVisual,
} from './simulators/Phase5Visuals'
import {
  PullRequestCapstoneVisual,
  RebaseVsMergeVisual,
  RevertVsResetVisual,
  StashDrawerVisual,
} from './simulators/Phase6Visuals'

const MAP = {
  'p0-timeline': HistoryTimelineVisual,
  'p0-git-vs-github': GitVsGithubVisual,
  'p0-why-students': WhyStudentsVisual,
  'p0-setup': SetupChecklistVisual,
  'p1-version-control': VersionControlVisual,
  'p1-architecture': GitArchitectureVisual,
  'p1-selective-staging': SelectiveStagingVisual,
  'p2-init-clone': InitVsCloneVisual,
  'p2-terminal-lab': GuidedTerminalLab,
  'p2-unstage': UnstageVisual,
  'p3-history-diff': HistoryDiffVisual,
  'p3-undo-safety': UndoSafetyExplorer,
  'p4-branch-graph': BranchGraphVisual,
  'p4-merge-flow': MergeFlowVisual,
  'p4-conflict-lab': MergeConflictLab,
  'p5-push': PushVisual,
  'p5-sync-lab': FetchVsPullLab,
  'p5-rejected-push': RejectedPushVisual,
  'p6-stash': StashDrawerVisual,
  'p6-revert-reset': RevertVsResetVisual,
  'p6-rebase-merge': RebaseVsMergeVisual,
  'p6-pr-capstone': PullRequestCapstoneVisual,
}

export default function ScreenVisual({ type, practiceProps }) {
  if (type === 'p0-setup') {
    return (
      <SetupChecklistVisual
        checked={practiceProps?.setupChecklist}
        onToggle={practiceProps?.onToggleSetup}
        onRestart={practiceProps?.onRestartSetup}
      />
    )
  }

  if (type === 'p2-terminal-lab') {
    return (
      <GuidedTerminalLab
        labState={practiceProps?.terminalLabState}
        onLabStateChange={practiceProps?.onTerminalLabStateChange}
        onRestartPractice={practiceProps?.onRestartTerminal}
      />
    )
  }

  if (type === 'p6-pr-capstone') {
    return (
      <PullRequestCapstoneVisual
        checked={practiceProps?.capstoneChecklist}
        onToggle={practiceProps?.onToggleCapstone}
        onRestart={practiceProps?.onRestartCapstone}
      />
    )
  }

  const Component = MAP[type]
  if (!Component) return null
  return <Component />
}
