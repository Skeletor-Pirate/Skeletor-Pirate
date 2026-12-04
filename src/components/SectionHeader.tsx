import type { ReactNode } from 'react'
import { Reveal } from '@/components/Reveal'

type SectionHeaderProps = {
  index: string
  kicker: string
  title: ReactNode
  description?: ReactNode
}

export function SectionHeader({ index, kicker, title, description }: SectionHeaderProps) {
  return (
    <Reveal>
      <div className="mb-12 grid gap-6 border-t border-white/[0.07] pt-6 md:mb-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-1">
          <span className="eyebrow text-mint/70">{index}</span>
        </div>
        <div className="md:col-span-7">
          <p className="label mb-3">{kicker}</p>
          <h2 className="text-[clamp(2rem,4.2vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.035em] text-sheen">
            {title}
          </h2>
        </div>
        {description ? (
          <div className="md:col-span-4 md:pt-7">
            <p className="max-w-sm text-sm leading-relaxed text-muted md:ml-auto">{description}</p>
          </div>
        ) : null}
      </div>
    </Reveal>
  )
}
