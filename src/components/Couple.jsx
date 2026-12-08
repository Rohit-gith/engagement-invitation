import { invitation } from '../data/invitation'
import { useReveal } from '../hooks/useReveal'
import { Hashtag, Lotus, SectionHeading } from './Ornaments'
import { RingPair } from './Rings'

// Arch (jharokha) frame wali photo — gold double border, halka zoom on hover
function Portrait({ person, role }) {
  return (
    <figure className="group flex w-[min(17rem,80vw)] flex-col items-center text-center">
      <div className="relative w-full">
        {/* Frame ke upar lotus */}
        <Lotus className="absolute -top-5 left-1/2 z-20 h-8 w-14 -translate-x-1/2 drop-shadow" />

        {/* Gold frame */}
        <div className="rounded-t-full bg-[linear-gradient(135deg,#f8e7a8,#c9a24a_35%,#8a6a1f_55%,#f3dfa2_80%,#c9a24a)] p-[5px] shadow-[0_25px_45px_-18px_rgba(90,15,29,0.6)]">
          <div className="rounded-t-full bg-ivory p-[5px]">
            <div className="photo-protect relative aspect-[3/4] overflow-hidden rounded-t-full ring-1 ring-gold/70">
              {person.photo ? (
                <>
                  {/* <img> ki jagah background: browser ka "Save / Download image" menu nahi banta */}
                  <div
                    role="img"
                    aria-label={person.name}
                    className="photo-layer h-full w-full bg-cover bg-no-repeat transition-transform duration-[1.5s] ease-out group-hover:!scale-[var(--zoom-hover)]"
                    style={{
                      backgroundImage: `url(${person.photo})`,
                      backgroundPosition: '50% 0%',
                      transform: `scale(${person.photoZoom || 1})`,
                      transformOrigin: person.photoFocus || '50% 30%',
                      '--zoom-hover': (person.photoZoom || 1) * 1.06,
                    }}
                  />
                  {/* Watermark — screenshot lene par bhi photo par #PraDarshi rahega */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden" aria-hidden="true">
                    <div className="flex -rotate-[28deg] flex-col items-center gap-10 font-display text-sm font-bold tracking-[0.2em] text-white/25 [text-shadow:0_1px_2px_rgba(0,0,0,0.25)]">
                      {[0, 1, 2, 3].map((i) => (
                        <span key={i} className="whitespace-nowrap">
                          {invitation.hashtag} · {invitation.hashtag}
                        </span>
                      ))}
                    </div>
                  </div>
                  {/* Transparent shield — photo tak right-click / long-press / drag pahunchta hi nahi */}
                  <div className="absolute inset-0 z-[1]" aria-hidden="true" />
                </>
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-peach-light to-peach">
                  <span className="font-script text-8xl text-sindoor">{person.name.charAt(0)}</span>
                </div>
              )}
              {/* Neeche halki warm shading — photo aur design ek jaise lagte hain */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(90,15,29,0.45))]" />
              <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_30px_rgba(90,15,29,0.25)]" />
              <span className="absolute bottom-3 left-1/2 z-[2] -translate-x-1/2 whitespace-nowrap rounded-full border border-gold-light/70 bg-maroon/70 px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light backdrop-blur-sm">
                {role}
              </span>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-5">
        <h3 className="font-script text-[clamp(2rem,8vw,2.6rem)] leading-tight text-sindoor">{person.name}</h3>
        <p className="mt-1 px-2 font-serif text-base italic leading-snug text-maroon/80">
          <span className="block">{person.relation === 'S/O' ? 'Son of' : 'Daughter of'} {person.father}</span>
          <span className="block">&amp; {person.mother}</span>
        </p>
      </figcaption>
    </figure>
  )
}

export default function Couple() {
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal px-4 py-16 sm:py-20">
      <SectionHeading eyebrow="The couple" title="Made for each other" subtitle={invitation.quote} />

      <div className="mx-auto mt-14 flex max-w-5xl flex-col items-center justify-center gap-10 md:flex-row md:items-start md:gap-6 lg:gap-10">
        <Portrait person={invitation.groom} role="The Groom" />

        <div className="flex shrink-0 flex-col items-center md:mt-28">
          <RingPair className="h-24 w-32 animate-floaty" />
        </div>

        <Portrait person={invitation.bride} role="The Bride" />
      </div>

      {/* Hashtag — bada aur chamakta hua */}
      <div className="mt-14 text-center">
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.35em] text-gold-deep sm:text-xs">
          Share your moments with
        </p>
        <Hashtag text={invitation.hashtag} size="lg" className="mt-4" />
      </div>
    </section>
  )
}
