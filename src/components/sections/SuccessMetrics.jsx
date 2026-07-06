import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'

const OBJECTIVES = [
  'Increase awareness among Gen Z skincare enthusiasts.',
  'Generate creator-led conversations around skincare-first lip care.',
  'Position Dewy Lip Treatment as an everyday beauty essential.',
  'Encourage user-generated content through #MyDewyMoment.',
  'Drive traffic to the product landing page.',
]

export default function SuccessMetrics() {
  return (
    <section className="section-shell bg-cream-deep/40">
      <SectionHeader
        eyebrow="Success Metrics"
        heading="Campaign Objectives"
        subheading="Since this is a speculative launch, success is framed around intent rather than reported results."
      />

      <div className="mt-14 grid gap-4 max-w-3xl">
        {OBJECTIVES.map((obj, i) => (
          <Reveal key={obj} delay={i * 0.08}>
            <div className="flex items-start gap-4 card-surface p-6">
              <span className="font-display text-2xl text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
              <p className="text-ink/65 leading-relaxed pt-1">{obj}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
