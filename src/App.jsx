import { MotionConfig } from 'motion/react'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'
import Guide from './components/Guide'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import { useLenis } from './lib/useLenis'
import Contact from './sections/Contact'
import Education from './sections/Education'
import Experience from './sections/Experience'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'

function App() {
  useLenis()

  return (
    <MotionConfig reducedMotion="user">
      <div className="text-text">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <Guide />
      </div>
    </MotionConfig>
  )
}

export default App
