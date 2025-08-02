"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Download, Smartphone, Tablet, Monitor, Code2, Eye, Copy, Check, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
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

export default function PreviewPage() {
  const [device, setDevice] = useState<"mobile" | "tablet" | "desktop">("desktop")
  const [copied, setCopied] = useState(false)
  const [generatedWebsite, setGeneratedWebsite] = useState<GeneratedWebsite | null>(null)
  const [isOptimizing, setIsOptimizing] = useState(false)

  useEffect(() => {
    // Load generated website data from localStorage
    const savedData = localStorage.getItem("generatedWebsite")
    if (savedData) {
      try {
        setGeneratedWebsite(JSON.parse(savedData))
      } catch (error) {
        console.error("Error parsing generated website data:", error)
      }
    }
  }, [])

  const deviceSizes = {
    mobile: { width: "375px", height: "667px" },
    tablet: { width: "768px", height: "1024px" },
    desktop: { width: "100%", height: "100%" },
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Failed to copy:", error)
    }
  }

  const optimizeCode = async (type: string) => {
    if (!generatedWebsite) return

    setIsOptimizing(true)
    try {
      const response = await fetch("/api/optimize-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: generatedWebsite.code.react,
          optimizationType: type,
        }),
      })

      const result = await response.json()
      if (result.success) {
        setGeneratedWebsite({
          ...generatedWebsite,
          code: {
            ...generatedWebsite.code,
            react: result.optimizedCode,
          },
        })
      }
    } catch (error) {
      console.error("Error optimizing code:", error)
    } finally {
      setIsOptimizing(false)
    }
  }

  const exportProject = () => {
    if (!generatedWebsite) return

    const projectFiles = {
      "package.json": JSON.stringify(
        {
          name: "layoutrix-generated-website",
          version: "1.0.0",
          private: true,
          scripts: {
            dev: "next dev",
            build: "next build",
            start: "next start",
            lint: "next lint",
          },
          dependencies: {
            next: "^14.0.0",
            react: "^18.0.0",
            "react-dom": "^18.0.0",
            tailwindcss: "^3.0.0",
          },
        },
        null,
        2,
      ),
      "app/page.tsx": generatedWebsite.code.react,
      "app/layout.tsx": `import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}`,
      "app/globals.css": `@tailwind base;
@tailwind components;
@tailwind utilities;

${generatedWebsite.code.css}`,
      "tailwind.config.js": `module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '${generatedWebsite.layout.colorScheme.primary}',
        secondary: '${generatedWebsite.layout.colorScheme.secondary}',
      }
    },
  },
  plugins: [],
}`,
    }

    // Create and download zip file (simplified version)
    const blob = new Blob([JSON.stringify(projectFiles, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "layoutrix-website-project.json"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (!generatedWebsite) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-900 via-blue-900 to-emerald-900 dark:from-slate-900 dark:via-red-900 dark:to-blue-900 flex items-center justify-center">
        <Card className="bg-white/5 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">No Generated Website Found</h2>
            <p className="text-cyan-300/70 dark:text-red-300/70 mb-6">
              Please upload a design file first to generate a website.
            </p>
            <Link href="/upload">
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500">
                Upload Design
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 via-blue-900 to-emerald-900 dark:from-slate-900 dark:via-red-900 dark:to-blue-900">
      <div className="relative z-10">
        {/* Header */}
        <header className="p-4 md:p-6 border-b border-cyan-300/20 dark:border-red-400/20 backdrop-blur-sm">
          <div className="container mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Link href="/upload">
                  <Button
                    variant="ghost"
                    className="text-cyan-400 dark:text-red-400 hover:text-cyan-300 dark:hover:text-red-300 text-xs sm:text-sm"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                </Link>
                <div>
                  <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-white break-words">
                    Generated Website Preview
                  </h1>
                  <Badge variant="secondary" className="mt-1 text-xs">
                    {generatedWebsite.layout.type} Layout
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Device selector */}
                <div className="flex bg-white/10 dark:bg-black/20 rounded-lg p-1">
                  {[
                    { key: "mobile", icon: Smartphone },
                    { key: "tablet", icon: Tablet },
                    { key: "desktop", icon: Monitor },
                  ].map(({ key, icon: Icon }) => (
                    <Button
                      key={key}
                      variant={device === key ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setDevice(key as typeof device)}
                      className="h-8 w-8 sm:h-9 sm:w-9 p-0"
                    >
                      <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                  ))}
                </div>

                <Button
                  onClick={exportProject}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 text-xs sm:text-sm px-3 sm:px-4"
                >
                  <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Export Project</span>
                  <span className="sm:hidden">Export</span>
                </Button>

                <ThemeToggle />
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto p-4 md:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Preview Panel */}
            <div className="lg:col-span-2">
              <Card className="bg-white/5 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm shadow-xl">
                <CardHeader className="p-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white flex items-center text-lg">
                      <Eye className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                      Live Preview
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => optimizeCode("performance")}
                        disabled={isOptimizing}
                        className="text-xs"
                      >
                        {isOptimizing ? <RefreshCw className="w-3 h-3 animate-spin" /> : "Optimize"}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="bg-gray-100 dark:bg-gray-900 rounded-lg m-4 overflow-hidden">
                    <div
                      className="mx-auto transition-all duration-300 bg-white dark:bg-gray-800 shadow-lg"
                      style={{
                        width: device === "desktop" ? "100%" : deviceSizes[device].width,
                        height: device === "desktop" ? "600px" : deviceSizes[device].height,
                        maxWidth: "100%",
                      }}
                    >
                      <iframe
                        srcDoc={`
                          <!DOCTYPE html>
                          <html>
                            <head>
                              <script src="https://cdn.tailwindcss.com"></script>
                              <style>${generatedWebsite.code.css}</style>
                            </head>
                            <body>
                              ${generatedWebsite.code.html}
                            </body>
                          </html>
                        `}
                        className="w-full h-full border-0"
                        title="Website Preview"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Code Panel */}
            <div className="lg:col-span-1">
              <Card className="bg-white/5 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm shadow-xl h-full">
                <CardHeader className="p-4">
                  <CardTitle className="text-white flex items-center text-lg">
                    <Code2 className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                    Generated Code
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <Tabs defaultValue="react" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 mb-4">
                      <TabsTrigger value="react" className="text-xs">
                        React
                      </TabsTrigger>
                      <TabsTrigger value="html" className="text-xs">
                        HTML
                      </TabsTrigger>
                      <TabsTrigger value="css" className="text-xs">
                        CSS
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="react" className="space-y-4">
                      <div className="relative">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(generatedWebsite.code.react)}
                          className="absolute top-2 right-2 z-10 text-xs"
                        >
                          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        </Button>
                        <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-xs sm:text-sm overflow-auto max-h-96 font-mono">
                          <code>{generatedWebsite.code.react}</code>
                        </pre>
                      </div>
                    </TabsContent>

                    <TabsContent value="html" className="space-y-4">
                      <div className="relative">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(generatedWebsite.code.html)}
                          className="absolute top-2 right-2 z-10 text-xs"
                        >
                          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        </Button>
                        <pre className="bg-gray-900 text-blue-400 p-4 rounded-lg text-xs sm:text-sm overflow-auto max-h-96 font-mono">
                          <code>{generatedWebsite.code.html}</code>
                        </pre>
                      </div>
                    </TabsContent>

                    <TabsContent value="css" className="space-y-4">
                      <div className="relative">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(generatedWebsite.code.css)}
                          className="absolute top-2 right-2 z-10 text-xs"
                        >
                          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        </Button>
                        <pre className="bg-gray-900 text-purple-400 p-4 rounded-lg text-xs sm:text-sm overflow-auto max-h-96 font-mono">
                          <code>{generatedWebsite.code.css}</code>
                        </pre>
                      </div>
                    </TabsContent>
                  </Tabs>

                  {/* Component Analysis */}
                  <div className="mt-6 space-y-4">
                    <h3 className="text-white font-semibold text-sm">Detected Components:</h3>
                    <div className="space-y-2">
                      {generatedWebsite.components.map((component, index) => (
                        <div key={index} className="bg-white/5 dark:bg-black/20 rounded-lg p-3">
                          <div className="flex justify-between items-center">
                            <span className="text-cyan-300 dark:text-red-300 font-medium text-sm">
                              {component.type}
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {component.position.width}x{component.position.height}
                            </Badge>
                          </div>
                          <p className="text-white/70 text-xs mt-1 truncate">{component.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Color Scheme */}
                  <div className="mt-6 space-y-4">
                    <h3 className="text-white font-semibold text-sm">Color Scheme:</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.entries(generatedWebsite.layout.colorScheme).map(([key, color]) => (
                        <div key={key} className="flex items-center space-x-2">
                          <div className="w-4 h-4 rounded border border-white/20" style={{ backgroundColor: color }} />
                          <span className="text-white/70 text-xs capitalize">{key}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
