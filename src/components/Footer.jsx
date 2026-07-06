export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 grid gap-12 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl text-cream">Indē Wild</p>
          <p className="mt-4 text-sm leading-relaxed text-cream/50">
            Dew That Lasts — a skincare-first lip treatment campaign, reimagined
            as a complete digital launch experience.
          </p>
        </div>

        <div>
          <p className="label-chip text-gold/80 mb-4">Quick Links</p>
          <ul className="space-y-2 text-sm text-cream/60">
            <li><a href="#about" className="hover:text-cream transition-colors">About the Launch</a></li>
            <li><a href="#vision" className="hover:text-cream transition-colors">Brand Vision</a></li>
            <li><a href="#campaign" className="hover:text-cream transition-colors">Big Idea</a></li>
            <li><a href="#shop" className="hover:text-cream transition-colors">Shop the Launch</a></li>
          </ul>
        </div>

        <div>
          <p className="label-chip text-gold/80 mb-4">Socials</p>
          <ul className="space-y-2 text-sm text-cream/60">
            <li><a href="#" className="hover:text-cream transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-cream transition-colors">TikTok</a></li>
            <li><a href="#" className="hover:text-cream transition-colors">Pinterest</a></li>
            <li><a href="#" className="hover:text-cream transition-colors">YouTube</a></li>
          </ul>
        </div>

        <div>
          <p className="label-chip text-gold/80 mb-4">Campaign Credits</p>
          <ul className="space-y-2 text-sm text-cream/60">
            <li>Creative Direction &amp; Strategy — Studio Concept</li>
            <li>Campaign — "Dew That Lasts", 2026</li>
            <li>Photography &amp; Film — Placeholder System</li>
            <li>Speculative Student Portfolio Project</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-cream/40">
          <p>© 2026 Indē Wild. This is a speculative concept campaign created for portfolio purposes.</p>
          <p>All product names and imagery are placeholders for demonstration only.</p>
        </div>
      </div>
    </footer>
  )
}
