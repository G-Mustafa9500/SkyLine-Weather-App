// Small, dependency-free icon set drawn specifically for Skyline.
// Every icon shares a 1.6 stroke weight and rounded caps so the set reads as one family.

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function IconLogo({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <path d="M9 20a5.5 5.5 0 0 1 1.2-10.9A7 7 0 0 1 23.6 12 5 5 0 0 1 23 22H9.5A5 5 0 0 1 9 20Z" />
      <path d="M12 25.5h1.4M17 25.5h1.4M22 25.5h1.4" strokeWidth="2" />
    </svg>
  )
}

export function IconSun({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.4M12 19.1v2.4M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7" />
    </svg>
  )
}

export function IconCloud({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M7.5 18a4.3 4.3 0 0 1-.6-8.55A5.5 5.5 0 0 1 17.4 8.2 4 4 0 0 1 17 16H7.7Z" />
    </svg>
  )
}

export function IconWind({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M3 8h11a2.5 2.5 0 1 0-2.4-3.2" />
      <path d="M3 13h15a2.7 2.7 0 1 1-2.6 3.4" />
      <path d="M3 18h8.5a2.1 2.1 0 1 1-2 2.7" />
    </svg>
  )
}

export function IconDroplet({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M12 3.5s6 6.7 6 11a6 6 0 0 1-12 0c0-4.3 6-11 6-11Z" />
    </svg>
  )
}

export function IconBolt({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M13 3 5 13.5h5.5L11 21l8-11h-5.5L13 3Z" />
    </svg>
  )
}

export function IconSearch({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.3-4.3" />
    </svg>
  )
}

export function IconMenu({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function IconClose({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function IconChevronDown({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function IconArrowRight({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  )
}

export function IconMapPin({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M12 21.5s7-6.4 7-12A7 7 0 0 0 5 9.5c0 5.6 7 12 7 12Z" />
      <circle cx="12" cy="9.3" r="2.4" />
    </svg>
  )
}

export function IconGauge({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M4 15.5a8 8 0 1 1 16 0" />
      <path d="M12 15.5 16 10" />
      <path d="M4 15.5h16" />
    </svg>
  )
}

export function IconStar({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke="none">
      <path d="M12 2.8 14.7 9l6.8.6-5.2 4.5 1.6 6.6L12 17.4 6.1 20.7l1.6-6.6-5.2-4.5L9.3 9 12 2.8Z" />
    </svg>
  )
}

export function IconGoogle({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.85-.08-1.66-.22-2.44H12v4.62h6.46a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.56-5.17 3.56-8.81Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3a7.4 7.4 0 0 1-11-3.9H1.06v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.06 14.2a7.2 7.2 0 0 1 0-4.6V6.5H1.06a12 12 0 0 0 0 10.8l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.94 1.19 15.23 0 12 0A12 12 0 0 0 1.06 6.5l4 3.1A7.15 7.15 0 0 1 12 4.75Z"
      />
    </svg>
  )
}
