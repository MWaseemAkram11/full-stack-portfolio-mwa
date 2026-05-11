"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Zap, Layout, Code, Bot, Wand2 } from "lucide-react"
import Link from "next/link"

export default function AIToolsSection() {
  const aiTools = [
    {
      name: "Vercel v0.dev",
      description: "AI-powered developer tool that helps me generate UI components and entire web applications.",
      icon: <Sparkles className="h-8 w-8 text-amber-500" />,
      link: "https://v0.dev",
    },
    {
      name: "Bolt.new",
      description: "Lightning-fast web app generator that helps me prototype ideas quickly.",
      icon: <Zap className="h-8 w-8 text-amber-500" />,
      link: "https://bolt.new",
    },
    {
      name: "Uizard",
      description: "AI design tool that helps me transform sketches and wireframes into high-fidelity designs.",
      icon: <Layout className="h-8 w-8 text-amber-500" />,
      link: "https://uizard.io",
    },
    {
      name: "GitHub Copilot",
      description: "AI pair programmer that helps me write better code faster with context-aware suggestions.",
      icon: <Code className="h-8 w-8 text-amber-500" />,
      link: "https://github.com/features/copilot",
    },
    {
      name: "ChatGPT",
      description: "AI assistant that helps me brainstorm ideas, debug code, and learn new concepts.",
      icon: <Bot className="h-8 w-8 text-amber-500" />,
      link: "https://chat.openai.com",
    },
    {
      name: "Midjourney",
      description: "AI image generator that helps me create unique visuals for my projects.",
      icon: <Wand2 className="h-8 w-8 text-amber-500" />,
      link: "https://midjourney.com",
    },
  ]

  return (
    <div className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black opacity-90 z-0"></div>
      <div className="absolute inset-0 bg-[url('/images/code-background.jpg')] bg-cover bg-center opacity-20 z-[-1]"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-white mb-4">AI Tools I Use</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            I leverage cutting-edge AI tools to enhance my workflow, boost productivity, and deliver innovative
            solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiTools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={tool.link} target="_blank" rel="noopener noreferrer">
                <Card className="bg-white/10 backdrop-blur-md border-gray-700 text-white h-full hover:border-amber-500 transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl font-bold">{tool.name}</CardTitle>
                      {tool.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-300 text-base">{tool.description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
