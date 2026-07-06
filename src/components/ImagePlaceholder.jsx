export default function ImagePlaceholder({
  src = "/assets/1.png",
  ratio = "4 / 5",
  label = "Image",
  tag,
  className = "",
  rounded = "rounded-2xl",
}) {
  return (
    <div
      className={`group relative w-full overflow-hidden ${rounded} ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <img
        src={src}
        alt={label}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {tag && (
        <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-[10px] uppercase tracking-widest2 text-cream opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          {tag}
        </span>
      )}
    </div>
  )
}