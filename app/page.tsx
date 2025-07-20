"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion"
import {
  Upload,
  Code,
  Download,
  Palette,
  Layers,
  Sparkles,
  Zap,
  Wand2,
  FileCode,
  Smartphone,
  Monitor,
  Tablet,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"

export default function AIWebsiteBuilder() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedCode, setGeneratedCode] = useState("")
  const [activeDevice, setActiveDevice] = useState("desktop")
  const [customizations, setCustomizations] = useState({
    primaryColor: "#6366f1",
    secondaryColor: "#8b5cf6",
    borderRadius: 8,
    spacing: 16,
    fontSize: 16,
    animations: true,
    darkMode: false,
  })

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springConfig = { damping: 25, stiffness: 700 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)
    }
    window.addEventListener("mousemove", moveCursor)
    return () => window.removeEventListener("mousemove", moveCursor)
  }, [cursorX, cursorY])

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedFile(file)
    }
  }

  const generateCode = async () => {
    if (!uploadedFile) return

    setIsGenerating(true)

    // Simulate AI code generation
    await new Promise((resolve) => setTimeout(resolve, 3000))

    const mockCode = `import React from 'react'
import { motion } from 'framer-motion'

export default function GeneratedComponent() {
  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="container mx-auto px-4 py-16">
        <motion.h1 
          className="text-6xl font-bold text-white text-center mb-8"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Welcome to Your Generated Site
        </motion.h1>
        <motion.p 
          className="text-xl text-white/90 text-center max-w-2xl mx-auto"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          This beautiful website was generated from your design with AI magic!
        </motion.p>
      </div>
    </motion.div>
  )
}`

    setGeneratedCode(mockCode)
    setIsGenerating(false)
  }

  const exportCode = () => {
    const blob = new Blob([generatedCode], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "generated-website.zip"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full pointer-events-none z-50 mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      />

      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=100&width=100')] opacity-5"></div>
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          className="p-6 border-b border-white/10 backdrop-blur-sm"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto flex items-center justify-between">
            <motion.div className="flex items-center space-x-2" whileHover={{ scale: 1.05 }}>
              <Wand2 className="w-8 h-8 text-purple-400" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                AI Website Builder
              </h1>
            </motion.div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                <Sparkles className="w-3 h-3 mr-1" />
                AI Powered
              </Badge>
            </div>
          </div>
        </motion.header>

        <div className="container mx-auto p-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Upload Section */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Upload className="w-5 h-5 mr-2 text-purple-400" />
                    Upload Design
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <motion.div
                    className="border-2 border-dashed border-purple-400/50 rounded-lg p-8 text-center hover:border-purple-400 transition-colors cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                    <p className="text-white/80 mb-2">
                      {uploadedFile ? uploadedFile.name : "Drop your Figma file or image here"}
                    </p>
                    <p className="text-sm text-white/60">Supports .fig, .png, .jpg, .svg</p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".fig,.png,.jpg,.jpeg,.svg"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={generateCode}
                      disabled={!uploadedFile || isGenerating}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
                    >
                      {isGenerating ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        >
                          <Zap className="w-4 h-4 mr-2" />
                        </motion.div>
                      ) : (
                        <Code className="w-4 h-4 mr-2" />
                      )}
                      {isGenerating ? "Generating Magic..." : "Generate Code"}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>

              {/* Customization Panel */}
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-6"
              >
                <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Palette className="w-5 h-5 mr-2 text-purple-400" />
                      Customization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label className="text-white/80">Primary Color</Label>
                      <Input
                        type="color"
                        value={customizations.primaryColor}
                        onChange={(e) => setCustomizations((prev) => ({ ...prev, primaryColor: e.target.value }))}
                        className="h-10 bg-white/10 border-white/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white/80">Border Radius: {customizations.borderRadius}px</Label>
                      <Slider
                        value={[customizations.borderRadius]}
                        onValueChange={(value) => setCustomizations((prev) => ({ ...prev, borderRadius: value[0] }))}
                        max={50}
                        step={1}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white/80">Spacing: {customizations.spacing}px</Label>
                      <Slider
                        value={[customizations.spacing]}
                        onValueChange={(value) => setCustomizations((prev) => ({ ...prev, spacing: value[0] }))}
                        max={50}
                        step={1}
                        className="w-full"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label className="text-white/80">Animations</Label>
                      <Switch
                        checked={customizations.animations}
                        onCheckedChange={(checked) => setCustomizations((prev) => ({ ...prev, animations: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label className="text-white/80">Dark Mode</Label>
                      <Switch
                        checked={customizations.darkMode}
                        onCheckedChange={(checked) => setCustomizations((prev) => ({ ...prev, darkMode: checked }))}
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Code Editor & Preview */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <Card className="bg-white/5 border-white/10 backdrop-blur-sm h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center">
                        <FileCode className="w-5 h-5 mr-2 text-purple-400" />
                        Generated Code & Preview
                      </CardTitle>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1 bg-white/10 rounded-lg p-1">
                          <Button
                            size="sm"
                            variant={activeDevice === "mobile" ? "default" : "ghost"}
                            onClick={() => setActiveDevice("mobile")}
                            className="p-2"
                          >
                            <Smartphone className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant={activeDevice === "tablet" ? "default" : "ghost"}
                            onClick={() => setActiveDevice("tablet")}
                            className="p-2"
                          >
                            <Tablet className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant={activeDevice === "desktop" ? "default" : "ghost"}
                            onClick={() => setActiveDevice("desktop")}
                            className="p-2"
                          >
                            <Monitor className="w-4 h-4" />
                          </Button>
                        </div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            onClick={exportCode}
                            disabled={!generatedCode}
                            size="sm"
                            className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Export ZIP
                          </Button>
                        </motion.div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Tabs defaultValue="preview" className="h-full">
                      <TabsList className="grid w-full grid-cols-2 bg-white/10">
                        <TabsTrigger value="preview" className="text-white">
                          Preview
                        </TabsTrigger>
                        <TabsTrigger value="code" className="text-white">
                          Code
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="preview" className="p-6 h-[600px]">
                        <div
                          className={`
                          h-full rounded-lg border border-white/20 bg-white/5 overflow-hidden
                          ${activeDevice === "mobile" ? "max-w-sm mx-auto" : ""}
                          ${activeDevice === "tablet" ? "max-w-2xl mx-auto" : ""}
                        `}
                        >
                          <AnimatePresence mode="wait">
                            {generatedCode ? (
                              <motion.div
                                key="preview"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="h-full flex items-center justify-center bg-gradient-to-br from-purple-400 via-pink-500 to-red-500"
                              >
                                <div className="text-center text-white p-8">
                                  <motion.h2
                                    className="text-4xl font-bold mb-4"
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
                                    Your Generated Site
                                  </motion.h2>
                                  <motion.p
                                    className="text-lg opacity-90"
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 0.9 }}
                                    transition={{ delay: 0.5 }}
                                  >
                                    Beautiful, responsive, and ready to deploy!
                                  </motion.p>
                                  <motion.div
                                    className="mt-8 flex justify-center space-x-4"
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.7 }}
                                  >
                                    {[...Array(3)].map((_, i) => (
                                      <motion.div
                                        key={i}
                                        className="w-16 h-16 bg-white/20 rounded-lg backdrop-blur-sm"
                                        animate={{
                                          y: [0, -10, 0],
                                        }}
                                        transition={{
                                          duration: 2,
                                          repeat: Number.POSITIVE_INFINITY,
                                          delay: i * 0.2,
                                        }}
                                      />
                                    ))}
                                  </motion.div>
                                </div>
                              </motion.div>
                            ) : (
                              <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-full flex items-center justify-center text-white/60"
                              >
                                <div className="text-center">
                                  <Layers className="w-16 h-16 mx-auto mb-4 opacity-50" />
                                  <p>Upload a design to see the magic happen!</p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </TabsContent>

                      <TabsContent value="code" className="p-6 h-[600px]">
                        <div className="h-full bg-slate-900 rounded-lg border border-white/20 overflow-hidden">
                          {generatedCode ? (
                            <motion.pre
                              className="p-4 text-sm text-green-400 font-mono h-full overflow-auto"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.5 }}
                            >
                              <code>{generatedCode}</code>
                            </motion.pre>
                          ) : (
                            <div className="h-full flex items-center justify-center text-white/60">
                              <div className="text-center">
                                <Code className="w-16 h-16 mx-auto mb-4 opacity-50" />
                                <p>Generated code will appear here</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Features Section */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Powerful Features</h2>
              <p className="text-white/70 max-w-2xl mx-auto">
                Transform your designs into production-ready code with AI-powered precision
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Zap,
                  title: "Lightning Fast",
                  description: "Generate complete websites in seconds with our advanced AI engine",
                },
                {
                  icon: Layers,
                  title: "Component Library",
                  description: "Automatically creates reusable components with proper structure",
                },
                {
                  icon: Smartphone,
                  title: "Fully Responsive",
                  description: "Every generated site works perfectly on all devices and screen sizes",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <Card className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 h-full">
                    <CardContent className="p-6 text-center">
                      <feature.icon className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                      <p className="text-white/70">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
