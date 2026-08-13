import { useEffect, useRef, type ChangeEvent } from 'react'
import { useAtom } from 'jotai'
import { useNavigate } from 'react-router-dom'
import { pageHref } from '../../lib/routing'
import { searchDocumentation } from '../../lib/search'
import { searchOpenAtom, searchQueryAtom } from '../../state/ui'
import type { SearchResult } from '../../types/documentation'
import { Icon } from '../ui/Icon'

export function SearchDialog() {
  const navigate = useNavigate()
  const [searchOpen, setSearchOpen] = useAtom(searchOpenAtom)
  const [query, setQuery] = useAtom(searchQueryAtom)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus()
  }, [searchOpen])

  if (!searchOpen) return null

  const results = searchDocumentation(query)
  const close = (): void => {
    setSearchOpen(false)
    setQuery('')
  }
  const selectResult = (result: SearchResult): void => {
    void navigate(pageHref(result.pageSlug, result.section))
    close()
  }
  const updateQuery = (event: ChangeEvent<HTMLInputElement>): void => setQuery(event.target.value)

  return (
    <div className="dialog-backdrop">
      <div
        aria-label="Search documentation"
        aria-modal="true"
        className="search-dialog"
        role="dialog"
      >
        <div className="dialog-input">
          <Icon name="search" />
          <input
            aria-label="Search query"
            onChange={updateQuery}
            placeholder="Search documentation..."
            ref={inputRef}
            value={query}
          />
          <button onClick={close} type="button">
            Esc
          </button>
        </div>
        <div className="results">
          {results.length > 0 ? (
            results.map((result) => (
              <button
                key={`${result.pageSlug}-${result.section ?? 'page'}`}
                onClick={() => selectResult(result)}
                type="button"
              >
                <span>{result.title}</span>
                <small>{result.context}</small>
                <Icon name="next" size={15} />
              </button>
            ))
          ) : (
            <p>No matching documentation found.</p>
          )}
        </div>
        <div className="dialog-footer">Type to search. Select a result to open it.</div>
      </div>
    </div>
  )
}
