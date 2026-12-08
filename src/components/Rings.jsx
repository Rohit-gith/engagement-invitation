// Asli jaisi dikhne wali rings — metallic gold band, brilliant-cut diamond,
// chalti hui chamak (glint) aur sparkle animation

// Ring geometry (local coordinates): center (60,88), outer r=44, inner r=35
const ANNULUS =
  'M16 88 a44 44 0 1 0 88 0 a44 44 0 1 0 -88 0Z M25 88 a35 35 0 1 0 70 0 a35 35 0 1 0 -70 0Z'

export function RingDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bandG" x1="0" y1="0" x2=".35" y2="1">
          <stop offset="0" stopColor="#fff7d1" />
          <stop offset=".18" stopColor="#f1d27a" />
          <stop offset=".42" stopColor="#b8892b" />
          <stop offset=".58" stopColor="#f6e3a1" />
          <stop offset=".8" stopColor="#8a6416" />
          <stop offset="1" stopColor="#d9b45a" />
        </linearGradient>
        <linearGradient id="bandInnerG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b4c10" />
          <stop offset=".6" stopColor="#a8802c" />
          <stop offset="1" stopColor="#e8c766" />
        </linearGradient>
        <linearGradient id="glintG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="bandClip">
          <path d={ANNULUS} clipRule="evenodd" />
        </clipPath>
        <clipPath id="holeClip">
          <circle cx="60" cy="88" r="35" />
        </clipPath>
      </defs>
    </svg>
  )
}

function Sparkle({ x, y, size = 1, delay = '0s' }) {
  return (
    <path
      className="animate-sparkle"
      style={{ transformOrigin: `${x}px ${y}px`, animationDelay: delay }}
      d={`M${x} ${y - 7 * size} L${x + 1.4 * size} ${y - 1.4 * size} L${x + 7 * size} ${y} L${x + 1.4 * size} ${y + 1.4 * size} L${x} ${y + 7 * size} L${x - 1.4 * size} ${y + 1.4 * size} L${x - 7 * size} ${y} L${x - 1.4 * size} ${y - 1.4 * size}Z`}
      fill="#fff"
    />
  )
}

function Diamond() {
  return (
    <g>
      {/* Pavilion (neeche ka hissa) */}
      <path d="M44 26 L60 42 L52 26Z" fill="#c2d8f0" />
      <path d="M52 26 L60 42 L60 26Z" fill="#f4f9ff" />
      <path d="M60 26 L60 42 L68 26Z" fill="#d6e6f8" />
      <path d="M68 26 L60 42 L76 26Z" fill="#a4c1e3" />
      {/* Crown (upar ka hissa) */}
      <path d="M44 26 L52 17 L54 26Z" fill="#e6f1fd" />
      <path d="M52 17 L60 26 L54 26Z" fill="#ffffff" />
      <path d="M52 17 L68 17 L60 26Z" fill="#d9e8f9" />
      <path d="M68 17 L66 26 L60 26Z" fill="#f6fbff" />
      <path d="M68 17 L76 26 L66 26Z" fill="#b8d0ec" />
      <path
        d="M44 26 L52 17 H68 L76 26 L60 42Z M44 26 H76 M52 17 L60 26 L68 17 M54 26 L60 42 L66 26"
        fill="none"
        stroke="#8fabcb"
        strokeWidth=".5"
        strokeLinejoin="round"
      />
      {/* Prongs & basket (sone ki setting) */}
      <path d="M45 28 L46.5 21 M75 28 L73.5 21 M47 28 L56 44 M73 28 L64 44 M48 34 H72" stroke="url(#bandG)" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <Sparkle x={66} y={19} size={1.2} />
      <Sparkle x={49} y={27} size={0.7} delay="-1.3s" />
    </g>
  )
}

export function Ring({ diamond = false, glintDelay = '0s' }) {
  return (
    <g>
      {/* Band */}
      <path d={ANNULUS} fillRule="evenodd" fill="url(#bandG)" />
      {/* Andar ki deewar — 3D depth */}
      <g clipPath="url(#holeClip)">
        <path
          d="M20 48 H100 V128 H20Z M25 81 a35 35 0 1 0 70 0 a35 35 0 1 0 -70 0Z"
          fillRule="evenodd"
          fill="url(#bandInnerG)"
        />
      </g>
      {/* Edges */}
      <circle cx="60" cy="88" r="44" fill="none" stroke="#6b4c10" strokeOpacity=".45" strokeWidth=".6" />
      <circle cx="60" cy="88" r="35" fill="none" stroke="#6b4c10" strokeOpacity=".45" strokeWidth=".6" />
      {!diamond && <circle cx="60" cy="88" r="39.5" fill="none" stroke="#8a6416" strokeOpacity=".5" strokeWidth=".5" strokeDasharray=".8 1.4" />}
      {/* Highlights */}
      <path d="M22.4 74.3 A40 40 0 0 1 49.6 49.4" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M97.6 101.7 A40 40 0 0 1 80 122.6" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M72.3 54.2 A36 36 0 0 1 93.8 75.7" fill="none" stroke="#fff6d0" strokeOpacity=".6" strokeWidth="1" strokeLinecap="round" />
      {/* Chalti hui chamak */}
      <g clipPath="url(#bandClip)">
        <g transform="skewX(-20)">
          <rect x="-10" y="40" width="26" height="100" fill="url(#glintG)" className="animate-glint" style={{ animationDelay: glintDelay }} />
        </g>
      </g>
      {diamond && <Diamond />}
    </g>
  )
}

// Do rings: groom ka band + bride ki diamond ring
export function RingPair({ className = '' }) {
  return (
    <svg viewBox="0 0 200 150" className={`overflow-visible drop-shadow-[0_8px_10px_rgba(90,15,29,0.35)] ${className}`} role="img" aria-label="Engagement rings">
      <g transform="translate(18 34) scale(.85)">
        <Ring glintDelay="-1.6s" />
      </g>
      <g transform="translate(72 4)">
        <Ring diamond />
      </g>
    </svg>
  )
}
