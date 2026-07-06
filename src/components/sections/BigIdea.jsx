import Reveal from '../Reveal.jsx'

const PILLARS = [
  { title: 'Treat', description: 'Nourishes dry lips with skincare-inspired ingredients.' },
  { title: 'Hydrate', description: 'Delivers lasting moisture for all-day comfort.' },
  { title: 'Glow', description: 'Creates a healthy, naturally glossy finish.' },
  { title: 'Repeat', description: 'Designed to become an effortless part of your everyday routine.' },
]

export default function BigIdea() {
  return (
    <section id="campaign" className="section-shell bg-travertine-texture overflow-hidden">
      <Reveal className="text-center max-w-4xl mx-auto">
        <p className="eyebrow mb-6">Campaign Big Idea</p>
        <h2 className="font-display font-medium text-6xl sm:text-7xl md:text-8xl leading-[0.95] text-ink">
          Dew That
          <br />
          <span className="text-gradient-gold">Lasts.</span>
        </h2>
      </Reveal>

      <Reveal delay={0.15} className="mx-auto mt-10 max-w-2xl text-center text-lg text-ink/60 leading-relaxed">
        <p>
          Hydration isn't just about how your lips look — it's about how they feel
          throughout the day. This campaign celebrates effortless confidence through
          skincare-inspired beauty, showing that one product can nourish, protect, and
          enhance naturally beautiful lips without compromising comfort or simplicity.
        </p>
      </Reveal>

      <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.1}>
            <div className="group relative text-center px-4">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 text-gold-deep transition-all duration-500 group-hover:bg-gold group-hover:text-cream group-hover:-translate-y-1">
                <span className="font-display text-xl">{pillar.title[0]}</span>
              </div>
              <h3 className="font-display text-2xl mb-2 text-ink">{pillar.title}</h3>
              <p className="text-sm text-ink/55 leading-relaxed">{pillar.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
