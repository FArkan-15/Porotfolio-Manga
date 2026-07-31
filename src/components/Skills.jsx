import { skillCategories } from '@/data/skills.js'
import Reveal from './Reveal.jsx'

const clamp = (v) => Math.min(100, Math.max(0, Number(v) || 0))

export default function Skills() {
  return (
    <section id="skills" className="relative w-full px-6 py-24 md:px-12">
      <div className="mx-auto max-w-5xl">
        <Reveal as="p" className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-slate-400">
          // skills
        </Reveal>
        <Reveal as="h2" delay={80} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Technical <span className="text-gradient">Skills</span>
        </Reveal>
        <Reveal delay={140} className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-slate-400 to-slate-500" />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillCategories.map((category, i) => (
            <Reveal
              key={category.name}
              delay={i * 90}
              className="glass rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 md:p-8"
            >
              <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-slate-400 to-slate-500"></span>
                {category.name}
              </h3>
              <ul className="mt-6 space-y-5">
                {category.skills.map((skill) => {
                  const value = clamp(skill.proficiency)
                  return (
                    <li key={skill.name}>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-200">{skill.name}</span>
                        <span className="text-xs font-medium tabular-nums text-slate-400">
                          {value}%
                        </span>
                      </div>
                      <div
                        className="h-2 w-full overflow-hidden rounded-full bg-white/10"
                        role="progressbar"
                        aria-label={skill.name}
                        aria-valuenow={value}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-slate-300 via-slate-400 to-slate-500"
                          style={{ width: `${value}%` }}
                        ></div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
