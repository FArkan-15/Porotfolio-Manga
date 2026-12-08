import { useState, useEffect, useCallback, useRef } from 'react'
import CoverPage from './components/manga/CoverPage.jsx'
import AboutPage from './components/manga/AboutPage.jsx'
import SkillsPage from './components/manga/SkillsPage.jsx'
import ProjectsPage from './components/manga/ProjectsPage.jsx'
import ContactPage from './components/manga/ContactPage.jsx'

const CHAPTERS = [
  { id: 'home', code: '01 COVER', title: 'PROLOGUE', short: 'COVER' },
  { id: 'about', code: '02 ABOUT', title: 'CHARACTER DOSSIER', short: 'ABOUT' },
  { id: 'skills', code: '03 SKILLS', title: 'SKILL ARSENAL', short: 'SKILLS' },
  { id: 'projects', code: '04 WORKS', title: 'SELECTED WORKS', short: 'WORKS' },
  { id: 'contact', code: '05 CONTACT', title: 'FINALE // CONTACT', short: 'CONTACT' },
]

export default function App() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [direction, setDirection] = useState('next')
  const [wipeKey, setWipeKey] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const touchStartX = useRef(null)

  const navigateTo = useCallback(
    (target) => {
      const nextIdx =
        typeof target === 'number'
          ? target
          : CHAPTERS.findIndex((c) => c.id === target)
      if (nextIdx < 0 || nextIdx >= CHAPTERS.length || nextIdx === activeIdx) {
        setMenuOpen(false)
        return
      }
      setDirection(nextIdx > activeIdx ? 'next' : 'prev')
      setActiveIdx(nextIdx)
      setWipeKey((k) => k + 1)
      setMenuOpen(false)
    },
    [activeIdx]
  )

  const handleNext = useCallback(() => {
    const next = (activeIdx + 1) % CHAPTERS.length
    setDirection('next')
    setActiveIdx(next)
    setWipeKey((k) => k + 1)
  }, [activeIdx])

  const handlePrev = useCallback(() => {
    if (activeIdx === 0) return
    setDirection('prev')
    setActiveIdx(activeIdx - 1)
    setWipeKey((k) => k + 1)
  }, [activeIdx])

  // Keyboard ArrowLeft / ArrowRight navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA'
      ) {
        return
      }
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleNext, handlePrev])

  // Touch swipe navigation on mobile
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 55) return
    if (delta < 0) handleNext()
    else handlePrev()
  }

  const current = CHAPTERS[activeIdx]
  const prevChap = activeIdx > 0 ? CHAPTERS[activeIdx - 1] : null
  const nextChap = CHAPTERS[(activeIdx + 1) % CHAPTERS.length]

  return (
    <div
      className="manga-paper-bg relative flex h-[100dvh] w-full flex-col overflow-hidden select-none"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Top Manga Header */}
      <header className="z-30 flex h-14 shrink-0 items-center justify-between border-b-[3px] border-[#111111] bg-[#FFFDF8] px-4 md:h-[68px] md:px-10">
        <button
          type="button"
          onClick={() => navigateTo(0)}
          className="flex cursor-pointer items-center gap-2.5"
        >
          <span className="font-manga-display text-lg leading-none text-[#111111] md:text-[22px]">
            F.KAN
          </span>
          <span className="border-2 border-[#111111] bg-[#E63946] px-2 py-0.5 font-manga-mono text-[9px] font-bold tracking-[0.08em] text-[#FFFDF8] md:px-2.5 md:py-1 md:text-[11px]">
            <span className="md:hidden">MANGA</span>
            <span className="hidden md:inline">VOL.02 // MANGA</span>
          </span>
        </button>

        {/* Desktop Chapter Nav */}
        <nav className="hidden items-center gap-2 lg:flex" aria-label="Chapters">
          {CHAPTERS.map((chap, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => navigateTo(idx)}
                className={`cursor-pointer border-2 border-[#111111] px-3 py-1.5 font-manga-mono text-[11px] font-bold tracking-[0.06em] transition-transform duration-150 ${
                  isActive
                    ? 'bg-[#111111] text-[#FFFDF8] shadow-[3px_3px_0_#111111]'
                    : 'bg-[#F6F3EA] text-[#111111] hover:-translate-y-0.5'
                }`}
              >
                {chap.code}
              </button>
            )
          })}
        </nav>

        {/* Desktop Hire CTA */}
        <button
          type="button"
          onClick={() => navigateTo('contact')}
          className="manga-btn hidden cursor-pointer bg-[#FFD60A] px-4 py-1.5 font-manga-mono text-[11px] font-bold tracking-[0.08em] text-[#111111] lg:block"
        >
          HIRE ME ↗
        </button>

        {/* Mobile Active Chapter Pill + Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <span className="bg-[#111111] px-2.5 py-1 font-manga-mono text-[10px] font-bold text-[#FFFDF8]">
            {current.code}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle chapter menu"
            className="manga-btn cursor-pointer bg-[#FFD60A] px-2.5 py-1 font-manga-mono text-xs font-bold text-[#111111]"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* Mobile Chapter Drawer */}
      {menuOpen && (
        <div className="absolute inset-x-0 top-14 z-40 border-b-[3px] border-[#111111] bg-[#FFFDF8] p-4 shadow-[0_8px_0_#111111] lg:hidden">
          <div className="grid grid-cols-1 gap-2">
            {CHAPTERS.map((chap, idx) => {
              const isActive = idx === activeIdx
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => navigateTo(idx)}
                  className={`flex items-center justify-between border-2 border-[#111111] px-3 py-2 font-manga-mono text-xs font-bold ${
                    isActive
                      ? 'bg-[#111111] text-[#FFFDF8]'
                      : 'bg-[#F6F3EA] text-[#111111]'
                  }`}
                >
                  <span>{chap.code}</span>
                  <span>{chap.title}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Main Viewport-Locked Stage */}
      <main className="relative min-h-0 flex-1 overflow-hidden px-4 py-3 md:px-10 md:py-5">
        {/* Manga Ink Slash Wipe on Page Change */}
        {wipeKey > 0 && (
          <div
            key={`wipe-${wipeKey}`}
            aria-hidden="true"
            className="animate-manga-slash pointer-events-none absolute inset-y-0 left-0 z-30 w-1/3 bg-[#111111]"
          />
        )}

        <div
          key={`${current.id}-${wipeKey}`}
          className={`h-full w-full ${
            wipeKey === 0
              ? ''
              : direction === 'next'
                ? 'animate-manga-next'
                : 'animate-manga-prev'
          }`}
        >
          {activeIdx === 0 && <CoverPage onNavigate={navigateTo} />}
          {activeIdx === 1 && <AboutPage />}
          {activeIdx === 2 && <SkillsPage />}
          {activeIdx === 3 && <ProjectsPage />}
          {activeIdx === 4 && <ContactPage />}
        </div>
      </main>

      {/* Bottom Manga Slide Bar */}
      <footer className="z-30 flex h-12 shrink-0 items-center justify-between border-t-[3px] border-[#111111] bg-[#FFFDF8] px-4 md:h-14 md:px-10">
        <div className="flex items-center gap-3">
          <span className="bg-[#111111] px-2.5 py-1 font-manga-mono text-[10px] font-bold text-[#FFFDF8] md:text-xs">
            PAGE 0{activeIdx + 1} / 0{CHAPTERS.length}
          </span>
          <span className="hidden font-manga-mono text-[11px] text-[#6E6A60] md:inline">
            CH.0{activeIdx + 1} — {current.title} // NO-SCROLL VIEWPORT
          </span>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          {prevChap && (
            <button
              type="button"
              onClick={handlePrev}
              className="manga-btn cursor-pointer bg-[#F6F3EA] px-3 py-1.5 font-manga-mono text-[10px] font-bold text-[#111111] md:px-4 md:text-xs"
            >
              ← {prevChap.short}
            </button>
          )}
          <button
            type="button"
            onClick={handleNext}
            className="manga-btn cursor-pointer bg-[#E63946] px-3 py-1.5 font-manga-mono text-[10px] font-bold text-[#FFFDF8] md:px-4 md:text-xs"
          >
            {activeIdx === CHAPTERS.length - 1
              ? 'BACK TO COVER →'
              : `NEXT: ${nextChap.short} →`}
          </button>
        </div>
      </footer>
    </div>
  )
}
