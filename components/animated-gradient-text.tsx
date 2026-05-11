"use client"

import type React from "react"

interface AnimatedGradientTextProps {
  children: React.ReactNode
  className?: string
}

export default function AnimatedGradientText({ children, className = "" }: AnimatedGradientTextProps) {
  return <span className={`gradient-text ${className}`}>{children}</span>
}
