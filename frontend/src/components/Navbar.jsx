import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { IconLogo, IconMenu, IconClose } from './icons'

const links = [
  { to: '/#features', label: 'Features' },
  { to: '/#about', label: 'About' },
  { to: '/#faq', label: 'FAQ' },
  { to: '/#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'glass' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-cloud-50 group">
          <span className="text-cyan-400 group-hover:text-amber-400 transition-colors">
            <IconLogo />
          </span>
          <span className="font-display text-lg tracking-tight text-cloud-50">
            Skyline
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.to}
              className="text-sm text-cloud-100/70 hover:text-cloud-50 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm px-4 py-2 rounded-full text-cloud-100/80 hover:text-cloud-50 transition-colors"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="text-sm font-medium px-4 py-2 rounded-full bg-cyan-400 text-sky-950 hover:bg-amber-400 transition-colors duration-300"
          >
            Sign up
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-cloud-50"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass border-t border-line px-5 pb-6 pt-2 flex flex-col gap-1 animate-rise">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.to}
              onClick={() => setOpen(false)}
              className="py-3 text-cloud-100/80 hover:text-cloud-50 border-b border-line last:border-0"
            >
              {l.label}
            </a>
          ))}
          <div className="flex gap-3 pt-4">
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="flex-1 text-center text-sm px-4 py-2.5 rounded-full border border-line text-cloud-50"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              onClick={() => setOpen(false)}
              className="flex-1 text-center text-sm font-medium px-4 py-2.5 rounded-full bg-cyan-400 text-sky-950"
            >
              Sign up
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
