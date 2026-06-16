import { Copy, Mail, PhoneCall } from 'lucide-react'

import type { SiteContent } from '@/types/site'

import { SectionTitle } from './SectionTitle'

type ContactSectionProps = {
  content: SiteContent
}

function copyText(value: string) {
  if (typeof navigator === 'undefined') {
    return
  }

  navigator.clipboard.writeText(value)
}

export function ContactSection({ content }: ContactSectionProps) {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionTitle
          eyebrow="التواصل"
          title="جاهز لبدء مشروعك بهوية خاصة"
          description="تواصل معي لخدمتك وتصميم مشروعك بسعر مناسب."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/8 p-3 text-white">
              <PhoneCall size={18} />
            </div>
            <p className="text-sm text-white/50">رقم التواصل</p>
            <p className="mt-3 text-xl font-medium text-white">{content.contact.phone}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${content.contact.phone}`}
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-[#140521]"
              >
                اتصال
              </a>
              <button
                type="button"
                onClick={() => copyText(content.contact.phone)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white"
              >
                <Copy size={15} />
                نسخ
              </button>
            </div>
          </article>

          <article className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/8 p-3 text-white">
              <Mail size={18} />
            </div>
            <p className="text-sm text-white/50">البريد الإلكتروني</p>
            <p className="mt-3 break-all text-xl font-medium text-white">{content.contact.email}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${content.contact.email}`}
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-[#140521]"
              >
                إرسال بريد
              </a>
              <button
                type="button"
                onClick={() => copyText(content.contact.email)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white"
              >
                <Copy size={15} />
                نسخ
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
