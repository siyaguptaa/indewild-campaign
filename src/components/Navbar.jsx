import { useEffect, useState } from 'react'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'vision', label: 'Vision' },
  { id: 'insight', label: 'Insights' },
  { id: 'campaign', label: 'Campaign' },
  { id: 'film', label: 'Film' },
  { id: 'shop', label: 'Shop' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream/85 backdrop-blur-md shadow-soft py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        <a href="#top" className="font-display text-lg tracking-wide text-ink">
          Indē Wild
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`text-xs uppercase tracking-widest2 transition-colors duration-300 ${
                active === link.id ? 'text-berry' : 'text-ink/60 hover:text-ink'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#shop" className="hidden md:inline-flex btn-primary !px-6 !py-3 !text-[11px]">
          Explore Launch
        </a>

        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span className="block h-[1.5px] w-6 bg-ink" />
          <span className="block h-[1.5px] w-6 bg-ink" />
        </button>
      </div>

      {open && (
        <nav className="mt-4 flex flex-col gap-4 bg-cream/95 px-6 py-6 backdrop-blur-md md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className="text-sm uppercase tracking-widest2 text-ink/70"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
