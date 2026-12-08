import { useEffect, useState } from 'react'
import { useInviteStore } from '../store/useInviteStore'
import { invitation } from '../data/invitation'
import { Ganesh, Toran } from './Ornaments'
import { playMusic } from '../lib/music'


// Phases: idle → opening (flap khulta hai, letter upar aata hai aur padhne ke liye ruka rehta hai) → leaving
const OPEN_MS = 1600 // flap + letter upar aane ka time
const READ_MS = 2000 // letter itni der ruka rehta hai taaki padh sakein
const LEAVE_MS = 700

export default function Envelope() {
  const openInvite = useInviteStore((s) => s.openInvite)
  const [phase, setPhase] = useState('idle')

  // Pehla tap: kholo. Letter dikhne ke baad tap: seedha aage (skip)
  const handleOpen = () => {
    if (phase === 'idle') {
      playMusic() // tap ke saath hi gaana shuru
      setPhase('opening')
    }
    else if (phase === 'opening') setPhase('leaving')
  }

  useEffect(() => {
    let t
    if (phase === 'opening') t = setTimeout(() => setPhase('leaving'), OPEN_MS + READ_MS)
    if (phase === 'leaving') t = setTimeout(openInvite, LEAVE_MS)
    return () => clearTimeout(t)
  }, [phase, openInvite])

  const started = phase !== 'idle'

  return (
    <div
      className={`fixed inset-0 z-50 overflow-y-auto bg-gradient-to-b from-peach-light via-cream to-peach transition-opacity duration-700 ${
        phase === 'leaving' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <Toran className="pointer-events-none absolute inset-x-0 top-0 h-14 sm:h-16 short:h-10" count={70} />

      {/* ---------- Envelope screen ---------- */}
      <div
        className="safe-pad flex min-h-full flex-col items-center justify-center px-6 pt-16 short:pt-10"
      >
        {/* Heading — tap karte hi dheere se hat jata hai taaki letter iske upar na aaye */}
        <div className={`flex flex-col items-center transition-opacity duration-500 ${started ? 'opacity-0' : 'opacity-100'}`}>
          <Ganesh className="h-12 w-12 animate-fadeUp text-sindoor short:hidden" />
          <p className="mt-1 animate-fadeUp font-deva text-sm text-sindoor short:hidden">॥ श्री गणेशाय नमः ॥</p>
          <p className="mt-5 animate-fadeUp font-display text-[11px] font-semibold uppercase tracking-[0.35em] text-gold-deep short:mt-2 sm:text-xs">
            You have received
          </p>
          <h1 className="mb-8 animate-fadeUp text-center font-script text-[clamp(2.25rem,9vw,3.25rem)] leading-tight text-sindoor short:mb-4 short:text-4xl">
            A Special Invitation
          </h1>
        </div>

        <button
          onClick={handleOpen}
          aria-label="Open invitation"
          className={`envelope group relative aspect-[8/5] w-[min(24rem,86vw,52vh)] shrink-0 cursor-pointer [perspective:1000px] [-webkit-tap-highlight-color:transparent] short:w-[min(24rem,86vw,50vh)] ${
            started ? 'open' : 'animate-floaty'
          }`}
        >
          {/* Letter inside */}
          <div className="envelope-letter letter absolute inset-x-[5%] top-[6%] z-10 flex h-[86%] flex-col items-center justify-start rounded-lg border border-gold/50 bg-ivory px-2 text-center shadow">
            <span className="letter-names font-script text-sindoor">
              {invitation.groom.shortName} & {invitation.bride.shortName}
            </span>
            <span className="letter-small gold-text font-display font-bold uppercase">Engagement &amp; Ring Ceremony</span>
            <span className="letter-tag font-display font-bold text-maroon">{invitation.hashtag}</span>
          </div>

          {/* Envelope body */}
          <svg viewBox="0 0 320 200" preserveAspectRatio="none" className="absolute inset-0 z-20 h-full w-full drop-shadow-2xl" aria-hidden="true">
            <rect width="320" height="200" rx="10" fill="#8f1c2c" />
            <path d="M0 0 L160 112 L0 200Z" fill="#a3202f" />
            <path d="M320 0 L160 112 L320 200Z" fill="#a3202f" />
            <path d="M0 200 L160 98 L320 200Z" fill="#b5283a" />
            <path d="M0 200 L160 98 L320 200" fill="none" stroke="#c9a24a" strokeWidth="1.5" />
            <rect x="6" y="6" width="308" height="188" rx="7" fill="none" stroke="#c9a24a" strokeWidth="1" strokeDasharray="3 3" opacity=".7" />
          </svg>

          {/* Flap */}
          <div className="envelope-flap absolute inset-x-0 top-0 z-30 h-[56%] [backface-visibility:hidden]">
            <svg viewBox="0 0 320 112" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <path d="M0 0 H320 L160 112Z" fill="#7c1a2a" />
              <path d="M0 0 L160 112 L320 0" fill="none" stroke="#c9a24a" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Gold seal */}
          <div className="wax-seal absolute left-1/2 top-[56%] z-40 flex aspect-square h-[30%] min-h-[3.2rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff4c2,#e8c766_40%,#9c7a2b)] shadow-lg ring-2 ring-gold-light/70 transition duration-500 group-hover:scale-110">
            <span className="font-script text-[clamp(1.1rem,5vw,1.6rem)] leading-none text-maroon">D&D</span>
          </div>
        </button>

        <p
          className={`mt-10 text-center font-display text-xs font-semibold uppercase tracking-[0.35em] text-maroon transition-opacity duration-500 short:mt-5 ${
            started ? 'opacity-0' : 'animate-pulse'
          }`}
        >
          Tap to open
        </p>
      </div>

    </div>
  )
}
