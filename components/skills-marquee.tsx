"use client"

import { useRef } from "react"
import { motion } from "framer-motion"

interface Skill {
  name: string
  icon: string
  color: string
}

export default function SkillsMarquee() {
  const skills: Skill[] = [
    { name: "React", icon: "⚛️", color: "#61DAFB" },
    { name: "Next.js", icon: "▲", color: "#ffffff" },
    { name: "Node.js", icon: "🟢", color: "#339933" },
    { name: "MongoDB", icon: "🍃", color: "#47A248" },
    { name: "Express", icon: "🚂", color: "#000000" },
    { name: "TypeScript", icon: "🔷", color: "#3178C6" },
    { name: "JavaScript", icon: "🟨", color: "#F7DF1E" },
    { name: "HTML5", icon: "🌐", color: "#E34F26" },
    { name: "CSS3", icon: "🎨", color: "#1572B6" },
    { name: "Tailwind CSS", icon: "🌊", color: "#06B6D4" },
    { name: "Redux", icon: "🔄", color: "#764ABC" },
    { name: "PostgreSQL", icon: "🐘", color: "#336791" },
    { name: "MySQL", icon: "🐬", color: "#4479A1" },
    { name: "Redis", icon: "🔴", color: "#DC382D" },
    { name: "GraphQL", icon: "⬢", color: "#E10098" },
    { name: "Docker", icon: "🐳", color: "#2496ED" },
    { name: "Git", icon: "🔀", color: "#F05032" },
    { name: "AWS", icon: "☁️", color: "#FF9900" },
    { name: "Firebase", icon: "🔥", color: "#FFCA28" },
    { name: "Vercel", icon: "▲", color: "#ffffff" },
    { name: "Web3", icon: "🌐", color: "#F16822" },
    { name: "Solidity", icon: "💎", color: "#363636" },
    { name: "Prisma", icon: "◭", color: "#2D3748" },
    { name: "Framer Motion", icon: "🎭", color: "#0055FF" },
  ]

  const containerRef = useRef<HTMLDivElement>(null)

  // Duplicate skills for seamless looping
  const allSkills = [...skills, ...skills]

  return (
    <div className="w-full overflow-hidden py-10 bg-gradient-to-r from-gray-900 to-black">
      <h2 className="text-4xl font-bold text-center mb-8 text-white">
        My <span className="text-amber-500">Skills</span>
      </h2>

      <div className="relative">
        <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-gray-900 to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-gray-900 to-transparent z-10"></div>

        <div ref={containerRef} className="flex py-4 overflow-hidden">
          <motion.div
            className="flex gap-4 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                duration: 60,
                ease: "linear",
                repeat: Number.POSITIVE_INFINITY,
              },
            }}
          >
            {allSkills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-700 hover:border-amber-500 transition-colors"
              >
                <span className="mr-2 text-xl">{skill.icon}</span>
                <span className="font-medium text-white">{skill.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="relative mt-6">
        <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-gray-900 to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-gray-900 to-transparent z-10"></div>

        <div className="flex py-4 overflow-hidden">
          <motion.div
            className="flex gap-4 whitespace-nowrap"
            animate={{ x: ["-50%", "0%"] }}
            transition={{
              x: {
                duration: 60,
                ease: "linear",
                repeat: Number.POSITIVE_INFINITY,
              },
            }}
          >
            {allSkills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-700 hover:border-amber-500 transition-colors"
              >
                <span className="mr-2 text-xl">{skill.icon}</span>
                <span className="font-medium text-white">{skill.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
