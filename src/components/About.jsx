import { about } from '@/data/about.js'
import Reveal from './Reveal.jsx'

const PROFILE_LABELS = { github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram' }
const labelFor = (p) => PROFILE_LABELS[p] || p.charAt(0).toUpperCase() + p.slice(1)

export default function About() {
  return (
    <section id="about" className="relative w-full px-6 py-24 md:px-12">
      <div className="mx-auto max-w-3xl">
        <Reveal as="p" className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-slate-400">
          // about
        </Reveal>
        <Reveal as="h2" delay={80} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          About <span className="text-gradient">Me</span>
        </Reveal>
        <Reveal delay={140} className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-slate-400 to-slate-500" />

        <Reveal
          delay={200}
          className="glass mt-8 rounded-2xl p-6 text-base leading-relaxed text-slate-300"
        >
          {about.intro}
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-3">
          {about.profiles.map((profile, i) => (
            <Reveal as="span" key={profile.platform} delay={260 + i * 80}>
              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-target inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300/50 hover:text-white"
              >
                {labelFor(profile.platform)}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
