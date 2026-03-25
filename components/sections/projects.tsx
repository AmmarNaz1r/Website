"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink, Github, Folder } from "lucide-react"

const projects = [
  {
    title: "AI Chat Application",
    description: "Full-stack chatbot powered by OpenAI API with real-time responses, conversation history, and user authentication.",
    tech: ["React", "Node.js", "OpenAI API", "MongoDB"],
    github: "#",
    live: "#",
    featured: true,
  },
  {
    title: "E-Commerce Platform",
    description: "Complete e-commerce solution with payment integration, inventory management, and admin dashboard.",
    tech: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
    github: "#",
    live: "#",
    featured: true,
  },
  {
    title: "ML Data Pipeline",
    description: "Automated data processing pipeline for machine learning model training with data validation and monitoring.",
    tech: ["Python", "TensorFlow", "Apache Airflow", "Docker"],
    github: "#",
    featured: true,
  },
  {
    title: "Task Management App",
    description: "Collaborative task management tool with real-time updates and team features.",
    tech: ["React", "Firebase", "Redux"],
    github: "#",
    live: "#",
  },
  {
    title: "Weather Dashboard",
    description: "Interactive weather application with location-based forecasts and data visualizations.",
    tech: ["JavaScript", "Chart.js", "Weather API"],
    github: "#",
    live: "#",
  },
  {
    title: "Portfolio Generator",
    description: "Dynamic portfolio website generator with customizable themes and content management.",
    tech: ["Next.js", "MDX", "Tailwind CSS"],
    github: "#",
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const featuredProjects = projects.filter(p => p.featured)
  const otherProjects = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Section label */}
          <div className="mb-12 flex items-center gap-4">
            <span className="font-mono text-sm text-primary">04.</span>
            <h2 className="text-2xl font-bold sm:text-3xl">Featured Projects</h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Featured Projects */}
          <div className="mb-20 space-y-24">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } gap-8 md:items-center`}
              >
                {/* Project Image Placeholder */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="glass aspect-video w-full overflow-hidden rounded-2xl md:w-3/5"
                >
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/20 to-cyan-500/10">
                    <Folder className="h-20 w-20 text-primary/50" />
                  </div>
                </motion.div>

                {/* Project Info */}
                <div className={`md:w-2/5 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <p className="mb-2 font-mono text-sm text-primary">Featured Project</p>
                  <h3 className="mb-4 text-2xl font-bold">{project.title}</h3>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="glass rounded-xl p-6"
                  >
                    <p className="text-muted-foreground">{project.description}</p>
                  </motion.div>
                  <div className={`mt-4 flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}>
                    {project.tech.map((tech) => (
                      <span key={tech} className="font-mono text-xs text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className={`mt-4 flex gap-4 ${index % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}>
                    {project.github && (
                      <a href={project.github} className="text-muted-foreground transition-colors hover:text-primary" aria-label="View GitHub repository">
                        <Github className="h-5 w-5" />
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} className="text-muted-foreground transition-colors hover:text-primary" aria-label="View live project">
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Other Projects */}
          <div className="text-center">
            <h3 className="mb-8 text-xl font-semibold">Other Noteworthy Projects</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="glass group flex flex-col rounded-2xl p-6 text-left"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <Folder className="h-10 w-10 text-primary" />
                    <div className="flex gap-3">
                      {project.github && (
                        <a href={project.github} className="text-muted-foreground transition-colors hover:text-primary" aria-label="View GitHub repository">
                          <Github className="h-5 w-5" />
                        </a>
                      )}
                      {project.live && (
                        <a href={project.live} className="text-muted-foreground transition-colors hover:text-primary" aria-label="View live project">
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  </div>
                  <h4 className="mb-2 text-lg font-semibold transition-colors group-hover:text-primary">
                    {project.title}
                  </h4>
                  <p className="mb-4 flex-1 text-sm text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="font-mono text-xs text-muted-foreground">
                        {tech}
                      </span>
                    ))}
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
