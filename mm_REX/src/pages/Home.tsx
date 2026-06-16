import brandImage from '../../mm_REX.png'

import { AboutSection } from '@/components/AboutSection'
import { ContactSection } from '@/components/ContactSection'
import { HeroSection } from '@/components/HeroSection'
import { PortfolioSection } from '@/components/PortfolioSection'
import { ServicesSection } from '@/components/ServicesSection'
import { useSiteStore } from '@/store/useSiteStore'

const navItems = [
  { href: '#about', label: 'عني' },
  { href: '#services', label: 'الخدمات' },
  { href: '#portfolio', label: 'الأعمال' },
  { href: '#contact', label: 'التواصل' },
]

export default function Home() {
  const {
    content,
  } = useSiteStore()

  return (
    <div
      className="min-h-screen text-white"
      style={{
        background: `radial-gradient(circle at top, ${content.theme.primary} 0%, ${content.theme.surface} 45%, #05010a 100%)`,
      }}
    >
      <div className="fixed bottom-5 right-5 z-30 hidden rounded-full border border-white/10 bg-black/30 p-2 backdrop-blur md:block">
        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <HeroSection content={content} brandImage={brandImage} />
      <AboutSection content={content} />
      <ServicesSection content={content} />
      <PortfolioSection content={content} />
      <ContactSection content={content} />

      <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-6 pb-10 pt-4 text-sm text-white/40 md:px-10 md:flex-row md:items-center md:justify-between">
        <p>REX</p>
        <p>تصميم وبرمجة مواقع بهوية خاصة حسب الطلب</p>
      </footer>
    </div>
  )
}
