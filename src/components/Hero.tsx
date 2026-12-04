import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Code2, Download, Github, Linkedin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CountUp } from '@/components/CountUp'
import { Orbit } from '@/components/Orbit'
import { heroStats, roles, site } from '@/data/profile'

const socials = [
  { label: 'GitHub', href: site.links.github, icon: Github },
  { label: 'LinkedIn', href: site.links.linkedin, icon: Linkedin },
  { label: 'LeetCode', href: site.links.leetcode, icon: Code2 },
]

export function Hero() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const resumeHref = `${import.meta.env.BASE_URL}${site.resume}`

  useEffect(() => {
    if (reduce) return
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % roles.length), 3400)
    return () => window.clearInterval(timer)
  }, [reduce])

  return (
    <section id="top" className="relative overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-veil opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-mint/[0.06] blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-40 h-[380px] w-[380px] rounded-full bg-ice/[0.05] blur-[110px]"
      />

      <div className="shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-mint opacity-60 animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
              </span>
              Open to 2026 internships
              <span className="text-white/15">/</span>
              Dehradun, IN
            </motion.p>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(3.1rem,9vw,6.6rem)] font-medium leading-[0.88] tracking-[-0.055em]"
            >
              <span className="block text-sheen">Saksham</span>
              <span className="block">
                Chawla<span className="text-mint">.</span>
              </span>
            </motion.h1>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-6 flex h-6 items-center gap-3 overflow-hidden border-l-2 border-mint/40 pl-3"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[index]}
                  initial={reduce ? false : { y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduce ? undefined : { y: -14, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-mint/90 sm:text-xs"
                >
                  {roles[index]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base"
            >
              I build systems end to end — from carbon-aware post-quantum schedulers in Go to ITCH 5.0
              market data in C++20 — and ship full-stack features into live production at GridSphere.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-mint px-5 py-3 text-sm font-medium text-[#04110c] transition-[transform,background-color] duration-300 hover:bg-[#8df7d3] active:scale-[0.98]"
              >
                Explore selected work
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>
              <a
                href={resumeHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.02] px-5 py-3 text-sm text-ink transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.05] active:scale-[0.98]"
              >
                <Download size={15} aria-hidden />
                Download CV
              </a>
              <div className="ml-1 flex items-center gap-1.5">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-muted transition-colors duration-300 hover:border-mint/40 hover:text-mint"
                  >
                    <social.icon size={15} aria-hidden />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <Orbit />
          </motion.div>
        </div>

        <motion.dl
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/[0.07] pt-8 sm:grid-cols-4 lg:mt-20"
        >
          {heroStats.map((stat) => (
            <div key={stat.label} className="group">
              <dd className="flex items-baseline gap-1 text-[clamp(1.9rem,3vw,2.6rem)] font-medium leading-none tracking-[-0.04em]">
                <CountUp
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals ?? 0}
                  className="text-sheen"
                />
              </dd>
              <dt className="mt-2.5 text-[12px] leading-snug text-ink/80">{stat.label}</dt>
              <p className="mt-1 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.1em] text-muted/70">
                {stat.note}
              </p>
            </div>
          ))}
        </motion.dl>

        <div className="mt-10 flex items-center justify-between lg:mt-12">
          <a href="#about" className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink">
            Scroll to profile
            <ArrowDown size={13} className="animate-drift" aria-hidden />
          </a>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-white/25 sm:block">
            {new Date().getFullYear()} · portfolio v2.0
          </span>
        </div>
      </div>
    </section>
  )
}
