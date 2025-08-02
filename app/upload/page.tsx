"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Upload, Code, ArrowLeft, FileImage, Figma, ImageIcon, AlertCircle, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"
import { useRouter } from "next/navigation"
import SnakeGame from "@/components/snake-game"
import TicTacToeGame from "@/components/tic-tac-toe-game"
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
  const [isGenerating, setIsGenerating] = useState(false)
  const [showGame, setShowGame] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [generatedWebsite, setGeneratedWebsite] = useState<GeneratedWebsite | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      setError(null)
    }
  }

  const generateCode = async () => {
    if (!uploadedFile) return

    setIsGenerating(true)
    setShowGame(true)
    setProgress(0)
    setError(null)

    try {
      // Create form data
      const formData = new FormData()
      formData.append("file", uploadedFile)

      const steps = [
        { text: "Uploading and analyzing design...", duration: 10 },
        { text: "Extracting UI components...", duration: 25 },
        { text: "Identifying layout structure...", duration: 20 },
        { text: "Generating React components...", duration: 25 },
        { text: "Applying responsive styling...", duration: 15 },
        { text: "Optimizing code structure...", duration: 5 },
      ]

      let currentProgress = 0

      // Simulate progress while making API call
      const progressInterval = setInterval(() => {
        if (currentProgress < 90) {
          currentProgress += Math.random() * 2
          setProgress(Math.min(currentProgress, 90))

          // Update step based on progress
          const stepIndex = Math.floor((currentProgress / 100) * steps.length)
          if (steps[stepIndex]) {
            setCurrentStep(steps[stepIndex].text)
          }
        }
      }, 500)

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

      setGeneratedWebsite(result.data)
      setProgress(100)
      setCurrentStep("Generation complete!")

      // Store the generated website data
      localStorage.setItem("generatedWebsite", JSON.stringify(result.data))

      await new Promise((resolve) => setTimeout(resolve, 1000))

      setIsGenerating(false)
      setShowGame(false)

      // Navigate to preview page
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
    <div className="min-h-screen bg-gradient-to-br from-teal-900 via-blue-900 to-emerald-900 dark:from-slate-900 dark:via-red-900 dark:to-blue-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/30 dark:bg-red-400/30 rounded-full shadow-lg shadow-cyan-300/20 dark:shadow-red-400/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0.5, 1.2, 0.5],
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
        <header className="p-4 md:p-6 border-b border-cyan-300/20 dark:border-red-400/20 backdrop-blur-sm">
          <div className="container mx-auto flex items-center justify-between">
            <Link href="/">
              <Button
                variant="ghost"
                className="text-cyan-400 dark:text-red-400 hover:text-cyan-300 dark:hover:text-red-300 text-sm md:text-base"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <h1 className="text-lg md:text-2xl font-bold text-white">Upload Your Design</h1>
            <ThemeToggle />
          </div>
        </header>

        <div className="container mx-auto p-4 md:p-6">
          {!isGenerating ? (
            <div className="max-w-3xl mx-auto">
              <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
                {error && (
                  <Alert className="mb-6 border-red-500/50 bg-red-500/10">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription className="text-red-200">{error}</AlertDescription>
                  </Alert>
                )}

                <Card className="bg-white/5 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm shadow-2xl">
                  <CardHeader className="p-4 md:p-6">
                    <CardTitle className="text-white flex items-center text-xl md:text-2xl">
                      <Upload className="w-5 md:w-6 h-5 md:h-6 mr-3 text-cyan-400 dark:text-red-400" />
                      Upload Your Design File
                    </CardTitle>
                    <p className="text-cyan-100/80 dark:text-red-100/80 text-base md:text-lg">
                      Our AI will analyze your design and generate production-ready React code
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6 md:space-y-8 p-4 md:p-6">
                    <motion.div
                      className="border-2 border-dashed border-cyan-400/60 dark:border-red-400/60 rounded-xl p-8 md:p-16 text-center hover:border-cyan-400 dark:hover:border-red-400 transition-colors cursor-pointer bg-gradient-to-br from-cyan-500/5 to-blue-500/5 dark:from-red-500/5 dark:to-blue-500/5 shadow-inner"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <div className="flex justify-center mb-4 md:mb-6">
                        {uploadedFile ? (
                          <div className="w-16 md:w-20 h-16 md:h-20 bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30 dark:shadow-red-500/30">
                            <FileImage className="w-8 md:w-10 h-8 md:h-10 text-white" />
                          </div>
                        ) : (
                          <Upload className="w-16 md:w-20 h-16 md:h-20 text-cyan-400 dark:text-red-400" />
                        )}
                      </div>
                      <p className="text-white/90 mb-3 text-lg md:text-xl font-medium">
                        {uploadedFile ? uploadedFile.name : "Drop your design file here or click to browse"}
                      </p>
                      <p className="text-cyan-300/70 dark:text-red-300/70 mb-4 md:mb-6 text-sm md:text-base">
                        Supports .fig, .png, .jpg, .jpeg, .svg, .pdf, .sketch files up to 50MB
                      </p>

                      {/* Supported formats */}
                      <div className="flex justify-center space-x-4 md:space-x-6">
                        {[
                          { icon: Figma, name: "Figma", color: "text-purple-400" },
                          { icon: ImageIcon, name: "Images", color: "text-green-400" },
                          { icon: FileImage, name: "Mockups", color: "text-blue-400" },
                        ].map((format) => (
                          <div key={format.name} className="text-center">
                            <format.icon className={`w-6 md:w-8 h-6 md:h-8 mx-auto mb-1 ${format.color}`} />
                            <p className="text-xs text-white/60">{format.name}</p>
                          </div>
                        ))}
                      </div>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".fig,.png,.jpg,.jpeg,.svg,.pdf,.sketch"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </motion.div>

                    {uploadedFile && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 dark:from-red-500/10 dark:to-blue-500/10 border border-cyan-400/40 dark:border-red-400/40 rounded-lg p-4 md:p-6 shadow-lg"
                      >
                        <div className="flex items-center justify-between flex-col md:flex-row space-y-4 md:space-y-0">
                          <div className="text-center md:text-left">
                            <p className="text-cyan-300 dark:text-red-300 font-medium text-base md:text-lg flex items-center justify-center md:justify-start">
                              <CheckCircle className="w-5 h-5 mr-2" />
                              <strong>File ready:</strong> {uploadedFile.name}
                            </p>
                            <p className="text-cyan-300/70 dark:text-red-300/70 mt-1 text-sm md:text-base">
                              Size: {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB • Type:{" "}
                              {uploadedFile.type || "Unknown"}
                            </p>
                          </div>
                          <div className="w-12 md:w-16 h-12 md:h-16 bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 rounded-lg flex items-center justify-center shadow-lg">
                            <FileImage className="w-6 md:w-8 h-6 md:h-8 text-white" />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        onClick={generateCode}
                        disabled={!uploadedFile}
                        className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:hover:from-red-600 dark:hover:to-blue-600 text-white py-3 md:py-4 text-lg md:text-xl shadow-lg shadow-cyan-500/30 dark:shadow-red-500/30 border border-cyan-400/50 dark:border-red-400/50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Code className="w-5 md:w-6 h-5 md:h-6 mr-2 md:mr-3" />
                        Generate Website with AI
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          ) : (
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center mb-6 md:mb-8"
              >
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">AI is Analyzing Your Design...</h2>
                <p className="text-base md:text-xl text-cyan-300/90 dark:text-red-300/90 mb-6 px-4">
                  Our advanced AI is analyzing your design and creating production-ready React code
                </p>

                {/* Progress Section */}
                <Card className="bg-white/5 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm mb-6 md:mb-8 shadow-xl">
                  <CardContent className="p-6 md:p-8">
                    <div className="mb-6">
                      <div className="flex justify-between items-center mb-3 flex-col md:flex-row space-y-2 md:space-y-0">
                        <span className="text-white font-medium text-sm md:text-base text-center md:text-left">
                          {currentStep}
                        </span>
                        <span className="text-cyan-400 dark:text-red-400 font-bold text-lg md:text-xl">
                          {Math.round(progress)}%
                        </span>
                      </div>
                      <Progress value={progress} className="h-2 md:h-3 bg-white/10 dark:bg-black/20" />
                    </div>
                    <div className="flex items-center justify-center space-x-4">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      >
                        <Code className="w-6 md:w-8 h-6 md:h-8 text-cyan-400 dark:text-red-400" />
                      </motion.div>
                      <div className="text-center md:text-left">
                        <p className="text-white font-medium text-sm md:text-base">AI is processing your design...</p>
                        <p className="text-cyan-300/70 dark:text-red-300/70 text-xs md:text-sm">
                          This usually takes 30-60 seconds
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Show TicTacToe on mobile, Snake on desktop */}
              {showGame && (
                <>
                  <div className="block md:hidden">
                    <TicTacToeGame />
                  </div>
                  <div className="hidden md:block">
                    <SnakeGame />
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
