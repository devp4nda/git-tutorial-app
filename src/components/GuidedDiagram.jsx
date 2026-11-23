import {
  GitVsGithubDiagram,
  ReadmeFlowDiagram,
  SelectiveStagingDiagram,
  SetupDiagram,
  StudentCaseDiagram,
  TimelineDiagram,
  VersionControlDiagram,
} from './diagrams/IntroDiagrams'
import {
  HistoryDiffDiagram,
  InitCloneDiagram,
  ThreeSnapshotDiagram,
  UndoSafetyDiagram,
  UnstageDiagram,
} from './diagrams/CoreDiagrams'
import {
  BranchGraphDiagram,
  ConflictDemoDiagram,
  MergeFlowDiagram,
  PrDemoDiagram,
  PushDemoDiagram,
  RebaseMergeDiagram,
  RejectedPushDiagram,
  RevertResetDiagram,
  StashDemoDiagram,
  SyncDemoDiagram,
} from './diagrams/BranchRemoteDiagrams'

export default function GuidedDiagram({ diagram }) {
  if (!diagram) return null

  switch (diagram.kind) {
    case 'timeline':
      return <TimelineDiagram activeIndex={diagram.activeIndex} />
    case 'git-vs-github':
      return <GitVsGithubDiagram focus={diagram.focus} />
    case 'student-case':
      return <StudentCaseDiagram activeIndex={diagram.activeIndex} />
    case 'setup':
      return <SetupDiagram focus={diagram.focus} />
    case 'version-control':
      return <VersionControlDiagram mode={diagram.mode} />
    case 'readme-flow':
      return <ReadmeFlowDiagram stage={diagram.stage} />
    case 'selective-staging':
      return <SelectiveStagingDiagram stage={diagram.stage} />
    case 'init-clone':
      return <InitCloneDiagram mode={diagram.mode} />
    case 'three-snapshot':
      return <ThreeSnapshotDiagram stage={diagram.stage} />
    case 'unstage':
      return <UnstageDiagram unstaged={diagram.unstaged} />
    case 'history-diff':
      return <HistoryDiffDiagram selected={diagram.selected} />
    case 'undo-safety':
      return <UndoSafetyDiagram index={diagram.index} />
    case 'branch-graph':
      return <BranchGraphDiagram scenario={diagram.scenario} step={diagram.step} />
    case 'merge-flow':
      return <MergeFlowDiagram kindMode={diagram.kindMode} />
    case 'conflict-demo':
      return <ConflictDemoDiagram stage={diagram.stage} />
    case 'push-demo':
      return <PushDemoDiagram pushed={diagram.pushed} />
    case 'sync-demo':
      return <SyncDemoDiagram stage={diagram.stage} />
    case 'rejected-push':
      return <RejectedPushDiagram step={diagram.step} />
    case 'stash-demo':
      return <StashDemoDiagram stage={diagram.stage} />
    case 'revert-reset':
      return <RevertResetDiagram mode={diagram.mode} />
    case 'rebase-merge':
      return <RebaseMergeDiagram mode={diagram.mode} />
    case 'pr-demo':
      return <PrDemoDiagram step={diagram.step} />
    default:
      return null
  }
}
