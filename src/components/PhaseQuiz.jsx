import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react'

export default function PhaseQuiz({ phase, answers, onAnswer, presenterMode }) {
  const answeredCount = phase.quiz.filter((_, idx) => answers[`${phase.id}-${idx}`] !== undefined).length
  const correctCount = phase.quiz.filter((q, idx) => answers[`${phase.id}-${idx}`] === q.answer).length

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <HelpCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className={`${presenterMode ? 'text-2xl' : 'text-xl'} font-extrabold`}>
              Phase {phase.id} Quick Check-In
            </h3>
            <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
              Confirm what you just saw before moving on.
            </p>
          </div>
        </div>
        <span
          className="font-mono text-sm font-bold px-3.5 py-1.5 rounded-full border"
          style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
        >
          {correctCount} / {phase.quiz.length} correct {answeredCount < phase.quiz.length ? '' : '✓'}
        </span>
      </div>

      <div className="space-y-4">
        {phase.quiz.map((item, qIdx) => {
          const key = `${phase.id}-${qIdx}`
          const picked = answers[key]
          const isCorrect = picked === item.answer

          return (
            <div
              key={key}
              className="p-5 sm:p-6 rounded-2xl border space-y-3.5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className={`${presenterMode ? 'text-lg' : 'text-base'} font-bold`}>
                {qIdx + 1}. {item.q}
              </div>
              <div className="space-y-2">
                {item.options.map((opt, oIdx) => {
                  const chosen = picked === oIdx
                  const right = oIdx === item.answer

                  let bg = 'var(--bg)'
                  let border = 'var(--border)'
                  let color = 'var(--ink)'

                  if (picked !== undefined) {
                    if (right) {
                      bg = 'var(--success-soft)'
                      border = 'var(--success)'
                    } else if (chosen) {
                      bg = 'var(--danger-soft)'
                      border = 'var(--danger)'
                    } else {
                      color = 'var(--ink-faint)'
                    }
                  }

                  return (
                    <button
                      type="button"
                      key={oIdx}
                      aria-pressed={chosen}
                      onClick={() => onAnswer(key, oIdx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        presenterMode ? 'text-base' : 'text-sm'
                      } ${picked !== undefined && right ? 'font-bold' : 'font-medium'}`}
                      style={{ backgroundColor: bg, borderColor: border, color }}
                    >
                      <span>{opt}</span>
                      {picked !== undefined && right && (
                        <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: 'var(--success)' }} aria-label="Correct answer" />
                      )}
                      {picked !== undefined && chosen && !right && (
                        <XCircle className="w-5 h-5 shrink-0" style={{ color: 'var(--danger)' }} aria-label="Incorrect choice" />
                      )}
                    </button>
                  )
                })}
              </div>

              {picked !== undefined && (
                <div
                  role="status"
                  aria-live="polite"
                  className="px-4 py-3 rounded-xl text-sm font-medium border"
                  style={{
                    backgroundColor: isCorrect ? 'var(--success-soft)' : 'var(--warning-soft)',
                    borderColor: isCorrect ? 'var(--success-border)' : 'var(--warning-border)',
                    color: isCorrect ? 'var(--success)' : 'var(--warning)',
                  }}
                >
                  {isCorrect ? 'Correct! ' : 'Not quite — '}
                  {item.explanation}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
