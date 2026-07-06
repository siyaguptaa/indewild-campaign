import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'

const EMAIL_TYPES = ['Launch Email', 'Cart Reminder', 'Thank You Email', 'Restock Email']

export default function EmailCampaign() {
  return (
    <section className="section-shell">
      <SectionHeader
        eyebrow="Email Campaign"
        heading="A Luxury Newsletter Moment"
        subheading="Email extends the campaign's editorial feel into the inbox — quiet, warm, and product-led."
      />

      <Reveal delay={0.1} className="mt-14">
        <img
  src="/assets/9.png"
  alt="..."
  className="w-full h-full object-cover rounded-[2rem]"
  loading="lazy"
/>
      </Reveal>

      <Reveal delay={0.2} className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-3">
        {EMAIL_TYPES.map((type) => (
          <span key={type} className="text-xs uppercase tracking-widest2 text-ink/50">
            {type}
          </span>
        ))}
      </Reveal>
    </section>
  )
}
