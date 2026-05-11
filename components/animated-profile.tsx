"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { motion } from "framer-motion"

export default function AnimatedProfile() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const setCanvasDimensions = () => {
      const container = canvas.parentElement
      if (!container) return

      const { width, height } = container.getBoundingClientRect()
      canvas.width = width
      canvas.height = height
    }

    setCanvasDimensions()
    window.addEventListener("resize", setCanvasDimensions)

    // Particle settings
    const particleCount = 100
    const particles: {
      x: number
      y: number
      radius: number
      color: string
      speed: number
      angle: number
      velocity: { x: number; y: number }
    }[] = []

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      const radius = Math.random() * 2 + 1
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const angle = Math.random() * Math.PI * 2
      const distance = Math.random() * 50 + 100 // Distance from center

      particles.push({
        x: centerX + Math.cos(angle) * distance,
        y: centerY + Math.sin(angle) * distance,
        radius,
        color: i % 3 === 0 ? "#f59e0b" : "#ffffff",
        speed: Math.random() * 0.5 + 0.2,
        angle,
        velocity: {
          x: Math.cos(angle) * 0.5,
          y: Math.sin(angle) * 0.5,
        },
      })
    }

    // Animation loop
    let animationFrameId: number
    let time = 0

    const animate = () => {
      time += 0.01
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw circular path
      ctx.beginPath()
      ctx.strokeStyle = "rgba(245, 158, 11, 0.3)"
      ctx.lineWidth = 1
      ctx.arc(canvas.width / 2, canvas.height / 2, 120, 0, Math.PI * 2)
      ctx.stroke()

      // Draw outer circular path
      ctx.beginPath()
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
      ctx.lineWidth = 1
      ctx.arc(canvas.width / 2, canvas.height / 2, 150, 0, Math.PI * 2)
      ctx.stroke()

      // Update and draw particles
      particles.forEach((particle) => {
        // Orbit around center
        const centerX = canvas.width / 2
        const centerY = canvas.height / 2
        const orbitRadius = 120 + Math.sin(time + particle.angle) * 30

        particle.angle += particle.speed * 0.01
        particle.x = centerX + Math.cos(particle.angle) * orbitRadius
        particle.y = centerY + Math.sin(particle.angle) * orbitRadius

        // Draw particle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.fill()

        // Draw connecting lines between nearby particles
        particles.forEach((otherParticle) => {
          const dx = particle.x - otherParticle.x
          const dy = particle.y - otherParticle.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 50) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 50)})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(otherParticle.x, otherParticle.y)
            ctx.stroke()
          }
        })
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasDimensions)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div className="relative w-full aspect-square max-w-sm mx-auto">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full aspect-square rounded-full overflow-hidden border-4 border-amber-500"
      >
        <Image src="/images/profile-photo.jpg" alt="Muhammad Waseem Akram" fill className="object-cover" />
      </motion.div>
    </div>
  )
}
