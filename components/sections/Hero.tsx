'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Image from 'next/image'
import Button from '@/components/ui/Button'

const headingWords = ["Hi,", "I'm", "Prince", "Essel"]

export default function Hero() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 20,
  })

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleCardLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 120, damping: 18 },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 md:pt-20 md:pb-10">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-light via-white to-secondary/25 dark:from-[#05161A] dark:via-[#072E33] dark:to-[#05161A] -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/25 via-transparent to-transparent -z-10" />

      {/* Subtle animated grid overlay */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.04] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Floating ambient blobs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], x: [0, 20, 0], y: [0, -20, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:block absolute top-20 left-10 w-72 h-72 bg-primary/25 rounded-full filter blur-3xl -z-10"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], x: [0, -25, 0], y: [0, 25, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="hidden sm:block absolute bottom-20 right-10 w-96 h-96 bg-secondary/25 rounded-full filter blur-3xl -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-10 md:gap-12 items-center"
        >
          <div className="text-center md:text-left">
            {/* Availability pill */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/30 text-accent dark:text-secondary text-xs sm:text-sm font-medium mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
              </span>
              Full-Stack &amp; Mobile App Engineer
            </motion.div>

            {/* Kinetic masked word-by-word heading */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight flex flex-wrap justify-center md:justify-start gap-x-3 sm:gap-x-4">
              {headingWords.map((word, i) => (
                <span key={word} className="inline-block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: '115%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.15 + i * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block gradient-text"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 mt-4 sm:mt-6 leading-relaxed"
            >
              Building scalable web &amp; mobile experiences with React, React Native, Next.js, Node.js, NestJS, Laravel, and PHP.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mt-8 sm:mt-10 justify-center md:justify-start"
            >
              <Button href="/projects" variant="primary" className="btn-primary w-full sm:w-auto">
                View Projects
              </Button>
              <Button href="/contact" variant="outline" className="w-full sm:w-auto">
                Contact Me
              </Button>
            </motion.div>
          </div>

          {/* 3D Interactive Tilt Card */}
          <motion.div
            variants={itemVariants}
            className="relative"
            style={{ perspective: 1200 }}
          >
            <motion.div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative h-72 sm:h-96 md:h-[500px] w-full cursor-pointer"
            >
              {/* Rotating dashed halo */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="hidden sm:block absolute -inset-5 border border-dashed border-primary/40 dark:border-secondary/40 rounded-3xl -z-10"
              />

              <Image
                src="/images/hero-image.jpg"
                alt="Prince Essel"
                fill
                className="object-cover rounded-2xl shadow-2xl border border-white/20 dark:border-primary/30"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Floating glassmorphism badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transform: 'translateZ(40px)' }}
                className="hidden sm:flex items-center gap-2 absolute -left-6 top-10 px-4 py-2.5 rounded-xl bg-white/85 dark:bg-[#072E33]/90 backdrop-blur-md shadow-xl border border-primary/25 text-xs font-semibold text-dark dark:text-light"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                React &amp; Next.js
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                style={{ transform: 'translateZ(45px)' }}
                className="hidden sm:flex items-center gap-2 absolute -right-5 bottom-16 px-4 py-2.5 rounded-xl bg-white/85 dark:bg-[#072E33]/90 backdrop-blur-md shadow-xl border border-secondary/30 text-xs font-semibold text-dark dark:text-light"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
                React Native &amp; Expo
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
                style={{ transform: 'translateZ(35px)' }}
                className="hidden md:flex items-center gap-2 absolute left-8 -bottom-5 px-4 py-2.5 rounded-xl bg-white/85 dark:bg-[#072E33]/90 backdrop-blur-md shadow-xl border border-primary/25 text-xs font-semibold text-dark dark:text-light"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                NestJS · Laravel · PHP
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="hidden md:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 dark:text-gray-400"
      >
        <span>Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-primary/50 flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 rounded-full bg-primary"
          />
        </div>
      </motion.div>
    </section>
  )
}
