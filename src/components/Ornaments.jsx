// Saare traditional decorations (SVG) — koi image file nahi, isliye har screen par crisp dikhte hain

// Gradients ek hi baar define — sab ornaments inhe use karte hain
export function SvgDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="mgA" cx=".35" cy=".35" r=".75">
          <stop offset="0" stopColor="#fff1a8" />
          <stop offset=".45" stopColor="#fdd65b" />
          <stop offset="1" stopColor="#f39a12" />
        </radialGradient>
        <radialGradient id="mgB" cx=".35" cy=".35" r=".75">
          <stop offset="0" stopColor="#ffd9a0" />
          <stop offset=".45" stopColor="#f7a21b" />
          <stop offset="1" stopColor="#d9620a" />
        </radialGradient>
        <linearGradient id="leafG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8cc46f" />
          <stop offset="1" stopColor="#2a6b2f" />
        </linearGradient>
        <linearGradient id="bananaG" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#24552a" />
          <stop offset=".6" stopColor="#4f9447" />
          <stop offset="1" stopColor="#86bd63" />
        </linearGradient>
        <linearGradient id="bananaG2" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#1b4321" />
          <stop offset="1" stopColor="#3f7d3a" />
        </linearGradient>
        <linearGradient id="goldG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8e7a8" />
          <stop offset=".45" stopColor="#c9a24a" />
          <stop offset="1" stopColor="#8a6a1f" />
        </linearGradient>
        <linearGradient id="ringG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff4c2" />
          <stop offset=".28" stopColor="#e8c766" />
          <stop offset=".52" stopColor="#a8812f" />
          <stop offset=".75" stopColor="#f3dfa2" />
          <stop offset="1" stopColor="#8a6a1f" />
        </linearGradient>
        <linearGradient id="lanternBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7a21b" />
          <stop offset="1" stopColor="#b0202f" />
        </linearGradient>
        <radialGradient id="glowG">
          <stop offset="0" stopColor="#fff6c2" stopOpacity="1" />
          <stop offset=".5" stopColor="#fde68a" stopOpacity=".6" />
          <stop offset="1" stopColor="#fde68a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="flameG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde047" />
          <stop offset=".6" stopColor="#f97316" />
          <stop offset="1" stopColor="#dc2626" />
        </linearGradient>
        <linearGradient id="diyaG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8730c" />
          <stop offset="1" stopColor="#8a3b12" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// ---------- Toran: genda phool + aam ke patte ----------
const STRAND_LENGTHS = [4, 6, 3, 5]

function ToranUnit({ index }) {
  const len = STRAND_LENGTHS[index % STRAND_LENGTHS.length]
  return (
    <svg viewBox="0 0 40 90" className="h-full w-auto shrink-0 overflow-visible" aria-hidden="true">
      {/* Mango leaf */}
      <path d="M10 8 C1 22 3 38 10 50 C17 38 19 22 10 8Z" fill="url(#leafG)" />
      <path d="M10 10 V48" stroke="#d6efc0" strokeWidth=".6" opacity=".7" />
      {/* Marigold strand (halka jhoolta hai) */}
      <g className="animate-sway" style={{ transformOrigin: '30px 6px', animationDelay: `${-(index % 5) * 0.7}s` }}>
        <line x1="30" y1="6" x2="30" y2={12 + len * 8} stroke="#9c7a2b" strokeWidth=".6" />
        {Array.from({ length: len }, (_, k) => (
          <circle key={k} cx="30" cy={14 + k * 8} r="4.3" fill={k % 2 ? 'url(#mgB)' : 'url(#mgA)'} />
        ))}
        <circle cx="30" cy={14 + len * 8} r="2.8" fill="#b0202f" />
        <path d={`M27.5 ${17 + len * 8} h5 l-1 4 h-3z`} fill="url(#goldG)" />
      </g>
      {/* Top garland */}
      <line x1="0" y1="5" x2="40" y2="5" stroke="#9c7a2b" strokeWidth="1.5" />
      {[5, 15, 25, 35].map((x, i) => (
        <circle key={x} cx={x} cy="6" r="5.4" fill={i % 2 ? 'url(#mgB)' : 'url(#mgA)'} />
      ))}
    </svg>
  )
}

