import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'

export default function CampaignInWild() {
  return (
    <section className="section-shell bg-cream-deep/40">
      <SectionHeader
        eyebrow="Campaign in the Wild"
        heading="One Identity, Everywhere"
        subheading="Every application of the campaign, applied across real touchpoints."
        align="center"
      />

      <Reveal delay={0.1} className="mt-14">
        <img
        src="/assets/13.png"
          ratio="16 / 9"
          label="Final Campaign Identity — Every Touchpoint, One Frame"
          tag="Full Identity"
          rounded="rounded-[2rem]"
          className="shadow-soft"
        />
      </Reveal>

      <Reveal delay={0.2} className="mt-24 text-center max-w-3xl mx-auto">
        <p className="font-display text-2xl md:text-3xl leading-snug text-ink">
          From first impression to everyday ritual — a complete launch ecosystem for
          Indē Wild's <span className="text-berry">Dewy Lip Treatment</span>.
        </p>
      </Reveal>
    </section>
  )
}
