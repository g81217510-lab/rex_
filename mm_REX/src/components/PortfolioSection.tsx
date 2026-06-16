import { useEffect, useState } from 'react'

import { PlayCircle } from 'lucide-react'

import type { PortfolioMediaItem, SiteContent } from '@/types/site'
import { loadMediaBlob } from '@/utils/mediaDb'

import { SectionTitle } from './SectionTitle'

type PortfolioSectionProps = {
  content: SiteContent
}

function useResolvedMediaSource(localBlobId?: string) {
  const [src, setSrc] = useState<string | null>(null)

  useEffect(() => {
    let url: string | null = null

    if (!localBlobId) {
      setSrc(null)
      return undefined
    }

    loadMediaBlob(localBlobId)
      .then((blob) => {
        if (!blob) {
          setSrc(null)
          return
        }

        url = URL.createObjectURL(blob)
        setSrc(url)
      })
      .catch(() => {
        setSrc(null)
      })

    return () => {
      if (url) {
        URL.revokeObjectURL(url)
      }
    }
  }, [localBlobId])

  return src
}

type PortfolioCardProps = {
  item: PortfolioMediaItem
}

function PortfolioCard({ item }: PortfolioCardProps) {
  const resolved = useResolvedMediaSource(item.localBlobId)
  const source = resolved ?? item.src

  return (
    <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-sm">
      <div className="relative">
        {item.type === 'video' ? (
          <video
            className="aspect-video w-full object-cover"
            src={source}
            poster={item.cover}
            controls
            preload="metadata"
          />
        ) : (
          <img
            src={source}
            alt={item.title}
            className="aspect-video w-full object-cover"
            loading="lazy"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/25 px-3 py-2 text-xs text-white/80 backdrop-blur">
          {item.type === 'video' ? 'فيديو' : 'صورة'}
        </div>
        {item.type === 'video' && (
          <div className="absolute bottom-4 right-4 rounded-full border border-white/15 bg-black/30 p-3 text-white backdrop-blur">
            <PlayCircle size={20} />
          </div>
        )}
      </div>

      <div className="space-y-3 p-6">
        <h3 className="text-xl font-medium text-white">{item.title}</h3>
        <p className="text-sm leading-7 text-white/65">{item.description}</p>
      </div>
    </article>
  )
}

export function PortfolioSection({ content }: PortfolioSectionProps) {
  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="space-y-10">
        <SectionTitle
          eyebrow="الأعمال"
          title="مكان واحد لعرض أعمالك كصورة أو فيديو"
          description="المعرض مصمم ليكون خفيفاً وواضحاً. يمكنك إبقاء العمل كصورة، أو عرض فيديو مباشر داخل نفس البطاقة بدون تعقيد."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {content.mediaItems.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
