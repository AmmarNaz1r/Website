"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, Award, BookOpen } from "lucide-react"

const education = [
  {
    degree: "BSc Computer Science",
    institution: "University",
    period: "2020 - 2024",
    grade: "1st Class Honours",
    highlights: [
      "Specialized in Artificial Intelligence and Machine Learning",
      "Final Year Project: AI-powered data analysis platform",
      "Dean's List recognition for academic excellence",
      "Active participant in coding competitions and hackathons"
    ],
  },
]

const certifications = [
  "Machine Learning Fundamentals",
  "Full-Stack Web Development",
  "Python for Data Science",
  "RESTful API Design",
]

export function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="education" className="relative px-6 py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Section label */}
          <div className="mb-12 flex items-center gap-4">
            <span className="font-mono text-sm text-primary">05.</span>
            <h2 className="text-2xl font-bold sm:text-3xl">Education</h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Main Education Card */}
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass col-span-full rounded-2xl p-8 md:col-span-1"
              >
                <div className="mb-6 flex items-start gap-4">
                  <div className="rounded-xl bg-primary/20 p-4">
                    <GraduationCap className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{edu.degree}</h3>
                    <p className="text-muted-foreground">{edu.institution}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary">
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1 text-sm font-semibold text-primary">
                        <Award className="h-4 w-4" />
                        {edu.grade}
                      </span>
                    </div>
                  </div>
                </div>
                <ul className="space-y-3">
                  {edu.highlights.map((highlight, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {highlight}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* Certifications Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass rounded-2xl p-8"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-xl bg-primary/20 p-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Certifications & Courses</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert, index) => (
                  <motion.span
                    key={cert}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(94, 234, 212, 0.2)" }}
                    className="rounded-full bg-secondary px-4 py-2 text-sm font-medium transition-colors"
                  >
                    {cert}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
