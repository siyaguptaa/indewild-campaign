import { useState } from 'react'

/**
 * FlipCard — click to flip and reveal the back face.
 * Used for the "Deep Hydration / Gloss Without Stickiness / Skincare-Led Formula"
 * feature cards, and reused wherever the brief asks for a "turning" card.
 */
export default function FlipCard({ index, title, description, backNote, accent = 'forest' }) {
  const [flipped, setFlipped] = useState(false)

  const accentClasses = {
    forest: 'bg-forest text-cream',
    berry: 'bg-berry text-cream',
    gold: 'bg-gold text-ink',
  }

  return (
    <button
      onClick={() => setFlipped((f) => !f)}
      className="group relative h-72 w-full text-left [perspective:1400px]"
      aria-pressed={flipped}
    >
      <div
        className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d]"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        {/* Front */}
        <div className="card-surface absolute inset-0 flex flex-col justify-between p-8 [backface-visibility:hidden]">
          <span className="label-chip">{String(index).padStart(2, '0')}</span>
          <div>
            <h3 className="font-display text-2xl text-ink mb-3">{title}</h3>
            <p className="text-sm text-ink/60 leading-relaxed">{description}</p>
          </div>
          <span className="text-[11px] uppercase tracking-widest2 text-gold-deep">
            Tap to explore →
          </span>
        </div>

        {/* Back */}
        <div
          className={`absolute inset-0 flex flex-col justify-between rounded-3xl p-8 shadow-soft [backface-visibility:hidden] ${accentClasses[accent]}`}
          style={{ transform: 'rotateY(180deg)' }}
        >
          <span className="text-[11px] uppercase tracking-widest2 opacity-70">
            Why it matters
          </span>
          <p className="font-display text-xl leading-snug">{backNote}</p>
          <span className="text-[11px] uppercase tracking-widest2 opacity-70">
            ← Tap to flip back
          </span>
        </div>
      </div>
    </button>
  )
}
