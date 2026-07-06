import Reveal from '../Reveal.jsx'
import SectionHeader from '../SectionHeader.jsx'

const WEEKS = [
  { week: 'Week 1', title: 'Teasers' },
  { week: 'Week 2', title: 'PR Boxes' },
  { week: 'Week 3', title: 'Creator Content' },
  { week: 'Week 4', title: 'Launch' },
  { week: 'Week 5', title: 'UGC' },
  { week: 'Week 6', title: 'Paid Ads' },
]

export default function Timeline() {
  return (
    <section className="section-shell">
      <SectionHeader
        eyebrow="Campaign Timeline"
        heading="Six Weeks to Everyday Ritual"
        align="center"
      />

      <div className="mt-16 overflow-x-auto pb-4">
        <div className="flex min-w-[720px] items-center justify-between gap-2">
          {WEEKS.map((w, i) => (
            <Reveal key={w.week} delay={i * 0.08} className="flex flex-1 items-center">
              <div className="flex flex-1 flex-col items-center text-center">
                <span className="label-chip mb-3">{w.week}</span>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-forest text-cream shadow-soft transition-transform duration-500 hover:scale-110">
                  <span className="font-display text-sm">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <p className="mt-3 font-display text-lg text-ink">{w.title}</p>
              </div>
              {i < WEEKS.length - 1 && (
                <div className="mx-1 mt-[-1.75rem] h-px flex-1 bg-gradient-to-r from-gold/60 to-gold/10" />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
