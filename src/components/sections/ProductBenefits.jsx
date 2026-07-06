import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'
import InteractiveProduct from '../InteractiveProduct.jsx'

const BENEFITS = [
  { title: 'Deep Hydration', description: 'Locks in moisture for soft, comfortable lips.' },
  { title: 'Skincare Ingredients', description: 'Powered by nourishing ingredients inspired by skincare.' },
  { title: 'Non-Sticky Shine', description: 'Glossy finish with a lightweight feel.' },
  { title: 'Barrier Support', description: 'Helps protect lips from dryness and environmental stress.' },
  { title: 'Everyday Wear', description: 'Perfect alone or layered over lip color.' },
  { title: 'Comfort Texture', description: 'Smooth application with a luxurious finish.' },
]

export default function ProductBenefits() {
  const left = BENEFITS.slice(0, 3)
  const right = BENEFITS.slice(3)

  return (
    <section id="shop" className="section-shell">
      <SectionHeader
        eyebrow="Product Benefits"
        heading="Why You'll Love It"
        subheading="A skincare-first lip treatment designed to nourish, protect, and enhance every day."
        align="center"
      />

      <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr_1fr]">
        <div className="grid gap-6">
          {left.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1}>
              <div className="card-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                <h3 className="font-display text-lg mb-2 text-ink">{b.title}</h3>
                <p className="text-sm text-ink/55 leading-relaxed">{b.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <InteractiveProduct
  ratio="3 / 4"
  label="Dewy Lip Treatment"
  src="/assets/6.png"
/>
        </Reveal>

        <div className="grid gap-6">
          {right.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1}>
              <div className="card-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                <h3 className="font-display text-lg mb-2 text-ink">{b.title}</h3>
                <p className="text-sm text-ink/55 leading-relaxed">{b.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
