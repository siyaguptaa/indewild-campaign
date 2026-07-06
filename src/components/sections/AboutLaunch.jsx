import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'
import FlipCard from '../FlipCard.jsx'

const CARDS = [
  {
    title: 'Deep Hydration',
    description:
      'Powered by nourishing ingredients that help replenish moisture and soften dry lips throughout the day.',
    backNote: 'Moisture that holds through meetings, meals, and everything in between.',
    accent: 'forest',
  },
  {
    title: 'Gloss Without Stickiness',
    description:
      'A lightweight texture that delivers a healthy-looking shine while remaining comfortable to wear.',
    backNote: 'Shine you can feel good about — never tacky, never heavy.',
    accent: 'berry',
  },
  {
    title: 'Skincare-Led Formula',
    description:
      'Created with carefully selected ingredients inspired by skincare rather than traditional cosmetics.',
    backNote: 'Treated like a serum. Worn like a gloss.',
    accent: 'gold',
  },
]

export default function AboutLaunch() {
  return (
    <section id="about" className="section-shell">
      <SectionHeader
        eyebrow="About the Launch"
        heading="Introducing Dewy Lip Treatment"
        subheading="The modern beauty consumer expects more than hydration."
      />

      <Reveal delay={0.1} className="mt-8 max-w-3xl space-y-5 text-ink/60 leading-relaxed">
        <p>
          They want a lip product that combines treatment, nourishment, comfort, and
          shine in one effortless step.
        </p>
        <p>
          The Dewy Lip Treatment is designed to bridge skincare and beauty, delivering
          long-lasting hydration through clinically inspired ingredients while creating
          a naturally glossy finish that complements every routine.
        </p>
        <p>
          This campaign introduces the product as an everyday skincare essential rather
          than just another lip gloss.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-start">
        <div className="grid gap-6 sm:grid-cols-3">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.12}>
              <FlipCard index={i + 1} {...card} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
  <img
    src="/assets/2.png"
    alt="Product Image"
    className="w-full h-full object-cover rounded-[2rem] shadow-soft"
    loading="lazy"
  />
</Reveal>
      </div>
    </section>
  )
}
