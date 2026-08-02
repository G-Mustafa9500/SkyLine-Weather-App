import { IconMapPin, IconGauge, IconWind } from '../icons'

const benefits = [
  {
    icon: IconMapPin,
    title: 'Plan around your city',
    body: 'Know the temperature and conditions before you leave — no more guessing at a jacket.',
  },
  {
    icon: IconWind,
    title: 'Understand the wind',
    body: 'Wind speed changes how a temperature actually feels. We surface it every time.',
  },
  {
    icon: IconGauge,
    title: 'One honest number',
    body: 'No clutter, no ten-day noise — just the current reading, clearly labeled.',
  },
]

export default function Benefits() {
  return (
    <section id="about" className="py-24 sm:py-32 sky-field border-y border-line">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.18em] text-amber-400/90 font-medium">
            Why weather, done well, matters
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl text-cloud-50 tracking-tight">
            Built for the decisions weather actually changes.
          </h2>
          <p className="mt-5 text-cloud-100/65 text-lg leading-relaxed">
            Skyline was built on a simple belief: a weather app's only job is
            to answer "what's it like outside, right now?" as fast and as
            clearly as possible — for whichever city you care about.
          </p>

          <div className="mt-10 space-y-6">
            {benefits.map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg bg-white/5 border border-line text-cyan-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-cloud-50">{title}</h3>
                  <p className="mt-1 text-sm text-cloud-100/60 leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-3xl p-8 sm:p-10">
          <div className="grid grid-cols-2 gap-6">
            {[
              ['Nairobi', '24°', 'Clear'],
              ['Oslo', '-2°', 'Snow'],
              ['Manila', '31°', 'Humid'],
              ['Cairo', '29°', 'Sunny'],
            ].map(([city, temp, cond]) => (
              <div key={city} className="rounded-2xl border border-line p-5">
                <div className="text-xs text-cloud-100/50">{city}</div>
                <div className="mt-2 font-display readout text-3xl text-cloud-50">{temp}</div>
                <div className="mt-1 text-xs text-cyan-400">{cond}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
