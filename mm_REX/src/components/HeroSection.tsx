import { Link } from 'react-router-dom'

import { ArrowDownLeft, BriefcaseBusiness, Mail, Settings2 } from 'lucide-react'

import type { SiteContent } from '@/types/site'

type HeroSectionProps = {
  content: SiteContent
  brandImage: string
}

export function HeroSection({ content, brandImage }: HeroSectionProps) {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed opacity-30"
        style={{ backgroundImage: `url(${brandImage})` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(140deg, rgba(8, 2, 15, ${content.theme.overlayOpacity}) 8%, rgba(20, 5, 33, 0.88) 58%, rgba(47, 10, 93, 0.65) 100%)`,
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-12 pt-6 md:px-10">
        <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
          <div>
            <p className="text-sm font-semibold tracking-[0.35em] text-white/80">REX</p>
            <p className="text-[11px] text-white/45">هوية رقمية خاصة</p>
          </div>
          <Link
            to="/admin"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15"
          >
            <Settings2 size={16} />
            لوحة الإدارة
          </Link>
        </header>

        <div className="grid flex-1 items-center gap-12 py-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 backdrop-blur">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: content.theme.secondary }}
              />
              تصميم وبرمجة مواقع حسب الطلب
            </div>

            <div className="space-y-5">
              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
                {content.heroTitle}
              </h1>
              <p className="max-w-2xl text-base leading-8 text-white/72 md:text-lg">
                {content.heroDescription}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-[#140521] transition hover:-translate-y-0.5"
                style={{ backgroundColor: content.theme.secondary }}
              >
                <BriefcaseBusiness size={18} />
                شاهد الأعمال
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/14"
              >
                <Mail size={18} />
                تواصل معي
              </a>
            </div>
          </div>

          <div className="relative">
            <div
              className="absolute inset-6 rounded-[2rem] blur-3xl"
              style={{ backgroundColor: `${content.theme.primary}99` }}
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-white/8 p-6 backdrop-blur-md">
              <img
                src={brandImage}
                alt="هوية REX"
                className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
              />
              <div className="mt-6 flex items-center justify-between gap-6">
                <div>
                  <p className="text-sm text-white/55">المجال</p>
                  <p className="text-lg font-medium text-white">تصميم + تطوير + تخصيص</p>
                </div>
                <div className="rounded-full border border-white/10 bg-black/10 p-3 text-white/70">
                  <ArrowDownLeft size={22} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
