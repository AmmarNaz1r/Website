"use client"

import { AnimatedBackground } from "@/components/animated-background"
import { SidebarNav } from "@/components/sidebar-nav"
import { HeroSection } from "@/components/sections/hero"
import { AboutSection } from "@/components/sections/about"
import { SkillsSection } from "@/components/sections/skills"
import { ExperienceSection } from "@/components/sections/experience"
import { ProjectsSection } from "@/components/sections/projects"
import { EducationSection } from "@/components/sections/education"
import { ContactSection } from "@/components/sections/contact"

export default function Portfolio() {
  return (
    <>
      <AnimatedBackground />
      <SidebarNav />
      
      <main className="relative ml-0 md:ml-24">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
    </>
  )
}
