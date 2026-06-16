import type { ReactNode } from 'react'

import { Plus, RotateCcw, Trash2, X } from 'lucide-react'

import type { PortfolioMediaItem, SiteContent } from '@/types/site'

type SettingsPanelProps = {
  content: SiteContent
  isOpen: boolean
  onClose: () => void
  onUpdateField: <K extends keyof SiteContent>(field: K, value: SiteContent[K]) => void
  onUpdateContactField: <K extends keyof SiteContent['contact']>(
    field: K,
    value: SiteContent['contact'][K],
  ) => void
  onUpdateThemeField: <K extends keyof SiteContent['theme']>(
    field: K,
    value: SiteContent['theme'][K],
  ) => void
  onUpdateService: (index: number, value: string) => void
  onUpdateMediaItem: (id: string, patch: Partial<PortfolioMediaItem>) => void
  onSetMediaFile: (id: string, file: File) => void
  onAddMediaItem: () => void
  onRemoveMediaItem: (id: string) => void
  onReset: () => void
  variant?: 'drawer' | 'page'
}

type FieldProps = {
  label: string
  children: ReactNode
}

function Field({ label, children }: FieldProps) {
  return (
    <label className="block space-y-2">
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">{label}</span>
      {children}
    </label>
  )
}

const inputClassName =
  'w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-white/25'

