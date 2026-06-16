import { Code2, Layers3, Palette } from 'lucide-react'

import type { SiteContent } from '@/types/site'

import { SectionTitle } from './SectionTitle'

type AboutSectionProps = {
  content: SiteContent
}

const highlights = [
  {
    icon: Palette,
    title: 'هوية بصرية واضحة',
    description: 'أحول ألوان وشخصية المشروع إلى واجهة تحمل حضوراً حقيقياً.',
  },
  {
    icon: Code2,
    title: 'برمجة خفيفة وعملية',
    description: 'أبني صفحات ومواقع سريعة وسهلة العرض مع تركيز على الأداء.',
  },
  {
    icon: Layers3,
    title: 'تخصيص حسب الطلب',
    description: 'كل مشروع يتشكل وفق أسلوب العميل وهدفه، لا وفق قالب جاهز.',
  },
]

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionTitle
          eyebrow="عني"
          title="أصمم تجربة بصرية وأطوّرها حتى تكون جاهزة للعرض"
          description={content.aboutText}
        />

        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
          <p className="text-sm leading-8 text-white/72 md:text-base">{content.projectText}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {highlights.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-[1.5rem] border border-white/10 bg-black/10 p-5 transition hover:-translate-y-1 hover:bg-white/[0.07]"
              >
                <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/8 p-3 text-white">
                  <Icon size={18} />
                </div>
                <h3 className="text-base font-medium text-white">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/60">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
