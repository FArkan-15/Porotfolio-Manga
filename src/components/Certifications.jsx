import { certifications } from '@/data/certifications.js'
import Reveal from './Reveal.jsx'

function hasLink(link) {
  return typeof link === 'string' && link.trim().length > 0
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative w-full px-6 py-24 md:px-12">
      <div className="mx-auto max-w-5xl">
        <Reveal as="p" className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-slate-400">
          // certifications
        </Reveal>
        <Reveal as="h2" delay={80} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          <span className="text-gradient">Certifications</span>
        </Reveal>
        <Reveal as="p" delay={140} className="mt-3 text-sm text-slate-400">
          Credentials and training that back up the skills.
        </Reveal>
        <Reveal delay={180} className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-slate-400 to-slate-500" />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal
              key={`${cert.title}-${i}`}
              delay={i * 80}
              className="cursor-target group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300/40"
            >
              <div
                className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-slate-500 to-slate-600 text-white ring-1 ring-white/10"
                aria-hidden="true"
              >
                ★
              </div>
              <h3 className="text-base font-semibold leading-snug text-white transition-colors group-hover:text-slate-300">
                {cert.title}
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                {cert.organization}
                {cert.year && <span className="text-slate-500"> · {cert.year}</span>}
              </p>
              {hasLink(cert.link) && (
                <div className="mt-4 pt-2">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    Verify <span aria-hidden="true">↗</span>
                  </a>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
