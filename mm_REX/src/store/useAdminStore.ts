import { create } from 'zustand'

import { hashPassword } from '@/utils/crypto'

const PASSWORD_KEY = 'rex-admin-password-hash-v1'
const AUTH_KEY = 'rex-admin-auth-v1'

function loadPasswordHash() {
  if (typeof window === 'undefined') return null
  return window.localStorage.getItem(PASSWORD_KEY)
}

function savePasswordHash(hash: string) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(PASSWORD_KEY, hash)
}

function loadAuthFlag() {
  if (typeof window === 'undefined') return false
  return window.localStorage.getItem(AUTH_KEY) === '1'
}

function saveAuthFlag(value: boolean) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(AUTH_KEY, value ? '1' : '0')
}

type AdminStore = {
  isAuthenticated: boolean
  hasPassword: boolean
  isBusy: boolean
  error: string | null
  ensureInitialState: () => void
  setPassword: (password: string) => Promise<boolean>
  login: (password: string) => Promise<boolean>
  logout: () => void
}

export const useAdminStore = create<AdminStore>((set) => ({
  isAuthenticated: false,
  hasPassword: false,
  isBusy: false,
  error: null,
  ensureInitialState: () => {
    const hash = loadPasswordHash()
    set({
      hasPassword: Boolean(hash),
      isAuthenticated: loadAuthFlag(),
    })
  },
  setPassword: async (password) => {
    if (!password.trim()) {
      set({ error: 'أدخل كلمة مرور صحيحة.' })
      return false
    }

    set({ isBusy: true, error: null })
    try {
      const hash = await hashPassword(password)
      savePasswordHash(hash)
      saveAuthFlag(true)
      set({ hasPassword: true, isAuthenticated: true, isBusy: false })
      return true
    } catch {
      set({ error: 'تعذر حفظ كلمة المرور. حاول مرة أخرى.', isBusy: false })
      return false
    }
  },
  login: async (password) => {
    const savedHash = loadPasswordHash()
    if (!savedHash) {
      set({ error: 'لم يتم إعداد كلمة مرور بعد.' })
      return false
    }

    set({ isBusy: true, error: null })
    try {
      const hash = await hashPassword(password)
      const ok = hash === savedHash
      saveAuthFlag(ok)
      set({ isAuthenticated: ok, isBusy: false, error: ok ? null : 'كلمة المرور غير صحيحة.' })
      return ok
    } catch {
      set({ error: 'حدث خطأ أثناء تسجيل الدخول.', isBusy: false })
      return false
    }
  },
  logout: () => {
    saveAuthFlag(false)
    set({ isAuthenticated: false, error: null })
  },
}))
