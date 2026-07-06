import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'

const HIGHLIGHTS = [
  { title: 'Cinematic Visuals', description: 'Soft lighting, natural movement, and luxury beauty aesthetics.' },
  { title: 'Texture Focus', description: "Close-up shots highlighting the product's glossy finish and rich texture." },
  { title: 'Premium Styling', description: 'Minimal compositions inspired by high-end skincare campaigns.' },
  { title: 'Built for Digital', description: 'Optimized for Instagram Reels, TikTok, and paid social advertising.' },
]

export default function CampaignFilm() {
  return (
    <section id="film" className="section-shell">
      <SectionHeader
        eyebrow="Campaign Film"
        heading="Experience the Campaign"
        subheading="A launch film designed to capture the feeling of effortless hydration through premium visuals, soft textures, and skincare-first storytelling."
        align="center"
      />

      {/* Fourth and final beat of the opening sequence: the campaign film,
          now framed as a portrait 9:16 player to match vertical social formats. */}
      <Reveal delay={0.15} className="mt-14 mx-auto max-w-sm">
        <video
  src="/assets/4.mp4"
  autoPlay
  muted
  loop
  playsInline
  controls={false}
  className="w-full h-full object-cover rounded-[2rem]"
/>
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.1}>
            <div className="card-surface p-6 h-full transition-all duration-500 hover:-translate-y-1.5">
              <h3 className="font-display text-lg mb-2 text-ink">{h.title}</h3>
              <p className="text-sm text-ink/55 leading-relaxed">{h.description}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mt-14 text-center text-sm uppercase tracking-widest2 text-ink/40">
        Continue to explore the campaign ↓
      </Reveal>
    </section>
  )
}
