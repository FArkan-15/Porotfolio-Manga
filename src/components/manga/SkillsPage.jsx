import { skillCategories } from '@/data/skills.js'

export default function SkillsPage() {
  return (
    <div className="flex h-full min-h-0 w-full flex-col justify-between gap-2.5 md:gap-4">
      <div className="flex flex-wrap items-center gap-2.5 md:gap-4">
        <h2 className="font-manga-display text-2xl tracking-[-0.02em] text-[#111111] md:text-4xl">
          TECHNICAL ARSENAL
        </h2>
        <span className="border-2 border-[#111111] bg-[#E63946] px-2.5 py-1 font-manga-mono text-[10px] font-bold text-[#FFFDF8] md:text-[11px]">
          05 DISCIPLINES // POWER LEVELS
        </span>
      </div>

      {/* Desktop: 3 + 2 Bento Grid; Mobile: 5 compact stacked cards */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 md:grid-cols-6 md:gap-4">
        {skillCategories.map((cat, idx) => {
          const spanClass =
            idx < 3 ? 'md:col-span-2' : 'md:col-span-3'
          const peak = Math.max(...cat.skills.map((s) => s.proficiency))
          const topSummary = cat.skills
            .slice(0, 4)
            .map((s) => `${s.name} ${s.proficiency}%`)
            .join(' · ')

          return (
            <div
              key={cat.name}
              className={`manga-panel flex min-h-0 flex-col justify-start gap-2 p-2.5 md:gap-3.5 md:p-4 ${spanClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="bg-[#111111] px-2 py-0.5 font-manga-mono text-[10px] font-bold text-[#FFFDF8]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-xs font-extrabold uppercase text-[#111111] md:text-sm">
                    {cat.name}
                  </h3>
                </div>
                <span className="font-manga-mono text-[10px] font-bold text-[#E63946] md:hidden">
                  MAX {peak}%
                </span>
              </div>

              {/* Mobile compact bar + summary */}
              <div className="mt-1.5 space-y-1 md:hidden">
                <div className="h-2 w-full border border-[#111111] bg-[#EAE5D7]">
                  <div
                    className={`h-full ${peak >= 80 ? 'bg-[#E63946]' : 'bg-[#111111]'}`}
                    style={{ width: `${peak}%` }}
                  />
                </div>
                <p className="truncate font-manga-mono text-[9.5px] text-[#3D3A34]">
                  {topSummary}
                </p>
              </div>

              {/* Desktop full skill bars */}
              <div className="mt-2 hidden space-y-2 md:block">
                {cat.skills.map((sk) => (
                  <div key={sk.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#111111]">
                        {sk.name}
                      </span>
                      <span className="font-manga-mono text-[11px] font-bold text-[#E63946]">
                        {sk.proficiency}%
                      </span>
                    </div>
                    <div className="h-2 w-full border border-[#111111] bg-[#EAE5D7]">
                      <div
                        className={`h-full ${
                          sk.proficiency >= 80
                            ? 'bg-[#E63946]'
                            : 'bg-[#111111]'
                        }`}
                        style={{ width: `${sk.proficiency}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
