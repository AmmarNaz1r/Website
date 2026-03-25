"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Briefcase, ExternalLink } from "lucide-react"

const experiences = [
  {
    title: "AI Data Trainer",
    company: "Outlier",
    period: "Nov 2023 - Present",
    description: "Prompt evaluation for generative AI, API testing, and model output correction. Working on improving AI model accuracy through systematic data annotation and quality assurance.",
    highlights: [
      "Prompt evaluation for generative AI systems",
      "API testing and validation",
      "Model output correction and refinement",
      "Quality assurance for AI training data"
    ],
  },
  {
    title: "AI Data Trainer",
    company: "Remotask",
    period: "June 2022 - Nov 2023",
    description: "Data annotation and training for machine learning models. Contributed to improving model performance through high-quality labeled datasets.",
    highlights: [
      "Large-scale data annotation projects",
      "Machine learning model training support",
      "Quality control and data validation",
      "Cross-functional team collaboration"
    ],
  },
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="relative px-6 py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Section label */}
          <div className="mb-12 flex items-center gap-4">
            <span className="font-mono text-sm text-primary">03.</span>
            <h2 className="text-2xl font-bold sm:text-3xl">Experience</h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 h-full w-px bg-gradient-to-b from-primary via-primary/50 to-transparent md:left-1/2 md:-translate-x-px" />

            {/* Experience items */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex flex-col md:flex-row ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 z-10 md:left-1/2 md:-translate-x-1/2">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                      className="flex h-4 w-4 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/30"
                    >
                      <div className="h-2 w-2 rounded-full bg-background" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                    <motion.div
                      whileHover={{ y: -5, scale: 1.02 }}
                      className="glass rounded-2xl p-6"
                    >
                      <div className="mb-4 flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">{exp.title}</h3>
                          <p className="text-primary">{exp.company}</p>
                        </div>
                        <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mb-4 text-sm text-muted-foreground">{exp.description}</p>
                      <ul className="space-y-2">
                        {exp.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            {highlight}
                          </li>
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
