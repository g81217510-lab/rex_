import type { SiteContent } from '@/types/site'

const STORAGE_KEY = 'rex-site-content-v1'

export function loadSiteContent(): SiteContent | null {
  if (typeof window === 'undefined') {
    return null
  }

  const saved = window.localStorage.getItem(STORAGE_KEY)

  if (!saved) {
    return null
  }

  try {
    return JSON.parse(saved) as SiteContent
  } catch {
    return null
  }
}

export function saveSiteContent(content: SiteContent) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content))
}

export function clearSiteContent() {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.removeItem(STORAGE_KEY)
}

export { STORAGE_KEY }
