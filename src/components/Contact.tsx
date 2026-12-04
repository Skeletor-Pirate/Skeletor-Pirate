import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Reveal } from '@/components/Reveal'
import { site } from '@/data/profile'

function useIndiaTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'Asia/Kolkata',
        }).format(new Date()),
      )
    }
    update()
    const timer = window.setInterval(update, 30_000)
    return () => window.clearInterval(timer)
  }, [])
  return time
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const reduce = useReducedMotion()
  const time = useIndiaTime()

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-white/[0.07]">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-veil opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint/[0.05] blur-[130px]"
      />

      <div className="shell relative py-24 md:py-32">
        <Reveal>
          <div className="flex items-center justify-between border-t border-white/[0.07] pt-6">
            <span className="eyebrow text-mint/70">06</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted/60">
              Dehradun · {time} IST
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2
            id="contact-title"
            className="mt-12 max-w-4xl text-[clamp(2.5rem,7vw,5.2rem)] font-medium leading-[0.94] tracking-[-0.05em] text-sheen"
          >
            Let&apos;s build something
            <br />
            that <span className="font-serif italic text-mint">ships.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
            I&apos;m looking for 2026 internships and collaborations in systems, infrastructure, security,
            and product engineering. If you have a hard problem with a measurable finish line, I&apos;d like
            to hear about it.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 rounded-full bg-mint px-6 py-3.5 text-sm font-medium text-[#04110c] transition-[transform,background-color] duration-300 hover:bg-[#8df7d3] active:scale-[0.98]"
            >
              <Mail size={16} aria-hidden />
              {site.email}
              <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.02] px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.05]"
            >
              {copied ? <Check size={13} className="text-mint" aria-hidden /> : <Copy size={13} aria-hidden />}
              {copied ? 'Copied to clipboard' : 'Copy email'}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email address copied' : ''}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-14 grid gap-6 border-t border-white/[0.07] pt-8 sm:grid-cols-3">
            {[
              { label: 'GitHub', value: '@Skeletor-Pirate', href: site.links.github, icon: Github },
              { label: 'LinkedIn', value: 'Saksham Chawla', href: site.links.linkedin, icon: Linkedin },
              { label: 'LeetCode', value: '@SkeletorPirate', href: site.links.leetcode, icon: ArrowUpRight },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 border-b border-white/[0.06] pb-3 transition-colors duration-300 hover:border-mint/30"
              >
                <span>
                  <span className="label block">{link.label}</span>
                  <span className="mt-1.5 block text-sm text-ink/85 transition-colors group-hover:text-mint">{link.value}</span>
                </span>
                <link.icon size={15} className="text-muted/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-mint" aria-hidden />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <motion.div
            className="mt-12 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted/60"
            animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden />
            Available for Summer 2026 · replies within 24h
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07]">
      <div className="shell flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-md border border-white/10 font-mono text-[11px] text-mint">SC</span>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted/60">
            © {new Date().getFullYear()} Saksham Chawla · Designed &amp; engineered from scratch
          </p>
        </div>
        <div className="flex items-center gap-5">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted/40">
            React · TypeScript · Motion
          </span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-mint"
          >
            Top <ArrowUp size={12} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
