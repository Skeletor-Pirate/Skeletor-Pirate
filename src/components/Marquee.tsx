import { marqueeItems } from '@/data/profile'

export function Marquee() {
  const row = [...marqueeItems, ...marqueeItems]

  return (
    <div className="relative border-y border-white/[0.07] py-4">
      <div className="marquee-mask space-y-2 overflow-hidden">
        <div className="pause-on-hover flex">
          <div className="flex w-max animate-marquee items-center gap-8 pr-8">
            {row.map((item, index) => (
              <span key={`${item}-${index}`} className="flex items-center gap-8 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-muted/80">
                {item}
                <span className="h-1 w-1 rounded-full bg-mint/40" aria-hidden />
              </span>
            ))}
          </div>
        </div>
        <div className="pause-on-hover flex">
          <div className="flex w-max animate-marquee-reverse items-center gap-8 pr-8">
            {[...row].reverse().map((item, index) => (
              <span key={`${item}-r-${index}`} className="flex items-center gap-8 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-white/25">
                {item}
                <span className="h-1 w-1 rounded-full bg-white/15" aria-hidden />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
