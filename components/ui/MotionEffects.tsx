'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, useMotionValue } from 'framer-motion'

export default function MotionEffects() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  const mouseX = useMotionValue(-400)
  const mouseY = useMotionValue(-400)
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 25 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 25 })
  const [isPointerFine, setIsPointerFine] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    setIsPointerFine(media.matches)

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 200)
      mouseY.set(e.clientY - 200)
    }

    if (media.matches) {
      window.addEventListener('mousemove', handleMove, { passive: true })
    }
    return () => window.removeEventListener('mousemove', handleMove)
  }, [mouseX, mouseY])

  return (
    <>
      {/* Top scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0C7075] via-[#0F969C] to-[#6DA5C0] origin-left z-[60] pointer-events-none"
      />

      {/* Interactive cursor spotlight (desktop fine pointers only) */}
      {isPointerFine && (
        <motion.div
          style={{ x: smoothX, y: smoothY }}
          className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-30 opacity-25 dark:opacity-20 blur-3xl bg-radial from-primary/40 via-secondary/20 to-transparent"
        />
      )}
    </>
  )
}
