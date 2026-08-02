import { IconWind, IconDroplet } from '../icons'

function MockCard({ city, temp, cond, humidity, wind }) {
  return (
    <div className="glass rounded-3xl p-6 w-full">
      <div className="flex items-center justify-between text-xs text-cloud-100/50">
        <span>{city}</span>
        <span className="w-2 h-2 rounded-full bg-cyan-400" />
      </div>
      <div className="mt-5 font-display readout text-5xl text-cloud-50">{temp}</div>
      <div className="mt-1 text-sm text-cloud-100/60">{cond}</div>
      <div className="mt-6 flex gap-4 text-xs text-cloud-100/60">
        <span className="inline-flex items-center gap-1.5">
          <IconDroplet className="w-4 h-4 text-cyan-400" /> {humidity}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <IconWind className="w-4 h-4 text-cyan-400" /> {wind}
        </span>
      </div>
    </div>
  )
}

export default function Preview() {
  return (
    <section className="py-24 sm:py-32 sky-field border-y border-line overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.18em] text-amber-400/90 font-medium">
            Preview
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl text-cloud-50 tracking-tight">
            The same clarity, wherever you check it.
          </h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto sm:items-center">
          <div className="sm:translate-y-6">
            <MockCard city="Lagos" temp="30°" cond="Scattered showers" humidity="88%" wind="9 m/s" />
          </div>
          <MockCard city="Tokyo" temp="18°" cond="Clear sky" humidity="52%" wind="4 m/s" />
          <div className="sm:translate-y-6">
            <MockCard city="Toronto" temp="-4°" cond="Light snow" humidity="70%" wind="12 m/s" />
          </div>
        </div>
      </div>
    </section>
  )
}
