const steps = [
  {
    n: '01',
    title: 'Type a city',
    body: 'Enter any city name — no account or location permissions needed.',
  },
  {
    n: '02',
    title: 'We fetch the reading',
    body: 'Skyline calls a live meteorological data source and normalizes the response.',
  },
  {
    n: '03',
    title: 'Get a clear result',
    body: 'Temperature, conditions, humidity, and wind — laid out in one glance.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 sm:py-32 bg-sky-950">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl">
          <span className="text-xs uppercase tracking-[0.18em] text-cyan-400/90 font-medium">
            How it works
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl text-cloud-50 tracking-tight">
            Three steps. A few hundred milliseconds.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6 relative">
          {steps.map((s, i) => (
            <div key={s.n} className="relative rounded-2xl border border-line p-7">
              <span className="font-display readout text-sm text-cyan-400/80">{s.n}</span>
              <h3 className="mt-4 font-display text-xl text-cloud-50">{s.title}</h3>
              <p className="mt-2 text-sm text-cloud-100/60 leading-relaxed">{s.body}</p>
              {i < steps.length - 1 && (
                <span className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-line" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
