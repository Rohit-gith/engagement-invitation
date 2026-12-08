import { invitation } from '../data/invitation'
import { useReveal } from '../hooks/useReveal'
import { Calendar, MapPin, Ring, Rings } from './Icons'
import { SectionHeading, Toran } from './Ornaments'

const dateLabel = new Date(invitation.date).toLocaleDateString('en-IN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Kolkata',
})

// Dono ceremonies ek hi din, ek hi jagah — isliye ek card, ek venue
export default function Events() {
  const ref = useReveal()
  const { events, venue } = invitation
  return (
    <section ref={ref} className="reveal px-4 py-16 sm:py-20">
      <SectionHeading eyebrow="Programme" title="The Celebration" subtitle="Both ceremonies on one auspicious day, at one venue" />

      <div className="card mx-auto mt-12 max-w-2xl overflow-hidden px-5 pb-8 sm:px-10 sm:pb-10">
        <Toran className="-mx-5 h-10 sm:-mx-10" count={20} />

        <p className="mt-5 flex items-center justify-center gap-2 text-center font-display text-sm font-semibold uppercase tracking-[0.12em] text-maroon sm:text-base">
          <Calendar className="h-5 w-5 shrink-0 text-sindoor" /> {dateLabel}
        </p>

        {/* Timeline */}
        <ol className="relative mx-auto mt-8 max-w-md">
          {events.map((event, i) => {
            const Icon = event.icon === 'rings' ? Rings : Ring
            const last = i === events.length - 1
            return (
              <li key={event.title} className={`relative flex gap-4 sm:gap-6 ${last ? '' : 'pb-8'}`}>
                {!last && <span className="absolute left-7 top-14 h-[calc(100%-3.5rem)] w-px bg-gradient-to-b from-gold to-gold/20" aria-hidden="true" />}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-peach-light to-peach text-gold-deep ring-1 ring-gold/60">
                  <Icon className="h-8 w-8" />
                </div>
                <div className="min-w-0 pt-1 text-left">
                  <p className="inline-block rounded-full bg-sindoor px-3 py-0.5 font-display text-xs font-semibold tracking-[0.1em] text-ivory">
                    {event.time}
                  </p>
                  <h3 className="mt-2 break-words font-display text-lg font-semibold uppercase tracking-[0.08em] text-sindoor sm:text-xl">
                    {event.title}
                  </h3>
                  <p className="mt-1 font-serif text-lg italic leading-snug text-maroon/80">{event.description}</p>
                </div>
              </li>
            )
          })}
        </ol>

        {/* Ek hi venue */}
        <div className="mt-8 border-t border-gold/40 pt-6 text-center">
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-deep">Venue</p>
          <p className="mt-2 flex items-center justify-center gap-2 font-display text-lg font-semibold text-maroon">
            <MapPin className="h-5 w-5 shrink-0 text-sindoor" /> {venue.name}
          </p>
          <p className="mt-1 font-serif text-base text-maroon/75">{venue.address}</p>
          <a href="#venue" className="btn-outline mt-4">
            View on map
          </a>
        </div>
      </div>
    </section>
  )
}
