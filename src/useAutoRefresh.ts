import { useEffect } from 'react'

// Reloads the page when a newer deploy is published (version.json build id differs).
// Checks on load, tab focus/visibility, and every 5 minutes. Does nothing in dev.
export function useAutoRefresh() {
  useEffect(() => {
    if (import.meta.env.DEV) return
    const check = async () => {
      try {
        const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' })
        if (!res.ok) return
        const { build } = await res.json()
        if (build && build !== __BUILD_ID__) window.location.reload()
      } catch { /* offline: ignore */ }
    }
    const onVisible = () => { if (document.visibilityState === 'visible') check() }
    // A stale index.html can point at deleted hashed assets: reload to recover.
    const onPreloadError = () => window.location.reload()
    check()
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('focus', check)
    window.addEventListener('vite:preloadError', onPreloadError)
    const id = window.setInterval(check, 5 * 60 * 1000)
    return () => {
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('focus', check)
      window.removeEventListener('vite:preloadError', onPreloadError)
      window.clearInterval(id)
    }
  }, [])
}
