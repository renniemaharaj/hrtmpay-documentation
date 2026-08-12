import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

function createMemoryStorage(): Storage {
  const values = new Map<string, string>()

  return {
    get length() {
      return values.size
    },
    clear: () => values.clear(),
    getItem: (key) => values.get(key) ?? null,
    key: (index) => [...values.keys()][index] ?? null,
    removeItem: (key) => values.delete(key),
    setItem: (key, value) => values.set(key, value),
  }
}

Object.defineProperty(window, 'localStorage', {
  configurable: true,
  value: createMemoryStorage(),
})

afterEach(() => {
  cleanup()
  window.location.hash = ''
  window.localStorage.clear()
})

Object.defineProperty(window, 'scrollTo', { value: vi.fn(), writable: true })
Object.defineProperty(window, 'requestAnimationFrame', {
  value: (callback: FrameRequestCallback): number => {
    callback(0)
    return 1
  },
  writable: true,
})
Object.defineProperty(Element.prototype, 'scrollIntoView', { value: vi.fn(), writable: true })
