"use client"

import { motion } from "framer-motion"
import { ArrowRight, Code, Palette, Zap, Sparkles, Layers, Download, Eye, Settings, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function HomePage() {
  const features = [
    {
      icon: Eye,
      title: "Visual Recognition",
      description:
        "Upload any design file - Figma exports, screenshots, wireframes, or mockups. Our system analyzes every element, from typography to spacing, colors to components.",
      gradient: "from-emerald-500 to-teal-500 dark:from-red-500 dark:to-orange-500",
    },
    {
      icon: Code,
      title: "Pixel-Perfect Code",
      description:
        "Get production-ready React components with Tailwind CSS. Every button, card, and section is recreated with semantic HTML and modern best practices.",
      gradient: "from-teal-500 to-cyan-500 dark:from-blue-500 dark:to-cyan-500",
    },
    {
      icon: Layers,
      title: "Component Architecture",
      description:
        "Receive properly structured code with separate components, reusable patterns, and clean file organization ready for your project.",
      gradient: "from-cyan-500 to-emerald-500 dark:from-purple-500 dark:to-pink-500",
    },
    {
      icon: Settings,
      title: "Full Customization",
      description:
        "Customize every single component individually - adjust colors, spacing, typography, animations, and effects for each element separately.",
      gradient: "from-emerald-400 to-green-500 dark:from-red-400 dark:to-rose-500",
    },
    {
      icon: Download,
      title: "Export & Deploy",
      description:
        "Download your complete project as a ZIP file with all components, styles, and configurations. Ready to deploy on Vercel, Netlify, or any hosting platform.",
      gradient: "from-green-500 to-teal-500 dark:from-orange-500 dark:to-yellow-500",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description:
        "Our three-stage processing pipeline analyzes, generates, and optimizes your code in under 90 seconds, no matter the complexity of your design.",
      gradient: "from-teal-400 to-emerald-500 dark:from-cyan-500 dark:to-blue-500",
    },
  ]

  const steps = [
    { number: "01", title: "Upload Design", description: "Drop your Figma export, screenshot, or any image file" },
    { number: "02", title: "Analysis", description: "System identifies all UI components and layout structure" },
    { number: "03", title: "Generation", description: "Pixel-perfect React code is generated with Tailwind CSS" },
    { number: "04", title: "Download", description: "Export your complete project and start building" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-emerald-950/30 to-black dark:from-black dark:via-slate-950 dark:to-black relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(60)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400/30 dark:bg-red-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -150, 0],
              opacity: [0, 0.8, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: Math.random() * 8 + 5,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 5,
            }}
          />
        ))}

        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 dark:bg-red-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 dark:bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, delay: 2 }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="p-4 md:p-6 border-b border-emerald-500/20 dark:border-red-500/20 backdrop-blur-md">
          <div className="container mx-auto flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-red-500 dark:to-blue-500 rounded-xl flex items-center justify-center glow-emerald dark:glow-cyber">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">Layoutrix</h1>
            </motion.div>

            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="#features"
                className="text-emerald-300/80 dark:text-red-300/80 hover:text-emerald-400 dark:hover:text-red-400 transition-colors"
              >
                Features
              </Link>
              <Link
                href="#how-it-works"
                className="text-emerald-300/80 dark:text-red-300/80 hover:text-emerald-400 dark:hover:text-red-400 transition-colors"
              >
                How it Works
              </Link>
              <Link
                href="/customize"
                className="text-emerald-300/80 dark:text-red-300/80 hover:text-emerald-400 dark:hover:text-red-400 transition-colors"
              >
                Customize
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Link href="/upload">
                <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-red-500 dark:to-blue-500 hover:from-emerald-600 hover:to-teal-600 dark:hover:from-red-600 dark:hover:to-blue-600 text-white glow-emerald dark:glow-cyber">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="container mx-auto px-4 md:px-6 py-20 md:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 1, delay: 0.2 }}>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-500/10 dark:bg-red-500/10 border border-emerald-500/30 dark:border-red-500/30 mb-8">
                <Sparkles className="w-4 h-4 text-emerald-400 dark:text-red-400 mr-2" />
                <span className="text-emerald-300 dark:text-red-300 text-sm">Powered by Google Gemini</span>
              </div>

              <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight">
                Design to Code
                <span className="block text-shine">In Seconds</span>
              </h2>

              <p className="text-xl md:text-2xl text-emerald-100/70 dark:text-gray-300/70 mb-12 max-w-3xl mx-auto leading-relaxed">
                Upload your Figma designs, wireframes, or screenshots and watch as our advanced processing engine
                transforms them into clean, responsive, production-ready React code with Tailwind CSS.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            >
              <Link href="/upload">
                <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-red-500 dark:to-blue-500 hover:from-emerald-600 hover:to-teal-600 dark:hover:from-red-600 dark:hover:to-blue-600 text-white px-10 py-6 text-lg glow-emerald-lg dark:glow-cyber-lg group">
                  Start Building Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button
                  variant="outline"
                  className="border-emerald-500/50 dark:border-red-500/50 text-emerald-400 dark:text-red-400 hover:bg-emerald-500/10 dark:hover:bg-red-500/10 px-10 py-6 text-lg bg-transparent"
                >
                  See How It Works
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
            >
              {[
                { value: "< 90s", label: "Generation Time" },
                { value: "100%", label: "Responsive Code" },
                { value: "3-Step", label: "Processing Pipeline" },
                { value: "Pixel", label: "Perfect Output" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-emerald-400 dark:text-red-400 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-emerald-300/60 dark:text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="container mx-auto px-4 md:px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Everything You Need to
              <span className="text-shine"> Build Faster</span>
            </h3>
            <p className="text-xl text-emerald-100/60 dark:text-gray-400 max-w-3xl mx-auto">
              Our comprehensive toolset handles every aspect of the design-to-code process, from initial analysis to
              final export.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-black/40 dark:bg-black/60 border-emerald-500/20 dark:border-red-500/20 backdrop-blur-sm h-full group hover:border-emerald-500/40 dark:hover:border-red-500/40 transition-all duration-300 hover:glow-emerald dark:hover:glow-cyber">
                  <CardContent className="p-6">
                    <div
                      className={`w-14 h-14 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
                    <p className="text-emerald-100/60 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="container mx-auto px-4 md:px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              How <span className="text-shine">It Works</span>
            </h3>
            <p className="text-xl text-emerald-100/60 dark:text-gray-400 max-w-2xl mx-auto">
              Four simple steps from design to production-ready code
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative"
              >
                <Card className="bg-black/40 dark:bg-black/60 border-emerald-500/20 dark:border-red-500/20 backdrop-blur-sm h-full">
                  <CardContent className="p-6 text-center">
                    <div className="text-6xl font-bold text-emerald-500/20 dark:text-red-500/20 mb-4">
                      {step.number}
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
                    <p className="text-emerald-100/60 dark:text-gray-400">{step.description}</p>
                  </CardContent>
                </Card>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ChevronRight className="w-6 h-6 text-emerald-500/40 dark:text-red-500/40" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 md:px-6 py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 dark:from-red-500/10 dark:to-blue-500/10 border-emerald-500/30 dark:border-red-500/30 backdrop-blur-sm overflow-hidden relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_50%,rgba(239,68,68,0.1),transparent_50%)]" />
              <CardContent className="p-12 md:p-16 text-center relative z-10">
                <Palette className="w-16 h-16 mx-auto mb-8 text-emerald-400 dark:text-red-400" />
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Transform Your Workflow?</h3>
                <p className="text-xl text-emerald-100/70 dark:text-gray-300/70 mb-10 max-w-2xl mx-auto">
                  Stop spending hours manually coding designs. Upload your first design and experience the future of web
                  development.
                </p>
                <Link href="/upload">
                  <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-red-500 dark:to-blue-500 hover:from-emerald-600 hover:to-teal-600 dark:hover:from-red-600 dark:hover:to-blue-600 text-white px-12 py-6 text-xl glow-emerald-lg dark:glow-cyber-lg group">
                    Start Building Free
                    <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="border-t border-emerald-500/20 dark:border-red-500/20 backdrop-blur-sm">
          <div className="container mx-auto px-4 md:px-6 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-red-500 dark:to-blue-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-semibold">Layoutrix</span>
              </div>
              <div className="text-emerald-300/50 dark:text-gray-500 text-sm">
                Built with Google Gemini. Transform designs into code instantly.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
