import { useState } from 'react'
import Beams from './Beams.jsx'
import TargetCursor from './components/TargetCursor.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Certifications from './components/Certifications.jsx'
import Awards from './components/Awards.jsx'
import Contact from './components/Contact.jsx'

// Ordered section registry — single source of truth for the navbar and the
// section-switching view. Exactly one section is visible at a time.
const SECTIONS = [
  { id: 'home', label: 'Home', Component: Hero },
  { id: 'about', label: 'About', Component: About },
  { id: 'skills', label: 'Skills', Component: Skills },
  { id: 'projects', label: 'Projects', Component: Projects },
  { id: 'certifications', label: 'Certifications', Component: Certifications },
  { id: 'awards', label: 'Awards', Component: Awards },
  { id: 'contact', label: 'Contact', Component: Contact },
]

export default function App() {
  const [active, setActive] = useState('home')
  const current = SECTIONS.find((s) => s.id === active) ?? SECTIONS[0]
  const Current = current.Component

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Custom targeting cursor (auto-hidden on touch devices). */}
      <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn cursorColor="#ffffff" />

      {/* Animated Beams background — fixed behind all content. */}
      <div className="fixed inset-0 z-0" aria-hidden="true">
        <Beams
          beamWidth={2}
          beamHeight={15}
          beamNumber={12}
          lightColor="#cbd5e1"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={30}
        />
      </div>

      {/* Readability gradient over the beams */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"
        aria-hidden="true"
      ></div>

      <Navbar sections={SECTIONS} active={active} onSelect={setActive} />

      {/* Active section fills the viewport; long sections scroll internally.
          `key` remounts on switch so the entrance animation replays. */}
      <main className="relative z-10 h-screen w-full md:pl-60">
        <div key={active} className="animate-section h-full overflow-y-auto">
          <Current onNavigate={setActive} />
        </div>
      </main>
    </div>
  )
}
