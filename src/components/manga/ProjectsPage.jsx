import { projects } from '@/data/projects.js'

function ProjectCard({ project, index, featured = false }) {
  // Put SAKUIN (index 3 in projects.js) as featured CH.01 if passed, or use order
  const chapterNum = `CH.0${index + 1}`
  const cardContent = (
    <div
      className={`manga-panel flex h-full min-h-0 flex-col justify-start gap-2 p-2.5 transition-transform duration-150 md:gap-2.5 md:p-3.5 ${
        project.link ? 'hover:-translate-x-0.5 hover:-translate-y-0.5' : ''
      }`}
    >
      <div
        className={`w-full overflow-hidden border-2 border-[#111111] ${
          featured
            ? 'h-[115px] bg-[#EAE5D7] md:h-auto md:min-h-0 md:flex-1'
            : 'h-[78px] bg-[#EAE5D7] md:h-auto md:min-h-0 md:flex-1'
        }`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={`h-full w-full ${
            featured ? 'object-contain' : 'object-cover object-top'
          }`}
        />
      </div>

      <div className="flex shrink-0 flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-hidden">
            <span
              className={`shrink-0 px-1.5 py-0.5 font-manga-mono text-[9px] font-bold text-[#FFFDF8] md:text-[10px] ${
                featured ? 'bg-[#E63946]' : 'bg-[#111111]'
              }`}
            >
              {featured ? `${chapterNum} // FEATURED` : chapterNum}
            </span>
            <span className="truncate font-manga-mono text-[9px] text-[#6E6A60] md:text-[10px]">
              {project.tags.slice(0, 2).join(' · ')}
            </span>
          </div>
          {project.link && (
            <span className="shrink-0 font-manga-mono text-[9px] font-bold text-[#E63946] md:text-[10px]">
              OPEN ↗
            </span>
          )}
        </div>

        <h3
          className={`line-clamp-1 font-extrabold text-[#111111] ${
            featured ? 'text-xs md:text-base' : 'text-[11px] md:text-[13px]'
          }`}
        >
          {project.title}
        </h3>

        <p
          className={`text-[#3D3A34] ${
            featured
              ? 'line-clamp-2 text-[10px] leading-snug md:line-clamp-3 md:text-xs'
              : 'hidden md:line-clamp-2 md:block md:text-[11px] md:leading-snug'
          }`}
        >
          {project.description}
        </p>
      </div>
    </div>
  )

  if (project.link) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noreferrer"
        className="block h-full min-h-0"
      >
        {cardContent}
      </a>
    )
  }

  return cardContent
}

export default function ProjectsPage() {
  // Feature SAKUIN first (index 3 in projects.js), followed by Donesia (4), Tunisia (0), Brownies (1), Proxmox (2)
  const ordered = [
    projects[3],
    projects[4],
    projects[0],
    projects[1],
    projects[2],
  ].filter(Boolean)

  const featured = ordered[0]
  const rest = ordered.slice(1)

  return (
    <div className="flex h-full min-h-0 w-full flex-col justify-between gap-2 md:gap-4">
      <div className="flex flex-wrap items-center gap-2.5 md:gap-4">
        <h2 className="font-manga-display text-[22px] tracking-[-0.02em] text-[#111111] md:text-4xl">
          SELECTED CHAPTERS
        </h2>
        <span className="border-2 border-[#111111] bg-[#FFD60A] px-2.5 py-0.5 font-manga-mono text-[9px] font-bold text-[#111111] md:py-1 md:text-[11px]">
          05 REAL PROJECTS // MANGA PANELS
        </span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 md:grid-cols-12 md:gap-5">
        {/* Featured Left Panel */}
        <div className="min-h-0 md:col-span-5">
          {featured && <ProjectCard project={featured} index={0} featured />}
        </div>

        {/* Supporting 2x2 Manga Grid */}
        <div className="grid min-h-0 grid-cols-2 grid-rows-2 gap-2 md:col-span-7 md:gap-4">
          {rest.map((proj, idx) => (
            <ProjectCard key={proj.title} project={proj} index={idx + 1} />
          ))}
        </div>
      </div>
    </div>
  )
}
