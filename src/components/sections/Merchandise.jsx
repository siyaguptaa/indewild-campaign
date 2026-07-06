import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'

const ITEMS = [
  'Canvas Tote Bag', 'Mint-Green Cosmetic Pouch', 'Phone Grip', 'Sticker Pack',
  'Mirror', 'Hair Claw', 'Lip Pouch', 'Matchbox-Style Gift Box', 'Silk Scrunchie',
]

export default function Merchandise() {
  return (
    <section className="section-shell bg-cream-deep/40">
      <SectionHeader
        eyebrow="Merchandise &amp; Brand Extensions"
        heading="Thoughtful PR Extras"
        subheading="Not products for sale — small, tactile pieces that extend the ritual beyond the tube."
      />

      <Reveal delay={0.1} className="mt-14">
        <img
  src="/assets/12.png"
  alt="..."
  className="w-full h-full object-cover rounded-[2rem]"
  loading="lazy"
/>
      </Reveal>

      <Reveal delay={0.2} className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2">
        {ITEMS.map((item) => (
          <span key={item} className="text-xs uppercase tracking-widest2 text-ink/50">
            {item}
          </span>
        ))}
      </Reveal>
    </section>
  )
}
