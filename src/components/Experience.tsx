import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, GitPullRequest } from 'lucide-react'
import { useRef } from 'react'
import { Reveal } from '@/components/Reveal'
import { SectionHeader } from '@/components/SectionHeader'
import { experience, ossTotal } from '@/data/profile'

export function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 65%', 'end 60%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const allEntries = [
    ...experience.map((role) => ({
      company: role.company,
      role: role.role,
      period: role.period,
      mode: role.mode,
      summary: role.summary,
      points: role.points,
      stack: role.stack,
      href: 'https://github.com/Skeletor-Pirate',
      live: true,
    })),
    {
      company: 'Independent',
      role: 'Open source & research',
      period: '2025 — Present',
      mode: 'Remote',
      summary: `Upstream contributions and independent systems work alongside coursework. ${ossTotal} merged pull requests and counting.`,
      points: [
        'Merged PRs across OWASP cve-lite-cli and CheatSheetSeries, gorakhargosh/watchdog, boykopovar/AnyPS5, and FROSTY-MUG/CareSentry.',
        'Co-authored an IEEE ICACT 2026 paper on cross-subject EEG stress detection (72.1% accuracy on the published split).',
        'Won 1st place at Algorush, Utopia Tech Fest 2026, and Most Innovative Project at the Kiro Build Challenge.',
      ],
      stack: ['OWASP', 'Python', 'C++', 'IEEE', 'Research'],
      href: 'https://github.com/Skeletor-Pirate?tab=repositories',
      live: true,
    },
  ]

  return (
    <section id="experience" aria-labelledby="experience-title" className="shell scroll-mt-24 py-20 md:py-28">
      <SectionHeader
        index="03"
        kicker="Experience"
        title={
          <span id="experience-title">
            Shipping in production, <span className="font-serif italic text-mint">not just in theory.</span>
          </span>
        }
        description="One foot in a live product codebase, one in open source and systems research."
      />

      <div ref={sectionRef} className="relative grid gap-10 md:grid-cols-12">
        <div aria-hidden className="absolute left-[7px] top-2 hidden h-[calc(100%-16px)] w-px bg-white/[0.08] md:block">
          <motion.div
            className="h-full w-full origin-top bg-gradient-to-b from-mint via-mint/50 to-transparent"
            style={{ scaleY: reduce ? 1 : scaleY }}
          />
        </div>

        <div className="space-y-12 md:col-span-12">
          {allEntries.map((entry, index) => (
            <Reveal key={entry.company} delay={index * 0.06}>
              <div className="grid gap-5 md:grid-cols-12 md:gap-8">
                <div className="relative hidden md:col-span-1 md:block">
                  <span className="absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border border-mint/40 bg-bg">
                    <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                  </span>
                </div>

                <div className="md:col-span-3">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">{entry.period}</p>
                  <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted/50">{entry.mode}</p>
                  {entry.live ? (
                    <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-mint/20 bg-mint/[0.04] px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-mint/80">
                      <span className="h-1 w-1 rounded-full bg-mint animate-pulse-dot" aria-hidden />
                      {index === 0 ? 'current' : 'ongoing'}
                    </p>
                  ) : null}
                </div>

                <div className="md:col-span-8">
                  <div className="rounded-2xl border border-white/[0.07] bg-surface p-5 transition-colors duration-500 hover:border-white/15 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-xl font-medium tracking-[-0.02em]">
                        {entry.role}
                        <span className="text-muted"> · </span>
                        <span className="text-mint/90">{entry.company}</span>
                      </h3>
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${entry.company} on GitHub`}
                        className="text-muted transition-colors hover:text-mint"
                      >
                        <ArrowUpRight size={15} aria-hidden />
                      </a>
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{entry.summary}</p>

                    <ul className="mt-4 space-y-2.5">
                      {entry.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-ink/75">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-mint/60" aria-hidden />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                      {entry.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-white/[0.07] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={0.1}>
        <a
          href="https://github.com/Skeletor-Pirate?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="group mt-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.015] px-5 py-4 transition-colors hover:border-mint/25 hover:bg-mint/[0.03] md:ml-[8.33%]"
        >
          <span className="inline-flex items-center gap-2.5 text-[13px] text-ink/80">
            <GitPullRequest size={15} className="text-mint/80" aria-hidden />
            {ossTotal} merged pull requests across OWASP, DefectDojo, OpenMRS, watchdog, AnyPS5, and CareSentry
          </span>
          <span className="link-arrow group-hover:text-mint">
            Verify on GitHub <ArrowUpRight size={12} aria-hidden />
          </span>
        </a>
      </Reveal>
    </section>
  )
}
