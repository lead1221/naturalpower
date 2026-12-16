import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Manifesto from './components/Manifesto.jsx'
import Marquee from './components/Marquee.jsx'
import Pillars from './components/Pillars.jsx'
import Plans from './components/Plans.jsx'
import Faq from './components/Faq.jsx'
import FinalCta from './components/FinalCta.jsx'
import Footer from './components/Footer.jsx'
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx'
import { Totems } from './components/icons.jsx'

export default function App() {
  return (
    <>
      <Totems />
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        {/* Separador de ondas de agua (sin texto) */}
        <Marquee />
        <Pillars />
        <Plans />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
