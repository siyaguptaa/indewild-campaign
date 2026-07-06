import Reveal from './Reveal.jsx'

export default function SectionHeader({
  eyebrow,
  heading,
  subheading,
  align = 'left',
  className = '',
}) {
  return (
    <Reveal className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="section-heading">{heading}</h2>
      <div className={`divider-line my-6 ${align === 'center' ? 'mx-auto' : ''}`} />
      {subheading && (
        <p className="text-lg text-ink/60 leading-relaxed">{subheading}</p>
      )}
    </Reveal>
  )
}
