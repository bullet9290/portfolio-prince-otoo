'use client'

import { motion } from 'framer-motion'
import * as FaIcons from 'react-icons/fa'
import * as SiIcons from 'react-icons/si'

// Merge all icon libraries
const icons = { ...FaIcons, ...SiIcons }

interface SkillCardProps {
  name: string
  iconName: string
  color?: string
  delay?: number
}

export default function SkillCard({ name, iconName, color = '#0F969C', delay = 0 }: SkillCardProps) {
  const IconComponent = icons[iconName as keyof typeof icons]

  if (!IconComponent) {
    console.warn(`Icon "${iconName}" not found`)
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 150, damping: 18, delay }}
      whileHover={{
        y: -8,
        scale: 1.06,
        rotateY: 8,
        rotateX: 6,
        transition: { type: 'spring', stiffness: 300, damping: 15 },
      }}
      whileTap={{ scale: 0.96 }}
      className="group relative bg-white/80 dark:bg-[#072E33]/80 backdrop-blur-sm rounded-2xl p-5 sm:p-6 shadow-lg hover:shadow-2xl hover:shadow-primary/20 border border-primary/15 dark:border-secondary/20 transition-colors duration-300 cursor-pointer overflow-hidden"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Animated corner glow on hover */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/30 via-transparent to-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-3 sm:gap-4">
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: delay * 0.3 }}
          whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
          className="text-4xl sm:text-5xl transition-transform duration-300"
          style={{ color }}
        >
          <IconComponent />
        </motion.div>
        <h3 className="text-sm sm:text-base font-semibold text-center text-gray-800 dark:text-white">
          {name}
        </h3>
      </div>
    </motion.div>
  )
}
