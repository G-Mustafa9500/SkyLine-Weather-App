import { IconBolt, IconSearch, IconGauge, IconCloud, IconWind, IconDroplet } from '../icons'

const features = [
  {
    icon: IconBolt,
    title: 'Real-time weather',
    body: 'Pulled fresh on every search — never a cached, stale reading.',
  },
  {
    icon: IconGauge,
    title: 'Fast API',
    body: 'A single lightweight endpoint returns everything in one round trip.',
  },
  {
    icon: IconSearch,
    title: 'Search by city',
    body: 'Type a city name, anywhere in the world, and get an instant read.',
  },
  {
    icon: IconCloud,
    title: 'Accurate forecast',
    body: 'Sourced from a trusted meteorological data provider.',
  },
  {
    icon: IconWind,
    title: 'Wind & humidity',
    body: 'The context behind the number — not just a temperature.',
  },
  {
    icon: IconDroplet,
    title: 'Modern UI',
    body: 'Built to be read at a glance, on a phone or a widescreen.',
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32 bg-sky-950">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl">
          <span className="text-xs uppercase tracking-[0.18em] text-cyan-400/90 font-medium">
            Features
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl text-cloud-50 tracking-tight">
            Everything a forecast needs, nothing it doesn't.
          </h2>
          <p className="mt-4 text-cloud-100/65 text-lg">
            Skyline strips weather data down to the numbers that change how
            you plan your day.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group rounded-2xl border border-line p-6 hover:border-cyan-400/40 hover:bg-white/[0.03] transition-colors duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-cyan-400/10 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-sky-950 transition-colors duration-300">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="mt-5 font-display text-lg text-cloud-50">{title}</h3>
              <p className="mt-2 text-sm text-cloud-100/60 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
