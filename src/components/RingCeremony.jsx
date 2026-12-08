import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { SectionHeading } from './Ornaments'
import { RingPair } from './Rings'

// Velvet ring box — screen par aate hi khulta hai, tap karke band/khol sakte ho
export default function RingCeremony() {
  const ref = useReveal()
  const boxRef = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    let timer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => setOpen(true), 500)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [])

  return (
    <section ref={ref} className="reveal overflow-hidden px-4 py-16 sm:py-20">
      <SectionHeading
        eyebrow="The promise of forever"
        title="Ring Ceremony"
        subtitle="Two rings, one promise — sealed with love and the blessings of our elders"
      />

      <button
        ref={boxRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close the ring box' : 'Open the ring box'}
        className="relative mx-auto mt-8 block aspect-square w-[min(20rem,78vw)] [-webkit-tap-highlight-color:transparent]"
      >
        {/* Light rays */}
        <div
          aria-hidden="true"
          className={`absolute -inset-[8%] transition-opacity duration-1000 ${open ? 'opacity-100' : 'opacity-0'}`}
          style={{
            WebkitMaskImage: 'radial-gradient(circle, #000 25%, transparent 68%)',
            maskImage: 'radial-gradient(circle, #000 25%, transparent 68%)',
          }}
        >
          <div className="h-full w-full animate-spinSlow rounded-full bg-[repeating-conic-gradient(rgba(247,162,27,0.28)_0deg_6deg,transparent_6deg_20deg)]" />
        </div>
        {/* Glow */}
        <div
          className={`absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(255,246,194,0.95),rgba(253,214,91,0.35)_45%,transparent_70%)] transition-opacity duration-1000 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Lid — andar ka satin (khulne par upar uthta hai) */}
        <div
          className={`absolute bottom-[44%] left-[9%] right-[9%] h-[38%] origin-bottom rounded-t-[48%] transition-transform duration-700 ease-out ${
            open ? 'scale-y-100 delay-300' : 'scale-y-0'
          }`}
          style={{
            background: 'radial-gradient(ellipse at 50% 35%, #fffaf0, #f3e3c8 55%, #d6bc96)',
            boxShadow: 'inset 0 0 0 7px #7c1a2a, inset 0 0 0 9px #c9a24a, inset 0 -10px 20px rgba(122,90,40,.25)',
          }}
        />

        {/* Rings — box se upar uthti hain */}
        <div
          className={`absolute bottom-[34%] left-[19%] w-[62%] transition-all duration-1000 ease-out ${
            open ? 'translate-y-0 opacity-100 delay-700' : 'translate-y-[35%] opacity-0'
          }`}
        >
          <RingPair className="h-auto w-full" />
        </div>

        {/* Box base (velvet) */}
        <div className="absolute bottom-[8%] left-[5%] right-[5%] h-[38%] rounded-b-[20%] rounded-t-md bg-[linear-gradient(180deg,#a3202f,#7c1a2a_45%,#4a0d18)] shadow-[0_25px_35px_-15px_rgba(74,13,24,0.75)]">
          <div className="absolute inset-x-[5%] top-0 h-[34%] rounded-b-[50%] bg-[radial-gradient(ellipse_at_50%_0%,#2e0710,#5a0f1d_70%)]">
            <div className="absolute left-1/2 top-[30%] h-[2px] w-[70%] -translate-x-1/2 rounded-full bg-black/40" />
          </div>
          <div className="absolute inset-x-0 top-[40%] h-[3px] bg-gradient-to-r from-gold-deep via-gold-light to-gold-deep" />
          <div className="absolute bottom-[14%] left-1/2 h-3 w-6 -translate-x-1/2 rounded-sm bg-gradient-to-b from-gold-light to-gold-deep" />
        </div>

        {/* Lid — bahar ka hissa (band hone par) */}
        <div
          className={`absolute bottom-[45%] left-[5%] right-[5%] h-[20%] origin-bottom rounded-t-[45%] bg-[linear-gradient(180deg,#c0303f,#7c1a2a)] transition-transform duration-500 ${
            open ? 'scale-y-0' : 'scale-y-100 delay-200'
          }`}
        >
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-gold-deep via-gold-light to-gold-deep" />
        </div>
      </button>

      <p className="mt-4 text-center font-display text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-deep">
        {open ? 'With this ring, forever begins' : 'Tap the box to open'}
      </p>
    </section>
  )
}
