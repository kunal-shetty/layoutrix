"use client"

import { motion } from "framer-motion"
import { Upload, Code, Zap, Layers, Smartphone, Monitor, Palette, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 via-blue-900 to-emerald-900 dark:from-slate-900 dark:via-red-900 dark:to-blue-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=100&width=100')] opacity-5"></div>
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/40 dark:bg-red-400/40 rounded-full shadow-lg shadow-cyan-300/20 dark:shadow-red-400/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          className="p-6 border-b border-cyan-300/20 dark:border-red-400/20 backdrop-blur-sm"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto flex items-center justify-end">
            <ThemeToggle />
          </div>
        </motion.header>

        {/* Hero Section */}
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
              Transform Your Designs Into
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-400 dark:from-red-400 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent filter drop-shadow-lg">
                Living Websites
              </span>
            </h1>
            <p className="text-lg md:text-xl text-cyan-100/90 dark:text-red-100/90 max-w-4xl mx-auto mb-8 leading-relaxed px-4">
              Upload your Figma files, wireframes, or design mockups and watch them transform into fully functional,
              responsive websites with clean, production-ready code. Our advanced processing engine analyzes your
              designs and generates modern React components with Tailwind CSS styling.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 px-4">
              <Link href="/upload">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:hover:from-red-600 dark:hover:to-blue-600 text-white px-8 md:px-10 py-3 md:py-4 text-base md:text-lg shadow-lg shadow-cyan-500/25 dark:shadow-red-500/25 border border-cyan-400/50 dark:border-red-400/50">
                    <Upload className="w-5 md:w-6 h-5 md:h-6 mr-2 md:mr-3" />
                    Start Building
                  </Button>
                </motion.div>
              </Link>
              <Link href="/customize">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto border-2 border-cyan-400/60 dark:border-red-400/60 text-cyan-400 dark:text-red-400 hover:bg-cyan-400/10 dark:hover:bg-red-400/10 hover:text-cyan-300 dark:hover:text-red-300 px-8 md:px-10 py-3 md:py-4 text-base md:text-lg bg-transparent backdrop-blur-sm shadow-lg shadow-cyan-400/10 dark:shadow-red-400/10"
                  >
                    <Palette className="w-5 md:w-6 h-5 md:h-6 mr-2 md:mr-3" />
                    Explore Features
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 px-4">
            {[
              {
                icon: Zap,
                title: "Lightning Fast Generation",
                description:
                  "Advanced algorithms analyze your designs and generate clean, semantic HTML, CSS, and React components in under a minute. No more manual coding of layouts and styling.",
                color: "from-yellow-400 to-orange-400 dark:from-yellow-500 dark:to-red-500",
                glowColor: "shadow-yellow-400/25 dark:shadow-red-500/25",
              },
              {
                icon: Layers,
                title: "Smart Component Library",
                description:
                  "Automatically identifies reusable components and creates a structured component library with proper props, state management, and TypeScript definitions.",
                color: "from-blue-400 to-purple-400 dark:from-blue-500 dark:to-purple-500",
                glowColor: "shadow-blue-400/25 dark:shadow-blue-500/25",
              },
              {
                icon: Smartphone,
                title: "Responsive by Default",
                description:
                  "Every generated website is fully responsive with mobile-first design principles. Includes breakpoint optimization and touch-friendly interactions.",
                color: "from-teal-400 to-cyan-400 dark:from-teal-500 dark:to-cyan-500",
                glowColor: "shadow-teal-400/25 dark:shadow-cyan-500/25",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <Card className="bg-white/5 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm hover:bg-white/10 dark:hover:bg-black/30 transition-all duration-300 h-full shadow-xl hover:shadow-2xl">
                  <CardContent className="p-8 text-center">
                    <div
                      className={`w-20 h-20 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center mx-auto mb-6 shadow-lg ${feature.glowColor}`}
                    >
                      <feature.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-4">{feature.title}</h3>
                    <p className="text-cyan-100/80 dark:text-red-100/80 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Technology Stack */}
          <motion.div
            className="mb-16"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Card className="bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-teal-500/10 dark:from-red-500/10 dark:via-blue-500/10 dark:to-purple-500/10 border-cyan-400/40 dark:border-red-400/40 backdrop-blur-sm shadow-2xl">
              <CardHeader>
                <CardTitle className="text-3xl text-white mb-4 text-center">
                  <Globe className="w-8 h-8 inline mr-3 text-cyan-400 dark:text-red-400" />
                  Modern Technology Stack
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-cyan-100/90 dark:text-red-100/90 text-lg mb-8 max-w-3xl mx-auto leading-relaxed">
                  We generate code using the latest web technologies and best practices. Your websites will be built
                  with React 18, Next.js 14, TypeScript, Tailwind CSS, and Framer Motion for animations. All code
                  follows industry standards and is optimized for performance and SEO.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
                  {[
                    { name: "React 18", desc: "Modern UI Library" },
                    { name: "Next.js 14", desc: "Full-Stack Framework" },
                    { name: "TypeScript", desc: "Type Safety" },
                    { name: "Tailwind CSS", desc: "Utility-First Styling" },
                  ].map((tech, index) => (
                    <motion.div
                      key={tech.name}
                      className="bg-white/5 dark:bg-black/20 rounded-lg p-4 border border-cyan-300/20 dark:border-red-400/20 shadow-lg"
                      whileHover={{ scale: 1.05 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + index * 0.1 }}
                    >
                      <h4 className="text-white font-semibold mb-1">{tech.name}</h4>
                      <p className="text-cyan-300/70 dark:text-red-300/70 text-sm">{tech.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* How It Works */}
          <motion.div
            className="mb-16"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <h2 className="text-4xl font-bold text-white text-center mb-12">How It Works</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  step: "01",
                  title: "Upload Your Design",
                  description:
                    "Upload Figma files, images, wireframes, or sketches. We support multiple formats including PNG, JPG, SVG, and Figma links.",
                  icon: Upload,
                },
                {
                  step: "02",
                  title: "Processing & Analysis",
                  description:
                    "Our engine analyzes your design, identifies components, extracts colors, typography, and layout patterns to understand your vision.",
                  icon: Monitor,
                },
                {
                  step: "03",
                  title: "Generate & Export",
                  description:
                    "Receive clean, production-ready code with proper component structure, responsive design, and modern best practices.",
                  icon: Code,
                },
              ].map((step, index) => (
                <motion.div
                  key={step.step}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + index * 0.2 }}
                >
                  <div className="relative mb-6">
                    <div className="w-24 h-24 bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-cyan-500/30 dark:shadow-red-500/30">
                      <step.icon className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 dark:from-yellow-500 dark:to-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">{step.title}</h3>
                  <p className="text-cyan-100/80 dark:text-red-100/80 leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            className="text-center"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <Card className="bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-teal-500/15 dark:from-red-500/15 dark:via-blue-500/15 dark:to-purple-500/15 border-cyan-400/50 dark:border-red-400/50 backdrop-blur-sm max-w-4xl mx-auto shadow-2xl">
              <CardHeader>
                <CardTitle className="text-4xl text-white mb-6">Ready to Transform Your Designs?</CardTitle>
                <p className="text-cyan-100/90 dark:text-red-100/90 text-xl leading-relaxed">
                  Join thousands of designers and developers who have streamlined their workflow. Turn hours of coding
                  into minutes of generation.
                </p>
              </CardHeader>
              <CardContent>
                <Link href="/upload">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:hover:from-red-600 dark:hover:to-blue-600 text-white px-16 py-6 text-xl shadow-lg shadow-cyan-500/30 dark:shadow-red-500/30 border border-cyan-400/50 dark:border-red-400/50">
                      <Code className="w-7 h-7 mr-3" />
                      Generate Your First Website
                    </Button>
                  </motion.div>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
