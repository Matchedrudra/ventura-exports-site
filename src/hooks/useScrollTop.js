import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/**
 * On navigation: scroll to top, or — when a button asked for a section via
 * `state.scrollTo` — to that element (retrying briefly, since routes are
 * lazy-loaded). URLs stay clean; an old bookmarked `#fragment` is redirected
 * to the plain page. Keyboard focus moves to <main> so screen-reader and
 * keyboard users land on the new page.
 */
export function useScrollTop() {
  const { pathname, search, hash, state, key } = useLocation()
  const navigate = useNavigate()
  const firstRender = useRef(true)
  const prevPath = useRef(pathname)

  useEffect(() => {
    if (hash) {
      navigate({ pathname, search }, { replace: true, state })
      return
    }

    let cancelled = false
    let timer = 0
    const samePage = prevPath.current === pathname && !firstRender.current
    prevPath.current = pathname
    const target = state?.scrollTo

    if (target) {
      let tries = 0
      const go = () => {
        if (cancelled) return
        const el = document.getElementById(target)
        if (el) {
          const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 84)
          if (window.__lenis) {
            // Lenis re-measures on a delay; without this it clamps to the previous page's height.
            window.__lenis.resize()
            window.__lenis.scrollTo(top, samePage ? { duration: 1.2 } : { immediate: true, force: true })
          } else {
            window.scrollTo({ top, left: 0, behavior: samePage ? 'smooth' : 'auto' })
          }
        } else if (tries < 25) {
          tries += 1
          timer = window.setTimeout(go, 80)
        }
      }
      go()
    } else if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true, force: true })
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }

    // Skip focus juggling on the initial load — only on navigations.
    if (firstRender.current) {
      firstRender.current = false
    } else {
      const main = document.getElementById('main')
      if (main) {
        main.setAttribute('tabindex', '-1')
        main.focus({ preventScroll: true })
        main.addEventListener('blur', () => main.removeAttribute('tabindex'), { once: true })
      }
    }

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [pathname, search, hash, state, key, navigate])
}
