'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import Button from '@/components/ui/Button'
import SectionHeading from '@/components/ui/SectionHeading'
import SkillCard from '@/components/ui/SkillCard'
import { skills } from '@/lib/skills'

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, value, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [isInView, value])

  return (
    <div ref={ref} className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
      {display}
      {suffix}
    </div>
  )
}

const stats = [
  { value: 3, suffix: '+', label: 'Years Experience' },
  { value: 6, suffix: '+', label: 'Major Projects' },
  { value: 15, suffix: '+', label: 'Technologies' },
  { value: 2, suffix: '', label: 'Open Source' },
]

export default function AboutPreview() {
  const previewSkills = skills.slice(0, 4)

  return (
    <section className="section-container overflow-hidden bg-gradient-to-b from-transparent to-primary/5 dark:to-primary/10">
      <SectionHeading title="About Me" subtitle="Get to know me better" />

      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-12 md:mb-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
        >
          <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 mb-4">
            I'm a creative and detail-oriented Full-Stack Software Engineer with strong expertise in modern
            front-end, back-end, and mobile app development using React, React Native, Next.js, Node.js,
            NestJS, Laravel, MongoDB, PHP, and MySQL.
          </p>
          <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 mb-6">
            I've built scalable web applications, RESTful APIs, and complete systems including ERPs,
            POS platforms, interactive quiz tools, and mobile apps. Passionate about clean architecture,
            responsive UI/UX, and writing maintainable, secure code.
          </p>
          <Button href="/about" variant="primary" className="btn-primary w-full sm:w-auto">
            More About Me
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 gap-4 sm:gap-6"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -6, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 250, damping: 18 }}
              className="bg-white/80 dark:bg-[#072E33]/80 backdrop-blur-sm border border-primary/15 dark:border-secondary/20 rounded-2xl p-4 sm:p-6 text-center shadow-lg hover:shadow-xl hover:shadow-primary/15 transition-shadow duration-300"
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <div className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Skills Preview */}
      <div className="mt-12 md:mt-16">
        <h3 className="text-2xl font-bold text-center mb-8 gradient-text">Tech Stack I Use</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {previewSkills.map((skill, idx) => (
            <SkillCard
              key={skill.name}
              name={skill.name}
              iconName={skill.iconName}
              color={skill.color}
              delay={idx * 0.06}
            />
          ))}
        </div>

        {/* Infinite kinetic tech marquee */}
        <div className="relative mt-10 overflow-hidden py-2">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-light dark:from-dark to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-light dark:from-dark to-transparent z-10" />

          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="flex gap-3 sm:gap-4 w-max"
          >
            {[...skills, ...skills].map((skill, idx) => (
              <span
                key={`${skill.name}-${idx}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 dark:bg-[#072E33]/70 border border-primary/20 dark:border-secondary/25 text-xs sm:text-sm font-medium text-dark dark:text-light shadow-sm whitespace-nowrap"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: skill.color === '#000000' ? '#0F969C' : skill.color }}
                />
                {skill.name}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="text-center mt-8">
          <Button href="/about" variant="outline" className="rounded-full">
            View All Skills →
          </Button>
        </div>
      </div>
    </section>
  )
}
