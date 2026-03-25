"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"

export function AnimatedBackground() {
  const { scrollYProgress } = useScroll()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Smooth spring physics for cursor tracking
  const springConfig = { damping: 25, stiffness: 150 }
  const mouseX = useSpring(0, springConfig)
  const mouseY = useSpring(0, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      // Normalize mouse position to -1 to 1
      const x = (clientX / innerWidth - 0.5) * 2
      const y = (clientY / innerHeight - 0.5) * 2
      mouseX.set(x * 50)
      mouseY.set(y * 50)
      setMousePosition({ x: clientX, y: clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  const gradientX = useTransform(scrollYProgress, [0, 1], [0, 100])
  const gradientY = useTransform(scrollYProgress, [0, 1], [0, 50])
  
  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base dark background */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Aurora/Mesh gradient effect - responds to cursor */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse 80% 60% at calc(50% + ${mousePosition.x * 0.02}px) calc(30% + ${mousePosition.y * 0.02}px),
              rgba(6, 182, 212, 0.15) 0%,
              transparent 50%
            ),
            radial-gradient(
              ellipse 60% 80% at calc(70% + ${mousePosition.x * 0.01}px) calc(60% + ${mousePosition.y * 0.01}px),
              rgba(20, 184, 166, 0.1) 0%,
              transparent 50%
            ),
            radial-gradient(
              ellipse 50% 50% at calc(30% - ${mousePosition.x * 0.015}px) calc(70% - ${mousePosition.y * 0.015}px),
              rgba(34, 211, 238, 0.08) 0%,
              transparent 50%
            )
          `,
        }}
      />
      
      {/* Primary animated orb - cursor reactive */}
      <motion.div
        className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full"
        style={{
          x: mouseX,
          y: mouseY,
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, rgba(6, 182, 212, 0.05) 40%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Secondary orb - inverse cursor movement */}
      <motion.div
        className="absolute top-1/4 right-0 h-[600px] w-[600px] rounded-full"
        style={{
          x: useTransform(mouseX, v => -v * 0.5),
          y: useTransform(mouseY, v => -v * 0.5),
          background: "radial-gradient(circle, rgba(20, 184, 166, 0.15) 0%, rgba(20, 184, 166, 0.03) 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
        animate={{
          scale: [1.1, 0.9, 1.1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
      
      {/* Third orb - subtle bottom accent */}
      <motion.div
        className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full"
        style={{
          x: useTransform(scrollYProgress, [0, 1], [0, 100]),
          y: useTransform(scrollYProgress, [0, 1], [0, -50]),
          background: "radial-gradient(circle, rgba(34, 211, 238, 0.12) 0%, transparent 60%)",
          filter: "blur(70px)",
        }}
        animate={{
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      />

      {/* Animated glow point that follows cursor with delay */}
      <motion.div
        className="pointer-events-none absolute h-64 w-64 rounded-full"
        style={{
          left: mousePosition.x - 128,
          top: mousePosition.y - 128,
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />
      
      {/* Noise texture overlay for depth */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Vignette effect */}
      <div 
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 0%, rgba(2, 6, 23, 0.4) 100%)",
        }}
      />
    </div>
  )
}
