import { projects } from '@/data/projects.js'
import Reveal from './Reveal.jsx'

function hasLink(link) {
  return typeof link === 'string' && link.trim().length > 0
}

export default function Projects() {
  return (
    <section id="projects" className="relative w-full px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal as="p" className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-slate-400">
          // projects
        </Reveal>
        <Reveal as="h2" delay={80} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Selected <span className="text-gradient">Projects</span>
        </Reveal>
        <Reveal delay={140} className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-slate-400 to-slate-500" />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal
              key={project.title}
              delay={i * 90}
              className="cursor-target group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300/40"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-black/40">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold leading-tight text-white transition-colors group-hover:text-slate-300">
                  {project.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {(project.tags ?? []).map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-slate-300/20 bg-slate-400/10 px-3 py-1 text-xs font-medium text-slate-200"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {hasLink(project.link) && (
                  <div className="mt-6">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-slate-300 transition-all duration-200 hover:gap-2 hover:text-white"
                    >
                      View project <span aria-hidden="true">&rarr;</span>
                    </a>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
