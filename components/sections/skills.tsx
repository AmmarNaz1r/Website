"use client"

import { motion, useInView, useAnimationControls } from "framer-motion"
import { useRef, useState, useEffect } from "react"

// All skills in a single array for the marquee
const skills = [
  "Python", "Java", "React", "Node.js", "SQL", "Machine Learning", "AI", 
  "API Integration", "JavaScript", "TypeScript", "MongoDB", "MySQL", 
  "TensorFlow", "Data Annotation", "Next.js", "Tailwind CSS"
]

// Vibrant colors for hover states
const hoverColors = [
  "from-cyan-400 to-teal-400",
  "from-teal-400 to-emerald-400",
  "from-emerald-400 to-cyan-400",
  "from-cyan-500 to-blue-400",
  "from-violet-400 to-purple-400",
]

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isPaused, setIsPaused] = useState(false)
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)
  const controls = useAnimationControls()
  
  // Duplicate skills multiple times for seamless infinite loop
  const duplicatedSkills = [...skills, ...skills, ...skills, ...skills]

  // Control animation play/pause with useAnimationControls
  useEffect(() => {
    if (isPaused) {
      controls.stop()
    } else {
      controls.start({
        x: ["0%", "-25%"],
        transition: {
          x: {
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          },
        },
      })
    }
  }, [isPaused, controls])

  return (
    <section id="skills" className="relative overflow-hidden px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Section label */}
          <div className="mb-16 flex items-center gap-4">
            <span className="font-mono text-sm text-primary">02.</span>
            <h2 className="text-2xl font-bold sm:text-3xl">Skills & Technologies</h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Single row infinite marquee - NO gradient masks */}
          <div className="relative">
            {/* Single marquee row */}
            <div 
              className="flex overflow-hidden py-4"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => {
                setIsPaused(false)
                setHoveredSkill(null)
              }}
            >
              <motion.div
                className="flex gap-6"
                animate={controls}
              >
                {duplicatedSkills.map((skill, index) => {
                  const colorIndex = index % hoverColors.length
                  const isHovered = hoveredSkill === `${skill}-${index}`
                  const isDimmed = hoveredSkill !== null && !isHovered
                  
                  return (
                    <motion.div
                      key={`${skill}-${index}`}
                      onMouseEnter={() => setHoveredSkill(`${skill}-${index}`)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      animate={{
                        scale: isHovered ? 1.15 : 1,
                        y: isHovered ? -8 : 0,
                        opacity: isDimmed ? 0.4 : 1,
                      }}
                      transition={{ duration: 0.2 }}
                      className={`
                        relative cursor-pointer whitespace-nowrap rounded-full px-8 py-4 text-base font-semibold
                        transition-all duration-300 ease-out
                        ${isHovered 
                          ? `bg-gradient-to-r ${hoverColors[colorIndex]} text-background shadow-lg shadow-primary/40` 
                          : "glass text-foreground"
                        }
                      `}
                    >
                      <span className="relative z-10">{skill}</span>
                      {isHovered && (
                        <motion.div
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/30 to-cyan-400/30 blur-xl"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        />
                      )}
                    </motion.div>
                  )
                })}
              </motion.div>
            </div>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center text-sm text-muted-foreground"
          >
            Hover over the row to pause and explore skills
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
