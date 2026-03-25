"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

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
          <div className="mb-8 flex items-center gap-4">
            <span className="font-mono text-sm text-primary">01.</span>
            <h2 className="text-2xl font-bold sm:text-3xl">About Me</h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Content card with glassmorphism */}
          <motion.div
            className="glass rounded-2xl p-8 md:p-12"
            whileHover={{ 
              y: -5,
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                I am a passionate{" "}
                <span className="text-foreground font-medium">Computer Science graduate</span>{" "}
                with strong{" "}
                <span className="text-primary">Java</span>,{" "}
                <span className="text-primary">Python</span>, and{" "}
                <span className="text-primary">web-development</span> skills.
              </p>
              <p>
                I specialize in{" "}
                <span className="text-foreground font-medium">AI/ML data annotation</span>{" "}
                and building{" "}
                <span className="text-foreground font-medium">full-stack applications</span>,{" "}
                with hands-on experience in{" "}
                <span className="text-primary">API integration</span> and{" "}
                <span className="text-primary">model evaluation</span>.
              </p>
              <p>
                My focus is on creating innovative solutions that bridge the gap between 
                cutting-edge AI technology and practical, user-friendly applications.
              </p>
            </div>

            {/* Quick stats */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-10 md:grid-cols-4">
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
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
