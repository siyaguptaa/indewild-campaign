import { useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'

export default function InteractiveProduct({
  ratio = '3 / 4',
  label = 'Product',
  src = '/assets/6.png',
}) {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(false)

  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const glowX = useMotionValue(50)
  const glowY = useMotionValue(50)

  const glowBg = useMotionTemplate`
    radial-gradient(circle at ${glowX}% ${glowY}%, rgba(201,162,75,0.35), transparent 60%)
  `

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    rotateY.set((px - 0.5) * 14)
    rotateX.set((0.5 - py) * 14)

    glowX.set(px * 100)
    glowY.set(py * 100)
  }

  return (
    <div
      className="relative flex items-center justify-center py-6"
      style={{ perspective: 1200 }}
    >
      <motion.div
        className="absolute bottom-2 h-8 w-2/3 rounded-full bg-ink/30 blur-xl"
        animate={{
          scale: hovered ? 0.85 : 1,
          opacity: hovered ? 0.25 : 0.4,
        }}
      />

      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false)
          rotateX.set(0)
          rotateY.set(0)
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{ y: hovered ? -10 : 0 }}
        className="relative w-full max-w-sm"
      >
        <img
          src={src}
          alt={label}
          className="w-full rounded-[2.5rem] shadow-soft"
          style={{ aspectRatio: ratio, objectFit: 'cover' }}
        />

        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[2.5rem] mix-blend-screen"
          style={{ background: glowBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
        />

        <motion.div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.5rem]">
          <motion.div
            className="absolute -inset-y-10 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            animate={{
              x: hovered ? ['-40%', '160%'] : '-40%',
            }}
            transition={{
              duration: 1.2,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}