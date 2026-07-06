import Reveal from '../Reveal.jsx'

const VALUES = [
  {
    title: 'Science First',
    description: 'Clinically inspired ingredients chosen for visible hydration and long-term lip health.',
  },
  {
    title: 'Everyday Luxury',
    description: 'Minimal, elegant products designed to become part of your daily routine.',
  },
  {
    title: 'Conscious Beauty',
    description: 'Thoughtfully developed formulas that prioritize both performance and experience.',
  },
]

export default function BrandStory() {
  return (
    <section id="vision" className="section-shell bg-cream-deep/40">
      <div className="grid gap-16 lg:grid-cols-2 items-center">
        <Reveal>
  <img
    src="/assets/3.png"
    alt="Brand Story"
    className="w-full h-full object-cover rounded-[2.5rem] shadow-soft"
    loading="lazy"
  />
</Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow mb-4">Brand Story &amp; Vision</p>
          <h2 className="section-heading">Where Beauty Meets Skincare</h2>
          <div className="divider-line my-6" />
          <div className="space-y-5 text-ink/60 leading-relaxed">
            <p>
              Indē Wild creates products that combine modern science with time-tested
              wellness traditions, bringing together effective skincare ingredients and
              mindful beauty rituals.
            </p>
            <p>
              The Dewy Lip Treatment reflects this philosophy by transforming a daily
              beauty habit into a nourishing skincare experience.
            </p>
            <p>
              Every detail — from formulation to packaging — has been designed to make
              lip care feel luxurious, simple, and intentional.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-6 sm:grid-cols-3">
        {VALUES.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.1}>
            <div className="card-surface p-8 h-full transition-all duration-500 hover:-translate-y-2 hover:shadow-glow">
              <span className="label-chip">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-display text-2xl mt-4 mb-3 text-ink">{v.title}</h3>
              <p className="text-sm text-ink/60 leading-relaxed">{v.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
