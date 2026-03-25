"use client"

import { motion, AnimatePresence, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { ExternalLink, Github, X, Calendar, Server, CreditCard } from "lucide-react"

const projects = [
  {
    id: "football-calendar",
    title: "Football Calendar Web App",
    shortDesc: "Real-time football fixtures with lightning-fast response times",
    fullDesc: "A comprehensive football calendar application delivering real-time fixture data with optimized database queries achieving sub-100ms response times.",
    tech: ["Node.js", "EJS", "MySQL"],
    icon: Calendar,
    highlights: [
      "Achieved <100ms average response times",
      "Handles 20,000+ fixtures in the database",
      "Dynamic filtering by league, team, and date",
      "Responsive design for all devices",
      "Efficient SQL query optimization",
    ],
    github: "#",
    live: "#",
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: "crypto-market",
    title: "Crypto Market Demo (BTC-USD)",
    shortDesc: "Real-time cryptocurrency tracking with custom alerts",
    fullDesc: "A cryptocurrency monitoring platform featuring real-time BTC-USD price tracking, interactive charts, and customizable price alert notifications.",
    tech: ["React", "Node.js", "MongoDB"],
    icon: Server,
    highlights: [
      "Real-time API integration for live prices",
      "Custom price alert notifications",
      "Interactive price history charts",
      "User portfolio tracking system",
      "WebSocket connections for instant updates",
    ],
    github: "#",
    live: "#",
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: "money-lending",
    title: "No-Interest Money Lending Website",
    shortDesc: "Peer-to-peer ethical lending platform with Stripe integration",
    fullDesc: "An ethical peer-to-peer lending platform facilitating interest-free loans with secure payment processing and automated repayment scheduling.",
    tech: ["Stripe API", "MySQL", "Node.js"],
    icon: CreditCard,
    highlights: [
      "Secure Stripe payment integration",
      "Automated repayment scheduling",
      "User verification and trust system",
      "Transaction history and receipts",
      "Admin dashboard for monitoring",
    ],
    github: "#",
    live: "#",
    color: "from-violet-500 to-purple-500",
  },
]

function ProjectCard({ 
  project, 
  onClick,
  index,
}: { 
  project: typeof projects[0]
  onClick: () => void
  index: number
}) {
  const Icon = project.icon

  return (
    <motion.div
      layoutId={`project-card-${project.id}`}
      onClick={onClick}
      className="glass relative h-80 cursor-pointer overflow-hidden rounded-2xl"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      {/* Gradient accent bar */}
      <div className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${project.color}`} />

      <div className="flex h-full flex-col p-6">
        {/* Icon and links row */}
        <div className="mb-4 flex items-start justify-between">
          <div className={`rounded-xl bg-gradient-to-br ${project.color} p-3`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex gap-2">
            <a 
              href={project.github} 
              onClick={(e) => e.stopPropagation()}
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-primary/20 hover:text-primary"
              aria-label="View GitHub repository"
            >
              <Github className="h-4 w-4" />
            </a>
            {project.live && (
              <a 
                href={project.live} 
                onClick={(e) => e.stopPropagation()}
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-primary/20 hover:text-primary"
                aria-label="View live project"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="mb-2 text-xl font-bold">{project.title}</h3>
        
        {/* Short description */}
        <p className="mb-4 flex-1 text-sm text-muted-foreground">{project.shortDesc}</p>
        
        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span 
              key={tech} 
              className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Click hint */}
        <p className="mt-4 text-xs text-primary">Click to view details</p>
      </div>
    </motion.div>
  )
}

function ProjectModal({ 
  project, 
  onClose,
}: { 
  project: typeof projects[0]
  onClose: () => void
}) {
  const Icon = project.icon

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [])

  return (
    <>
      {/* Backdrop with blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md"
      />

      {/* Centered modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
        <motion.div
          layoutId={`project-card-${project.id}`}
          className="glass relative w-full max-w-4xl overflow-hidden rounded-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Gradient accent bar */}
          <div className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${project.color}`} />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 rounded-full bg-secondary p-2 text-muted-foreground transition-colors hover:bg-destructive/20 hover:text-destructive"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="max-h-[85vh] overflow-y-auto p-6 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="grid gap-8 md:grid-cols-2"
            >
              {/* Left column - Main info and tech stack */}
              <div>
                {/* Icon */}
                <div className={`mb-6 inline-block rounded-xl bg-gradient-to-br ${project.color} p-4`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>

                {/* Title and description */}
                <h3 className="mb-4 text-3xl font-bold">{project.title}</h3>
                <p className="mb-6 text-muted-foreground">{project.fullDesc}</p>

                {/* Tech stack */}
                <div className="mb-6">
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech} 
                        className={`rounded-full bg-gradient-to-r ${project.color} px-4 py-2 text-sm font-medium text-white`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-4">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <Github className="h-4 w-4" />
                    View Code
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      className={`flex items-center gap-2 rounded-full bg-gradient-to-r ${project.color} px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90`}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Right column - Highlights with dedicated dark background */}
              <div className="rounded-xl bg-background/90 p-6 ring-1 ring-border/50">
                <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Key Features</h4>
                <ul className="space-y-4">
                  {project.highlights.map((highlight, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <span className={`mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r ${project.color}`} />
                      <span className="text-sm text-gray-100">{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>
  )
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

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
          <div className="mb-16 flex items-center gap-4">
            <span className="font-mono text-sm text-primary">04.</span>
            <h2 className="text-2xl font-bold sm:text-3xl">Featured Projects</h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Projects grid - all same size, always 3 columns on desktop */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Modal overlay */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
