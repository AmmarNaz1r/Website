"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Code2, 
  Database, 
  Globe, 
  Brain, 
  Server, 
  GitBranch,
  Boxes,
  Cpu
} from "lucide-react"

const frameworksTools = [
  "Python", "Java", "SQL", "NoSQL", "React", "Node.js", 
  "JavaScript", "RESTful APIs", "Express", "EJS", 
  "Git", "MySQL", "HTML/CSS"
]

const domains = [
  { name: "Machine Learning", icon: Brain },
  { name: "Artificial Intelligence", icon: Cpu },
  { name: "Web Development", icon: Globe },
  { name: "Data Mining", icon: Database },
  { name: "API Integration", icon: Server },
]

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.5 }
    },
  }

  return (
    <section id="skills" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Section label */}
          <div className="mb-12 flex items-center gap-4">
            <span className="font-mono text-sm text-primary">02.</span>
            <h2 className="text-2xl font-bold sm:text-3xl">Skills & Technologies</h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Bento Grid Layout */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid gap-4 md:grid-cols-3 lg:grid-cols-4"
          >
            {/* Large card - Frameworks & Tools */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass col-span-full rounded-2xl p-6 md:col-span-2 lg:col-span-2 lg:row-span-2"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-primary/20 p-3">
                  <Code2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Frameworks & Tools</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {frameworksTools.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(94, 234, 212, 0.2)" }}
                    className="rounded-full bg-secondary px-4 py-2 text-sm font-medium text-foreground transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Domain cards */}
            {domains.map((domain, index) => (
              <motion.div
                key={domain.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass group flex flex-col items-center justify-center rounded-2xl p-6 text-center"
              >
                <motion.div 
                  className="mb-4 rounded-xl bg-primary/20 p-4 transition-colors group-hover:bg-primary/30"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <domain.icon className="h-8 w-8 text-primary" />
                </motion.div>
                <h4 className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  {domain.name}
                </h4>
              </motion.div>
            ))}

            {/* Additional decorative card */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass col-span-full flex items-center justify-between rounded-2xl p-6 md:col-span-1 lg:col-span-2"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-primary/20 p-3">
                  <GitBranch className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Version Control</h3>
                  <p className="text-sm text-muted-foreground">Git, GitHub, CI/CD</p>
                </div>
              </div>
              <div className="hidden items-center gap-2 md:flex">
                {["Git", "GitHub", "CI/CD"].map((item) => (
                  <span key={item} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
