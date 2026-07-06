export default function VideoPlaceholder({
  className = '',
  rounded = 'rounded-[2rem]',
}) {
  return (
    <video
      src="/assets/4.mp4"
      autoPlay
      muted
      loop
      playsInline
      controls={false}
      className={`w-full h-full object-cover ${rounded} ${className}`}
    />
  )
}