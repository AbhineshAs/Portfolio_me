import { createContext, useContext } from 'react'

export const RouterContext = createContext({
  path: '/',
  navigate: () => {},
})

export function useRouter() {
  return useContext(RouterContext)
}

export function normalizePath(rawPath) {
  if (!rawPath || rawPath === '/') return '/'
  const [clean] = rawPath.split('#')
  const trimmed = clean.replace(/\/+$/, '')
  return trimmed || '/'
}
