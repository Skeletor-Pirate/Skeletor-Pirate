import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { SectionHeader } from '@/components/SectionHeader'
import { education, focus, skillGroups } from '@/data/profile'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="shell scroll-mt-24 py-20 md:py-28">
      <SectionHeader
        index="01"
        kicker="Profile"
        title={
          <span id="about-title">
            Engineering with a bias toward <span className="font-serif italic text-mint">proof.</span>
          </span>
        }
        description="Correctness should be measurable, performance belongs in the spec, and a system is not finished until it has been fuzzed, benchmarked, and shipped."
      />

      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <Reveal>
            <p className="text-lg leading-relaxed text-ink/90 sm:text-xl">
              I&apos;m a Computer Science undergraduate at Graphic Era Deemed to be University and a
              Software Development Intern at GridSphere, working where systems engineering meets product.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-muted">
              <p>
                That has meant building a carbon-aware control plane that schedules ML-KEM workloads
                against regional grid intensity, writing C++20 tooling that parses NASDAQ ITCH feeds
                through <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-ink/80">mmap</code>,
                and designing reinforcement-learning loops whose reward signal is execution, not opinion.
              </p>
              <p>
                It also means shipping ordinary, reliable product work: React interfaces, Node.js
                endpoints, third-party API integrations, and production defects fixed with tests
                behind them.
              </p>
              <p>
                Outside of work I compete — first place at Algorush, Utopia Tech Fest 2026 — contribute
                upstream to OWASP and Python on Windows tooling, and co-authored an IEEE paper on
                cross-subject EEG stress detection.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.07] pt-5">
              <a
                href="https://github.com/Skeletor-Pirate"
                target="_blank"
                rel="noreferrer"
                className="link-arrow group"
              >
                Read the code
                <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted/70">
                <MapPin size={12} aria-hidden /> Dehradun, Uttarakhand
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted/70">
                <GraduationCap size={12} aria-hidden /> Class of 2029
              </span>
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-5">
          <Reveal delay={0.1}>
            <div className="card p-6">
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-mint/[0.07] blur-3xl" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="label">Education</p>
                  <h3 className="mt-2 text-lg font-medium leading-snug tracking-tight">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{education.institution}</p>
                </div>
                <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-muted">
                  {education.period}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {education.scores.map((score) => (
                  <div key={score.label} className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-3">
                    <p className="text-xl font-medium tracking-tight">{score.value}</p>
                    <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted/70">
                      {score.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 border-t border-white/[0.07] pt-5">
                {focus.map((item) => (
                  <div key={item.label} className="grid grid-cols-[72px_1fr] items-baseline gap-3">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-mint/70">
                      {item.label}
                    </span>
                    <span className="text-[13px] leading-snug text-muted">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.05} className="mt-16 md:mt-20">
        <p className="label mb-4">Capability matrix</p>
        <dl className="border-t border-white/[0.07]">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="group grid gap-2 border-b border-white/[0.07] py-4 transition-colors duration-300 hover:bg-white/[0.015] sm:grid-cols-[180px_1fr] sm:gap-6"
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors group-hover:text-mint/80">
                {group.label}
              </dt>
              <dd className="flex flex-wrap gap-x-2 gap-y-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-1 text-[11.5px] text-ink/75 transition-colors duration-300 group-hover:border-white/15"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
