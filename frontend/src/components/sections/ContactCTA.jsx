import { Link } from 'react-router-dom'

export default function ContactCTA() {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-sky-950">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="sky-field border border-line rounded-3xl px-8 py-16 sm:py-20 text-center relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl" />

          <h2 className="relative font-display text-3xl sm:text-4xl text-cloud-50 tracking-tight max-w-xl mx-auto">
            Stop guessing what's outside.
          </h2>
          <p className="relative mt-4 text-cloud-100/65 max-w-md mx-auto">
            Search any city and get a clear reading in seconds — free, and
            ready right now.
          </p>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/weather"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 text-sky-950 font-medium px-6 py-3.5 hover:bg-amber-400 transition-colors duration-300"
            >
              Start checking weather
            </Link>
            <a
              href="mailto:hello@skyline.app"
              className="inline-flex items-center gap-2 rounded-full border border-line text-cloud-50 px-6 py-3.5 hover:border-cyan-400/60 hover:bg-white/5 transition-colors duration-300"
            >
              Contact us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