export function Toran({ className = '', count = 24 }) {
  return (
    <div className={`flex justify-center overflow-hidden ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <ToranUnit key={i} index={i} />
      ))}
    </div>
  )
}

// ---------- Hanging lantern ----------
export function Lantern({ className = '', delay = '0s' }) {
  return (
    <div className={`pointer-events-none origin-top animate-swing ${className}`} style={{ animationDelay: delay }} aria-hidden="true">
      <svg viewBox="0 0 60 160" className="h-full w-full overflow-visible">
        <line x1="30" y1="0" x2="30" y2="42" stroke="#9c7a2b" strokeWidth="1.2" />
        <circle cx="30" cy="44" r="3" fill="none" stroke="url(#goldG)" strokeWidth="1.6" />
        <path d="M30 47 L23 56 H37Z" fill="url(#goldG)" />
        <path d="M13 66 Q30 44 47 66Z" fill="url(#goldG)" />
        <rect x="11" y="65" width="38" height="4" rx="1" fill="#9c7a2b" />
        <path d="M14 69 H46 L41 112 H19Z" fill="url(#lanternBody)" />
        <ellipse cx="30" cy="90" rx="11" ry="17" fill="url(#glowG)" className="animate-twinkle" />
        <path d="M22 69 L24 112 M30 69 V112 M38 69 L36 112 M15 80 H45 M17 100 H43" stroke="url(#goldG)" strokeWidth="1.1" fill="none" />
        <rect x="17" y="112" width="26" height="5" rx="1" fill="url(#goldG)" />
        {Array.from({ length: 9 }, (_, i) => (
          <line
            key={i}
            x1={19 + i * 2.75}
            y1="117"
            x2={19 + i * 2.75}
            y2={136 + (i % 2) * 6}
            stroke={i % 2 ? '#e8730c' : '#c9a24a'}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        ))}
        <line x1="30" y1="117" x2="30" y2="146" stroke="#c9a24a" strokeWidth="1" />
        <circle cx="30" cy="149" r="3.5" fill="#b0202f" />
      </svg>
    </div>
  )
}

// ---------- Fairy light string ----------
export function FairyString({ bulbs = 4, className = '', delay = 0 }) {
  const h = bulbs * 18 + 4
  return (
    <svg viewBox={`0 0 12 ${h}`} className={`pointer-events-none overflow-visible ${className}`} aria-hidden="true">
      <line x1="6" y1="0" x2="6" y2={h - 6} stroke="#9c7a2b" strokeWidth=".5" opacity=".7" />
      {Array.from({ length: bulbs }, (_, i) => (
        <g key={i} className="animate-twinkle" style={{ animationDelay: `${delay + i * 0.45}s` }}>
          <circle cx="6" cy={12 + i * 18} r="6" fill="url(#glowG)" />
          <circle cx="6" cy={12 + i * 18} r="2" fill="#fffbe0" />
        </g>
      ))}
    </svg>
  )
}

// ---------- Shree Ganesh ----------
export function Ganesh({ className = '' }) {
  return (
    <svg
      viewBox="0 0 100 96"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label="Shree Ganesh"
      role="img"
    >
      {/* Mukut */}
      <path d="M37 30 L41 16 L50 6 L59 16 L63 30" />
      <path d="M35 30 H65" />
      <path d="M44 22 H56" strokeWidth="1.6" />
      <circle cx="50" cy="5" r="1.8" fill="currentColor" stroke="none" />
      {/* Ears */}
      <path d="M36 34 C20 24 6 36 11 53 C14 63 26 65 35 57" />
      <path d="M33 40 C23 37 18 46 22 54" strokeWidth="1.6" />
      <path d="M64 34 C80 24 94 36 89 53 C86 63 74 65 65 57" />
      <path d="M67 40 C77 37 82 46 78 54" strokeWidth="1.6" />
      {/* Face */}
      <path d="M37 32 C35 44 38 51 44 55" />
      <path d="M63 32 C65 44 62 51 56 55" />
      {/* Eyes & tilak */}
      <path d="M41 41 q3.5 -2.5 7 0" strokeWidth="1.8" />
      <path d="M52 41 q3.5 -2.5 7 0" strokeWidth="1.8" />
      <path d="M50 32 V37" strokeWidth="2" />
      <circle cx="50" cy="39" r="1.2" fill="currentColor" stroke="none" />
      {/* Trunk */}
      <path d="M45 45 C42 60 43 73 50 81 C56 88 66 86 65 78 C64 72 57 73 58 78" />
      <path d="M55 45 C56 56 57 65 61 72" />
      {/* Tusk */}
      <path d="M43 56 L38 62" strokeWidth="2" />
    </svg>
  )
}

// ---------- Banana leaves (corner) ----------
function BananaLeaf({ x, y, angle, length, fill }) {
  const L = length
  const w = L * 0.2
  const veins = [0.2, 0.33, 0.46, 0.59, 0.72, 0.84]
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0 0 C${-w * 1.2} ${-L * 0.3} ${-w * 1.1} ${-L * 0.75} 0 ${-L} C${w * 1.1} ${-L * 0.75} ${w * 1.2} ${-L * 0.3} 0 0Z`} fill={fill} />
      {veins.map((v) => (
        <path
          key={v}
          d={`M0 ${-L * v} L${-w * 0.95} ${-L * v - w * 0.7} M0 ${-L * v} L${w * 0.95} ${-L * v - w * 0.7}`}
          stroke="#1b4321"
          strokeOpacity=".28"
          strokeWidth="1"
        />
      ))}
      <path d={`M0 0 V${-L * 0.98}`} stroke="#b9dc95" strokeOpacity=".75" strokeWidth="1.4" />
    </g>
  )
}

