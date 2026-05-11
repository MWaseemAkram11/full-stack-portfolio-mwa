"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Download,
  Eye,
  Code2,
  Database,
  Server,
  Globe,
  Star,
  Quote,
  CheckCircle,
  Play,
  Calendar,
  Users,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import SocialIcon from "@/components/social-icon"
import { motion } from "framer-motion"
import Image from "next/image"
import Navbar from "@/components/navbar"
import ProjectGalleryModal from "@/components/project-gallery-modal"
import FloatingElements from "@/components/floating-elements"
import ScheduleModal from "@/components/schedule-modal"
import { TechIcons } from "@/components/tech-icons"
import WaveBackground from "@/components/wave-background"

export default function HomePage() {
  // State for modals
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false)
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false)
  const [modalImages, setModalImages] = useState<string[]>([])
  const [modalProjectName, setModalProjectName] = useState("")

  const openProjectModal = (images: string[], projectName: string) => {
    setModalImages(images)
    setModalProjectName(projectName)
    setIsProjectModalOpen(true)
  }

  const closeProjectModal = () => {
    setIsProjectModalOpen(false)
    setModalImages([])
    setModalProjectName("")
  }

  const services = [
    {
      icon: <Code2 className="h-8 w-8" />,
      title: "Frontend Development",
      description:
        "Creating responsive and interactive user interfaces with React, Next.js, and modern CSS frameworks.",
      features: ["React & Next.js", "TypeScript", "Tailwind CSS", "Responsive Design"],
    },
    {
      icon: <Server className="h-8 w-8" />,
      title: "Backend Development",
      description: "Building scalable server-side applications with Node.js, Express, and various databases.",
      features: ["Node.js & Express", "RESTful APIs", "Microservices", "Authentication"],
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "Database Design",
      description: "Designing efficient database schemas with PostgreSQL, MongoDB, MySQL, and Redis.",
      features: ["PostgreSQL", "MongoDB", "Redis Caching", "Data Modeling"],
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Web3 Integration",
      description: "Implementing blockchain functionality and cryptocurrency features using Web3.js and Solidity.",
      features: ["Smart Contracts", "Web3.js", "Solidity", "DeFi Protocols"],
    },
  ]

  const technologies = [
    { name: "React", category: "Frontend", level: 95, icon: "React" },
    { name: "Next.js", category: "Framework", level: 90, icon: "NextJS" },
    { name: "Node.js", category: "Backend", level: 88, icon: "NodeJS" },
    { name: "TypeScript", category: "Language", level: 85, icon: "TypeScript" },
    { name: "MongoDB", category: "Database", level: 82, icon: "MongoDB" },
    { name: "PostgreSQL", category: "Database", level: 80, icon: "PostgreSQL" },
    { name: "Redis", category: "Cache", level: 78, icon: "Redis" },
    { name: "Tailwind CSS", category: "Styling", level: 92, icon: "Tailwind" },
    { name: "Bootstrap", category: "Styling", level: 85, icon: "Bootstrap" },
    { name: "Shadcn/UI", category: "Components", level: 88, icon: "Shadcn" },
    { name: "Solidity", category: "Blockchain", level: 75, icon: "Solidity" },
    { name: "Tenderly", category: "DevTools", level: 70, icon: "Tenderly" },
    { name: "Payment APIs", category: "Integration", level: 85, icon: "PaymentIntegrations" },
    { name: "Auth0", category: "Authentication", level: 80, icon: "Auth0" },
    { name: "AI Integration", category: "AI/ML", level: 75, icon: "AIIntegrations" },
    { name: "AWS", category: "Cloud", level: 70, icon: "AWS" },
  ]

  const projects = [
    {
      title: "MutoPad",
      description:
        "A decentralized multi-chain fundraising platform enabling crypto entrepreneurs and investors to raise capital and promise safety to early-stage stakeholders.",
      image: "/images/mutopad-hero.png",
      galleryImages: ["/images/mutopad-hero.png", "/images/mutopad-dashboard.png", "/images/mutopad-sections.png"],
      technologies: ["Web3.0", "Solidity", "React", "Node.js"],
      liveUrl: "https://mutopad.metamuto.com/",
      codeUrl: "#",
      category: "Web3 Platform",
      status: "Live",
    },
    {
      title: "CryptoIndex",
      description:
        "A sophisticated Web3-based platform designed for multichain trading and token management across various blockchain networks.",
      image: "/images/cryptoindex-hero.png",
      galleryImages: [
        "/images/cryptoindex-hero.png",
        "/images/cryptoindex-platform.png",
        "/images/cryptoindex-features.png",
      ],
      technologies: ["Web3.0", "Ether.js", "React", "Material-UI"],
      liveUrl: "https://cryptoindex.com/",
      codeUrl: "#",
      category: "Trading Platform",
      status: "Live",
    },
    {
      title: "SimpleFormations",
      description:
        "A Web-based Platform-as-a-Service designed to streamline corporate and legal compliance management for companies.",
      image: "/images/simpleformations-hero.png",
      galleryImages: [
        "/images/simpleformations-hero.png",
        "/images/simpleformations-about.png",
        "/images/simpleformations-platform.png",
      ],
      technologies: ["React", "Redux", "Node.js", "Tailwind CSS"],
      liveUrl: "https://www.simpleformations.ke/",
      codeUrl: "#",
      category: "SaaS Platform",
      status: "Live",
    },
  ]

  const experiences = [
    {
      title: "Sr. Software Engineer",
      company: "DotLabS Pvt Limited",
      period: "October 2024 - Present",
      description:
        "Leading client meetings and Scrum sessions, developing scalable backend services, and mentoring junior developers.",
      technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "AWS"],
      color: "from-blue-500 to-purple-500",
    },
    {
      title: "Software Engineer",
      company: "BitBytes Pvt Limited",
      period: "July 2023 - Sep 2024",
      description: "Designed databases, integrated third-party APIs, and implemented Redux for state management.",
      technologies: ["React", "Redux", "Node.js", "MongoDB", "Stripe"],
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Software Engineer",
      company: "ArhamSoft Pvt Limited",
      period: "Nov 2021 - July 2023",
      description: "Developed scalable database schemas, implemented Web3.js for blockchain functionality.",
      technologies: ["Web3.js", "Solidity", "MySQL", "Redis", "Blockchain"],
      color: "from-green-500 to-blue-500",
    },
  ]

  const certifications = [
    {
      title: "MERN Stack Development",
      issuer: "MongoDB University",
      year: "2023",
      icon: <Code2 className="h-6 w-6" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Project Management Professional",
      issuer: "PMI",
      year: "2023",
      icon: <Users className="h-6 w-6" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Web Automation Certification",
      issuer: "PSEB",
      year: "2022",
      icon: <Zap className="h-6 w-6" />,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "JavaScript Essentials",
      issuer: "Cisco",
      year: "2022",
      icon: <Globe className="h-6 w-6" />,
      color: "from-yellow-500 to-orange-500",
    },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      company: "TechStart Inc.",
      content:
        "Muhammad delivered exceptional work on our Web3 platform. His expertise in blockchain technology and attention to detail made our project a huge success.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "David Chen",
      role: "CTO, InnovateLab",
      company: "InnovateLab",
      content:
        "Working with Muhammad was a game-changer for our startup. His full-stack skills and problem-solving abilities helped us launch ahead of schedule.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Emily Rodriguez",
      role: "Product Manager",
      company: "FinTech Solutions",
      content:
        "Muhammad's expertise in payment integrations and authentication services was exactly what we needed. Highly professional and reliable.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60",
    },
  ]

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        {/* Floating Elements */}
        <FloatingElements />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-6"
              >
                <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-4 py-2 text-sm font-medium">
                  Available for Freelance Projects
                </Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
              >
                Full-Stack{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">
                  Web3 Infrastructure
                </span>
                <br />
                for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                  Modern Apps
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-400 mb-12 leading-relaxed"
              >
                Building scalable web applications, Web3 platforms, and enterprise solutions with 3+ years of experience
                in the MERN stack and blockchain technology.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-6 mb-16"
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                >
                  <Play className="mr-2 h-5 w-5" />
                  View My Work
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-600 text-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-semibold bg-transparent backdrop-blur-sm"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download CV
                </Button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-8"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">3+</div>
                  <div className="text-gray-400 text-sm">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">50+</div>
                  <div className="text-gray-400 text-sm">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400 mb-2">15+</div>
                  <div className="text-gray-400 text-sm">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">24/7</div>
                  <div className="text-gray-400 text-sm">Support</div>
                </div>
              </motion.div>
            </div>

            {/* Right Content - Profile Picture */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Gradient Background Circle */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 rounded-full blur-2xl opacity-30 scale-110 animate-pulse"></div>

                {/* Profile Image Container */}
                <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-gradient-to-r from-purple-500 to-blue-500 shadow-2xl">
                    <Image src="/images/profile-photo.jpg" alt="Muhammad Waseem Akram" fill className="object-cover" />
                  </div>

                  {/* Floating Tech Icons */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="absolute inset-0"
                  >
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                      <TechIcons.React />
                    </div>
                    <div className="absolute top-1/4 -right-4 w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                      <TechIcons.NodeJS />
                    </div>
                    <div className="absolute bottom-1/4 -left-4 w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center">
                      <TechIcons.MongoDB />
                    </div>
                    <div className="absolute -bottom-4 right-1/3 w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                      <TechIcons.NextJS />
                    </div>
                  </motion.div>
                </div>

                {/* Description */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                  className="mt-8 text-center"
                >
                  <h3 className="text-2xl font-bold text-white mb-2">Muhammad Waseem Akram</h3>
                  <p className="text-gray-400 mb-4">Full-Stack MERN Developer</p>
                  <p className="text-gray-500 text-sm max-w-md mx-auto">
                    Passionate about creating exceptional digital experiences with cutting-edge technologies and
                    innovative solutions.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 px-4 py-2 text-sm font-medium mb-6">
              MERN Stack Development
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Web3 Development{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Stack</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Leveraging cutting-edge technologies to build scalable, secure, and performant applications
            </p>
          </motion.div>

          {/* Tech Stack Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300 group-hover:transform group-hover:scale-105 h-full">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-all duration-300">
                      <div className="text-purple-400 group-hover:text-purple-300 transition-colors">
                        {TechIcons[tech.icon as keyof typeof TechIcons]?.() || <Code2 className="w-8 h-8" />}
                      </div>
                    </div>
                    <h3 className="text-white font-semibold mb-2">{tech.name}</h3>
                    <p className="text-gray-400 text-sm mb-3">{tech.category}</p>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.level}%` }}
                        transition={{ duration: 1, delay: index * 0.05 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
                      ></motion.div>
                    </div>
                    <span className="text-xs text-gray-400 mt-1">{tech.level}%</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30 px-4 py-2 text-sm font-medium mb-6">
              DEVELOPMENT SERVICES
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              What I{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Build</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              End-to-end development services from concept to deployment
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-300 group-hover:transform group-hover:scale-[1.02] h-full">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-all duration-300">
                      <div className="text-purple-400 group-hover:text-purple-300 transition-colors">
                        {service.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                      <p className="text-gray-400 leading-relaxed mb-6">{service.description}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30 px-4 py-2 text-sm font-medium mb-6">
              PROFESSIONAL EXPERIENCE
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Career{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">Journey</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              My professional growth and key achievements in software development
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 to-blue-600"></div>

            <div className="space-y-12">
              {experiences.map((experience, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative flex items-start"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full border-4 border-[#0a0a0a]"></div>

                  <div className="ml-20 w-full">
                    <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300">
                      <CardHeader>
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                          <div>
                            <CardTitle className="text-white text-xl mb-1">{experience.title}</CardTitle>
                            <CardDescription className="text-blue-400 font-medium text-lg">
                              {experience.company}
                            </CardDescription>
                          </div>
                          <Badge className="bg-gray-700 text-gray-300 mt-2 md:mt-0">{experience.period}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-300 mb-4">{experience.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {experience.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              variant="outline"
                              className={`border-purple-500/30 text-purple-400 bg-gradient-to-r ${experience.color} bg-opacity-10`}
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <Badge className="bg-green-500/20 text-green-300 border-green-500/30 px-4 py-2 text-sm font-medium mb-6">
              CERTIFICATIONS & ACHIEVEMENTS
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Certifications &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">
                Achievements
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Professional certifications and continuous learning milestones
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 group-hover:transform group-hover:scale-105 h-full text-center">
                  <CardHeader>
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${cert.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <div className="text-white">{cert.icon}</div>
                    </div>
                    <CardTitle className="text-white text-lg">{cert.title}</CardTitle>
                    <CardDescription className="text-gray-400">{cert.issuer}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/30">{cert.year}</Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-4 py-2 text-sm font-medium mb-6">
              FEATURED PROJECTS
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Recent{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Work</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Showcasing some of my best projects and client work
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 group-hover:transform group-hover:scale-[1.02]">
                  <div
                    className="relative h-64 overflow-hidden cursor-pointer"
                    onClick={() => openProjectModal(project.galleryImages, project.title)}
                  >
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                        {project.category}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge
                        className={`${project.status === "Live" ? "bg-green-500/20 text-green-300 border-green-500/30" : "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"}`}
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/10 backdrop-blur-sm rounded-full p-4">
                        <Eye className="h-8 w-8 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                    <p className="text-gray-400 leading-relaxed mb-6">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="border-blue-500/30 text-blue-400 bg-blue-500/10">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white flex-1"
                        asChild
                      >
                        <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <Eye className="mr-2 h-4 w-4" />
                          Live Demo
                        </Link>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-gray-600 text-gray-300 hover:bg-white/10 bg-transparent"
                        onClick={() => openProjectModal(project.galleryImages, project.title)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30 px-4 py-2 text-sm font-medium mb-6">
              CLIENT TESTIMONIALS
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Trusted by{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                Web3 Teams
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">What clients say about working with me</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-300 group-hover:transform group-hover:scale-[1.02] h-full">
                  <div className="flex items-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <Quote className="h-8 w-8 text-purple-400 mb-6" />
                  <p className="text-gray-300 leading-relaxed mb-8 text-lg">{testimonial.content}</p>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-bold text-lg">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">{testimonial.name}</p>
                      <p className="text-gray-400 text-sm">{testimonial.role}</p>
                      <p className="text-purple-400 text-sm">{testimonial.company}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-cyan-500/5"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-4 py-2 text-sm font-medium mb-6">
              GET IN TOUCH
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Build Fast,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                Scale Instantly
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
              Ready to bring your ideas to life? Let's discuss your project and create something amazing together.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold"
              >
                <Mail className="mr-2 h-5 w-5" />
                Start a Project
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gray-600 text-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-semibold bg-transparent backdrop-blur-sm"
                onClick={() => setIsScheduleModalOpen(true)}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Schedule a Call
              </Button>
            </div>
          </motion.div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">Email</h3>
              <p className="text-gray-400">mwaseemakram335@gmail.com</p>
               <p className="text-gray-400">waseemakram1239@yahoo.com</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">Phone</h3>
              <p className="text-gray-400">+92 3026589335</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-cyan-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">Location</h3>
              <p className="text-gray-400">Lahore, Pakistan</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-gray-800/50 py-16 overflow-hidden">
        <WaveBackground />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">W</span>
                </div>
                <h3 className="text-2xl font-bold text-white">Muhammad Waseem Akram</h3>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
                Full-stack MERN Developer passionate about creating exceptional digital experiences that drive business
                growth and user satisfaction.
              </p>
              <div className="flex space-x-4">
                <SocialIcon href="https://www.linkedin.com/in/muhammad-waseem-akram-profile/" icon={Linkedin} label="LinkedIn" />
                <SocialIcon href="https://github.com/MWaseemAkram11" icon={Github} label="GitHub" />
                <SocialIcon href="mailto:mwaseemakram335@gmail.com" icon={Mail} label="Email" />
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <Link href="#about" className="hover:text-purple-400 transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#services" className="hover:text-purple-400 transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="#projects" className="hover:text-purple-400 transition-colors">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="hover:text-purple-400 transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Services</h4>
              <ul className="space-y-3 text-gray-400">
                <li>Web Development</li>
                <li>Web3 Integration</li>
                <li>API Development</li>
                <li>Consulting</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800/50 pt-8 text-center">
            <p className="text-gray-400">© {new Date().getFullYear()} Muhammad Waseem Akram. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProjectGalleryModal
        isOpen={isProjectModalOpen}
        onClose={closeProjectModal}
        images={modalImages}
        projectName={modalProjectName}
      />

      <ScheduleModal isOpen={isScheduleModalOpen} onClose={() => setIsScheduleModalOpen(false)} />
    </main>
  )
}
