import { useState } from 'react'

/**
 * Left vertical navigation for the SPA section-switching model.
 * - Desktop (>=768px): a glass sidebar pinned to the left edge.
 * - Mobile (<768px): a glass top bar with a hamburger that opens a dropdown.
 * Selecting an item switches the active section (no scrolling).
 */
export default function Navbar({ sections, active, onSelect }) {
  const [open, setOpen] = useState(false)

  const select = (id) => {
    onSelect(id)
    setOpen(false)
  }

  return (
    <>
      {/* Desktop left sidebar */}
      <nav
        className="glass fixed left-4 top-1/2 z-50 hidden w-52 -translate-y-1/2 flex-col rounded-3xl p-4 md:flex"
        aria-label="Section navigation"
      >
        <p className="mb-6 px-3 pt-2 text-lg font-bold">
          <span className="text-gradient">Falih Arkan</span>
        </p>
        <ul className="flex flex-col gap-1">
          {sections.map((section) => (
            <li key={section.id}>
              <button
                onClick={() => select(section.id)}
                className={`cursor-target relative w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
                  active === section.id ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {active === section.id && (
                  <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-slate-600/80 via-slate-500/80 to-slate-600/80 shadow-md shadow-slate-900/40 ring-1 ring-white/10"></span>
                )}
                <span className="relative">{section.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile top bar + dropdown */}
      <div className="md:hidden">
        <div className="glass fixed inset-x-3 top-3 z-50 flex h-14 items-center justify-between rounded-2xl px-4">
          <span className="text-sm font-bold">
            <span className="text-gradient">Falih Arkan</span>
          </span>
          <button
            onClick={() => setOpen((v) => !v)}
            className="relative flex h-6 w-6 flex-col items-center justify-center text-white"
            aria-expanded={open}
            aria-label="Toggle navigation menu"
          >
            <span
              className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${open ? 'rotate-45' : '-translate-y-1.5'}`}
            ></span>
            <span
              className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${open ? 'opacity-0' : 'opacity-100'}`}
            ></span>
            <span
              className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${open ? '-rotate-45' : 'translate-y-1.5'}`}
            ></span>
          </button>
        </div>

        {open && (
          <div className="fixed inset-x-3 top-20 z-50 flex flex-col gap-1 rounded-2xl bg-black/95 p-3 backdrop-blur-xl ring-1 ring-white/20 shadow-2xl">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => select(section.id)}
                className={`rounded-xl px-4 py-3 text-left text-base font-medium transition-colors ${
                  active === section.id
                    ? 'bg-gradient-to-r from-slate-600/80 to-slate-500/80 text-white ring-1 ring-white/10'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
