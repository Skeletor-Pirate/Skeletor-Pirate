import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import type { PointerEvent } from 'react'

const ticks = Array.from({ length: 36 }, (_, index) => index * 10)

const nodes = [
  { label: 'BUILD', x: 210, y: 60 },
  { label: 'FUZZ', x: 360, y: 210 },
  { label: 'BENCH', x: 210, y: 360 },
  { label: 'SHIP', x: 60, y: 210 },
]

export function Orbit() {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 90, damping: 18 })
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 90, damping: 18 })

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduce) return
    const rect = event.currentTarget.getBoundingClientRect()
    px.set((event.clientX - rect.left) / rect.width - 0.5)
    py.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  function handleLeave() {
    px.set(0)
    py.set(0)
  }

  return (
    <div
      className="relative mx-auto w-full max-w-[460px] [perspective:1200px]"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative aspect-square"
      >
        <div
          aria-hidden
          className="absolute inset-8 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(110,242,196,0.14),transparent_62%)] blur-2xl"
        />
        <svg viewBox="0 0 420 420" className="relative h-full w-full" role="img" aria-label="Build, fuzz, bench, ship cycle">
          <defs>
            <radialGradient id="core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6EF2C4" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#6EF2C4" stopOpacity="0" />
            </radialGradient>
            <filter id="softGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          <circle cx="210" cy="210" r="168" fill="url(#core)" />
          <circle cx="210" cy="210" r="176" fill="none" stroke="rgba(255,255,255,0.06)" />

          <g opacity="0.5">
            {ticks.map((angle) => (
              <line
                key={angle}
                x1="210"
                y1="10"
                x2="210"
                y2={angle % 30 === 0 ? 20 : 15}
                stroke={angle % 30 === 0 ? 'rgba(110,242,196,0.5)' : 'rgba(255,255,255,0.18)'}
                strokeWidth="1"
                transform={`rotate(${angle} 210 210)`}
              />
            ))}
          </g>

          <g transform="rotate(-90 210 210)">
            <circle
              cx="210"
              cy="210"
              r="150"
              fill="none"
              stroke="rgba(110,242,196,0.34)"
              strokeWidth="1"
              strokeDasharray="2 8"
            />
          </g>

          <circle cx="210" cy="210" r="104" fill="none" stroke="rgba(255,255,255,0.09)" />
          <circle cx="210" cy="210" r="103" fill="none" stroke="rgba(255,255,255,0.04)" strokeDasharray="1 5" />

          <line x1="210" y1="34" x2="210" y2="56" stroke="rgba(255,255,255,0.14)" />
          <line x1="210" y1="364" x2="210" y2="386" stroke="rgba(255,255,255,0.14)" />
          <line x1="34" y1="210" x2="56" y2="210" stroke="rgba(255,255,255,0.14)" />
          <line x1="364" y1="210" x2="386" y2="210" stroke="rgba(255,255,255,0.14)" />

          {nodes.map((node) => (
            <g key={node.label}>
              <circle cx={node.x} cy={node.y} r="5.5" fill="#0A0E13" stroke="rgba(110,242,196,0.75)" strokeWidth="1.2" />
              <circle cx={node.x} cy={node.y} r="2" fill="#6EF2C4" />
            </g>
          ))}

          <text x="210" y="42" textAnchor="middle" className="fill-muted" fontSize="9" letterSpacing="3.4" fontFamily="JetBrains Mono, monospace">
            BUILD
          </text>
          <text x="354" y="214" textAnchor="end" className="fill-muted" fontSize="9" letterSpacing="3.4" fontFamily="JetBrains Mono, monospace">
            FUZZ
          </text>
          <text x="210" y="382" textAnchor="middle" className="fill-muted" fontSize="9" letterSpacing="3.4" fontFamily="JetBrains Mono, monospace">
            BENCH
          </text>
          <text x="66" y="214" textAnchor="start" className="fill-muted" fontSize="9" letterSpacing="3.4" fontFamily="JetBrains Mono, monospace">
            SHIP
          </text>

          {!reduce ? (
            <>
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 210 210"
                  to="360 210 210"
                  dur="16s"
                  repeatCount="indefinite"
                />
                <circle cx="210" cy="60" r="4.5" fill="#6EF2C4" filter="url(#softGlow)" opacity="0.9" />
              </g>
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="360 210 210"
                  to="0 210 210"
                  dur="24s"
                  repeatCount="indefinite"
                />
                <circle cx="210" cy="360" r="3" fill="#86B6FF" filter="url(#softGlow)" opacity="0.8" />
              </g>
            </>
          ) : null}

          <text
            x="210"
            y="212"
            textAnchor="middle"
            className="fill-ink"
            fontSize="58"
            fontFamily="Instrument Serif, Georgia, serif"
            letterSpacing="-2"
          >
            SC
          </text>
          <text x="210" y="238" textAnchor="middle" className="fill-mint/80" fontSize="7.5" letterSpacing="3.6" fontFamily="JetBrains Mono, monospace">
            VERIFY → SHIP
          </text>
        </svg>

        <div className="pointer-events-none absolute left-0 top-2 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
          <span className="h-1 w-1 rounded-full bg-mint animate-pulse-dot" />
          system / 001
        </div>
        <div className="pointer-events-none absolute bottom-2 right-0 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
          latency budget 50ms
        </div>
      </motion.div>
    </div>
  )
}
