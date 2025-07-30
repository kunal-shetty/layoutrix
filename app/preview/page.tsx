"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Download, ArrowLeft, Smartphone, Monitor, Tablet, Eye, Code2, FileCode } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function PreviewPage() {
  const [activeDevice, setActiveDevice] = useState("desktop")

  const generatedCode = `import React from 'react'
import { motion } from 'framer-motion'

export default function GeneratedWebsite() {
  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-teal-400 via-cyan-500 to-blue-500"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="container mx-auto px-4 py-16">
        <motion.header 
          className="text-center mb-16"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <h1 className="text-6xl font-bold text-white mb-6 drop-shadow-lg">
            Welcome to Your Generated Site
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            This beautiful website was generated from your design with precision and modern best practices!
          </p>
        </motion.header>
        
        <motion.section 
          className="grid md:grid-cols-3 gap-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-white shadow-xl border border-white/20"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-12 h-12 bg-white/20 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold">{item}</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Feature Component {item}</h3>
              <p className="text-white/80 leading-relaxed">
                Beautiful responsive component generated from your design with proper spacing, typography, and interactions.
              </p>
            </motion.div>
          ))}
        </motion.section>
        
        <motion.footer
          className="text-center mt-16 py-8 border-t border-white/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-white/70">Generated with modern React components and Tailwind CSS</p>
        </motion.footer>
      </div>
    </motion.div>
  )
}`

  const exportCode = () => {
    // Create a more comprehensive export package
    const files = {
      "components/GeneratedWebsite.tsx": generatedCode,
      "package.json": JSON.stringify(
        {
          name: "generated-website",
          version: "1.0.0",
          dependencies: {
            react: "^18.0.0",
            "react-dom": "^18.0.0",
            "framer-motion": "^10.0.0",
            tailwindcss: "^3.0.0",
          },
        },
        null,
        2,
      ),
      "tailwind.config.js": `module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}`,
      "README.md": `# Generated Website

This website was generated from your design file.

## Getting Started

1. Install dependencies: \`npm install\`
2. Start development server: \`npm run dev\`
3. Build for production: \`npm run build\`

## Features

- Responsive design
- Modern React components
- Tailwind CSS styling
- Framer Motion animations
- TypeScript support
`,
    }

    // Create and download zip file simulation
    const blob = new Blob([JSON.stringify(files, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "generated-website-package.json"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 via-blue-900 to-emerald-900 dark:from-slate-900 dark:via-red-900 dark:to-blue-900">
      {/* Header */}
      <header className="p-4 md:p-6 border-b border-cyan-300/20 dark:border-red-400/20 backdrop-blur-sm">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link href="/upload">
            <Button
              variant="ghost"
              size="sm"
              className="text-cyan-400 dark:text-red-400 hover:text-cyan-300 dark:hover:text-red-300 w-full sm:w-auto"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Upload
            </Button>
          </Link>
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-white text-center">Preview & Export</h1>
          <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto justify-center sm:justify-end">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1 sm:flex-none">
              <Button
                onClick={exportCode}
                size="sm"
                className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:hover:from-red-600 dark:hover:to-blue-600 shadow-lg shadow-cyan-500/25 dark:shadow-red-500/25 text-xs sm:text-sm"
              >
                <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Code Package</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </motion.div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto p-4 md:p-6">
        <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
          <Card className="bg-white/5 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm shadow-2xl">
            <CardHeader className="p-4 md:p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <CardTitle className="text-white flex items-center text-lg sm:text-xl md:text-2xl">
                  <Eye className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 text-cyan-400 dark:text-red-400 flex-shrink-0" />
                  <span className="break-words">Generated Website Preview</span>
                </CardTitle>
                <div className="flex items-center space-x-1 sm:space-x-2 w-full sm:w-auto justify-center sm:justify-end">
                  <div className="flex items-center space-x-1 bg-white/10 dark:bg-black/20 rounded-lg p-1 border border-cyan-300/20 dark:border-red-400/20">
                    <Button
                      size="sm"
                      variant={activeDevice === "mobile" ? "default" : "ghost"}
                      onClick={() => setActiveDevice("mobile")}
                      className="p-1.5 sm:p-2 h-8 w-8 sm:h-9 sm:w-9"
                    >
                      <Smartphone className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant={activeDevice === "tablet" ? "default" : "ghost"}
                      onClick={() => setActiveDevice("tablet")}
                      className="p-1.5 sm:p-2 h-8 w-8 sm:h-9 sm:w-9"
                    >
                      <Tablet className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant={activeDevice === "desktop" ? "default" : "ghost"}
                      onClick={() => setActiveDevice("desktop")}
                      className="p-1.5 sm:p-2 h-8 w-8 sm:h-9 sm:w-9"
                    >
                      <Monitor className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs defaultValue="preview" className="h-full">
                <TabsList className="grid w-full grid-cols-2 bg-white/10 dark:bg-black/20 border-b border-cyan-300/20 dark:border-red-400/20 rounded-none">
                  <TabsTrigger
                    value="preview"
                    className="text-white data-[state=active]:bg-cyan-500/20 dark:data-[state=active]:bg-red-500/20 text-sm sm:text-base"
                  >
                    <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Live Preview</span>
                    <span className="sm:hidden">Preview</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="code"
                    className="text-white data-[state=active]:bg-cyan-500/20 dark:data-[state=active]:bg-red-500/20 text-sm sm:text-base"
                  >
                    <Code2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Generated Code</span>
                    <span className="sm:hidden">Code</span>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="preview" className="p-4 sm:p-6 h-[500px] sm:h-[600px] md:h-[700px]">
                  <div
                    className={`
                    h-full rounded-xl border border-cyan-300/30 dark:border-red-400/30 bg-white/5 dark:bg-black/10 overflow-hidden shadow-inner
                    ${activeDevice === "mobile" ? "max-w-sm mx-auto" : ""}
                    ${activeDevice === "tablet" ? "max-w-2xl mx-auto" : ""}
                  `}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="h-full flex items-center justify-center bg-gradient-to-br from-teal-400 via-cyan-500 to-blue-500 dark:from-red-500 dark:via-blue-500 dark:to-purple-500"
                    >
                      <div className="text-center text-white p-4 sm:p-8">
                        <motion.h2
                          className={`font-bold mb-4 sm:mb-6 drop-shadow-lg ${
                            activeDevice === "mobile" ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl md:text-5xl"
                          }`}
                          animate={{
                            backgroundPosition: ["0%", "100%"],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Number.POSITIVE_INFINITY,
                            repeatType: "reverse",
                          }}
                          style={{
                            background: "linear-gradient(45deg, #fff, #f0f0f0, #fff)",
                            backgroundSize: "200% 200%",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }}
                        >
                          Your Generated Website
                        </motion.h2>
                        <motion.p
                          className={`opacity-90 mb-8 sm:mb-12 leading-relaxed ${
                            activeDevice === "mobile" ? "text-sm sm:text-base" : "text-lg sm:text-xl"
                          }`}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 0.9 }}
                          transition={{ delay: 0.5 }}
                        >
                          Beautiful, responsive, and ready to deploy with modern best practices!
                        </motion.p>
                        <motion.div
                          className={`grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl mx-auto ${
                            activeDevice === "mobile" ? "max-w-xs" : ""
                          }`}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.7 }}
                        >
                          {[...Array(3)].map((_, i) => (
                            <motion.div
                              key={i}
                              className={`bg-white/20 rounded-xl backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-lg ${
                                activeDevice === "mobile" ? "h-16 sm:h-20" : "h-20 sm:h-24"
                              }`}
                              animate={{
                                y: [0, -10, 0],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Number.POSITIVE_INFINITY,
                                delay: i * 0.2,
                              }}
                            >
                              <div
                                className={`bg-white/30 rounded-lg flex items-center justify-center ${
                                  activeDevice === "mobile" ? "w-6 h-6 sm:w-8 sm:h-8" : "w-8 h-8"
                                }`}
                              >
                                <span
                                  className={`text-white font-bold ${
                                    activeDevice === "mobile" ? "text-sm" : "text-base"
                                  }`}
                                >
                                  {i + 1}
                                </span>
                              </div>
                            </motion.div>
                          ))}
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                </TabsContent>

                <TabsContent value="code" className="p-4 sm:p-6 h-[500px] sm:h-[600px] md:h-[700px]">
                  <div className="h-full bg-slate-900 dark:bg-black rounded-xl border border-cyan-300/30 dark:border-red-400/30 overflow-hidden shadow-inner">
                    <div className="flex items-center justify-between p-3 sm:p-4 border-b border-slate-700 dark:border-red-900/50 bg-slate-800 dark:bg-black/50">
                      <div className="flex items-center space-x-2">
                        <FileCode className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400 dark:text-red-400" />
                        <span className="text-white text-xs sm:text-sm font-medium">GeneratedWebsite.tsx</span>
                      </div>
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full"></div>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full"></div>
                      </div>
                    </div>
                    <motion.pre
                      className="p-3 sm:p-6 text-xs sm:text-sm text-cyan-400 dark:text-red-400 font-mono h-full overflow-auto bg-slate-900 dark:bg-black"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <code>{generatedCode}</code>
                    </motion.pre>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
