"use client"

import type React from "react"
import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Upload, Code, ArrowLeft, FileImage, Figma, ImageIcon, AlertCircle, CheckCircle, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"
import { useRouter } from "next/navigation"
import SnakeGame from "@/components/snake-game"
import { ThemeToggle } from "@/components/theme-toggle"

interface GeneratedWebsite {
  components: Array<{
    type: string
    content: string
    styles: string
    position: {
      x: number
      y: number
      width: number
      height: number
    }
  }>
  layout: {
    type: string
    sections: string[]
    colorScheme: {
      primary: string
      secondary: string
      background: string
      text: string
    }
  }
  code: {
    html: string
    css: string
    react: string
  }
}

export default function UploadPage() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [showGame, setShowGame] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState("")
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      setError(null)

      // Create preview URL for images
      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file)
        setPreviewUrl(url)
      }
    }
  }

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const file = event.dataTransfer.files?.[0]
    if (file) {
      setUploadedFile(file)
      setError(null)

      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file)
        setPreviewUrl(url)
      }
    }
  }

  const generateCode = async () => {
    if (!uploadedFile) return

    setIsGenerating(true)
    setShowGame(true)
    setProgress(0)
    setError(null)

    try {
      const formData = new FormData()
      formData.append("file", uploadedFile)

      const steps = [
        { text: "Uploading design file...", target: 10 },
        { text: "Step 1: Analyzing UI elements and layout...", target: 30 },
        { text: "Step 1: Extracting colors and typography...", target: 45 },
        { text: "Step 2: Generating React components...", target: 60 },
        { text: "Step 2: Applying Tailwind CSS styles...", target: 75 },
        { text: "Step 3: Optimizing and finalizing code...", target: 90 },
        { text: "Preparing preview...", target: 95 },
      ]

      let currentStepIndex = 0

      // Progress simulation with more realistic timing
      const progressInterval = setInterval(() => {
        if (currentStepIndex < steps.length) {
          const step = steps[currentStepIndex]
          setCurrentStep(step.text)
          setProgress((prev) => {
            const newProgress = prev + (step.target - prev) * 0.1
            if (newProgress >= step.target - 2) {
              currentStepIndex++
            }
            return Math.min(newProgress, 95)
          })
        }
      }, 800)

      // Make API call
      const response = await fetch("/api/generate-website", {
        method: "POST",
        body: formData,
      })

      clearInterval(progressInterval)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to generate website")
      }

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || "Failed to generate website")
      }

      setProgress(100)
      setCurrentStep("Generation complete!")

      // Store the generated website data
      localStorage.setItem("generatedWebsite", JSON.stringify(result.data))

      await new Promise((resolve) => setTimeout(resolve, 1500))

      setIsGenerating(false)
      setShowGame(false)

      router.push("/preview")
    } catch (error) {
      console.error("Error generating website:", error)
      setError(error instanceof Error ? error.message : "An unexpected error occurred")
      setIsGenerating(false)
      setShowGame(false)
      setProgress(0)
      setCurrentStep("")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-emerald-950/30 to-black dark:from-black dark:via-slate-950 dark:to-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400/20 dark:bg-red-400/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 0.6, 0],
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
        <header className="p-4 md:p-6 border-b border-emerald-500/20 dark:border-red-500/20 backdrop-blur-md">
          <div className="container mx-auto flex items-center justify-between">
            <Link href="/">
              <Button
                variant="ghost"
                className="text-emerald-400 dark:text-red-400 hover:text-emerald-300 dark:hover:text-red-300"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="flex items-center space-x-3">
              <Sparkles className="w-5 h-5 text-emerald-400 dark:text-red-400" />
              <h1 className="text-xl md:text-2xl font-bold text-white">Upload Your Design</h1>
            </div>
            <ThemeToggle />
          </div>
        </header>

        <div className="container mx-auto p-4 md:p-6">
          {!isGenerating ? (
            <div className="max-w-4xl mx-auto">
              <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
                {error && (
                  <Alert className="mb-6 border-red-500/50 bg-red-500/10">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription className="text-red-200">{error}</AlertDescription>
                  </Alert>
                )}

                <Card className="bg-black/40 dark:bg-black/60 border-emerald-500/30 dark:border-red-500/30 backdrop-blur-sm">
                  <CardHeader className="p-6">
                    <CardTitle className="text-white flex items-center text-2xl">
                      <Upload className="w-6 h-6 mr-3 text-emerald-400 dark:text-red-400" />
                      Upload Your Design File
                    </CardTitle>
                    <p className="text-emerald-100/70 dark:text-gray-400 text-lg mt-2">
                      Our three-stage processing pipeline will analyze your design and generate production-ready React
                      code with Tailwind CSS.
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-8 p-6">
                    <motion.div
                      className="border-2 border-dashed border-emerald-500/40 dark:border-red-500/40 rounded-2xl p-12 text-center hover:border-emerald-500/60 dark:hover:border-red-500/60 transition-colors cursor-pointer bg-emerald-500/5 dark:bg-red-500/5"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => fileInputRef.current?.click()}
                      onDrop={handleDrop}
                      onDragOver={(e) => e.preventDefault()}
                    >
                      {previewUrl ? (
                        <div className="space-y-4">
                          <img
                            src={previewUrl || "/placeholder.svg"}
                            alt="Design preview"
                            className="max-h-64 mx-auto rounded-lg border border-emerald-500/30 dark:border-red-500/30"
                          />
                          <p className="text-emerald-300 dark:text-red-300 font-medium">{uploadedFile?.name}</p>
                          <p className="text-emerald-300/60 dark:text-gray-500 text-sm">Click to change file</p>
                        </div>
                      ) : (
                        <>
                          <div className="flex justify-center mb-6">
                            <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-red-500 dark:to-blue-500 rounded-2xl flex items-center justify-center glow-emerald dark:glow-cyber">
                              <Upload className="w-10 h-10 text-white" />
                            </div>
                          </div>
                          <p className="text-white text-xl font-medium mb-3">
                            Drop your design file here or click to browse
                          </p>
                          <p className="text-emerald-300/60 dark:text-gray-500 mb-6">
                            Supports PNG, JPG, JPEG, SVG, WebP up to 50MB
                          </p>

                          <div className="flex justify-center space-x-8">
                            {[
                              { icon: Figma, name: "Figma Exports", color: "text-purple-400" },
                              { icon: ImageIcon, name: "Screenshots", color: "text-emerald-400 dark:text-green-400" },
                              { icon: FileImage, name: "Mockups", color: "text-blue-400" },
                            ].map((format) => (
                              <div key={format.name} className="text-center">
                                <format.icon className={`w-8 h-8 mx-auto mb-2 ${format.color}`} />
                                <p className="text-xs text-white/60">{format.name}</p>
                              </div>
                            ))}
                          </div>
                        </>
                      )}

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </motion.div>

                    {uploadedFile && !previewUrl && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-emerald-500/10 dark:bg-red-500/10 border border-emerald-500/30 dark:border-red-500/30 rounded-xl p-6"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-emerald-300 dark:text-red-300 font-medium text-lg flex items-center">
                              <CheckCircle className="w-5 h-5 mr-2" />
                              File ready: {uploadedFile.name}
                            </p>
                            <p className="text-emerald-300/60 dark:text-gray-500 mt-1">
                              Size: {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                          <div className="w-14 h-14 bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-red-500 dark:to-blue-500 rounded-xl flex items-center justify-center">
                            <FileImage className="w-7 h-7 text-white" />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Processing Pipeline Info */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { step: "1", title: "Analyze", desc: "Extract UI elements, colors, and layout" },
                        { step: "2", title: "Generate", desc: "Create pixel-perfect React components" },
                        { step: "3", title: "Optimize", desc: "Finalize code with HTML/CSS output" },
                      ].map((item) => (
                        <div
                          key={item.step}
                          className="bg-black/30 border border-emerald-500/20 dark:border-red-500/20 rounded-xl p-4 text-center"
                        >
                          <div className="text-2xl font-bold text-emerald-400 dark:text-red-400 mb-2">{item.step}</div>
                          <div className="text-white font-medium mb-1">{item.title}</div>
                          <div className="text-emerald-300/60 dark:text-gray-500 text-sm">{item.desc}</div>
                        </div>
                      ))}
                    </div>

                    <Button
                      onClick={generateCode}
                      disabled={!uploadedFile}
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-red-500 dark:to-blue-500 hover:from-emerald-600 hover:to-teal-600 dark:hover:from-red-600 dark:hover:to-blue-600 text-white py-6 text-xl glow-emerald dark:glow-cyber disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Code className="w-6 h-6 mr-3" />
                      Generate Website Code
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center mb-8"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Processing Your Design...</h2>
                <p className="text-xl text-emerald-300/80 dark:text-gray-400 mb-8">
                  Our three-stage pipeline is working on your design. Play the game below while you wait!
                </p>

                {/* Progress Section */}
                <Card className="bg-black/40 dark:bg-black/60 border-emerald-500/30 dark:border-red-500/30 backdrop-blur-sm mb-8">
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-white font-medium">{currentStep}</span>
                        <span className="text-emerald-400 dark:text-red-400 font-bold text-xl">
                          {Math.round(progress)}%
                        </span>
                      </div>
                      <Progress value={progress} className="h-3 bg-black/40" />
                    </div>

                    {/* Step indicators */}
                    <div className="flex justify-between mt-6">
                      {["Analyze", "Generate", "Optimize"].map((step, i) => (
                        <div key={step} className="flex items-center">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                              progress > (i + 1) * 30
                                ? "bg-emerald-500 dark:bg-red-500 text-white"
                                : "bg-black/40 text-emerald-400 dark:text-red-400 border border-emerald-500/30 dark:border-red-500/30"
                            }`}
                          >
                            {i + 1}
                          </div>
                          <span className="ml-2 text-emerald-300/80 dark:text-gray-400 text-sm hidden md:inline">
                            {step}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Snake Game */}
              {showGame && <SnakeGame />}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
