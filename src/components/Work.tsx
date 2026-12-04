import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Github, Minus, Plus } from 'lucide-react'
import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Reveal } from '@/components/Reveal'
import { SectionHeader } from '@/components/SectionHeader'
import { moreProjects, projects } from '@/data/profile'
import type { Project } from '@/data/profile'

const spans = [
  'md:col-span-4',
  'md:col-span-2',
  'md:col-span-3',
  'md:col-span-3',
  'md:col-span-2',
  'md:col-span-4',
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false)
  const cardRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  function handleMove(event: PointerEvent<HTMLElement>) {
    const node = cardRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    node.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <motion.article
      ref={cardRef}
      layout
      onPointerMove={handleMove}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      className={`group card flex h-full flex-col p-5 transition-colors duration-500 hover:border-white/20 sm:p-6 ${spans[index]}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(320px circle at var(--mx, 50%) var(--my, 0%), rgba(110,242,196,0.09), transparent 70%)',
        }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mint/60">
          {String(index + 1).padStart(2, '0')} / {project.kind}
        </span>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted/60">
          {project.year}
        </span>
      </div>

      <h3 className="relative mt-6 text-[1.35rem] font-medium leading-tight tracking-[-0.02em] sm:text-2xl">
        {project.name}
      </h3>
      <p className="relative mt-2.5 text-[13.5px] leading-relaxed text-muted">{project.summary}</p>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden"
          >
            <ul className="mt-4 space-y-2.5 border-l border-mint/25 pl-4">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="text-[12.5px] leading-relaxed text-ink/70">
                  {bullet}
                </li>
              ))}
            </ul>
            {project.metric ? (
              <div className="mt-4 flex items-baseline justify-between gap-3 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">
                  {project.metric.label}
                </span>
                <span className="text-right font-mono text-[10.5px] text-mint/80">{project.metric.value}</span>
              </div>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="relative mt-auto pt-6">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded border border-white/[0.07] bg-white/[0.02] px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.06em] text-muted/80"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3.5">
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-mint"
            >
              <Github size={12} aria-hidden /> Repository
            </a>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted/50">Hardware build</span>
          )}

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/80 transition-colors hover:text-mint"
          >
            {open ? 'Collapse' : 'Engineering notes'}
            {open ? <Minus size={12} aria-hidden /> : <Plus size={12} aria-hidden />}
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="shell scroll-mt-24 py-20 md:py-28">
      <SectionHeader
        index="02"
        kicker="Selected systems"
        title={
          <span id="work-title">
            Things I built and <span className="font-serif italic text-mint">measured.</span>
          </span>
        }
        description="Six systems across latency, cryptography, AI verification, security, and hardware. Each one has a correctness story, not just a demo."
      />

      <div className="grid gap-4 md:grid-cols-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <Reveal delay={0.05} className="mt-12">
        <div className="border-t border-white/[0.07] pt-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="label">Also in the archive</p>
            <a
              href="https://github.com/Skeletor-Pirate?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="link-arrow group"
            >
              All repositories
              <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {moreProjects.map((project) => (
              <a
                key={project.name}
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between gap-4 rounded-xl border border-white/[0.06] bg-white/[0.015] px-4 py-4 transition-colors duration-300 hover:border-white/15 hover:bg-white/[0.03]"
              >
                <div>
                  <p className="text-sm font-medium transition-colors group-hover:text-mint">{project.name}</p>
                  <p className="mt-1 max-w-md text-[12.5px] leading-relaxed text-muted">{project.description}</p>
                  <p className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted/60">{project.stack}</p>
                </div>
                <ArrowRight size={15} className="mt-1 shrink-0 text-muted/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-mint" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
