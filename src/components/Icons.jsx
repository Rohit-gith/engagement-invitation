export const Heart = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2.2 4.5 6 4.5c2.2 0 3.6 1.2 4.3 2.3h3.4C14.4 5.7 15.8 4.5 18 4.5c3.8 0 5.6 3.9 4 7.2C19.5 16.4 12 21 12 21z" />
  </svg>
)

export const Ring = ({ className = '' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M24 14l8-8 8 8-8 6z" fill="#fff" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M24 14h16M32 6v14" stroke="currentColor" strokeWidth="1.2" opacity=".6" />
    <circle cx="32" cy="40" r="18" stroke="currentColor" strokeWidth="4" />
    <circle cx="32" cy="40" r="13" stroke="currentColor" strokeWidth="1" opacity=".5" />
  </svg>
)

export const Rings = ({ className = '' }) => (
  <svg viewBox="0 0 80 64" fill="none" className={className} aria-hidden="true">
    <circle cx="30" cy="36" r="17" stroke="currentColor" strokeWidth="4" />
    <circle cx="50" cy="36" r="17" stroke="currentColor" strokeWidth="4" />
    <path d="M44 12l6-6 6 6-6 5z" fill="#fff" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
)

export const MapPin = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
    <path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

export const Calendar = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
    <rect x="3" y="5" width="18" height="16" rx="3" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
)

export const Clock = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
)

export const Share = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
  </svg>
)
