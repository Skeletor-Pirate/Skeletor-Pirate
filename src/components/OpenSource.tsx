import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CircleDot, GitMerge } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { SectionHeader } from '@/components/SectionHeader'
import { leetcode, openSource, ossTotal } from '@/data/profile'

function Donut() {
  const reduce = useReducedMotion()
  const circumference = 2 * Math.PI * 54
  let offset = 0

  return (
    <svg viewBox="0 0 140 140" className="h-32 w-32 shrink-0" role="img" aria-label={`${leetcode.total} LeetCode problems solved`}>
      <circle cx="70" cy="70" r="54" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="9" />
      {leetcode.breakdown.map((segment) => {
        const fraction = segment.solved / leetcode.total
        const dash = fraction * circumference
        const currentOffset = offset
        offset += dash
        return (
          <motion.circle
            key={segment.label}
            cx="70"
            cy="70"
            r="54"
            fill="none"
            stroke={segment.color}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circumference - dash}`}
            strokeDashoffset={-currentOffset}
            transform="rotate(-90 70 70)"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          />
        )
      })}
      <text x="70" y="66" textAnchor="middle" className="fill-ink" fontSize="27" fontFamily="Instrument Sans, sans-serif" fontWeight="500">
        {leetcode.total}
      </text>
      <text x="70" y="82" textAnchor="middle" className="fill-muted" fontSize="7" letterSpacing="1.8" fontFamily="JetBrains Mono, monospace">
        SOLVED
      </text>
    </svg>
  )
}

export function OpenSource() {
  return (
    <section id="opensource" aria-labelledby="opensource-title" className="shell scroll-mt-24 py-20 md:py-28">
      <SectionHeader
        index="05"
        kicker="Open source"
        title={
          <span id="opensource-title">
            Contributions that survived <span className="font-serif italic text-mint">review.</span>
          </span>
        }
        description={`${ossTotal} merged pull requests across application security, C++ emulation, Windows tooling, and clinical software.`}
      />

      <div className="space-y-12">
        {openSource.map((group) => {
          const merged = group.repos.reduce((total, repo) => total + repo.merged, 0)
          return (
            <div key={group.org}>
              <Reveal>
                <div className="mb-2 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{group.org}</h3>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted/50">
                    {merged > 0 ? `${merged} merged` : 'review in progress'}
                  </span>
                </div>
              </Reveal>

              {group.repos.map((repo) => (
                <Reveal key={repo.name} delay={0.04}>
                  <div className="group grid gap-3 border-b border-white/[0.05] py-5 transition-colors duration-300 hover:bg-white/[0.015] md:grid-cols-12 md:gap-6 md:px-2">
                    <div className="md:col-span-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={repo.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[14.5px] font-medium tracking-tight text-ink transition-colors group-hover:text-mint"
                        >
                          {repo.name}
                          <ArrowUpRight size={13} className="text-muted/50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                        </a>
                        <span className="rounded border border-white/[0.08] px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted/70">
                          {repo.lang}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-lg text-[12.5px] leading-relaxed text-muted">{repo.detail}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 md:col-span-4">
                      {repo.prs.map((pr) => (
                        <span
                          key={pr}
                          className="rounded bg-white/[0.03] px-1.5 py-0.5 font-mono text-[9.5px] text-muted/80 transition-colors group-hover:bg-white/[0.06]"
                        >
                          {pr}
                        </span>
                      ))}
                      {repo.extra ? (
                        <a
                          href={repo.extra.link}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded border border-sand/25 bg-sand/[0.06] px-1.5 py-0.5 font-mono text-[9.5px] text-sand/90 transition-colors hover:border-sand/50"
                        >
                          {repo.extra.label}
                        </a>
                      ) : null}
                      {repo.links?.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded border border-white/[0.08] px-1.5 py-0.5 font-mono text-[9.5px] text-muted/80 transition-colors hover:border-white/20 hover:text-ink"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>

                    <div className="flex items-center justify-start md:col-span-2 md:justify-end">
                      {repo.merged > 0 ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/20 bg-mint/[0.05] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-mint/90">
                          <GitMerge size={10} aria-hidden /> {repo.merged} merged
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-sand/20 bg-sand/[0.05] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-sand/90">
                          <CircleDot size={10} aria-hidden /> in review
                        </span>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )
        })}
      </div>

      <Reveal delay={0.08}>
        <div className="mt-12 grid items-center gap-6 rounded-2xl border border-white/[0.07] bg-surface p-6 sm:grid-cols-[auto_1fr_auto] sm:p-7">
          <Donut />
          <div>
            <p className="label">Daily practice</p>
            <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-muted">
              {leetcode.total} problems solved on LeetCode — used as calibration for data structures,
              graph work, and the kind of edge cases that show up in parsers and schedulers.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {leetcode.breakdown.map((segment) => (
                <span key={segment.label} className="inline-flex items-baseline gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: segment.color }} aria-hidden />
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">{segment.label}</span>
                  <span className="font-mono text-[11px] text-ink/85">{segment.solved}</span>
                </span>
              ))}
            </div>
          </div>
          <a
            href={leetcode.url}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-white/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-mint/40 hover:text-mint sm:self-center"
          >
            LeetCode profile
            <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
      </Reveal>
    </section>
  )
}
