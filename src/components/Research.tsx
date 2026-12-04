import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Award, BookOpen, Trophy } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { SectionHeader } from '@/components/SectionHeader'
import { awards, publication, volunteering } from '@/data/profile'

const method = ['FastICA', 'Morlet wavelets', 'Regularised CSP', 'LDA', 'SAM-40']

export function Research() {
  const reduce = useReducedMotion()

  return (
    <section id="research" aria-labelledby="research-title" className="shell scroll-mt-24 py-20 md:py-28">
      <SectionHeader
        index="04"
        kicker="Research & recognition"
        title={
          <span id="research-title">
            Peer-reviewed work, <span className="font-serif italic text-mint">honest numbers.</span>
          </span>
        }
        description="A published IEEE pipeline reported under both the standard split and strict leave-one-subject-out evaluation."
      />

      <Reveal>
        <article className="card grid gap-0 md:grid-cols-12">
          <div aria-hidden className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-ice/[0.06] blur-3xl" />

          <div className="relative border-b border-white/[0.07] p-6 sm:p-8 md:col-span-7 md:border-b-0 md:border-r">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ice/25 bg-ice/[0.06] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ice">
                <BookOpen size={10} aria-hidden /> IEEE · ICACT 2026
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/60">Kathmandu, Nepal</span>
            </div>

            <h3 className="mt-5 max-w-xl text-[1.55rem] font-medium leading-[1.15] tracking-[-0.025em] sm:text-[1.85rem]">
              {publication.title}
            </h3>
            <p className="mt-3 max-w-lg font-mono text-[10.5px] leading-relaxed text-muted/80">{publication.authors}</p>
            <p className="mt-4 max-w-lg text-[13.5px] leading-relaxed text-ink/70">{publication.summary}</p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {method.map((item) => (
                <span key={item} className="rounded border border-white/[0.07] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.06] pt-4">
              <a href={publication.link} target="_blank" rel="noreferrer" className="link-arrow group">
                Read on IEEE Xplore
                <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>
              <span className="font-mono text-[9.5px] text-muted/50">DOI {publication.doi}</span>
            </div>
          </div>

          <div className="relative flex flex-col justify-center p-6 sm:p-8 md:col-span-5">
            <p className="label mb-6">Reported accuracy</p>
            <div className="space-y-6">
              {publication.results.map((result) => (
                <div key={result.label}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[12px] text-muted">{result.label}</span>
                    <span className="font-mono text-lg tracking-tight text-ink">{result.value.toFixed(1)}%</span>
                  </div>
                  <div className="mt-2 h-[6px] overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-ice/70 to-mint"
                      initial={reduce ? false : { width: 0 }}
                      whileInView={{ width: `${result.value}%` }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 border-t border-white/[0.06] pt-4 font-mono text-[9.5px] leading-relaxed text-muted/60">
              40-subject SAM-40 dataset. The gap between splits is reported deliberately — cross-subject
              generalisation is the hard part.
            </p>
          </div>
        </article>
      </Reveal>

      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        {awards.map((award, index) => (
          <Reveal key={award.title} delay={index * 0.07}>
            <div className="group h-full rounded-xl border border-white/[0.07] bg-surface p-5 transition-colors duration-300 hover:border-sand/30">
              <div className="flex items-center justify-between">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-sand/90">
                  {index === 1 ? <Award size={15} aria-hidden /> : <Trophy size={15} aria-hidden />}
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted/60">{award.year}</span>
              </div>
              <h3 className="mt-4 text-[15px] font-medium leading-snug tracking-tight">{award.title}</h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{award.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <ul className="mt-8 grid gap-2 border-t border-white/[0.07] pt-5 sm:grid-cols-2">
          {volunteering.map((item) => (
            <li key={item} className="flex gap-2.5 text-[11.5px] leading-relaxed text-muted/70">
              <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-white/20" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