export function BananaLeaves({ className = '' }) {
  return (
    <svg viewBox="0 0 160 200" className={`pointer-events-none ${className}`} aria-hidden="true">
      <BananaLeaf x={18} y={204} angle={-52} length={150} fill="url(#bananaG2)" />
      <BananaLeaf x={22} y={204} angle={-18} length={185} fill="url(#bananaG)" />
      <BananaLeaf x={26} y={204} angle={20} length={140} fill="url(#bananaG2)" />
      <BananaLeaf x={30} y={204} angle={48} length={105} fill="url(#bananaG)" />
    </svg>
  )
}

// ---------- Diya ----------
export function Diya({ className = '', delay = '0s' }) {
  return (
    <svg viewBox="0 0 60 64" className={`overflow-visible ${className}`} aria-hidden="true">
      <circle cx="30" cy="28" r="18" fill="url(#glowG)" className="animate-twinkle" style={{ animationDelay: delay }} />
      <g className="animate-flicker" style={{ transformOrigin: '30px 41px', animationDelay: delay }}>
        <path d="M30 13 C37 25 36 34 30 41 C24 34 23 25 30 13Z" fill="url(#flameG)" />
        <path d="M30 26 C33 31 33 36 30 40 C27 36 27 31 30 26Z" fill="#fff6c2" />
      </g>
      <line x1="30" y1="40" x2="30" y2="44" stroke="#5a3a1a" strokeWidth="1.5" />
      <path d="M6 43 C10 59 50 59 54 43Z" fill="url(#diyaG)" />
      <ellipse cx="30" cy="43" rx="24" ry="3.6" fill="#f7a21b" />
      {[18, 24, 30, 36, 42].map((x) => (
        <circle key={x} cx={x} cy="50" r="1.2" fill="#f3dfa2" />
      ))}
      <path d="M22 56 H38 L36 61 H24Z" fill="url(#diyaG)" />
    </svg>
  )
}

