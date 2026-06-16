import { create } from 'zustand'

import type { PortfolioMediaItem, SiteContent } from '@/types/site'
import { deleteMediaBlob, saveMediaBlob } from '@/utils/mediaDb'
import { clearSiteContent, loadSiteContent, saveSiteContent } from '@/utils/storage'

export const defaultSiteContent: SiteContent = {
  heroTitle: 'أصمم وأبرمج مواقع بهوية خاصة تصنع حضورك',
  heroDescription:
    'هذا الموقع يعرض هويتي ومشروعي REX، ويقدم خدمة تصميم وبرمجة مواقع مخصصة حسب الطلب مع اهتمام بالتفاصيل البصرية والخفة وسهولة العرض.',
  aboutText:
    'أنا مصمم ومبرمج مواقع أركز على تحويل الفكرة إلى تجربة رقمية واضحة، سريعة، ومبنية على هوية بصرية خاصة تعكس صاحب المشروع وتبرز تميزه.',
  projectText:
    'REX هو توجه إبداعي يجمع بين التصميم والتطوير في واجهة واحدة، بحيث تكون النتيجة موقعاً عملياً، أنيقاً، وسهل التعديل والعرض.',
  services: [
    'تصميم واجهات مواقع بهوية خاصة حسب الطلب',
    'برمجة مواقع سريعة وخفيفة وسهلة التصفح',
    'تخصيص كامل للألوان والخطوط والأقسام',
    'تهيئة صفحة عرض أعمال احترافية قابلة للتحديث',
  ],
  contact: {
    phone: '+966500000000',
    email: 'hello@rex.dev',
  },
  mediaItems: [
    {
      id: 'work-1',
      title: 'عرض هوية بصرية',
      description: 'مثال على مشروع يمكن عرضه كصورة رئيسية داخل الشبكة.',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'work-2',
      title: 'صفحة مشروع مخصصة',
      description: 'يمكن تحويل هذا العنصر إلى فيديو مباشرة من لوحة الإدارة عند إضافة رابط صالح.',
      type: 'image',
      src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  theme: {
    primary: '#2F0A5D',
    secondary: '#B3B4CC',
    surface: '#140521',
    overlayOpacity: 0.72,
  },
}

type SiteStore = {
  content: SiteContent
  isSettingsOpen: boolean
  openSettings: () => void
  closeSettings: () => void
  updateField: <K extends keyof SiteContent>(field: K, value: SiteContent[K]) => void
  updateContactField: <K extends keyof SiteContent['contact']>(
    field: K,
    value: SiteContent['contact'][K],
  ) => void
  updateThemeField: <K extends keyof SiteContent['theme']>(
    field: K,
    value: SiteContent['theme'][K],
  ) => void
  updateService: (index: number, value: string) => void
  updateMediaItem: (id: string, patch: Partial<PortfolioMediaItem>) => void
  setMediaFile: (id: string, file: File) => Promise<void>
  addMediaItem: () => void
  removeMediaItem: (id: string) => void
  resetContent: () => void
}

function persist(content: SiteContent) {
  saveSiteContent(content)
  return content
}

export const useSiteStore = create<SiteStore>((set) => ({
  content: loadSiteContent() ?? defaultSiteContent,
  isSettingsOpen: false,
  openSettings: () => set({ isSettingsOpen: true }),
  closeSettings: () => set({ isSettingsOpen: false }),
  updateField: (field, value) =>
    set((state) => ({
      content: persist({
        ...state.content,
        [field]: value,
      }),
    })),
  updateContactField: (field, value) =>
    set((state) => ({
      content: persist({
        ...state.content,
        contact: {
          ...state.content.contact,
          [field]: value,
        },
      }),
    })),
  updateThemeField: (field, value) =>
    set((state) => ({
      content: persist({
        ...state.content,
        theme: {
          ...state.content.theme,
          [field]: value,
        },
      }),
    })),
  updateService: (index, value) =>
    set((state) => {
      const nextServices = [...state.content.services]
      nextServices[index] = value

      return {
        content: persist({
          ...state.content,
          services: nextServices,
        }),
      }
    }),
  updateMediaItem: (id, patch) =>
    set((state) => ({
      content: persist({
        ...state.content,
        mediaItems: state.content.mediaItems.map((item) =>
          item.id === id ? { ...item, ...patch } : item,
        ),
      }),
    })),
  setMediaFile: async (id, file) => {
    const blobId = `media:${id}`
    await saveMediaBlob(blobId, file)

    set((state) => ({
      content: persist({
        ...state.content,
        mediaItems: state.content.mediaItems.map((item) =>
          item.id === id
            ? {
                ...item,
                type: file.type.startsWith('video/') ? 'video' : 'image',
                src: file.name,
                localBlobId: blobId,
                cover: file.type.startsWith('video/') ? item.cover : undefined,
              }
            : item,
        ),
      }),
    }))
  },
  addMediaItem: () =>
    set((state) => ({
      content: persist({
        ...state.content,
        mediaItems: [
          ...state.content.mediaItems,
          {
            id: `work-${Date.now()}`,
            title: 'عمل جديد',
            description: 'أضف وصفاً مختصراً لهذا العمل.',
            type: 'image',
            src: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80',
          },
        ],
      }),
    })),
  removeMediaItem: (id) =>
    set((state) => {
      const removed = state.content.mediaItems.find((item) => item.id === id)
      if (removed?.localBlobId) {
        deleteMediaBlob(removed.localBlobId)
      }

      return {
        content: persist({
          ...state.content,
          mediaItems: state.content.mediaItems.filter((item) => item.id !== id),
        }),
      }
    }),
  resetContent: () =>
    set(() => {
      clearSiteContent()
      return {
        content: defaultSiteContent,
      }
    }),
}))
