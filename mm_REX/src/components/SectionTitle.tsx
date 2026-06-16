type SectionTitleProps = {
  eyebrow: string
  title: string
  description: string
}

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.45em] text-white/55">{eyebrow}</p>
      <h2 className="text-3xl font-semibold leading-tight text-white md:text-4xl">{title}</h2>
      <p className="text-sm leading-7 text-white/70 md:text-base">{description}</p>
    </div>
  )
}
