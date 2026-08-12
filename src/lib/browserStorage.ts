export function getBrowserStorage(): Storage | undefined {
  if (typeof window === 'undefined') return undefined

  const storage = window.localStorage
  return typeof storage?.getItem === 'function' ? storage : undefined
}
