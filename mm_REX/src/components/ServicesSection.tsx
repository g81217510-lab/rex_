import { Globe, MonitorSmartphone, Sparkles, SwatchBook } from 'lucide-react'

import type { SiteContent } from '@/types/site'

import { SectionTitle } from './SectionTitle'

type ServicesSectionProps = {
  content: SiteContent
}

const serviceIcons = [Globe, SwatchBook, MonitorSmartphone, Sparkles]

export function ServicesSection({ content }: ServicesSectionProps) {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="flex flex-col gap-10">
        <SectionTitle
          eyebrow="الخدمات"
          title="هوية خاصة، تنفيذ مخصص، وموقع جاهز للظهور"
          description="الخدمة موجهة لمن يريد موقعاً يعبر عنه فعلاً، لا مجرد تصميم مكرر. التركيز هنا على الجمع بين الشكل والوظيفة بسلاسة."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {content.services.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length]

            return (
              <article
                key={`${service}-${index}`}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]"
              >
                <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/8 p-3 text-white">
                  <Icon size={18} />
                </div>
                <p className="text-base leading-8 text-white/80">{service}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
