import { about } from '@/data/about.js'
import portrait from '@/assets/profile_picture.png'
import TrueFocus from './TrueFocus.jsx'
import Lanyard from './Lanyard.jsx'

const displayName = (about.name || '').trim().split(/\s+/).slice(0, 2).join(' ')

export default function Hero({ onNavigate }) {
  return (
    <section id="home" className="relative flex min-h-full w-full overflow-hidden">
      {/* Lanyard fills the whole section so the card can be dragged anywhere
          without being clipped by a narrow column. */}
      <div className="absolute inset-0 z-0">
        <Lanyard
          position={[0, 0, 20]}
          gravity={[0, -40, 0]}
          fov={20}
          frontImage={portrait}
          imageFit="cover"
          anchorX={3.2}
        />
      </div>

      {/* Text overlay. pointer-events-none lets drags pass through to the
          canvas; interactive controls re-enable pointer events. */}
      <div className="pointer-events-none relative z-10 flex min-h-full w-full flex-col justify-end px-6 pb-12 pt-24 md:w-1/2 md:justify-center md:pb-0 md:pl-16 md:pt-0 lg:w-[45%] lg:pl-24">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <p className="font-mono text-sm text-slate-400 sm:text-base">hi, i'm</p>

          <div className="hero-focus mt-3">
            <TrueFocus
              sentence={displayName}
              manualMode={false}
              blurAmount={5}
              borderColor="#cbd5e1"
              glowColor="rgba(148, 163, 184, 0.6)"
              animationDuration={0.6}
              pauseBetweenAnimations={1}
            />
          </div>

          <p className="mt-5 max-w-md text-sm text-slate-300 sm:text-base md:text-base lg:text-lg">{about.role}</p>

          <div className="pointer-events-auto mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <button
              onClick={() => onNavigate?.('projects')}
              className="cursor-target rounded-full bg-gradient-to-r from-slate-600 via-slate-500 to-slate-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/40 ring-1 ring-white/10 transition-transform duration-200 hover:-translate-y-0.5"
            >
              View my work
            </button>
            <button
              onClick={() => onNavigate?.('contact')}
              className="cursor-target rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur transition-colors duration-200 hover:border-slate-300/50 hover:text-white"
            >
              Get in touch
            </button>
          </div>

          <p className="mt-6 hidden text-xs text-slate-500 md:block">
            Tip: drag the card — it swings on the lanyard.
          </p>
        </div>
      </div>
    </section>
  )
}
