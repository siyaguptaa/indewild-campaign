import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'

export default function Gallery() {
  return (
    <section className="section-shell bg-cream-deep/40">
      <SectionHeader
        eyebrow="Hero Campaign Photography"
        heading="Campaign Gallery"
        subheading="A premium visual system developed for launch across digital, social, and retail touchpoints."
        align="center"
      />

      <Reveal delay={0.15} className="mt-14">
        <img
  src="/assets/5.png"
  alt="..."
  className="w-full h-full object-cover rounded-[2rem]"
  loading="lazy"
/>
      </Reveal>
    </section>
  )
}
