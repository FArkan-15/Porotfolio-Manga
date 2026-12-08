import { useState } from 'react'
import { contact, buildContactItems } from '@/data/contact.js'

export default function ContactPage() {
  const items = buildContactItems(contact)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `[Portfolio Manga] Message from ${name || 'Visitor'}`
    )
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="grid h-full min-h-0 w-full grid-cols-1 gap-2.5 md:grid-cols-12 md:gap-7">
      {/* Left Column */}
      <div className="flex min-h-0 flex-col justify-center gap-2 md:col-span-6 md:gap-4">
        <div className="w-fit border-2 border-[#111111] bg-[#E63946] px-2.5 py-1 shadow-[3px_3px_0_#111111]">
          <span className="font-manga-mono text-[10px] font-bold text-[#FFFDF8] md:text-xs">
            CH.05 // TO BE CONTINUED...
          </span>
        </div>

        <h2 className="font-manga-display text-3xl leading-[0.95] tracking-[-0.03em] text-[#111111] md:text-6xl lg:text-[68px]">
          LET’S WORK
          <br />
          TOGETHER.
        </h2>

        <p className="hidden text-sm leading-relaxed text-[#3D3A34] md:block md:max-w-lg">
          Open for web development collaborations, UI/UX design projects, and
          infrastructure/sysadmin learning opportunities.
        </p>

        <div className="grid grid-cols-1 gap-1.5 md:gap-2.5">
          {items.map((item) => {
            const inner = (
              <div className="manga-panel-sm flex items-center justify-between gap-2 px-3 py-2 transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 md:px-4 md:py-2.5">
                <span className="font-manga-mono text-[10px] font-bold uppercase text-[#E63946] md:text-xs">
                  {item.label}
                </span>
                <span className="truncate text-[11px] font-bold text-[#111111] md:text-sm">
                  {item.value}
                </span>
              </div>
            )

            return item.href ? (
              <a
                key={item.type}
                href={item.href}
                target={item.type === 'email' ? undefined : '_blank'}
                rel="noreferrer"
              >
                {inner}
              </a>
            ) : (
              <div key={item.type}>{inner}</div>
            )
          })}
        </div>
      </div>

      {/* Right Column: Manga Editor Memo Form */}
      <form
        onSubmit={handleSubmit}
        className="manga-panel flex min-h-0 flex-col justify-between p-3.5 md:col-span-6 md:p-6"
      >
        <div>
          <h3 className="font-manga-display text-base text-[#111111] md:text-2xl">
            SEND A TRANSMISSION
          </h3>
          <p className="mt-0.5 hidden font-manga-mono text-[11px] text-[#6E6A60] md:block">
            Direct message panel — opens your default mail client.
          </p>
        </div>

        <div className="my-2 flex flex-1 flex-col justify-center gap-2 md:my-3 md:gap-3">
          <div>
            <label className="mb-1 hidden font-manga-mono text-[11px] font-bold text-[#111111] md:block">
              YOUR NAME
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="w-full border-2 border-[#111111] bg-[#F6F3EA] px-3 py-2 text-xs text-[#111111] placeholder:text-[#6E6A60] focus:bg-[#FFFDF8] focus:outline-none md:px-4 md:py-2.5 md:text-sm"
            />
          </div>

          <div>
            <label className="mb-1 hidden font-manga-mono text-[11px] font-bold text-[#111111] md:block">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full border-2 border-[#111111] bg-[#F6F3EA] px-3 py-2 text-xs text-[#111111] placeholder:text-[#6E6A60] focus:bg-[#FFFDF8] focus:outline-none md:px-4 md:py-2.5 md:text-sm"
            />
          </div>

          <div className="flex flex-1 flex-col">
            <label className="mb-1 hidden font-manga-mono text-[11px] font-bold text-[#111111] md:block">
              MESSAGE / BRIEF
            </label>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project or opportunity..."
              className="h-full min-h-[68px] w-full resize-none border-2 border-[#111111] bg-[#F6F3EA] px-3 py-2 text-xs text-[#111111] placeholder:text-[#6E6A60] focus:bg-[#FFFDF8] focus:outline-none md:min-h-[120px] md:px-4 md:py-3 md:text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="manga-btn w-full cursor-pointer bg-[#E63946] py-2.5 font-manga-mono text-[11px] font-bold tracking-[0.08em] text-[#FFFDF8] md:py-3.5 md:text-xs"
        >
          SEND MESSAGE // END OF VOL.02 ↗
        </button>
      </form>
    </div>
  )
}
