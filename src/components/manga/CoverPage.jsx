import { about } from '@/data/about.js'
import { projects } from '@/data/projects.js'
import { awards } from '@/data/awards.js'
import { certifications } from '@/data/certifications.js'
import mangaPortrait from '@/assets/arkan-manga-portrait.png'

export default function CoverPage({ onNavigate }) {
  const stats = [
    { num: String(projects.length).padStart(2, '0'), label: 'PROJECTS' },
    { num: String(awards.length).padStart(2, '0'), label: 'AWARDS' },
    { num: String(certifications.length).padStart(2, '0'), label: 'CERTS' },
  ]

  return (
    <div className="grid h-full w-full grid-cols-1 gap-3 md:grid-cols-12 md:gap-7">
      {/* Left Column (Desktop) / Bottom+Header Stack (Mobile) */}
      <div className="flex flex-col justify-center gap-2.5 md:col-span-6 md:gap-4">
        <div className="w-fit border-2 border-[#111111] bg-[#FFD60A] px-2.5 py-1 shadow-[3px_3px_0_#111111]">
          <span className="font-manga-mono text-[10px] font-bold tracking-[0.1em] text-[#111111] md:text-xs">
            CHAPTER 01 // PROLOGUE — SLEMAN, ID
          </span>
        </div>

        <h1 className="font-manga-display text-[38px] leading-[0.94] tracking-[-0.03em] text-[#111111] sm:text-5xl md:text-7xl lg:text-[82px]">
          FALIH
          <br className="hidden md:block" /> ARKAN
        </h1>

        {/* Mobile-only compact portrait panel right under title */}
        <div className="relative h-[196px] w-full overflow-hidden border-[2.5px] border-[#111111] bg-[#FFFDF8] shadow-[4px_4px_0_#111111] md:hidden">
          <img
            src={mangaPortrait}
            alt="Falih Arkan manga portrait"
            className="h-full w-full object-cover object-[center_20%]"
          />
          <div className="absolute left-2.5 top-2.5 rounded-xl border-2 border-[#111111] bg-[#FFFDF8] px-2.5 py-1 shadow-[2px_2px_0_#111111]">
            <p className="font-manga-mono text-[9px] font-bold leading-tight text-[#111111]">
              “LET’S BUILD SOMETHING{' '}
              <span className="text-[#E63946]">AMAZING!</span>”
            </p>
          </div>
          <div className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center border-2 border-[#111111] bg-[#E63946]">
            <span className="font-manga-display text-center text-[9px] leading-none text-[#FFFDF8]">
              亜流
              <br />
              カン
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#111111] px-3 py-1">
            <span className="font-manga-mono text-[9px] font-bold text-[#FFFDF8]">
              FIG.01 — FALIH ARKAN
            </span>
            <span className="font-manga-mono text-[9px] font-bold text-[#FFD60A]">
              バチッ!!
            </span>
          </div>
        </div>

        <div className="manga-panel px-3.5 py-2.5 md:px-5 md:py-4">
          <p className="text-[13px] font-bold leading-snug text-[#111111] md:text-lg">
            {about.role}
          </p>
          <p className="mt-1 text-[11px] leading-snug text-[#3D3A34] md:mt-1.5 md:text-sm md:leading-relaxed">
            Building responsive web apps, clean UI/UX systems, and Linux/Proxmox
            homelab infrastructure. Bronze Medalist in Informatics &amp;
            Mathematics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 md:gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="manga-btn flex-1 cursor-pointer bg-[#E63946] px-4 py-2.5 font-manga-mono text-[11px] font-bold tracking-[0.08em] text-[#FFFDF8] md:flex-none md:px-6 md:py-3.5 md:text-xs"
          >
            READ CHAPTERS →
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="manga-btn flex-1 cursor-pointer bg-[#FFFDF8] px-4 py-2.5 font-manga-mono text-[11px] font-bold tracking-[0.08em] text-[#111111] md:flex-none md:px-6 md:py-3.5 md:text-xs"
          >
            GET IN TOUCH
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 md:flex md:gap-3.5">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex items-center justify-center gap-1.5 border-2 border-[#111111] bg-[#EAE5D7] px-2 py-1.5 md:px-3.5 md:py-2"
            >
              <span className="font-manga-display text-sm text-[#E63946] md:text-xl">
                {s.num}
              </span>
              <span className="font-manga-mono text-[9px] font-bold text-[#111111] md:text-[11px]">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column (Desktop Portrait Panel) */}
      <div className="relative hidden h-full min-h-0 overflow-hidden border-[3px] border-[#111111] bg-[#FFFDF8] shadow-[7px_7px_0_#111111] md:col-span-6 md:block">
        <img
          src={mangaPortrait}
          alt="Falih Arkan manga portrait"
          className="h-full w-full object-cover object-center"
        />

        {/* Speech Bubble */}
        <div className="absolute left-5 top-5 rounded-2xl border-[2.5px] border-[#111111] bg-[#FFFDF8] px-4 py-2.5 shadow-[4px_4px_0_#111111]">
          <p className="font-manga-mono text-[11px] font-bold leading-snug text-[#111111]">
            “LET’S BUILD SOMETHING
          </p>
          <p className="font-manga-mono text-[11px] font-bold leading-snug text-[#E63946]">
            AMAZING TOGETHER!”
          </p>
        </div>

        {/* Hanko Seal */}
        <div className="absolute right-5 top-5 flex h-16 w-16 items-center justify-center border-2 border-[#111111] bg-[#E63946] shadow-[3px_3px_0_#111111]">
          <span className="font-manga-display text-center text-sm leading-tight text-[#FFFDF8]">
            亜流
            <br />
            カン
          </span>
        </div>

        {/* Caption Bar */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#111111] px-4 py-2.5">
          <span className="font-manga-mono text-[11px] font-bold text-[#FFFDF8]">
            FIG.01 — FALIH ARKAN RASENDRIYA
          </span>
          <span className="font-manga-mono text-[11px] font-bold text-[#FFD60A]">
            SFX: バチッ!! (FOCUS)
          </span>
        </div>
      </div>
    </div>
  )
}
