import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-travertine-texture pt-32 pb-20 md:pt-40">
      {/* organic accent shapes */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-organic bg-forest/10 blur-2xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-organic bg-berry/10 blur-2xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow mb-6">New Launch 2026</p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[1.02] text-ink">
            Dewy Lip
            <br />
            <span className="text-gradient-gold">Treatment</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-ink/60 leading-relaxed">
            Skincare for your lips. Hydration that lasts. Shine that feels effortless.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#film" className="btn-primary">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch Campaign
            </a>
            <a href="#about" className="btn-secondary">Explore the Launch</a>
          </div>

          <div className="mt-14 flex items-center gap-3">
            <span className="text-gold tracking-widest text-sm">★★★★★</span>
            <span className="text-sm text-ink/50">4.9/5 · Loved by 20,000+ customers</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 2.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Hero visual — chilled, iced concept shot. This single image is the
              campaign's opening statement before the story moves to the product
              itself and then its ingredients. */}
          <a href="#film" className="block">
  <img
  src="/assets/1.png"
  alt="Hero"
  width={400}
/>
</a>
        </motion.div>
      </div>

      <motion.div
        className="mt-20 flex justify-center text-ink/30"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        ↓
      </motion.div>
    </section>
  )
}
