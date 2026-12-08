import { useMemo } from 'react'

// Genda (marigold) aur gulab ki pankhudiyan
const COLORS = ['#f7a21b', '#fdd65b', '#e8730c', '#b0202f', '#d94a5a', '#f3dfa2']

export default function FallingPetals({ count = 20 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 9 + Math.random() * 12,
        duration: 10 + Math.random() * 10,
        delay: -Math.random() * 20,
        color: COLORS[i % COLORS.length],
        round: i % 3 === 0,
      })),
    [count]
  )

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 animate-fall opacity-80"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            color: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <svg viewBox="0 0 20 20" className="h-full w-full" fill="currentColor">
            {p.round ? (
              <path d="M10 1C15 4 18 9 10 19 2 9 5 4 10 1z" />
            ) : (
              <path d="M10 0C14 4 16 9 10 20 4 9 6 4 10 0z" />
            )}
          </svg>
        </span>
      ))}
    </div>
  )
}
