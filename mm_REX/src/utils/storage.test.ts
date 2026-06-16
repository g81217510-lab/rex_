// @vitest-environment jsdom

import { describe, expect, it, beforeEach } from 'vitest'

import { STORAGE_KEY, clearSiteContent, loadSiteContent, saveSiteContent } from '@/utils/storage'

const mockContent = {
  heroTitle: 'عنوان',
  heroDescription: 'وصف',
  aboutText: 'نبذة',
  projectText: 'مشروع',
  services: ['خدمة 1', 'خدمة 2'],
  contact: {
    phone: '123',
    email: 'mail@test.dev',
  },
  mediaItems: [],
  theme: {
    primary: '#111111',
    secondary: '#eeeeee',
    surface: '#090909',
    overlayOpacity: 0.7,
  },
}

describe('storage utils', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('يحفظ البيانات ويسترجعها من localStorage', () => {
    saveSiteContent(mockContent)

    expect(window.localStorage.getItem(STORAGE_KEY)).toContain('عنوان')
    expect(loadSiteContent()).toEqual(mockContent)
  })

  it('يعيد null عند وجود بيانات غير صالحة', () => {
    window.localStorage.setItem(STORAGE_KEY, '{invalid-json}')

    expect(loadSiteContent()).toBeNull()
  })

  it('يحذف البيانات المحفوظة', () => {
    saveSiteContent(mockContent)
    clearSiteContent()

    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull()
  })
})
