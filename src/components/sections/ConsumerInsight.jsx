import Reveal from '../Reveal.jsx'

const INSIGHTS = [
  { title: 'Consumers Want', points: ['Less products.', 'More benefits.'] },
  { title: 'They Love', points: ['Ingredient-led beauty.'] },
  { title: 'They Trust', points: ['Creators who demonstrate real results.'] },
]

export default function ConsumerInsight() {
  return (
    <section id="insight" className="section-shell">
      <Reveal>
        <p className="eyebrow mb-4">The Consumer Insight</p>
        <h2 className="section-heading">Why Now?</h2>
      </Reveal>

      <div className="mt-14 grid gap-14 lg:grid-cols-2 items-start">
        <Reveal delay={0.1}>
          <p className="font-display text-3xl md:text-4xl leading-snug text-berry">
            "Consumers don't want separate products for hydration, repair, and shine
            anymore."
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="space-y-5 text-ink/60 leading-relaxed text-lg">
            <p>
              Beauty routines have become simpler, but expectations have grown higher.
              Today's consumer looks for products that deliver skincare benefits while
              fitting seamlessly into an effortless makeup routine.
            </p>
            <p>
              The Dewy Lip Treatment answers this shift by combining treatment, comfort,
              and a naturally glossy finish in one product.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-3">
        {INSIGHTS.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.1}>
            <div className="card-surface p-8 h-full transition-all duration-500 hover:-translate-y-2">
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-forest/10 text-forest">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 3v4M12 17v4M4.2 4.2l2.8 2.8M17 17l2.8 2.8M3 12h4M17 12h4M4.2 19.8L7 17M17 7l2.8-2.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="font-display text-xl mb-3 text-ink">{item.title}</h3>
              <ul className="space-y-1 text-sm text-ink/60">
                {item.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