export function SettingsPanel({
  content,
  isOpen,
  onClose,
  onUpdateField,
  onUpdateContactField,
  onUpdateThemeField,
  onUpdateService,
  onUpdateMediaItem,
  onSetMediaFile,
  onAddMediaItem,
  onRemoveMediaItem,
  onReset,
  variant = 'drawer',
}: SettingsPanelProps) {
  if (!isOpen) {
    return null
  }

  const wrapClassName =
    variant === 'drawer'
      ? 'fixed left-0 top-0 z-50 h-screen w-full max-w-xl overflow-y-auto border-r border-white/10 bg-[#090312]/95 p-6 shadow-2xl backdrop-blur-xl transition duration-300'
      : 'mx-auto w-full max-w-3xl rounded-[2rem] border border-white/10 bg-[#090312]/80 p-6 shadow-2xl backdrop-blur-xl'

  return (
    <>
      {variant === 'drawer' && (
        <div className="fixed inset-0 z-40 bg-black/55 transition" onClick={onClose} />
      )}

      <aside className={wrapClassName}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.35em] text-white/70">CONTROL</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">لوحة الإدارة</h2>
          </div>
          {variant === 'drawer' && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/10 bg-white/5 p-3 text-white"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="mt-8 space-y-7">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
            <p className="mb-4 text-sm font-medium text-white">المحتوى الرئيسي</p>
            <div className="space-y-4">
              <Field label="عنوان المقدمة">
                <textarea
                  className={`${inputClassName} min-h-28 resize-y`}
                  value={content.heroTitle}
                  onChange={(event) => onUpdateField('heroTitle', event.target.value)}
                />
              </Field>
              <Field label="وصف المقدمة">
                <textarea
                  className={`${inputClassName} min-h-32 resize-y`}
                  value={content.heroDescription}
                  onChange={(event) => onUpdateField('heroDescription', event.target.value)}
                />
              </Field>
              <Field label="نبذة عني">
                <textarea
                  className={`${inputClassName} min-h-32 resize-y`}
                  value={content.aboutText}
                  onChange={(event) => onUpdateField('aboutText', event.target.value)}
                />
              </Field>
              <Field label="نبذة عن المشروع">
                <textarea
                  className={`${inputClassName} min-h-32 resize-y`}
                  value={content.projectText}
                  onChange={(event) => onUpdateField('projectText', event.target.value)}
                />
              </Field>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
            <p className="mb-4 text-sm font-medium text-white">التواصل</p>
            <div className="space-y-4">
              <Field label="رقم التواصل">
                <input
                  className={inputClassName}
                  value={content.contact.phone}
                  onChange={(event) => onUpdateContactField('phone', event.target.value)}
                />
              </Field>
              <Field label="البريد الإلكتروني">
                <input
                  className={inputClassName}
                  value={content.contact.email}
                  onChange={(event) => onUpdateContactField('email', event.target.value)}
                />
              </Field>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
            <p className="mb-4 text-sm font-medium text-white">الخدمات</p>
            <div className="space-y-3">
              {content.services.map((service, index) => (
                <Field key={index} label={`خدمة ${index + 1}`}>
                  <textarea
                    className={`${inputClassName} min-h-24 resize-y`}
                    value={service}
                    onChange={(event) => onUpdateService(index, event.target.value)}
                  />
                </Field>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-medium text-white">معرض الأعمال</p>
              <button
                type="button"
                onClick={onAddMediaItem}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-white"
              >
                <Plus size={16} />
                إضافة عمل
              </button>
            </div>

            <div className="space-y-5">
              {content.mediaItems.map((item, index) => (
                <div key={item.id} className="rounded-[1.5rem] border border-white/10 bg-black/15 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-white/65">العنصر {index + 1}</p>
                    <button
                      type="button"
                      onClick={() => onRemoveMediaItem(item.id)}
                      className="rounded-full border border-red-400/20 bg-red-500/10 p-2 text-red-200"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <Field label="العنوان">
                      <input
                        className={inputClassName}
                        value={item.title}
                        onChange={(event) =>
                          onUpdateMediaItem(item.id, { title: event.target.value })
                        }
                      />
                    </Field>
                    <Field label="الوصف">
                      <textarea
                        className={`${inputClassName} min-h-24 resize-y`}
                        value={item.description}
                        onChange={(event) =>
                          onUpdateMediaItem(item.id, { description: event.target.value })
                        }
                      />
                    </Field>
                    <Field label="النوع">
                      <select
                        className={inputClassName}
                        value={item.type}
                        onChange={(event) =>
                          onUpdateMediaItem(item.id, {
                            type: event.target.value as PortfolioMediaItem['type'],
                          })
                        }
                      >
                        <option value="image">صورة</option>
                        <option value="video">فيديو</option>
                      </select>
                    </Field>
                    <Field label="الرابط">
                      <input
                        className={inputClassName}
                        value={item.src}
                        onChange={(event) => onUpdateMediaItem(item.id, { src: event.target.value })}
                      />
                    </Field>
                    <Field label="رفع ملف (صورة/فيديو)">
                      <input
                        type="file"
                        accept="image/*,video/*"
                        className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/70"
                        onChange={(event) => {
                          const file = event.target.files?.[0]
                          if (file) {
                            onSetMediaFile(item.id, file)
                          }
                        }}
                      />
                    </Field>
                    <Field label="صورة الغلاف للفيديو">
                      <input
                        className={inputClassName}
                        value={item.cover ?? ''}
                        onChange={(event) =>
                          onUpdateMediaItem(item.id, { cover: event.target.value || undefined })
                        }
                      />
                    </Field>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
            <p className="mb-4 text-sm font-medium text-white">المظهر</p>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="اللون الأساسي">
                <input
                  type="color"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-black/25 px-3"
                  value={content.theme.primary}
                  onChange={(event) => onUpdateThemeField('primary', event.target.value)}
                />
              </Field>
              <Field label="لون الشعار">
                <input
                  type="color"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-black/25 px-3"
                  value={content.theme.secondary}
                  onChange={(event) => onUpdateThemeField('secondary', event.target.value)}
                />
              </Field>
              <Field label="لون السطح">
                <input
                  type="color"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-black/25 px-3"
                  value={content.theme.surface}
                  onChange={(event) => onUpdateThemeField('surface', event.target.value)}
                />
              </Field>
              <Field label="قوة التعتيم">
                <input
                  type="range"
                  min="0.35"
                  max="0.95"
                  step="0.05"
                  value={content.theme.overlayOpacity}
                  onChange={(event) =>
                    onUpdateThemeField('overlayOpacity', Number(event.target.value))
                  }
                />
              </Field>
            </div>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white"
          >
            <RotateCcw size={16} />
            استعادة الإعدادات الافتراضية
          </button>
        </div>
      </aside>
    </>
  )
}
