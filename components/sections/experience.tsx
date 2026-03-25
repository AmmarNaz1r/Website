"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const experiences = [
  {
    company: "Outlier",
    title: "AI Data Trainer",
    period: "Nov 2023 - Present",
    highlights: [
      "Prompt evaluation for generative AI systems",
      "API testing and validation for model accuracy",
      "Model output correction and refinement",
      "Quality assurance for AI training data",
    ],
  },
  {
    company: "Remotask",
    title: "Machine Learning Data Annotator",
    period: "June 2022 - Oct 2023",
    highlights: [
      "Data annotation and evaluation for LLMs",
      "Computer vision system training support",
      "Large-scale data labeling projects",
      "Quality control and data validation",
    ],
  },
  {
    company: "CIS Security",
    title: "Security Officer",
    period: "Nov 2022 - Present",
    highlights: [
      "Monitored systems and security protocols",
      "Ensured adherence to strict safety standards",
      "Real-time incident response and reporting",
      "Cross-functional team coordination",
    ],
  },
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="relative px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Section label */}
          <div className="mb-16 flex items-center gap-4">
            <span className="font-mono text-sm text-primary">03.</span>
            <h2 className="text-2xl font-bold sm:text-3xl">Experience</h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line - centered on larger screens */}
            <div className="absolute left-6 top-0 h-full w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent md:left-1/2 md:-translate-x-px" />

            {/* Experience items */}
            <div className="space-y-16">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex flex-col md:flex-row ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 z-10 md:left-1/2 md:-translate-x-1/2">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                      className="flex h-4 w-4 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/40"
                    >
                      <div className="h-2 w-2 rounded-full bg-background" />
                    </motion.div>
                  </div>

                  {/* Content card */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}>
                    <motion.div
                      whileHover={{ y: -5, scale: 1.02 }}
                      className="glass group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
                    >
                      {/* Glow effect on hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      
                      {/* Period badge */}
                      <span className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-1.5 text-xs font-medium text-primary">
                        {exp.period}
                      </span>
                      
                      {/* Company name - LARGEST and most prominent */}
                      <h3 className="mb-1 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-3xl font-bold text-transparent">
                        {exp.company}
                      </h3>
                      
                      {/* Job title - smaller, underneath */}
                      <p className="mb-4 text-lg text-primary">{exp.title}</p>
                      
                      {/* Highlights */}
                      <ul className="space-y-2">
                        {exp.highlights.map((highlight, i) => (
                          <motion.li 
                            key={i} 
                            initial={{ opacity: 0, x: -10 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                            transition={{ delay: index * 0.2 + 0.4 + i * 0.1 }}
                            className="flex items-start gap-3 text-sm text-muted-foreground"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            {highlight}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
