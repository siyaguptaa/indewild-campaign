import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'

const GOALS = [
  { title: 'Build Awareness', description: 'Introduce Dewy Lip Treatment as a premium skincare-inspired lip treatment through visually compelling storytelling.' },
  { title: 'Educate Consumers', description: "Highlight the product's ingredients, benefits, and texture to position it beyond a traditional lip balm or gloss." },
  { title: 'Inspire Community', description: 'Encourage authentic conversations and user-generated content by making the product part of everyday beauty routines.' },
  { title: 'Drive Consideration', description: 'Guide audiences from discovery to product exploration through consistent messaging across social platforms.' },
]

const PILLARS = [
  { title: 'Product Storytelling', description: 'Hero visuals, premium photography, campaign films, and launch announcements.' },
  { title: 'Education', description: 'Ingredient spotlights, product benefits, application tips, and skincare-focused content.' },
  { title: 'Lifestyle', description: 'Morning routines, vanity aesthetics, everyday essentials, and "what\'s in my bag" content.' },
  { title: 'Community', description: 'Creator reviews, customer-inspired content, routine integrations, and reposted user content.' },
]

const PHASES = [
  { title: 'Pre-Launch', items: ['Campaign teaser visuals', 'Close-up texture videos', 'Countdown Stories', 'Ingredient sneak peeks'] },
  { title: 'Launch Day', items: ['Hero campaign film', 'Product reveal Reel', 'Launch carousel', 'Website goes live', 'Creator unboxing content'] },
  { title: 'Post Launch', items: ['Ingredient education', 'Routine videos', 'Creator tutorials', 'Community reposts', 'UGC campaign'] },
]

const REELS = [
  { title: 'Hero Film', description: 'A cinematic product reveal introducing Dewy Lip Treatment through soft lighting, premium textures, and close-up beauty visuals.' },
  { title: 'Morning Routine', description: 'A creator incorporates the lip treatment into a simple skincare and makeup routine, positioning it as an everyday essential.' },
  { title: 'Texture Focus', description: 'Macro shots highlighting the glossy finish and lightweight consistency of the formula.' },
  { title: 'Desk Essentials', description: 'A lifestyle reel featuring everyday carry items, ending with the Dewy Lip Treatment as the finishing touch.' },
  { title: 'Lip Care Ritual', description: 'A calm, aesthetic routine demonstrating application before makeup, before bed, and throughout the day.' },
]

const CREATORS = [
  { title: 'Beauty Creators', description: 'Show authentic first impressions, texture demos, and product reviews.' },
  { title: 'Skincare Educators', description: 'Explain ingredients and how the formula supports daily lip care.' },
  { title: 'Lifestyle Creators', description: 'Integrate the product naturally into routines such as morning skincare, travel bags, or desk setups.' },
  { title: 'Makeup Artists', description: 'Demonstrate how the product works alone or layered with other lip products.' },
]

function SubHeading({ eyebrow, title }) {
  return (
    <Reveal className="mb-8 mt-20 first:mt-0">
      <p className="label-chip mb-2">{eyebrow}</p>
      <h3 className="font-display text-3xl text-ink">{title}</h3>
    </Reveal>
  )
}

export default function SocialLaunch() {
  return (
    <section className="section-shell">
      <SectionHeader
        eyebrow="Social Launch"
        heading="Launching Dewy Lip Treatment Across Digital"
        subheading="The social launch strategy is designed to introduce Dewy Lip Treatment as a skincare-first lip essential through a mix of premium brand storytelling, educational content, creator partnerships, and community-led conversations. The rollout focuses on building awareness before launch, driving engagement during launch week, and encouraging user-generated content after release."
      />

      <SubHeading eyebrow="Campaign Goals" title="What This Rollout Is Built to Do" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {GOALS.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.08}>
            <div className="card-surface p-6 h-full">
              <span className="label-chip">{String(i + 1).padStart(2, '0')}</span>
              <h4 className="font-display text-lg mt-3 mb-2 text-ink">{g.title}</h4>
              <p className="text-sm text-ink/55 leading-relaxed">{g.description}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <SubHeading eyebrow="Content Pillars" title="Four Pillars, One Voice" />
      <div className="grid gap-6 sm:grid-cols-2">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <div className="card-surface p-8 h-full transition-all duration-500 hover:-translate-y-1.5">
              <h4 className="font-display text-xl mb-2 text-ink">{p.title}</h4>
              <p className="text-sm text-ink/55 leading-relaxed">{p.description}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <SubHeading eyebrow="Rollout Phases" title="From Teaser to Everyday Ritual" />
      <div className="grid gap-6 lg:grid-cols-3">
        {PHASES.map((phase, i) => (
          <Reveal key={phase.title} delay={i * 0.1}>
            <div className="card-surface p-8 h-full">
              <span className="eyebrow">{phase.title}</span>
              <ul className="mt-5 space-y-3">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink/60">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-gold flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <SubHeading eyebrow="Instagram, Stories &amp; Content Preview" title="Everything Planned, In One Frame" />
      <Reveal delay={0.1}>
        <img
  src="/assets/7.png"
  alt="..."
  className="w-full h-full object-cover rounded-[2rem]"
  loading="lazy"
/>
      </Reveal>

      <SubHeading eyebrow="Reel Concepts" title="Five Stories, One Ritual" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {REELS.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.08}>
            <div className="card-surface p-6 h-full">
              <h4 className="font-display text-lg mb-2 text-ink">{r.title}</h4>
              <p className="text-sm text-ink/55 leading-relaxed">{r.description}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <SubHeading eyebrow="Creator Collaboration Strategy" title="Who We'd Work With" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CREATORS.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <div className="card-surface p-6 h-full transition-all duration-500 hover:-translate-y-1.5">
              <h4 className="font-display text-lg mb-2 text-ink">{c.title}</h4>
              <p className="text-sm text-ink/55 leading-relaxed">{c.description}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <SubHeading eyebrow="User-Generated Content Campaign" title="#MyDewyMoment" />
      <Reveal>
        <p className="text-ink/60 leading-relaxed mb-5 max-w-2xl">
          Invite users to share how Dewy Lip Treatment fits into their daily routine.
          Suggested content includes:
        </p>
        <ul className="grid gap-3 sm:grid-cols-2 max-w-2xl mb-5">
          {['Morning skincare rituals', 'Everyday lip care', 'Beauty shelf aesthetics', '"What\'s in my bag"', 'Before-and-after hydration shots'].map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-ink/60">
              <span className="mt-1.5 h-1 w-1 rounded-full bg-berry flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
        <p className="text-sm text-ink/50 italic">
          Selected submissions would be featured across the brand's social channels.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-20 rounded-3xl bg-forest px-8 py-12 text-center text-cream md:px-16">
        <p className="label-chip text-gold/70 mb-4">Creative Direction</p>
        <p className="font-display text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto">
          Every piece of content follows the same visual language established in the
          campaign — soft natural lighting, warm neutral tones, skincare-inspired
          styling, minimal compositions, and an emphasis on texture. This consistency
          creates a cohesive launch experience across every digital touchpoint while
          reinforcing Indē Wild's premium brand identity.
        </p>
      </Reveal>
    </section>
  )
}
