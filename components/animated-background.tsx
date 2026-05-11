"use client"

import type React from "react"

import { useRef } from "react"

interface AnimatedBackgroundProps {
  color1?: string
  color2?: string
}

export default function AnimatedBackground({ color1 = "#1a1a2e", color2 = "#16213e" }: AnimatedBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={containerRef} className="absolute inset-0 -z-10 overflow-hidden" style={{ pointerEvents: "none" }}>
      {/* Animated particles (stars) */}
      <div className="particles-container">
        {Array.from({ length: 150 }).map((_, index) => (
          <div
            key={index}
            className="particle"
            style={
              {
                "--x": `${Math.random() * 100}%`,
                "--y": `${Math.random() * 100}%`,
                "--size": `${Math.random() * 2 + 0.5}px`, // Smaller, more star-like
                "--duration": `${Math.random() * 15 + 5}s`, // Faster, more twinkling
                "--delay": `${Math.random() * 5}s`,
                "--opacity-start": `${Math.random() * 0.3 + 0.1}`, // Subtle initial opacity
                "--opacity-end": `${Math.random() * 0.8 + 0.2}`, // Brighter peak opacity
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  )
}
