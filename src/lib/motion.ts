export const EASE = [0.16, 1, 0.3, 1] as const
export const EASE_SOFT = [0.22, 0.61, 0.36, 1] as const

export const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}
