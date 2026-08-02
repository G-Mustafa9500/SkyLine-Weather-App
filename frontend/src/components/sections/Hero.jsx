import { Link } from 'react-router-dom'
import { IconWind, IconDroplet, IconGauge } from '../icons'

export default function Hero() {
  return (
    <section className="relative overflow-hidden sky-field min-h-[92vh] flex items-center">
      {/* drifting cloud layer — the page's signature atmosphere */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <svg
          className="absolute -top-10 left-0 w-[200%] h-auto animate-drift"
          viewBox="0 0 1600 300"
          fill="none"
        >
          <path
            d="M0 120 Q 80 90 160 120 T 320 120 T 480 120 T 640 120 T 800 120 T 960 120 T 1120 120 T 1280 120 T 1440 120 T 1600 120"
            stroke="rgba(82,217,255,0.18)"
            strokeWidth="1.5"
          />
          <path
            d="M0 200 Q 80 170 160 200 T 320 200 T 480 200 T 640 200 T 800 200 T 960 200 T 1120 200 T 1280 200 T 1440 200 T 1600 200"
            stroke="rgba(255,180,84,0.14)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center w-full">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-cyan-400/90 font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            Live conditions, any city
          </span>

          <h1 className="font-display text-cloud-50 text-[2.75rem] leading-[1.05] sm:text-6xl sm:leading-[1.03] font-medium tracking-tight">
            Read the sky
            <br />
            before you <span className="text-cyan-400">step outside</span>.
          </h1>

          <p className="mt-6 max-w-lg text-cloud-100/70 text-lg leading-relaxed">
            Skyline turns raw forecast data into something you can actually
            act on — temperature, wind, and humidity for any city, delivered
            in under a second.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/weather"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 text-sky-950 font-medium px-6 py-3.5 hover:bg-amber-400 transition-colors duration-300"
            >
              Get started
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-line text-cloud-50 px-6 py-3.5 hover:border-cyan-400/60 hover:bg-white/5 transition-colors duration-300"
            >
              Learn more
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8 text-cloud-100/50 text-sm">
            <div>
              <div className="font-display text-2xl text-cloud-50 readout">190k+</div>
              cities covered
            </div>
            <div className="w-px h-8 bg-line" />
            <div>
              <div className="font-display text-2xl text-cloud-50 readout">&lt;400ms</div>
              average lookup
            </div>
          </div>
        </div>

        {/* signature instrument-panel readout */}
        <div className="relative animate-rise" style={{ animationDelay: '120ms' }}>
          <div className="glass rounded-3xl p-7 sm:p-8 shadow-2xl shadow-black/40 max-w-sm mx-auto">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-cloud-100/50">
              <span>Reykjavik, IS</span>
              <span className="readout">14:02</span>
            </div>

            <div className="mt-6 flex items-end gap-3">
              <span className="font-display readout text-7xl text-cloud-50 leading-none">7°</span>
              <span className="text-cloud-100/60 pb-2">Partly cloudy</span>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-line py-3">
                <IconWind className="w-5 h-5 mx-auto text-cyan-400" />
                <div className="mt-2 readout text-sm text-cloud-50">18 m/s</div>
                <div className="text-[11px] text-cloud-100/45 mt-0.5">Wind</div>
              </div>
              <div className="rounded-xl border border-line py-3">
                <IconDroplet className="w-5 h-5 mx-auto text-cyan-400" />
                <div className="mt-2 readout text-sm text-cloud-50">76%</div>
                <div className="text-[11px] text-cloud-100/45 mt-0.5">Humidity</div>
              </div>
              <div className="rounded-xl border border-line py-3">
                <IconGauge className="w-5 h-5 mx-auto text-cyan-400" />
                <div className="mt-2 readout text-sm text-cloud-50">1008</div>
                <div className="text-[11px] text-cloud-100/45 mt-0.5">hPa</div>
              </div>
            </div>
          </div>

          <div
            className="hidden sm:block absolute -bottom-6 -left-8 glass rounded-2xl px-5 py-3 readout text-sm text-cloud-50 animate-rise"
            style={{ animationDelay: '260ms' }}
          >
            Karachi <span className="text-amber-400">34°</span>
          </div>
        </div>
      </div>
    </section>
  )
}
