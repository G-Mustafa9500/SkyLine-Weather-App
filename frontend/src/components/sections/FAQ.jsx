import { useState } from 'react'
import { IconChevronDown } from '../icons'

const faqs = [
  {
    q: 'Which cities does Skyline support?',
    a: 'Any city recognized by our weather data provider — from major capitals to smaller towns. Just type the name and search.',
  },
  {
    q: 'How current is the data?',
    a: 'Every search triggers a fresh request, so the reading reflects current conditions rather than a cached snapshot.',
  },
  {
    q: 'Do I need an account to check the weather?',
    a: 'No. The weather lookup works without signing in. An account is only useful if you want to save cities in the future.',
  },
  {
    q: 'What data points does a search return?',
    a: 'City name, temperature, weather condition, a short description, humidity, and wind speed.',
  },
  {
    q: 'Is Skyline free to use?',
    a: 'Yes — searching current conditions is free with no limit on how many cities you check.',
  },
]

function FAQItem({ q, a, open, onToggle }) {
  return (
    <div className="border-b border-line">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        aria-expanded={open}
      >
        <span className="font-display text-cloud-50">{q}</span>
        <span
          className={`text-cyan-400 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        >
          <IconChevronDown />
        </span>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-cloud-100/60 leading-relaxed pr-8">{a}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-24 sm:py-32 sky-field border-y border-line">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <span className="text-xs uppercase tracking-[0.18em] text-amber-400/90 font-medium">
            FAQ
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl text-cloud-50 tracking-tight">
            Common questions
          </h2>
        </div>

        <div className="mt-12">
          {faqs.map((f, i) => (
            <FAQItem
              key={f.q}
              q={f.q}
              a={f.a}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
