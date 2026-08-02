import { useState } from 'react'
import axios from 'axios'
import { IconSearch, IconWind, IconDroplet, IconCloud } from '../components/icons'

function WeatherApp() {
  const [cityname, set_cityname] = useState('')
  const [result, set_result] = useState(null)
  const [loading, set_loading] = useState(false)

  const hsb = async (e) => {
    e.preventDefault()

    if (!cityname) {
      return alert('Please enter a city name')
    }

    try {
      set_loading(true)

      const response = await axios.get(
        `https://weatherapp-kappa-seven.vercel.app/weather?cityname=${cityname}`
      )

      set_result(response.data.data)
    } catch (error) {
      console.log(error)
      alert(error.response?.data?.message || 'Something went wrong')
    } finally {
      set_loading(false)
    }
  }

  return (
    <section className="min-h-[calc(100svh-4rem)] sky-field flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-cyan-400/90 font-medium">
            <IconCloud className="w-4 h-4" /> Weather App
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl text-cloud-50 tracking-tight">
            What's it like outside?
          </h1>
          <p className="mt-2 text-cloud-100/60">
            Enter a city to get the current conditions.
          </p>
        </div>

        <form
          onSubmit={hsb}
          className="glass rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-4 animate-rise"
        >
          <div className="w-full relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cloud-100/40">
              <IconSearch />
            </span>
            <input
              type="text"
              className="w-full rounded-full bg-white/5 border border-line pl-11 pr-4 py-3.5 text-cloud-50 placeholder:text-cloud-100/35 outline-none focus:border-cyan-400/60 transition-colors"
              placeholder="Enter your cityname..."
              value={cityname}
              required
              onChange={(e) => set_cityname(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-cyan-400 text-sky-950 font-medium hover:bg-amber-400 transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {loading ? 'Getting weather...' : 'Get Weather'}
          </button>

          {loading && (
            <div className="w-full flex items-center justify-center gap-2 py-6 text-cloud-100/60 text-sm">
              <span className="w-4 h-4 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" />
              Loading...
            </div>
          )}

          {!loading && result && (
            <div className="w-full mt-2 rounded-2xl border border-line p-6 text-center animate-rise">
              <h2 className="font-display text-xl text-cloud-50">{result.city}</h2>

              <div className="mt-2 font-display readout text-6xl text-cloud-50">
                {result.temperature}°C
              </div>

              <p className="mt-3 text-cyan-400 font-medium">{result.weather}</p>
              <p className="mt-1 text-sm text-cloud-100/55 capitalize">{result.description}</p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-line py-3">
                  <IconDroplet className="w-5 h-5 mx-auto text-cyan-400" />
                  <div className="mt-2 readout text-sm text-cloud-50">{result.humidity}%</div>
                  <div className="text-[11px] text-cloud-100/45 mt-0.5">Humidity</div>
                </div>
                <div className="rounded-xl border border-line py-3">
                  <IconWind className="w-5 h-5 mx-auto text-cyan-400" />
                  <div className="mt-2 readout text-sm text-cloud-50">{result.windSpeed} m/s</div>
                  <div className="text-[11px] text-cloud-100/45 mt-0.5">Wind Speed</div>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default WeatherApp
