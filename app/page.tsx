"use client"

import { motion } from "framer-motion"
import { ArrowRight, Code, Palette, Zap, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 via-blue-900 to-emerald-900 dark:from-slate-900 dark:via-red-900 dark:to-blue-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/20 dark:bg-red-400/20 rounded-full shadow-lg shadow-cyan-300/10 dark:shadow-red-400/10"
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
              duration: Math.random() * 6 + 4,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="p-4 md:p-6 border-b border-cyan-300/20 dark:border-red-400/20 backdrop-blur-sm">
          <div className="container mx-auto flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/30 dark:shadow-red-500/30">
                <Code className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-white">Layoutrix</h1>
            </motion.div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="container mx-auto px-4 md:px-6 py-12 md:py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="mb-8"
            >
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Transform Designs Into
                <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 dark:from-red-400 dark:to-blue-500 bg-clip-text text-transparent">
                  Production Code
                </span>
              </h2>
              <p className="text-lg md:text-xl text-cyan-100/90 dark:text-red-100/90 mb-8 max-w-3xl mx-auto leading-relaxed">
                Upload your Figma designs, wireframes, or mockups and watch as our advanced AI engine generates clean,
                responsive, production-ready React code in seconds.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            >
              <Link href="/upload">
                <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:hover:from-red-600 dark:hover:to-blue-600 text-white px-8 py-4 text-lg shadow-2xl shadow-cyan-500/30 dark:shadow-red-500/30 border border-cyan-400/50 dark:border-red-400/50 group">
                  Start Building
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/gallery">
                <Button
                  variant="outline"
                  className="border-cyan-400/50 dark:border-red-400/50 text-cyan-400 dark:text-red-400 hover:bg-cyan-400/10 dark:hover:bg-red-400/10 px-8 py-4 text-lg backdrop-blur-sm bg-transparent"
                >
                  View Examples
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 max-w-2xl mx-auto"
            >
              {[
                { icon: Zap, label: "Seconds", value: "< 90", desc: "Average generation time" },
                { icon: Code, label: "Components", value: "1000+", desc: "Generated daily" },
                { icon: Users, label: "Developers", value: "10K+", desc: "Trust Layoutrix" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 dark:from-red-500/20 dark:to-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3 border border-cyan-400/30 dark:border-red-400/30">
                    <stat.icon className="w-6 h-6 text-cyan-400 dark:text-red-400" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-cyan-300/80 dark:text-red-300/80 text-sm">{stat.desc}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 md:px-6 py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose Layoutrix?</h3>
            <p className="text-lg text-cyan-100/80 dark:text-red-100/80 max-w-2xl mx-auto">
              Experience the future of web development with our cutting-edge AI technology
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: Palette,
                title: "Design-First Approach",
                description:
                  "Upload any design format - Figma, Sketch, images, or wireframes. Our AI understands your vision.",
                color: "from-purple-500 to-pink-500 dark:from-purple-400 dark:to-pink-400",
              },
              {
                icon: Code,
                title: "Clean, Production Code",
                description:
                  "Get semantic HTML, modern CSS, and optimized React components that follow best practices.",
                color: "from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500",
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description:
                  "From design to deployment-ready code in under 90 seconds. No more hours of manual coding.",
                color: "from-yellow-500 to-orange-500 dark:from-yellow-400 dark:to-orange-400",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white/5 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 h-full group hover:scale-105">
                  <CardHeader>
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-white text-xl mb-2">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-cyan-100/80 dark:text-red-100/80 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 md:px-6 py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 dark:from-red-500/10 dark:to-blue-500/10 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm shadow-2xl max-w-4xl mx-auto">
              <CardContent className="p-8 md:p-12">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Workflow?</h3>
                <p className="text-lg text-cyan-100/90 dark:text-red-100/90 mb-8 max-w-2xl mx-auto">
                  Join thousands of developers who are already building faster with Layoutrix. Upload your first design
                  and see the magic happen.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/upload">
                    <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:hover:from-red-600 dark:hover:to-blue-600 text-white px-8 py-4 text-lg shadow-xl shadow-cyan-500/30 dark:shadow-red-500/30 group">
                      Get Started Free
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link href="/gallery">
                    <Button
                      variant="outline"
                      className="border-cyan-400/50 dark:border-red-400/50 text-cyan-400 dark:text-red-400 hover:bg-cyan-400/10 dark:hover:bg-red-400/10 px-8 py-4 text-lg backdrop-blur-sm bg-transparent"
                    >
                      Explore Gallery
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="border-t border-cyan-300/20 dark:border-red-400/20 backdrop-blur-sm">
          <div className="container mx-auto px-4 md:px-6 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Code className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-semibold">Layoutrix</span>
              </div>
              <div className="text-cyan-300/70 dark:text-red-300/70 text-sm text-center md:text-right">
                <p>© 2025 Layoutrix. Transforming designs into code with AI.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
