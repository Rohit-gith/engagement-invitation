import { invitation } from '../data/invitation'
import { MapPin } from './Icons'
import { BananaLeaves, Diya, FairyString, Ganesh, Hashtag, Lantern, LotusDivider, Toran } from './Ornaments'
import { RingPair } from './Rings'

const fmt = (opts) => new Date(invitation.date).toLocaleDateString('en-IN', { ...opts, timeZone: 'Asia/Kolkata' })
const dayName = fmt({ weekday: 'long' })
const day = fmt({ day: 'numeric' })
const month = fmt({ month: 'long' })
const year = fmt({ year: 'numeric' })

function Person({ person, delay }) {
  return (
    <div className="animate-fadeUp" style={{ animationDelay: delay }}>
      <h1 className="font-script text-[clamp(2.3rem,10.5vw,4.25rem)] leading-[1.15] text-sindoor drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]">
        {person.name}
      </h1>
      <p className="mx-auto mt-1 max-w-sm font-display text-[10.5px] font-semibold uppercase leading-relaxed tracking-[0.1em] text-maroon sm:text-xs">
        <span className="block">{person.relation} – {person.father}</span>
        <span className="block">&amp; {person.mother}</span>
      </p>
    </div>
  )
}

export default function Hero() {
  const { groom, bride, venue } = invitation
  return (
    <section className="min-h-viewport relative flex items-center justify-center px-3 py-8 sm:px-4 sm:py-14">
      <div className="invite-card relative w-full max-w-xl overflow-hidden text-center">
        {/* Inner gold border */}
        <div className="pointer-events-none absolute inset-2 z-30 rounded-[1.1rem] border border-gold/50" />

        {/* Toran */}
        <Toran className="relative z-20 h-14 sm:h-[4.5rem]" count={22} />

        {/* Hanging lanterns & fairy lights */}
        <Lantern className="absolute left-1 top-8 z-10 h-28 w-10 sm:left-4 sm:h-36 sm:w-12 md:h-40 md:w-14" />
        <Lantern className="absolute right-1 top-8 z-10 h-28 w-10 sm:right-4 sm:h-36 sm:w-12 md:h-40 md:w-14" delay="-2s" />
        <FairyString className="absolute left-[17%] top-10 hidden h-24 w-3 min-[400px]:block" bulbs={4} />
        <FairyString className="absolute left-[25%] top-10 hidden h-16 w-3 sm:block" bulbs={3} delay={0.8} />
        <FairyString className="absolute right-[17%] top-10 hidden h-24 w-3 min-[400px]:block" bulbs={4} delay={0.4} />
        <FairyString className="absolute right-[25%] top-10 hidden h-16 w-3 sm:block" bulbs={3} delay={1.2} />

        <div className="relative z-10 px-5 pb-36 pt-3 sm:px-10 sm:pb-44">
          <Ganesh className="mx-auto h-14 w-14 animate-fadeUp text-sindoor sm:h-[4.5rem] sm:w-[4.5rem]" />
          <p className="mt-1 animate-fadeUp font-deva text-sm text-sindoor sm:text-base">॥ श्री गणेशाय नमः ॥</p>

          <p className="mx-auto mt-5 max-w-[19rem] animate-fadeUp font-display text-[11px] font-semibold uppercase leading-relaxed tracking-[0.12em] text-maroon [animation-delay:150ms] sm:max-w-sm sm:text-[13px]">
            {invitation.invitationLine}
          </p>

          <div className="mt-5">
            <Person person={groom} delay="300ms" />
          </div>

          <RingPair className="mx-auto my-2 h-24 w-32 animate-floaty sm:h-28 sm:w-[9.5rem]" />

          <Person person={bride} delay="500ms" />

          <LotusDivider className="my-6" />

          <h2 className="flex animate-fadeUp flex-col items-center font-display font-semibold uppercase leading-tight [animation-delay:700ms]">
            <span className="text-[10px] tracking-[0.35em] text-maroon/80 sm:text-xs">on the auspicious occasion of</span>
            <span className="gold-text mt-2 whitespace-nowrap text-[clamp(1.05rem,5.5vw,1.85rem)] tracking-[0.12em] sm:tracking-[0.2em]">
              Engagement
            </span>
            <span className="font-script text-3xl normal-case text-sindoor">&amp;</span>
            <span className="gold-text whitespace-nowrap text-[clamp(1.05rem,5.5vw,1.85rem)] tracking-[0.12em] sm:tracking-[0.2em]">
              Ring Ceremony
            </span>
          </h2>

          {/* Date — bahut chhote phones (<360px) par upar-neeche */}
          <div className="mt-6 flex animate-fadeUp flex-col items-center justify-center gap-2 font-display text-maroon [animation-delay:900ms] min-[360px]:flex-row min-[360px]:gap-3 sm:gap-5">
            <span className="w-24 whitespace-nowrap border-y border-gold py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] sm:w-32 sm:text-sm sm:tracking-[0.25em]">
              {dayName}
            </span>
            <span className="flex flex-col items-center leading-none">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep sm:text-xs">{month}</span>
              <span className="font-display text-5xl font-bold text-sindoor sm:text-6xl">{day}</span>
              <span className="text-[11px] font-semibold tracking-[0.25em] text-gold-deep sm:text-xs">{year}</span>
            </span>
            <span className="w-24 whitespace-nowrap border-y border-gold py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] sm:w-32 sm:text-sm sm:tracking-[0.25em]">
              {invitation.events[0].time}
            </span>
          </div>

          <p className="mt-5 flex animate-fadeUp items-center justify-center gap-1.5 font-serif text-base italic text-maroon/85 [animation-delay:1000ms] sm:text-lg">
            <MapPin className="h-4 w-4 shrink-0 text-sindoor" /> {venue.name}
          </p>

          <Hashtag text={invitation.hashtag} size="md" className="mt-6 animate-fadeUp [animation-delay:1100ms]" />
        </div>

        {/* Bottom decor: kele ke patte + diye */}
        <BananaLeaves className="absolute bottom-0 left-0 h-32 w-24 sm:h-44 sm:w-36" />
        <BananaLeaves className="absolute bottom-0 right-0 h-32 w-24 -scale-x-100 sm:h-44 sm:w-36" />
        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-end gap-1 sm:bottom-5 sm:gap-3">
          <Diya className="h-9 w-9 sm:h-11 sm:w-11" delay="-.3s" />
          <Diya className="h-12 w-12 sm:h-14 sm:w-14" />
          <Diya className="h-9 w-9 sm:h-11 sm:w-11" delay="-.7s" />
        </div>

        <a
          href="#countdown"
          className="absolute bottom-[5.5rem] left-1/2 z-10 -translate-x-1/2 animate-bounce text-xs text-maroon/60 sm:bottom-24"
          aria-label="Scroll down"
        >
          ▼
        </a>
      </div>
    </section>
  )
}
