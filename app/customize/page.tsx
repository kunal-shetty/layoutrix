"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Sparkles, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

interface ComponentCustomization {
  id: string
  name: string
  type: string
  styles: {
    backgroundColor: string
    textColor: string
    borderRadius: number
    padding: number
    fontSize: number
    shadow: boolean
    animation: boolean
  }
}

export default function CustomizePage() {
  const [components, setComponents] = useState<ComponentCustomization[]>([
    {
      id: "header",
      name: "Header",
      type: "header",
      styles: {
        backgroundColor: "#10b981",
        textColor: "#ffffff",
        borderRadius: 0,
        padding: 16,
        fontSize: 16,
        shadow: true,
        animation: true,
      },
    },
    {
      id: "hero",
      name: "Hero Section",
      type: "hero",
      styles: {
        backgroundColor: "#000000",
        textColor: "#ffffff",
        borderRadius: 0,
        padding: 48,
        fontSize: 48,
        shadow: false,
        animation: true,
      },
    },
    {
      id: "features",
      name: "Features Grid",
      type: "section",
      styles: {
        backgroundColor: "#111111",
        textColor: "#10b981",
        borderRadius: 12,
        padding: 24,
        fontSize: 16,
        shadow: true,
        animation: true,
      },
    },
    {
      id: "cta",
      name: "Call to Action",
      type: "section",
      styles: {
        backgroundColor: "#10b981",
        textColor: "#ffffff",
        borderRadius: 16,
        padding: 32,
        fontSize: 20,
        shadow: true,
        animation: true,
      },
    },
    {
      id: "footer",
      name: "Footer",
      type: "footer",
      styles: {
        backgroundColor: "#000000",
        textColor: "#9ca3af",
        borderRadius: 0,
        padding: 24,
        fontSize: 14,
        shadow: false,
        animation: false,
      },
    },
  ])

  const [expandedComponent, setExpandedComponent] = useState<string | null>("header")
  const [previewKey, setPreviewKey] = useState(0)

  const updateComponentStyle = (componentId: string, styleKey: string, value: string | number | boolean) => {
    setComponents((prev) =>
      prev.map((comp) => (comp.id === componentId ? { ...comp, styles: { ...comp.styles, [styleKey]: value } } : comp)),
    )
    setPreviewKey((prev) => prev + 1)
  }

  const toggleExpand = (componentId: string) => {
    setExpandedComponent(expandedComponent === componentId ? null : componentId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-emerald-950/30 to-black dark:from-black dark:via-slate-950 dark:to-black">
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
            <h1 className="text-xl md:text-2xl font-bold text-white">Customize Components</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="container mx-auto p-4 md:p-6">
        <div className="flex flex-col xl:flex-row gap-6">
          {/* Component Customization Panel */}
          <div className="xl:w-[400px] flex-shrink-0 space-y-4">
            <Card className="bg-black/40 dark:bg-black/60 border-emerald-500/30 dark:border-red-500/30 backdrop-blur-sm">
              <CardHeader className="p-4 border-b border-emerald-500/20 dark:border-red-500/20">
                <CardTitle className="text-white text-lg">Component Settings</CardTitle>
                <p className="text-emerald-300/60 dark:text-gray-500 text-sm mt-1">
                  Click on a component to customize it individually
                </p>
              </CardHeader>
              <CardContent className="p-4 space-y-2 max-h-[calc(100vh-300px)] overflow-y-auto">
                {components.map((component) => (
                  <Collapsible
                    key={component.id}
                    open={expandedComponent === component.id}
                    onOpenChange={() => toggleExpand(component.id)}
                  >
                    <CollapsibleTrigger className="w-full">
                      <div
                        className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                          expandedComponent === component.id
                            ? "bg-emerald-500/20 dark:bg-red-500/20 border-emerald-500/50 dark:border-red-500/50"
                            : "bg-black/30 border-emerald-500/20 dark:border-red-500/20 hover:border-emerald-500/40 dark:hover:border-red-500/40"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className="w-6 h-6 rounded"
                            style={{ backgroundColor: component.styles.backgroundColor }}
                          />
                          <span className="text-white font-medium">{component.name}</span>
                        </div>
                        {expandedComponent === component.id ? (
                          <ChevronUp className="w-4 h-4 text-emerald-400 dark:text-red-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-emerald-400/60 dark:text-red-400/60" />
                        )}
                      </div>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <div className="p-4 space-y-4 bg-black/20 rounded-b-lg border-x border-b border-emerald-500/20 dark:border-red-500/20">
                        {/* Background Color */}
                        <div className="space-y-2">
                          <Label className="text-emerald-300/90 dark:text-red-300/90 text-sm">Background Color</Label>
                          <div className="flex items-center space-x-2">
                            <Input
                              type="color"
                              value={component.styles.backgroundColor}
                              onChange={(e) => updateComponentStyle(component.id, "backgroundColor", e.target.value)}
                              className="h-10 w-14 bg-black/30 border-emerald-500/30 dark:border-red-500/30 rounded cursor-pointer"
                            />
                            <Input
                              type="text"
                              value={component.styles.backgroundColor}
                              onChange={(e) => updateComponentStyle(component.id, "backgroundColor", e.target.value)}
                              className="flex-1 bg-black/30 border-emerald-500/30 dark:border-red-500/30 text-white text-sm"
                            />
                          </div>
                        </div>

                        {/* Text Color */}
                        <div className="space-y-2">
                          <Label className="text-emerald-300/90 dark:text-red-300/90 text-sm">Text Color</Label>
                          <div className="flex items-center space-x-2">
                            <Input
                              type="color"
                              value={component.styles.textColor}
                              onChange={(e) => updateComponentStyle(component.id, "textColor", e.target.value)}
                              className="h-10 w-14 bg-black/30 border-emerald-500/30 dark:border-red-500/30 rounded cursor-pointer"
                            />
                            <Input
                              type="text"
                              value={component.styles.textColor}
                              onChange={(e) => updateComponentStyle(component.id, "textColor", e.target.value)}
                              className="flex-1 bg-black/30 border-emerald-500/30 dark:border-red-500/30 text-white text-sm"
                            />
                          </div>
                        </div>

                        {/* Border Radius */}
                        <div className="space-y-2">
                          <Label className="text-emerald-300/90 dark:text-red-300/90 text-sm">
                            Border Radius: {component.styles.borderRadius}px
                          </Label>
                          <Slider
                            value={[component.styles.borderRadius]}
                            onValueChange={(value) => updateComponentStyle(component.id, "borderRadius", value[0])}
                            max={32}
                            step={1}
                            className="w-full"
                          />
                        </div>

                        {/* Padding */}
                        <div className="space-y-2">
                          <Label className="text-emerald-300/90 dark:text-red-300/90 text-sm">
                            Padding: {component.styles.padding}px
                          </Label>
                          <Slider
                            value={[component.styles.padding]}
                            onValueChange={(value) => updateComponentStyle(component.id, "padding", value[0])}
                            max={64}
                            step={4}
                            className="w-full"
                          />
                        </div>

                        {/* Font Size */}
                        <div className="space-y-2">
                          <Label className="text-emerald-300/90 dark:text-red-300/90 text-sm">
                            Font Size: {component.styles.fontSize}px
                          </Label>
                          <Slider
                            value={[component.styles.fontSize]}
                            onValueChange={(value) => updateComponentStyle(component.id, "fontSize", value[0])}
                            min={12}
                            max={64}
                            step={2}
                            className="w-full"
                          />
                        </div>

                        {/* Toggles */}
                        <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                          <Label className="text-emerald-300/90 dark:text-red-300/90 text-sm">Shadow</Label>
                          <Switch
                            checked={component.styles.shadow}
                            onCheckedChange={(checked) => updateComponentStyle(component.id, "shadow", checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                          <Label className="text-emerald-300/90 dark:text-red-300/90 text-sm">Animation</Label>
                          <Switch
                            checked={component.styles.animation}
                            onCheckedChange={(checked) => updateComponentStyle(component.id, "animation", checked)}
                          />
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Live Preview */}
          <div className="flex-1 min-w-0">
            <Card className="bg-black/40 dark:bg-black/60 border-emerald-500/30 dark:border-red-500/30 backdrop-blur-sm h-full">
              <CardHeader className="p-4 border-b border-emerald-500/20 dark:border-red-500/20">
                <CardTitle className="text-white text-lg">Live Preview</CardTitle>
                <p className="text-emerald-300/60 dark:text-gray-500 text-sm">See your changes in real-time</p>
              </CardHeader>
              <CardContent className="p-0">
                <div key={previewKey} className="min-h-[600px] overflow-hidden rounded-b-lg">
                  {/* Header Preview */}
                  {components.find((c) => c.id === "header") && (
                    <motion.div
                      style={{
                        backgroundColor: components.find((c) => c.id === "header")!.styles.backgroundColor,
                        color: components.find((c) => c.id === "header")!.styles.textColor,
                        padding: `${components.find((c) => c.id === "header")!.styles.padding}px`,
                        borderRadius: `${components.find((c) => c.id === "header")!.styles.borderRadius}px`,
                        boxShadow: components.find((c) => c.id === "header")!.styles.shadow
                          ? "0 4px 20px rgba(0,0,0,0.3)"
                          : "none",
                      }}
                      animate={
                        components.find((c) => c.id === "header")!.styles.animation ? { opacity: [0.95, 1, 0.95] } : {}
                      }
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      className="flex items-center justify-between"
                    >
                      <span
                        style={{ fontSize: `${components.find((c) => c.id === "header")!.styles.fontSize}px` }}
                        className="font-bold"
                      >
                        Layoutrix
                      </span>
                      <nav className="flex gap-6">
                        <span className="opacity-80">Features</span>
                        <span className="opacity-80">Pricing</span>
                        <span className="opacity-80">Contact</span>
                      </nav>
                    </motion.div>
                  )}

                  {/* Hero Preview */}
                  {components.find((c) => c.id === "hero") && (
                    <motion.div
                      style={{
                        backgroundColor: components.find((c) => c.id === "hero")!.styles.backgroundColor,
                        color: components.find((c) => c.id === "hero")!.styles.textColor,
                        padding: `${components.find((c) => c.id === "hero")!.styles.padding}px`,
                        borderRadius: `${components.find((c) => c.id === "hero")!.styles.borderRadius}px`,
                        boxShadow: components.find((c) => c.id === "hero")!.styles.shadow
                          ? "0 4px 30px rgba(0,0,0,0.4)"
                          : "none",
                      }}
                      animate={components.find((c) => c.id === "hero")!.styles.animation ? { scale: [1, 1.01, 1] } : {}}
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                      className="text-center"
                    >
                      <h1
                        style={{ fontSize: `${components.find((c) => c.id === "hero")!.styles.fontSize}px` }}
                        className="font-bold mb-4"
                      >
                        Design to Code in Seconds
                      </h1>
                      <p className="opacity-70 text-lg max-w-2xl mx-auto">
                        Transform your Figma designs into production-ready React code
                      </p>
                    </motion.div>
                  )}

                  {/* Features Preview */}
                  {components.find((c) => c.id === "features") && (
                    <motion.div
                      style={{
                        backgroundColor: components.find((c) => c.id === "features")!.styles.backgroundColor,
                        color: components.find((c) => c.id === "features")!.styles.textColor,
                        padding: `${components.find((c) => c.id === "features")!.styles.padding}px`,
                      }}
                    >
                      <div className="grid grid-cols-3 gap-4">
                        {["Fast", "Accurate", "Responsive"].map((feature, i) => (
                          <motion.div
                            key={feature}
                            style={{
                              backgroundColor: "rgba(0,0,0,0.3)",
                              borderRadius: `${components.find((c) => c.id === "features")!.styles.borderRadius}px`,
                              padding: "20px",
                              boxShadow: components.find((c) => c.id === "features")!.styles.shadow
                                ? "0 4px 15px rgba(0,0,0,0.2)"
                                : "none",
                            }}
                            animate={
                              components.find((c) => c.id === "features")!.styles.animation ? { y: [0, -5, 0] } : {}
                            }
                            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: i * 0.2 }}
                            className="text-center"
                          >
                            <div
                              style={{ fontSize: `${components.find((c) => c.id === "features")!.styles.fontSize}px` }}
                              className="font-semibold"
                            >
                              {feature}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* CTA Preview */}
                  {components.find((c) => c.id === "cta") && (
                    <motion.div
                      style={{
                        backgroundColor: components.find((c) => c.id === "cta")!.styles.backgroundColor,
                        color: components.find((c) => c.id === "cta")!.styles.textColor,
                        padding: `${components.find((c) => c.id === "cta")!.styles.padding}px`,
                        margin: "20px",
                        borderRadius: `${components.find((c) => c.id === "cta")!.styles.borderRadius}px`,
                        boxShadow: components.find((c) => c.id === "cta")!.styles.shadow
                          ? "0 4px 30px rgba(16, 185, 129, 0.3)"
                          : "none",
                      }}
                      animate={components.find((c) => c.id === "cta")!.styles.animation ? { scale: [1, 1.02, 1] } : {}}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      className="text-center"
                    >
                      <h2
                        style={{ fontSize: `${components.find((c) => c.id === "cta")!.styles.fontSize}px` }}
                        className="font-bold mb-4"
                      >
                        Ready to Start?
                      </h2>
                      <button className="bg-white/20 px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-colors">
                        Get Started Free
                      </button>
                    </motion.div>
                  )}

                  {/* Footer Preview */}
                  {components.find((c) => c.id === "footer") && (
                    <div
                      style={{
                        backgroundColor: components.find((c) => c.id === "footer")!.styles.backgroundColor,
                        color: components.find((c) => c.id === "footer")!.styles.textColor,
                        padding: `${components.find((c) => c.id === "footer")!.styles.padding}px`,
                        fontSize: `${components.find((c) => c.id === "footer")!.styles.fontSize}px`,
                        boxShadow: components.find((c) => c.id === "footer")!.styles.shadow
                          ? "0 -4px 20px rgba(0,0,0,0.2)"
                          : "none",
                      }}
                      className="text-center"
                    >
                      <p>© 2026 Layoutrix. All rights reserved.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
