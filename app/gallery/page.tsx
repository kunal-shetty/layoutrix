"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Eye, Code, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function GalleryPage() {
  const projects = [
    {
      id: 1,
      title: "E-commerce Store",
      description: "Modern online shopping experience",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["React", "Next.js", "Tailwind"],
      color: "from-blue-500 to-purple-500",
    },
    {
      id: 2,
      title: "Portfolio Website",
      description: "Creative designer portfolio",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["React", "Framer Motion", "CSS"],
      color: "from-pink-500 to-rose-500",
    },
    {
      id: 3,
      title: "SaaS Dashboard",
      description: "Analytics and data visualization",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["React", "Charts", "TypeScript"],
      color: "from-green-500 to-emerald-500",
    },
    {
      id: 4,
      title: "Landing Page",
      description: "Product launch landing page",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["HTML", "CSS", "JavaScript"],
      color: "from-orange-500 to-red-500",
    },
    {
      id: 5,
      title: "Blog Platform",
      description: "Content management system",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["Next.js", "MDX", "Tailwind"],
      color: "from-teal-500 to-cyan-500",
    },
    {
      id: 6,
      title: "Mobile App UI",
      description: "Cross-platform mobile interface",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["React Native", "Expo", "Styled"],
      color: "from-indigo-500 to-purple-500",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-green-900 to-teal-900">
      {/* Header */}
      <header className="p-6 border-b border-green-300/10 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" className="text-green-400 hover:text-green-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-xl md:text-2xl font-bold text-white">Project Gallery</h1>
          <div></div>
        </div>
      </header>

      <div className="container mx-auto p-4 md:p-6">
        <motion.div
          className="text-center mb-12"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white mb-4">Showcase of Generated Websites</h2>
          <p className="text-green-300/80 text-lg max-w-2xl mx-auto">
            Explore the variety of websites created with CodeCraft Studio. From simple landing pages to complex web
            applications.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <Card className="bg-white/5 border-green-300/20 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 h-full overflow-hidden">
                <div className={`h-48 bg-gradient-to-br ${project.color} relative`}>
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="w-16 h-16 bg-white/20 rounded-lg mx-auto mb-2 flex items-center justify-center">
                        <Code className="w-8 h-8" />
                      </div>
                      <p className="text-sm opacity-80">Preview</p>
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-white">{project.title}</CardTitle>
                  <p className="text-green-300/70">{project.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-green-500/20 text-green-300 text-xs rounded-full border border-green-500/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-green-400 text-green-400 hover:bg-green-400 hover:text-green-900 bg-transparent"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Code
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Card className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-green-400/30 backdrop-blur-sm max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Ready to Create Your Own?</h3>
              <p className="text-green-300/80 mb-6">Upload your design and join our gallery of beautiful websites.</p>
              <Link href="/upload">
                <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-3">
                  Start Creating
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
