import { useState } from 'react'
import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'

const QUESTIONS = [
  {
    q: 'Why this campaign?',
    a: 'Lip care sits at the exact point where skincare and beauty are merging. Dewy Lip Treatment let the campaign explore that shift through a category most people still treat as pure cosmetics.',
  },
  {
    q: 'Why these visuals?',
    a: 'Travertine, warm cream, and soft gold reflect the "modern Ayurvedic" identity — grounded and natural, but with an editorial, high-shine finish that feels premium rather than rustic.',
  },
  {
    q: 'Why the mint + mirchi concept?',
    a: 'Mint signals freshness and cool hydration; the mirchi (chilli) motif nods to Indē Wild\'s Indian roots and adds a playful, tactile detail that makes the PR kit memorable and shareable.',
  },
  {
    q: 'Why collaborate with fashion?',
    a: 'A beaded tank top turns the PR box into a wearable artifact rather than a one-time unboxing moment, extending the campaign\'s life onto creators\' feeds long after launch day.',
  },
  {
    q: 'What would you test if this launched?',
    a: 'I\'d A/B test the hero framing — skincare-led language versus beauty-led language — to see which converts better with a Gen Z skincare-first audience versus a traditional beauty audience.',
  },
]

export default function Reflection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section-shell">
      <SectionHeader
        eyebrow="Reflection"
        heading="Explaining the Thinking"
        subheading="A closer look at the decisions behind the campaign."
      />

      <div className="mt-14 max-w-3xl divide-y divide-ink/10 border-y border-ink/10">
        {QUESTIONS.map((item, i) => {
          const isOpen = openIndex === i
          return (
            <Reveal key={item.q} delay={i * 0.06}>
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between py-6 text-left"
              >
                <span className="font-display text-xl md:text-2xl text-ink pr-6">{item.q}</span>
                <span
                  className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-ink/20 transition-transform duration-400 ${
                    isOpen ? 'rotate-45 border-gold text-gold-deep' : 'text-ink/50'
                  }`}
                >
                  +
                </span>
              </button>
              <div
                className="overflow-hidden transition-all duration-500"
                style={{ maxHeight: isOpen ? '200px' : '0px' }}
              >
                <p className="pb-6 text-ink/60 leading-relaxed max-w-xl">{item.a}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
