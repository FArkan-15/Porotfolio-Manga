import { awards } from '@/data/awards.js'
import Reveal from './Reveal.jsx'

export default function Awards() {
  return (
    <section id="awards" className="relative w-full px-6 py-24 md:px-12">
      <div className="mx-auto max-w-5xl">
        <Reveal as="p" className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-slate-400">
          // awards
        </Reveal>
        <Reveal as="h2" delay={80} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          <span className="text-gradient">Awards</span> & Recognition
        </Reveal>
        <Reveal delay={140} className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-slate-400 to-slate-500" />

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {awards.map((award, i) => (
            <Reveal
              key={award.title}
              delay={i * 90}
              className="cursor-target group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300/40"
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-slate-400 to-slate-500"></div>
              <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-slate-300">
                {award.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{award.context}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
