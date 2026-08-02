import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IconGoogle, IconLogo } from '../components/icons'

export default function Login() {
  const navigate = useNavigate()
  const [remember, setRemember] = useState(false)

  // UI only — no authentication logic. Submitting simply takes the user
  // through to the existing weather app, as requested.
  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/weather')
  }

  return (
    <section className="min-h-[calc(100svh-4rem)] sky-field flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 text-cloud-50">
          <span className="text-cyan-400"><IconLogo /></span>
          <span className="font-display text-lg">Skyline</span>
        </div>

        <div className="mt-8 glass rounded-3xl p-8 sm:p-9 animate-rise">
          <h1 className="font-display text-2xl text-cloud-50 text-center">Welcome back</h1>
          <p className="mt-2 text-sm text-cloud-100/60 text-center">
            Log in to pick up where you left off.
          </p>

          <button
            type="button"
            onClick={() => navigate('/weather')}
            className="mt-7 w-full inline-flex items-center justify-center gap-3 rounded-full border border-line py-3 text-sm text-cloud-50 hover:bg-white/5 transition-colors"
          >
            <IconGoogle />
            Continue with Google
          </button>

          <div className="my-6 flex items-center gap-3 text-xs text-cloud-100/40">
            <span className="h-px flex-1 bg-line" />
            or
            <span className="h-px flex-1 bg-line" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs text-cloud-100/60 mb-1.5">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-xl bg-white/5 border border-line px-4 py-3 text-cloud-50 placeholder:text-cloud-100/35 outline-none focus:border-cyan-400/60 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs text-cloud-100/60 mb-1.5">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                placeholder="••••••••"
                className="w-full rounded-xl bg-white/5 border border-line px-4 py-3 text-cloud-50 placeholder:text-cloud-100/35 outline-none focus:border-cyan-400/60 transition-colors"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-cloud-100/60 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="accent-cyan-400 w-4 h-4"
                />
                Remember me
              </label>
              <a href="#" className="text-cyan-400 hover:text-amber-400 transition-colors">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-cyan-400 text-sky-950 font-medium py-3 hover:bg-amber-400 transition-colors duration-300"
            >
              Log in
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-cloud-100/55">
            Don't have an account?{' '}
            <Link to="/signup" className="text-cyan-400 hover:text-amber-400 transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
