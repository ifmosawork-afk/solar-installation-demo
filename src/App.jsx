import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Solutions from './components/Solutions.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Process from './components/Process.jsx'
import Projects from './components/Projects.jsx'
import Testimonials from './components/Testimonials.jsx'
import Quote from './components/Quote.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import { useReveal } from './lib/useReveal.js'

export default function App() {
  // Lets "Request a quote" buttons on solution cards pre-select the solution.
  const [preselected, setPreselected] = useState(null)
  useReveal()

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-bold focus:text-navy"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Solutions onRequestQuote={(title) => setPreselected({ title, at: Date.now() })} />
        <WhyChooseUs />
        <Process />
        <Projects />
        <Testimonials />
        <Quote preselected={preselected} />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
