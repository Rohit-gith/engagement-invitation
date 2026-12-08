import { useEffect } from 'react'
import { useInviteStore } from '../store/useInviteStore'
import { onVisibilityChange, toggleMusic } from '../lib/music'

function Equalizer() {
  return (
    <span className="flex h-5 items-end gap-[3px]" aria-hidden="true">
      {[0, 0.3, 0.15, 0.45].map((d) => (
        <span key={d} className="h-full w-[3px] origin-bottom animate-eq rounded-full bg-gold-light" style={{ animationDelay: `${-d}s` }} />
      ))}
    </span>
  )
}

function MutedIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M9 18V6l10-2v12" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
      <path d="M3 3l18 18" />
    </svg>
  )
}

// Kone mein gaana band/chalu karne ka button
export default function MusicButton() {
  const on = useInviteStore((s) => s.musicOn)

  // Tab / app badalne par gaana ruk jaye, wapas aane par dheere se fir chale
  useEffect(() => {
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [])

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={on ? 'Mute music' : 'Play music'}
      title={on ? 'Mute music' : 'Play music'}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold-light/80 bg-gradient-to-br from-sindoor to-maroon text-gold-light shadow-lg shadow-maroon/40 ring-4 ring-gold/20 transition hover:scale-110 active:scale-95 sm:h-14 sm:w-14"
    >
      {on && <span className="absolute -inset-1.5 animate-spinSlow rounded-full border border-dashed border-gold/70" aria-hidden="true" />}
      {on ? <Equalizer /> : <MutedIcon />}
    </button>
  )
}
