import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
    gtag?: (...args: unknown[]) => void
  }
}

const GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim()

/**
 * SPA route tracking for Google Tag Manager (GTM-K5DR63NT in index.html).
 * Optional direct GA4 if VITE_GA_MEASUREMENT_ID is also set.
 */
export function Analytics() {
  const location = useLocation()

  useEffect(() => {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: 'page_view',
      page_title: document.title,
      page_location: window.location.href,
      page_path: location.pathname + location.search,
    })

    if (GA_ID && window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: document.title,
        page_location: window.location.href,
        page_path: location.pathname + location.search,
      })
    }
  }, [location.pathname, location.search])

  return null
}
