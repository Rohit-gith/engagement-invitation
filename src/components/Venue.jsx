import { useState } from 'react'
import { invitation } from '../data/invitation'
import { useReveal } from '../hooks/useReveal'
import { Calendar, Clock, MapPin } from './Icons'
import { SectionHeading } from './Ornaments'

const { venue, groom, bride } = invitation
const coords = `${venue.lat},${venue.lng}`
const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(`${coords} (${venue.name})`)}&z=17&output=embed`
// Mehmaan ki current location se seedha raasta
const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${coords}`

// Google Calendar ke liye UTC format: 20261213T073000Z
const toGCal = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
const calendarLink =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent(`${groom.name} & ${bride.name} — Engagement & Ring Ceremony`)}` +
  `&dates=${toGCal(invitation.date)}/${toGCal(invitation.endDate)}` +
  `&location=${encodeURIComponent(`${venue.name}, ${venue.address}`)}` +
  `&details=${encodeURIComponent(`Join us to bless the couple 💍\nLocation: ${venue.mapsLink}`)}`

const dateLabel = new Date(invitation.date).toLocaleDateString('en-IN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Kolkata',
})

export default function Venue() {
  const ref = useReveal()
  const [mapLoaded, setMapLoaded] = useState(false)

  return (
    <section id="venue" ref={ref} className="reveal scroll-mt-4 px-4 py-16 sm:py-20">
      <SectionHeading eyebrow="Where" title="The Venue" subtitle="Both the Engagement & Ring Ceremony will be held here" />

      <div className="card mx-auto mt-10 max-w-3xl overflow-hidden">
        <div className="grid md:grid-cols-[1fr_1.25fr]">
          {/* Address */}
          <div className="relative flex flex-col items-center justify-center p-6 text-center sm:p-8">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sindoor to-maroon text-ivory shadow-lg ring-4 ring-gold/30">
              <MapPin className="h-8 w-8 animate-floaty" />
            </span>
            <h3 className="mt-4 font-display text-2xl font-semibold text-sindoor sm:text-[1.7rem]">{venue.name}</h3>
            <p className="mt-1 font-serif text-lg leading-snug text-maroon/85">{venue.address}</p>

            <div className="mt-4 space-y-1 text-sm text-maroon">
              <p className="flex items-center justify-center gap-2">
                <Calendar className="h-4 w-4 shrink-0 text-sindoor" /> {dateLabel}
              </p>
              <p className="flex items-center justify-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-sindoor" /> {invitation.events[0].time} onwards
              </p>
            </div>

            <div className="mt-6 flex w-full flex-col gap-3">
              <a href={directionsLink} target="_blank" rel="noreferrer" className="btn-primary">
                <MapPin className="h-4 w-4" /> Get Directions
              </a>
              <div className="flex flex-wrap justify-center gap-2">
                <a href={venue.mapsLink} target="_blank" rel="noreferrer" className="btn-outline px-4">
                  Open in Google Maps
                </a>
                <a href={calendarLink} target="_blank" rel="noreferrer" className="btn-outline px-4">
                  <Calendar className="h-4 w-4" /> Add to Calendar
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="relative min-h-[18rem] border-t border-gold/40 md:border-l md:border-t-0">
            {!mapLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-peach-light/60 text-maroon/70">
                <MapPin className="h-8 w-8 animate-bounce text-sindoor" />
                <span className="mt-2 font-display text-xs uppercase tracking-[0.2em]">Loading map…</span>
              </div>
            )}
            <iframe
              title={`Map — ${venue.name}`}
              src={embedSrc}
              onLoad={() => setMapLoaded(true)}
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
