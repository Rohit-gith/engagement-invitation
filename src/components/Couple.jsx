import { invitation } from '../data/invitation'
import { useReveal } from '../hooks/useReveal'
import { Hashtag, Lotus, SectionHeading } from './Ornaments'
import { RingPair } from './Rings'

// Photo na ho tab: dulha (safa) / dulhan (ghunghat) ka silhouette — traditional aur saaf
function DummyPortrait({ type }) {
  const groom = type === 'groom'
  return (
    <svg viewBox="0 0 120 160" className="h-full w-full" preserveAspectRatio="xMidYMax slice" role="img" aria-label={groom ? 'Groom' : 'Bride'}>
      <defs>
        <radialGradient id={`dp-bg-${type}`} cx="50%" cy="38%" r="70%">
          <stop offset="0" stopColor="#fff6dc" />
          <stop offset="0.55" stopColor="#fde2c4" />
          <stop offset="1" stopColor="#f6b98e" />
        </radialGradient>
        <linearGradient id={`dp-fig-${type}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9b2335" />
          <stop offset="1" stopColor="#5a0f1d" />
        </linearGradient>
        <linearGradient id={`dp-gold-${type}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8e7a8" />
          <stop offset="0.5" stopColor="#c9a24a" />
          <stop offset="1" stopColor="#8a6a1f" />
        </linearGradient>
      </defs>
      <rect width="120" height="160" fill={`url(#dp-bg-${type})`} />
      {/* Peeche halka mandala / halo */}
      <g fill="none" stroke="#c9a24a" opacity="0.45">
        <circle cx="60" cy="62" r="34" strokeWidth="0.6" />
        <circle cx="60" cy="62" r="40" strokeWidth="0.4" strokeDasharray="1.5 2.5" />
        {Array.from({ length: 24 }, (_, i) => (
          <ellipse key={i} cx="60" cy="25" rx="2.2" ry="5" strokeWidth="0.4" transform={`rotate(${i * 15} 60 62)`} />
        ))}
      </g>
      {groom ? (
        <g>
          {/* Sherwani wale kandhe */}
          <path d="M16 160 C17 122 34 104 60 101 C86 104 103 122 104 160Z" fill={`url(#dp-fig-${type})`} />
          <path d="M60 101 V160" stroke={`url(#dp-gold-${type})`} strokeWidth="1.4" />
          <path d="M51 102 L60 114 L69 102" fill="none" stroke={`url(#dp-gold-${type})`} strokeWidth="1.6" />
          {[124, 134, 144].map((y) => <circle key={y} cx="60" cy={y} r="1.3" fill="#f3dfa2" />)}
          {/* Gardan aur chehra */}
          <rect x="53" y="88" width="14" height="20" rx="5" fill={`url(#dp-fig-${type})`} />
          <ellipse cx="60" cy="72" rx="16" ry="19" fill={`url(#dp-fig-${type})`} />
          {/* Safa (pagdi) */}
          <path d="M42 66 C40 44 50 36 60 36 C72 36 81 44 78 66 C72 58 66 56 60 56 C53 56 47 59 42 66Z" fill="#b0202f" />
          <path d="M43 62 C50 53 70 51 77 61 M44 55 C52 46 69 45 76 54" fill="none" stroke={`url(#dp-gold-${type})`} strokeWidth="1.2" />
          <circle cx="60" cy="47" r="3" fill={`url(#dp-gold-${type})`} />
          <path d="M60 45 C57 36 60 28 66 24 C64 32 63 38 61 45Z" fill={`url(#dp-gold-${type})`} />
        </g>
      ) : (
        <g>
          {/* Kandhe */}
          <path d="M18 160 C19 124 35 107 60 104 C85 107 101 124 102 160Z" fill={`url(#dp-fig-${type})`} />
          <rect x="54" y="90" width="12" height="20" rx="5" fill={`url(#dp-fig-${type})`} />
          <ellipse cx="60" cy="74" rx="14.5" ry="18" fill={`url(#dp-fig-${type})`} />
          {/* Maang tikka aur bindi */}
          <path d="M60 50 V58" stroke={`url(#dp-gold-${type})`} strokeWidth="1" />
          <circle cx="60" cy="60" r="2.4" fill={`url(#dp-gold-${type})`} />
          {/* Ghunghat / dupatta, gold border ke saath */}
          <path
            d="M60 44 C38 44 33 66 36 88 C33 112 24 134 12 160 L27 160 C36 136 44 116 45 96 C42 76 44 58 60 55 C76 58 78 76 75 96 C76 116 84 136 93 160 L108 160 C96 134 87 112 84 88 C87 66 82 44 60 44Z"
            fill="#b0202f"
          />
          <path
            d="M60 49 C41 49 37 68 40 88 C37 112 29 134 19 160 M60 49 C79 49 83 68 80 88 C83 112 91 134 101 160"
            fill="none"
            stroke={`url(#dp-gold-${type})`}
            strokeWidth="1.6"
            strokeDasharray="0.1 3.2"
            strokeLinecap="round"
          />
          <path d="M45 100 C52 114 68 114 75 100" fill="none" stroke={`url(#dp-gold-${type})`} strokeWidth="1.4" />
          {[50, 55, 60, 65, 70].map((x, i) => <circle key={x} cx={x} cy={110 - Math.abs(i - 2) * 2.2} r="1.3" fill="#f3dfa2" />)}
        </g>
      )}
    </svg>
  )
}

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
                  {/* Transparent shield — photo tak right-click / long-press / drag pahunchta hi nahi */}
                  <div className="absolute inset-0 z-[1]" aria-hidden="true" />
                </>
              ) : (
                <DummyPortrait type={role === 'The Groom' ? 'groom' : 'bride'} />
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
