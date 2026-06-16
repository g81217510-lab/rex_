import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import brandImage from '../../mm_REX.png'

import { SettingsPanel } from '@/components/SettingsPanel'
import { useAdminStore } from '@/store/useAdminStore'
import { useSiteStore } from '@/store/useSiteStore'

const inputClassName =
  'w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-white/25'

export default function Admin() {
  const {
    isAuthenticated,
    hasPassword,
    isBusy,
    error,
    ensureInitialState,
    setPassword,
    login,
    logout,
  } = useAdminStore()

  const siteStore = useSiteStore()

  const [password, setPasswordValue] = useState('')
  const [confirm, setConfirm] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [newConfirm, setNewConfirm] = useState('')
  const [uploadError, setUploadError] = useState<string | null>(null)

  useEffect(() => {
    ensureInitialState()
  }, [ensureInitialState])

  const pageTitle = useMemo(() => (isAuthenticated ? 'لوحة الإدارة' : 'تسجيل الدخول'), [
    isAuthenticated,
  ])

  const formHint = useMemo(() => {
    if (isAuthenticated) {
      return 'عدّل المحتوى والألوان وأضف أعمالك (صور/فيديو) من جهازك، وسيتم حفظ كل شيء محلياً.'
    }

    if (!hasPassword) {
      return 'قم بإنشاء كلمة مرور لأول مرة للوصول إلى لوحة الإدارة.'
    }

    return 'أدخل كلمة المرور للدخول إلى لوحة الإدارة.'
  }, [hasPassword, isAuthenticated])

  async function handleSetup() {
    if (!password.trim()) return
    if (password !== confirm) return
    await setPassword(password)
    setPasswordValue('')
    setConfirm('')
  }

  async function handleLogin() {
    if (!password.trim()) return
    await login(password)
    setPasswordValue('')
  }

  async function handleChangePassword() {
    if (!newPassword.trim()) return
    if (newPassword !== newConfirm) return
    await setPassword(newPassword)
    setNewPassword('')
    setNewConfirm('')
  }

  return (
    <div className="relative min-h-screen text-white">
      <div
        className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat bg-fixed opacity-55"
        style={{ backgroundImage: `url(${brandImage})` }}
      />
      <div className="fixed inset-0 -z-10 bg-[#05010a]/80" />

      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10">
        <header className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.45em] text-white/55">REX</p>
            <h1 className="mt-3 text-3xl font-semibold text-white md:text-4xl">{pageTitle}</h1>
            <p className="mt-2 text-sm leading-7 text-white/65">{formHint}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className="rounded-full border border-white/15 bg-black/20 px-5 py-3 text-sm text-white transition hover:bg-white/10"
            >
              رجوع للموقع
            </Link>
            {isAuthenticated && (
              <button
                type="button"
                onClick={logout}
                className="rounded-full border border-red-400/20 bg-red-500/10 px-5 py-3 text-sm text-red-100 transition hover:bg-red-500/15"
              >
                تسجيل خروج
              </button>
            )}
          </div>
        </header>

        {!isAuthenticated && (
          <div className="mt-10 max-w-xl rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
            {error && <p className="mb-4 rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-100">{error}</p>}

            <label className="block space-y-2">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
                كلمة المرور
              </span>
              <input
                type="password"
                className={inputClassName}
                value={password}
                onChange={(event) => setPasswordValue(event.target.value)}
              />
            </label>

            {!hasPassword && (
              <label className="mt-4 block space-y-2">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
                  تأكيد كلمة المرور
                </span>
                <input
                  type="password"
                  className={inputClassName}
                  value={confirm}
                  onChange={(event) => setConfirm(event.target.value)}
                />
                {confirm && password !== confirm && (
                  <p className="text-sm text-red-200">التأكيد غير مطابق.</p>
                )}
              </label>
            )}

            <button
              type="button"
              disabled={isBusy || !password.trim() || (!hasPassword && password !== confirm)}
              onClick={hasPassword ? handleLogin : handleSetup}
              className="mt-6 w-full rounded-full bg-white px-5 py-3 text-sm font-medium text-[#140521] transition disabled:opacity-50"
            >
              {hasPassword ? 'دخول' : 'حفظ وفتح الإدارة'}
            </button>
          </div>
        )}

        {isAuthenticated && (
          <div className="mt-10 space-y-10">
            <div className="max-w-xl rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-sm font-medium text-white">تغيير كلمة المرور</p>
              <div className="mt-4 space-y-4">
                <label className="block space-y-2">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
                    كلمة مرور جديدة
                  </span>
                  <input
                    type="password"
                    className={inputClassName}
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                  />
                </label>
                <label className="block space-y-2">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
                    تأكيد كلمة المرور
                  </span>
                  <input
                    type="password"
                    className={inputClassName}
                    value={newConfirm}
                    onChange={(event) => setNewConfirm(event.target.value)}
                  />
                  {newConfirm && newPassword !== newConfirm && (
                    <p className="text-sm text-red-200">التأكيد غير مطابق.</p>
                  )}
                </label>
                <button
                  type="button"
                  disabled={isBusy || !newPassword.trim() || newPassword !== newConfirm}
                  onClick={handleChangePassword}
                  className="w-full rounded-full border border-white/15 bg-black/20 px-5 py-3 text-sm text-white transition hover:bg-white/10 disabled:opacity-50"
                >
                  تحديث كلمة المرور
                </button>
              </div>
            </div>

            {uploadError && (
              <p className="max-w-3xl rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-100">
                {uploadError}
              </p>
            )}

            <SettingsPanel
              content={siteStore.content}
              isOpen
              onClose={() => undefined}
              onUpdateField={siteStore.updateField}
              onUpdateContactField={siteStore.updateContactField}
              onUpdateThemeField={siteStore.updateThemeField}
              onUpdateService={siteStore.updateService}
              onUpdateMediaItem={siteStore.updateMediaItem}
              onSetMediaFile={(id, file) => {
                setUploadError(null)
                siteStore
                  .setMediaFile(id, file)
                  .catch(() => setUploadError('تعذر حفظ الملف. جرّب ملفاً أصغر أو حاول مرة أخرى.'))
              }}
              onAddMediaItem={siteStore.addMediaItem}
              onRemoveMediaItem={siteStore.removeMediaItem}
              onReset={siteStore.resetContent}
              variant="page"
            />
          </div>
        )}
      </div>
    </div>
  )
}
