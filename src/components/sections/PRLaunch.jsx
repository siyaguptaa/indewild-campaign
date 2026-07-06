import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'

const CONTENTS = [
  'Mint leaf-shaped PR box', 'Champi Hair Oil mini', 'Dewy Lip Treatment',
  'Beaded mirchi tank top', 'Mirchi keychain', 'Postcard', 'Texture card',
  'QR code leading to campaign film', 'Press release booklet', 'Stickers',
  'Satin pouch', 'Tissue wrap', 'Mint leaves', 'Personalized creator name',
]

const DELIVERABLES = [
  { asset: 'Reels', quantity: 2 },
  { asset: 'Stories', quantity: 5 },
  { asset: 'Carousel', quantity: 1 },
  { asset: 'TikTok', quantity: 2 },
  { asset: 'UGC Photos', quantity: 10 },
]

export default function PRLaunch() {
  return (
    <section className="section-shell bg-cream-deep/40">
      <SectionHeader
        eyebrow="PR Launch"
        heading='"Introducing the Dew That Lasts PR Kit"'
        subheading="Beyond the box — the full creator experience, built around mint, mirchi, and everyday ritual."
      />

      <Reveal className="mt-14">
        <img
  src="/assets/10.png"
  alt="..."
  className="w-full h-full object-cover rounded-[2rem]"
  loading="lazy"
/>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 max-w-3xl mx-auto">
        <p className="label-chip mb-5 text-center">What's Inside</p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
          {CONTENTS.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-ink/65">
              <span className="mt-1 text-forest">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.15} className="mt-16">
        <p className="label-chip mb-6">Creator Deliverables</p>
        <div className="card-surface overflow-hidden rounded-2xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-forest/5 text-ink/50 uppercase tracking-widest2 text-[11px]">
              <tr>
                <th className="px-6 py-4">Asset</th>
                <th className="px-6 py-4">Quantity</th>
              </tr>
            </thead>
            <tbody>
              {DELIVERABLES.map((d, i) => (
                <tr key={d.asset} className={i % 2 ? 'bg-cream/40' : ''}>
                  <td className="px-6 py-4 text-ink/70">{d.asset}</td>
                  <td className="px-6 py-4 text-ink/70">{d.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  )
}
