import { IconStar } from '../icons'

const quotes = [
  {
    name: 'Amara Chukwu',
    role: 'Logistics planner, Lagos',
    text: "I check Skyline before every route. It's the fastest read I've found — no scrolling past ads to get a temperature.",
  },
  {
    name: 'Daniel Kessler',
    role: 'Cycling coach, Vienna',
    text: 'Wind speed matters more than most apps admit. Skyline puts it right next to the temperature, where it belongs.',
  },
  {
    name: 'Priya Raman',
    role: 'Field researcher, Chennai',
    text: 'Searching any city, anywhere, and getting a clean answer in under a second has genuinely changed my morning routine.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 sm:py-32 bg-sky-950">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl">
          <span className="text-xs uppercase tracking-[0.18em] text-cyan-400/90 font-medium">
            Testimonials
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl text-cloud-50 tracking-tight">
            Trusted for the moments that need a real answer.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {quotes.map((q) => (
            <figure key={q.name} className="rounded-2xl border border-line p-7 flex flex-col">
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar key={i} />
                ))}
              </div>
              <blockquote className="mt-5 text-cloud-100/75 leading-relaxed flex-1">
                “{q.text}”
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <div className="text-cloud-50 font-medium">{q.name}</div>
                <div className="text-cloud-100/50">{q.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
