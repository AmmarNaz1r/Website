"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Section label */}
          <div className="mb-12 flex items-center gap-4">
            <span className="font-mono text-sm text-primary">01.</span>
            <h2 className="text-2xl font-bold sm:text-3xl">About Me</h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Content card with glassmorphism and glowing border on hover */}
          <motion.div
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="relative rounded-2xl p-8 md:p-12"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            {/* Animated glowing border - using CSS transitions to avoid Framer Motion color issues */}
            <div
              className={`absolute inset-0 rounded-2xl transition-all duration-400 ${
                isHovered 
                  ? "shadow-[0_0_40px_rgba(6,182,212,0.3),inset_0_0_40px_rgba(6,182,212,0.1)]" 
                  : "shadow-none"
              }`}
              style={{
                background: isHovered 
                  ? "linear-gradient(135deg, rgba(6, 182, 212, 0.5) 0%, rgba(20, 184, 166, 0.3) 50%, rgba(6, 182, 212, 0.5) 100%)"
                  : "linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(20, 184, 166, 0.1) 50%, rgba(6, 182, 212, 0.2) 100%)",
                padding: "1px",
              }}
            >
              <div className="h-full w-full rounded-2xl bg-background/80 backdrop-blur-xl" />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p>
                  I am a passionate{" "}
                  <span className="font-medium text-foreground">Computer Science graduate</span>{" "}
                  with strong{" "}
                  <span className="text-primary">Java</span>,{" "}
                  <span className="text-primary">Python</span>, and{" "}
                  <span className="text-primary">web-development</span> skills.
                </p>
                <p>
                  I specialize in{" "}
                  <span className="font-medium text-foreground">AI/ML data annotation</span>{" "}
                  and building{" "}
                  <span className="font-medium text-foreground">full-stack applications</span>,{" "}
                  with hands-on experience in{" "}
                  <span className="text-primary">API integration</span> and{" "}
                  <span className="text-primary">model evaluation</span>.
                </p>
              </div>

              {/* Quick stats */}
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border/50 pt-10 md:grid-cols-4">
                {[
                  { value: "1st", label: "Class Honours" },
                  { value: "2+", label: "Years Experience" },
                  { value: "10+", label: "Projects Built" },
                  { value: "AI/ML", label: "Specialization" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-2xl font-bold text-primary md:text-3xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
