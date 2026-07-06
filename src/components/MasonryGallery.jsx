import { useState } from 'react'
import Reveal from './Reveal.jsx'

/**
 * MasonryGallery — CSS-columns based masonry that rebalances automatically
 * as image aspect ratios change (each tile keeps its own natural ratio).
 */
export default function MasonryGallery({ items }) {
  const [ratios, setRatios] = useState({})

  return (
    <div className="columns-1 sm:columns-2 lg:columns-4 gap-5 [column-fill:_balance]">
      {items.map((item, i) => {
        const dims = ratios[i]
        const ratio = dims ? `${dims.width} / ${dims.height}` : item.ratio || '4 / 5'
        return (
          <Reveal key={item.label} delay={(i % 4) * 0.08} className="mb-5 break-inside-avoid">
            <div className="group relative overflow-hidden rounded-2xl">
            
              <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                <span className="p-4 text-xs uppercase tracking-widest2 text-cream">
                  {item.hoverLabel || item.label}
                </span>
              </div>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
