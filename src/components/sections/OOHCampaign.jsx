import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'

const PLACEMENTS = [
  'Times Square Digital Billboard', 'Delhi Metro Billboard', 'Bus Shelter Ad',
  'Mall LED Screen', 'Sephora Window Display', 'Nykaa Store Display',
  'Beauty Magazine Full-Page Ad', 'Airport Digital Screen',
]

export default function OOHCampaign() {
  return (
    <section className="section-shell">
      <SectionHeader
        eyebrow="OOH Campaign"
        heading="Beyond the Screen"
        subheading="Taking Dew That Lasts into the physical world — from transit to storefront."
      />

      <Reveal delay={0.1} className="mt-14">
        <img
  src="/assets/11.png"
  alt="..."
  className="w-full h-full object-cover rounded-[2rem]"
  loading="lazy"
/>
      </Reveal>

      <Reveal delay={0.2} className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2">
        {PLACEMENTS.map((p) => (
          <span key={p} className="text-xs uppercase tracking-widest2 text-ink/50">
            {p}
          </span>
        ))}
      </Reveal>
    </section>
  )
}
