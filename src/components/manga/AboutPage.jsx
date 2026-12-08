import { useState } from 'react'
import { about } from '@/data/about.js'
import { awards } from '@/data/awards.js'
import { certifications } from '@/data/certifications.js'

export default function AboutPage() {
  const [bioOpen, setBioOpen] = useState(false)

  return (
    <div className="flex h-full min-h-0 w-full flex-col gap-2 md:grid md:grid-cols-12 md:gap-6">
      {/* Left Bio Column */}
      <div className="manga-panel flex shrink-0 flex-col justify-between p-2 md:col-span-5 md:min-h-0 md:p-6">
        <div className="space-y-1 md:space-y-3.5">
          <div className="flex items-center justify-between gap-2 md:block">
            <div className="w-fit whitespace-nowrap bg-[#111111] px-2 py-0.5 md:px-2.5 md:py-1">
              <span className="font-manga-mono text-[9px] font-bold text-[#FFFDF8] md:text-[10px]">
                <span className="md:hidden">CH.02 // PROFILE</span>
                <span className="hidden md:inline">CH.02 // CHARACTER PROFILE</span>
              </span>
            </div>
            <div className="flex shrink-0 gap-1 md:hidden">
              {about.profiles.map((p) => (
                <a
                  key={p.platform}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="whitespace-nowrap border border-[#111111] bg-[#EAE5D7] px-1.5 py-0.5 font-manga-mono text-[8.5px] font-bold uppercase text-[#111111]"
                >
                  {p.platform === 'instagram'
                    ? 'IG'
                    : p.platform === 'linkedin'
                      ? 'IN'
                      : 'GIT'}{' '}
                  ↗
                </a>
              ))}
            </div>
          </div>

          <h2 className="font-manga-display text-xl tracking-[-0.02em] text-[#111111] md:text-4xl">
            ABOUT ME
          </h2>

          <p className="text-[11px] font-bold leading-snug text-[#111111] md:text-[15px]">
            {about.name}
          </p>

          <p className="line-clamp-2 text-[10.5px] leading-snug text-[#3D3A34] md:line-clamp-none md:text-[13.5px] md:leading-relaxed">
            {about.intro}
          </p>

          <button
            type="button"
            onClick={() => setBioOpen(true)}
            className="mt-1 inline-flex cursor-pointer items-center gap-1 border-[1.5px] border-[#111111] bg-[#FFD60A] px-2 py-0.5 font-manga-mono text-[9.5px] font-bold text-[#111111] shadow-[2px_2px_0_#111111] md:hidden"
          >
            READ FULL BIO ↗
          </button>
        </div>

        <div className="mt-4 hidden flex-wrap gap-2 md:flex">
          {about.profiles.map((p) => (
            <a
              key={p.platform}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="manga-btn bg-[#EAE5D7] px-3 py-2 font-manga-mono text-[11px] font-bold uppercase text-[#111111]"
            >
              {p.platform} ↗
            </a>
          ))}
        </div>
      </div>

      {/* Mobile Full Bio Manga Modal */}
      {bioOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/70 p-4 md:hidden"
          onClick={() => setBioOpen(false)}
        >
          <div
            className="manga-panel relative w-full max-w-sm p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b-2 border-[#111111] pb-2">
              <span className="bg-[#111111] px-2 py-0.5 font-manga-mono text-[10px] font-bold text-[#FFFDF8]">
                CHARACTER DOSSIER // FULL BIO
              </span>
              <button
                type="button"
                onClick={() => setBioOpen(false)}
                className="border-2 border-[#111111] bg-[#E63946] px-2 py-0.5 font-manga-mono text-[10px] font-bold text-[#FFFDF8]"
              >
                ✕ CLOSE
              </button>
            </div>

            <h3 className="font-manga-display text-lg text-[#111111]">
              {about.name}
            </h3>
            <p className="mt-0.5 font-manga-mono text-[10px] font-bold text-[#E63946]">
              {about.role}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[#3D3A34]">
              {about.intro}
            </p>

            <div className="mt-4 flex flex-wrap gap-2 border-t-2 border-[#111111] pt-3">
              {about.profiles.map((p) => (
                <a
                  key={p.platform}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="manga-btn bg-[#EAE5D7] px-2.5 py-1 font-manga-mono text-[10px] font-bold uppercase text-[#111111]"
                >
                  {p.platform} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Right Column: Awards + Certifications */}
      <div className="flex min-h-0 flex-1 flex-col gap-2 md:col-span-7 md:gap-4">
        {/* Awards */}
        <div className="manga-panel flex min-h-0 flex-1 flex-col justify-start gap-1.5 overflow-hidden p-2.5 md:gap-3.5 md:p-5">
          <div className="flex shrink-0 items-center justify-between gap-2 md:justify-start md:gap-2.5">
            <h3 className="font-manga-display text-sm text-[#111111] md:text-xl">
              AWARDS &amp; OLYMPIADS
            </h3>
            <span className="shrink-0 border-2 border-[#111111] bg-[#FFD60A] px-1.5 py-0.5 font-manga-mono text-[9px] font-bold text-[#111111] md:px-2 md:text-[10px]">
              {String(awards.length).padStart(2, '0')} AWARDS
            </span>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-1 content-start gap-1 md:gap-2.5">
            {awards.map((a) => (
              <div
                key={a.title}
                className="flex items-center justify-between gap-2 border border-[#111111] bg-[#F6F3EA] px-2 py-0.5 md:px-3.5 md:py-2"
              >
                <span className="truncate text-[10px] font-bold text-[#111111] md:text-[13px]">
                  {a.title}
                </span>
                <span className="shrink-0 font-manga-mono text-[8.5px] text-[#6E6A60] md:text-[11px]">
                  {a.context.split('·')[1]?.trim().split('.')[0] || 'National'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="manga-screentone-bg flex shrink-0 flex-col justify-between border-[2.5px] border-[#111111] p-2.5 shadow-[4px_4px_0_#111111] md:p-5 md:shadow-[5px_5px_0_#111111]">
          <h3 className="mb-1 font-manga-display text-sm text-[#111111] md:mb-2.5 md:text-xl">
            CERTIFICATIONS
          </h3>
          <div className="grid grid-cols-2 gap-1 md:gap-2.5">
            {certifications.map((c) => (
              <div
                key={c.title}
                className="border-[1.5px] border-[#111111] bg-[#FFFDF8] px-2 py-1 md:px-3 md:py-2"
              >
                <p className="truncate text-[9.5px] font-bold text-[#111111] md:text-xs">
                  {c.title}
                </p>
                <p className="truncate font-manga-mono text-[8.5px] text-[#6E6A60] md:text-[10px]">
                  {c.organization} · {c.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
