import { Link } from 'react-router-dom'
import { IconLogo } from './icons'

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'How it works', href: '/#about' },
      { label: 'Check weather', to: '/weather' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Log in', to: '/login' },
      { label: 'Sign up', to: '/signup' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQ', href: '/#faq' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
]

const socials = [
  { label: 'X', path: 'M4 4l16 16M20 4 4 20' },
  { label: 'GitHub', path: 'M8 20v-3.5c-3 .7-3.6-1.4-3.6-1.4-.5-1.2-1.2-1.6-1.2-1.6-1-.6.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1 1 1.6 2.5 1.1 3.1.9.1-.7.4-1.1.6-1.4-2.4-.3-5-1.2-5-5.3 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10 10 0 0 1 5.6 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.1-2.6 5-5 5.3.4.3.8 1 .8 2v3' },
  { label: 'LinkedIn', path: 'M4 9h3v10H4V9Zm1.5-5A1.8 1.8 0 1 1 5.5 7.6 1.8 1.8 0 0 1 5.5 4ZM10 9h3v1.6c.5-.8 1.6-1.8 3.3-1.8 3.6 0 4.2 2.3 4.2 5.3V19h-3v-4.4c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19h-3V9Z' },
]

export default function Footer() {
  return (
    <footer className="bg-sky-950 border-t border-line">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 text-cloud-50">
              <span className="text-cyan-400"><IconLogo /></span>
              <span className="font-display text-lg tracking-tight">Skyline</span>
            </Link>
            <p className="mt-4 text-sm text-cloud-100/55 max-w-xs leading-relaxed">
              A clear, fast read on the weather for any city — built to
              answer one question well.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-cloud-100/60 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-medium text-cloud-50">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) =>
                  l.to ? (
                    <li key={l.label}>
                      <Link to={l.to} className="text-sm text-cloud-100/55 hover:text-cloud-50 transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ) : (
                    <li key={l.label}>
                      <a href={l.href} className="text-sm text-cloud-100/55 hover:text-cloud-50 transition-colors">
                        {l.label}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cloud-100/40">
          <span>© {new Date().getFullYear()} Skyline. All rights reserved.</span>
          <span>Weather data via OpenWeather</span>
        </div>
      </div>
    </footer>
  )
}
