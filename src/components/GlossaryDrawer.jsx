import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, Search, X } from 'lucide-react'
import { GLOSSARY } from '../data/curriculum'

function getFocusableElements(container) {
  if (!container) return []
  return Array.from(
    container.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  )
}

export default function GlossaryDrawer({
  open,
  onClose,
  highlightTerm,
  openRequestId,
  returnFocusRef,
}) {
  const [query, setQuery] = useState('')
  const dialogRef = useRef(null)
  const searchInputRef = useRef(null)
  const termRefs = useRef({})
  const wasOpenRef = useRef(false)

  // Clear previous search when a user selects a specific term inside a lesson
  useEffect(() => {
    if (open && highlightTerm) {
      setQuery('')
    }
  }, [open, highlightTerm, openRequestId])

  // Move focus into drawer on open, scroll highlighted term into view, restore exact opener focus on close
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true
      const timer = setTimeout(() => {
        if (highlightTerm && termRefs.current[highlightTerm]) {
          termRefs.current[highlightTerm].scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
          })
        }
        searchInputRef.current?.focus()
      }, 60)
      return () => clearTimeout(timer)
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false
      const opener = returnFocusRef?.current
      if (opener && typeof opener.focus === 'function' && document.contains(opener)) {
        opener.focus()
      }
    }
  }, [open, highlightTerm, openRequestId, returnFocusRef])

  // Trap Tab / Shift+Tab inside the Glossary dialog while open
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e) => {
      if (e.key !== 'Tab') return
      const focusables = getFocusableElements(dialogRef.current)
      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (e.shiftKey) {
        if (active === first || !dialogRef.current?.contains(active)) {
          e.preventDefault()
          last.focus()
        }
      } else if (active === last || !dialogRef.current?.contains(active)) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  const filtered = GLOSSARY.filter(
    (g) =>
      g.term.toLowerCase().includes(query.toLowerCase()) ||
      g.definition.toLowerCase().includes(query.toLowerCase()) ||
      g.example.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs"
          />
          <motion.aside
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="glossary-drawer-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md border-l shadow-2xl flex flex-col"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
          >
            <div className="px-6 py-5 border-b flex items-center justify-between" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-2.5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="glossary-drawer-title" className="text-base font-bold">
                    Official Git &amp; GitHub Glossary
                  </h2>
                  <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                    10 core terms · Press <kbd className="font-mono px-1 rounded" style={{ backgroundColor: 'var(--surface-subtle)' }}>Esc</kbd> to close
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg transition-colors cursor-pointer"
                style={{ color: 'var(--ink-muted)' }}
                aria-label="Close glossary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-3.5 border-b" style={{ borderColor: 'var(--border)' }}>
              <label htmlFor="glossary-search" className="sr-only">
                Search official Git and GitHub terms
              </label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--ink-faint)' }} aria-hidden="true" />
                <input
                  id="glossary-search"
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search a term or command..."
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--border)',
                    color: 'var(--ink)',
                  }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {filtered.map((item) => {
                const isHighlighted = highlightTerm && item.term === highlightTerm
                return (
                  <div
                    key={item.term}
                    ref={(el) => {
                      termRefs.current[item.term] = el
                    }}
                    tabIndex={-1}
                    data-glossary-term={item.term}
                    className="p-4 rounded-xl border-2 transition-colors"
                    style={{
                      backgroundColor: isHighlighted ? 'var(--accent-soft)' : 'var(--bg)',
                      borderColor: isHighlighted ? 'var(--accent)' : 'var(--border)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold">{item.term}</h3>
                      <span
                        className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: 'var(--surface-subtle)', color: 'var(--ink-muted)' }}
                      >
                        {item.category}
                      </span>
                    </div>
                    <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                      {item.definition}
                    </p>
                    <div className="mt-2 pt-2 border-t flex items-center gap-1.5 text-xs" style={{ borderColor: 'var(--border)' }}>
                      <span style={{ color: 'var(--ink-faint)' }}>Related:</span>
                      <code className="font-mono font-semibold" style={{ color: 'var(--accent)' }}>
                        {item.example}
                      </code>
                    </div>
                  </div>
                )
              })}
              {filtered.length === 0 && (
                <div className="text-center py-8 space-y-2">
                  <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
                    No terms match &ldquo;{query}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-xs font-bold hover:underline cursor-pointer"
                    style={{ color: 'var(--accent)' }}
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
