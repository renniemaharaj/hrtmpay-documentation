import { atom } from 'jotai'
import { getBrowserStorage } from '../lib/browserStorage'

function getInitialTheme(): boolean {
  return getBrowserStorage()?.getItem('hr-docs-theme') === 'dark'
}

export const sidebarOpenAtom = atom(false)
export const searchOpenAtom = atom(false)
export const searchQueryAtom = atom('')
export const darkThemeAtom = atom(getInitialTheme())
