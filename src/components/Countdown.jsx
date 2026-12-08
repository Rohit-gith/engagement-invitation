import { useEffect, useState } from 'react'
import { invitation } from '../data/invitation'
import { useReveal } from '../hooks/useReveal'
import { SectionHeading } from './Ornaments'

const target = new Date(invitation.date).getTime()

function getTimeLeft() {
  const diff = Math.max(0, target - Date.now())
  return {
    Days: Math.floor(diff / 86400000),
    Hours: Math.floor((diff / 3600000) % 24),
    Minutes: Math.floor((diff / 60000) % 60),
    Seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  }
}

export default function Countdown() {
  const ref = useReveal()
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const { done, ...units } = time

  return (
    <section id="countdown" ref={ref} className="reveal relative px-4 py-16 text-center sm:py-20">
      <SectionHeading eyebrow="Save the date" title="Counting the moments" subtitle="until two hearts say “forever”" />

      {done ? (
        <p className="mt-10 font-script text-5xl text-sindoor">The auspicious day is here! 💍</p>
      ) : (
        <div className="mx-auto mt-10 grid max-w-xl grid-cols-4 gap-2 sm:gap-4 md:gap-6">
          {Object.entries(units).map(([label, value]) => (
            <div key={label} className="card flex min-w-0 flex-col items-center py-4 sm:py-6 md:py-7">
              <span className="font-display text-[clamp(1.5rem,7.5vw,2.75rem)] font-semibold leading-none text-sindoor tabular-nums">
                {String(value).padStart(2, '0')}
              </span>
              <span className="mt-2 font-display text-[8.5px] font-semibold uppercase tracking-[0.06em] text-gold-deep min-[360px]:text-[10px] sm:text-xs sm:tracking-[0.2em]">
                {label}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
