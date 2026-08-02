import Hero from '../components/sections/Hero'
import Features from '../components/sections/Features'
import Benefits from '../components/sections/Benefits'
import HowItWorks from '../components/sections/HowItWorks'
import Preview from '../components/sections/Preview'
import Testimonials from '../components/sections/Testimonials'
import FAQ from '../components/sections/FAQ'
import ContactCTA from '../components/sections/ContactCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Benefits />
      <HowItWorks />
      <Preview />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </>
  )
}
