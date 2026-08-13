import { useSetAtom } from 'jotai'
import { searchOpenAtom } from '../../state/ui'
import { Icon } from '../ui/Icon'

export function SearchTrigger() {
  const openSearch = useSetAtom(searchOpenAtom)

  return (
    <button
      aria-label="Search documentation"
      className="search-trigger"
      onClick={() => openSearch(true)}
      type="button"
    >
      <Icon name="search" size={16} />
      <span>Search documentation</span>
      <kbd>Ctrl K</kbd>
    </button>
  )
}
