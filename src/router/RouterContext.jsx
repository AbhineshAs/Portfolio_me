import { useCallback, useEffect, useState } from 'react'
import { RouterContext, normalizePath, useRouter } from './useRouter'

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(window.location.pathname)
      setPath(next)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to) => {
    const [rawPathname, hash] = to.split('#')
    const targetPath = normalizePath(rawPathname || '/')
    const currentFull = window.location.pathname + window.location.hash

    if (currentFull === to) {
      if (hash) {
        const el = document.getElementById(hash)
        el?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    const applyUpdate = () => {
      window.history.pushState({}, '', to)
      setPath(targetPath)
    }

    const finishNavigation = () => {
      requestAnimationFrame(() => {
        if (hash) {
          const targetEl = document.getElementById(hash)
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'auto' })
            return
          }
        }
        window.scrollTo({ top: 0, behavior: 'auto' })
        const heading = document.getElementById('page-heading')
        heading?.focus({ preventScroll: true })
      })
    }

    if (
      typeof document !== 'undefined' &&
      'startViewTransition' in document &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const transition = document.startViewTransition(() => {
        applyUpdate()
      })
      transition.finished.finally(finishNavigation)
    } else {
      applyUpdate()
      finishNavigation()
    }
  }, [])

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

export function Link({ to, children, className, onClick, ...rest }) {
  const { path, navigate } = useRouter()
  const [targetPathname] = to.split('#')
  const isCurrent = normalizePath(targetPathname || '/') === path && !to.includes('#')

  const handleClick = (e) => {
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return
    }
    e.preventDefault()
    onClick?.(e)
    navigate(to)
  }

  return (
    <a
      href={to}
      className={className}
      aria-current={isCurrent ? 'page' : undefined}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  )
}
