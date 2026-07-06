import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'

export default function RetailExperience() {
  return (
    <section className="section-shell bg-cream-deep/40">
      <SectionHeader
        eyebrow="Retail Launch Experience"
        heading="Where Consumers Discover the Product"
        subheading="From e-commerce shelves to the in-store endcap, every touchpoint carries the same premium visual language."
      />

      <Reveal delay={0.1} className="mt-14">
        <img
  src="/assets/8.png"
  alt="..."
  className="w-full h-full object-cover rounded-[2rem]"
  loading="lazy"
/>
      </Reveal>
    </section>
  )
}
