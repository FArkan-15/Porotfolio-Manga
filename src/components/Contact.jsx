import { contact, buildContactItems } from '@/data/contact.js'
import Reveal from './Reveal.jsx'

const icons = { email: '✉', linkedin: 'in', github: '⌘', location: '⌖' }

export default function Contact() {
  const items = buildContactItems(contact)

  return (
    <section id="contact" className="relative w-full px-6 py-24 md:px-12">
      <div className="mx-auto max-w-3xl">
        <Reveal as="p" className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-slate-400">
          // contact
        </Reveal>
        <Reveal as="h2" delay={80} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Get in <span className="text-gradient">touch</span>
        </Reveal>
        <Reveal as="p" delay={160} className="mt-3 max-w-prose text-sm leading-relaxed text-slate-400">
          Open to collaboration, projects, and new opportunities. Reach out through any of the
          channels below.
        </Reveal>

        <ul className="mt-10 flex flex-col gap-3">
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item.type}
              delay={i * 90}
              className="cursor-target group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300/40"
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 font-mono text-sm text-slate-300 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-slate-500 group-hover:to-slate-600 group-hover:text-white"
                aria-hidden="true"
              >
                {icons[item.type]}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block truncate text-sm font-medium text-slate-100 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="truncate text-sm font-medium text-slate-100">{item.value}</p>
                )}
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal as="p" delay={200} className="mt-16 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {contact ? 'Falih Arkan' : ''}. Built with React + Beams.
        </Reveal>
      </div>
    </section>
  )
}