// ---------- Lotus divider ----------
export function Lotus({ className = '' }) {
  return (
    <svg viewBox="0 0 60 34" className={className} aria-hidden="true">
      <path d="M30 32 C20 32 8 27 2 19 C12 17 23 23 30 32Z" fill="#f6c79c" stroke="#c9a24a" strokeWidth=".8" />
      <path d="M30 32 C40 32 52 27 58 19 C48 17 37 23 30 32Z" fill="#f6c79c" stroke="#c9a24a" strokeWidth=".8" />
      <path d="M30 32 C22 27 15 18 13 7 C22 10 28 19 30 32Z" fill="#f4a97b" stroke="#c9a24a" strokeWidth=".8" />
      <path d="M30 32 C38 27 45 18 47 7 C38 10 32 19 30 32Z" fill="#f4a97b" stroke="#c9a24a" strokeWidth=".8" />
      <path d="M30 2 C37 12 37 23 30 32 C23 23 23 12 30 2Z" fill="#e8730c" stroke="#c9a24a" strokeWidth=".8" />
    </svg>
  )
}

export function LotusDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold sm:w-24" />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
      <Lotus className="h-6 w-10" />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold sm:w-24" />
    </div>
  )
}

// ---------- Mandala (rotating halo) ----------
export function Mandala({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="#c9a24a" aria-hidden="true">
      <circle cx="50" cy="50" r="48" strokeWidth=".5" />
      <circle cx="50" cy="50" r="44" strokeWidth=".4" strokeDasharray="1.5 2" />
      {Array.from({ length: 24 }, (_, i) => (
        <path key={i} d="M50 2 C53 7 53 11 50 14 C47 11 47 7 50 2Z" transform={`rotate(${i * 15} 50 50)`} strokeWidth=".6" fill="#f6c79c" fillOpacity=".35" />
      ))}
    </svg>
  )
}

// ---------- Section heading ----------
export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center">
      {eyebrow && (
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.35em] text-gold-deep sm:text-xs">{eyebrow}</p>
      )}
      <h2 className="mt-1 font-script text-[clamp(2.6rem,10vw,4rem)] leading-tight text-sindoor">{title}</h2>
      <LotusDivider className="mt-1" />
      {subtitle && <p className="mx-auto mt-3 max-w-xl px-2 font-serif text-lg italic text-maroon/80">{subtitle}</p>}
    </div>
  )
}

// ---------- #PraDarshi hashtag badge (aankh mein turant pade) ----------
const HASHTAG_SIZES = {
  sm: 'px-4 py-1.5 text-base sm:text-lg',
  md: 'px-6 py-2 text-xl sm:text-2xl',
  lg: 'px-7 py-2.5 text-[clamp(1.6rem,8vw,2.6rem)] sm:px-10 sm:py-3',
}

export function Hashtag({ text, size = 'md', className = '' }) {
  const tag = text.replace(/^#/, '')
  return (
    <div className={`relative inline-flex ${className}`}>
      {/* soft golden glow */}
      <span className="absolute -inset-2 animate-twinkle rounded-full bg-marigold/30 blur-xl" aria-hidden="true" />
      <span
        className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-full border-2 border-gold-light/80 bg-gradient-to-r from-maroon-dark via-sindoor to-maroon-dark font-display font-bold leading-none shadow-[0_10px_30px_-8px_rgba(124,26,42,0.7)] ring-1 ring-gold/60 ring-offset-2 ring-offset-cream ${HASHTAG_SIZES[size]}`}
      >
        <span className="font-script text-[1.35em] font-normal text-marigold-light">#</span>
        <span className="gold-text-bright tracking-[0.06em]">{tag}</span>
      </span>
    </div>
  )
}
