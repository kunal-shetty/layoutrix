"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Palette, Settings, Save, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function CustomizePage() {
  const [customizations, setCustomizations] = useState({
    primaryColor: "#06b6d4",
    secondaryColor: "#3b82f6",
    accentColor: "#10b981",
    borderRadius: 12,
    spacing: 16,
    fontSize: 16,
    animations: true,
    shadows: true,
    gradients: true,
    glowEffects: true,
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 via-blue-900 to-emerald-900 dark:from-slate-900 dark:via-red-900 dark:to-blue-900">
      {/* Header */}
      <header className="p-6 border-b border-cyan-300/20 dark:border-red-400/20 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/">
            <Button
              variant="ghost"
              className="text-cyan-400 dark:text-red-400 hover:text-cyan-300 dark:hover:text-red-300"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-xl md:text-2xl font-bold text-white">Customize Your Website</h1>
          <div className="flex items-center space-x-4">
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:hover:from-red-600 dark:hover:to-blue-600 shadow-lg shadow-cyan-500/25 dark:shadow-red-500/25">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto p-4 md:p-6">
        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {/* Customization Panel */}
          <div className="lg:col-span-1">
            <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
              <Card className="bg-white/5 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm sticky top-6 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-white flex items-center text-xl">
                    <Palette className="w-6 h-6 mr-3 text-cyan-400 dark:text-red-400" />
                    Design Controls
                  </CardTitle>
                  <p className="text-cyan-100/70 dark:text-red-100/70">
                    Customize your website's appearance in real-time
                  </p>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Colors */}
                  <div className="space-y-6">
                    <h3 className="text-white font-semibold text-lg flex items-center">
                      <div className="w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-400 dark:from-red-400 dark:to-blue-400 rounded mr-2"></div>
                      Color Palette
                    </h3>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-cyan-300/90 dark:text-red-300/90 font-medium">Primary Color</Label>
                        <div className="flex items-center space-x-3">
                          <Input
                            type="color"
                            value={customizations.primaryColor}
                            onChange={(e) => setCustomizations((prev) => ({ ...prev, primaryColor: e.target.value }))}
                            className="h-12 w-16 bg-white/10 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 rounded-lg cursor-pointer"
                          />
                          <Input
                            type="text"
                            value={customizations.primaryColor}
                            onChange={(e) => setCustomizations((prev) => ({ ...prev, primaryColor: e.target.value }))}
                            className="flex-1 bg-white/10 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 text-white"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-cyan-300/90 dark:text-red-300/90 font-medium">Secondary Color</Label>
                        <div className="flex items-center space-x-3">
                          <Input
                            type="color"
                            value={customizations.secondaryColor}
                            onChange={(e) => setCustomizations((prev) => ({ ...prev, secondaryColor: e.target.value }))}
                            className="h-12 w-16 bg-white/10 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 rounded-lg cursor-pointer"
                          />
                          <Input
                            type="text"
                            value={customizations.secondaryColor}
                            onChange={(e) => setCustomizations((prev) => ({ ...prev, secondaryColor: e.target.value }))}
                            className="flex-1 bg-white/10 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 text-white"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-cyan-300/90 dark:text-red-300/90 font-medium">Accent Color</Label>
                        <div className="flex items-center space-x-3">
                          <Input
                            type="color"
                            value={customizations.accentColor}
                            onChange={(e) => setCustomizations((prev) => ({ ...prev, accentColor: e.target.value }))}
                            className="h-12 w-16 bg-white/10 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 rounded-lg cursor-pointer"
                          />
                          <Input
                            type="text"
                            value={customizations.accentColor}
                            onChange={(e) => setCustomizations((prev) => ({ ...prev, accentColor: e.target.value }))}
                            className="flex-1 bg-white/10 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 text-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Layout */}
                  <div className="space-y-6">
                    <h3 className="text-white font-semibold text-lg flex items-center">
                      <Settings className="w-4 h-4 mr-2 text-cyan-400 dark:text-red-400" />
                      Layout Settings
                    </h3>
                    <div className="space-y-4">
                      <div className="space-y-3">
                        <Label className="text-cyan-300/90 dark:text-red-300/90 font-medium">
                          Border Radius: {customizations.borderRadius}px
                        </Label>
                        <Slider
                          value={[customizations.borderRadius]}
                          onValueChange={(value) => setCustomizations((prev) => ({ ...prev, borderRadius: value[0] }))}
                          max={50}
                          step={1}
                          className="w-full"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-cyan-300/90 dark:text-red-300/90 font-medium">
                          Spacing: {customizations.spacing}px
                        </Label>
                        <Slider
                          value={[customizations.spacing]}
                          onValueChange={(value) => setCustomizations((prev) => ({ ...prev, spacing: value[0] }))}
                          max={50}
                          step={1}
                          className="w-full"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-cyan-300/90 dark:text-red-300/90 font-medium">
                          Font Size: {customizations.fontSize}px
                        </Label>
                        <Slider
                          value={[customizations.fontSize]}
                          onValueChange={(value) => setCustomizations((prev) => ({ ...prev, fontSize: value[0] }))}
                          min={12}
                          max={24}
                          step={1}
                          className="w-full"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Effects */}
                  <div className="space-y-6">
                    <h3 className="text-white font-semibold text-lg flex items-center">
                      <Zap className="w-4 h-4 mr-2 text-cyan-400 dark:text-red-400" />
                      Visual Effects
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-white/5 dark:bg-black/10 rounded-lg border border-cyan-300/20 dark:border-red-400/20">
                        <Label className="text-cyan-300/90 dark:text-red-300/90 font-medium">Animations</Label>
                        <Switch
                          checked={customizations.animations}
                          onCheckedChange={(checked) => setCustomizations((prev) => ({ ...prev, animations: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 dark:bg-black/10 rounded-lg border border-cyan-300/20 dark:border-red-400/20">
                        <Label className="text-cyan-300/90 dark:text-red-300/90 font-medium">Drop Shadows</Label>
                        <Switch
                          checked={customizations.shadows}
                          onCheckedChange={(checked) => setCustomizations((prev) => ({ ...prev, shadows: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 dark:bg-black/10 rounded-lg border border-cyan-300/20 dark:border-red-400/20">
                        <Label className="text-cyan-300/90 dark:text-red-300/90 font-medium">Gradients</Label>
                        <Switch
                          checked={customizations.gradients}
                          onCheckedChange={(checked) => setCustomizations((prev) => ({ ...prev, gradients: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 dark:bg-black/10 rounded-lg border border-cyan-300/20 dark:border-red-400/20">
                        <Label className="text-cyan-300/90 dark:text-red-300/90 font-medium">Glow Effects</Label>
                        <Switch
                          checked={customizations.glowEffects}
                          onCheckedChange={(checked) =>
                            setCustomizations((prev) => ({ ...prev, glowEffects: checked }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Live Preview */}
          <div className="lg:col-span-2">
            <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
              <Card className="bg-white/5 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-white flex items-center text-xl">
                    <Settings className="w-6 h-6 mr-3 text-cyan-400 dark:text-red-400" />
                    Live Preview
                  </CardTitle>
                  <p className="text-cyan-100/70 dark:text-red-100/70">See your changes applied in real-time</p>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="h-[700px] rounded-xl overflow-hidden">
                    <motion.div
                      className="h-full p-12"
                      style={{
                        background: customizations.gradients
                          ? `linear-gradient(135deg, ${customizations.primaryColor}, ${customizations.secondaryColor})`
                          : customizations.primaryColor,
                        boxShadow: customizations.glowEffects ? `0 0 50px ${customizations.primaryColor}20` : "none",
                      }}
                      animate={customizations.animations ? { scale: [1, 1.01, 1] } : {}}
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                    >
                      <div className="text-center text-white h-full flex flex-col justify-center">
                        <motion.h1
                          className="text-5xl font-bold mb-8"
                          style={{
                            fontSize: `${customizations.fontSize * 3}px`,
                            textShadow: customizations.glowEffects ? "0 0 20px rgba(255,255,255,0.5)" : "none",
                          }}
                        >
                          Your Customized Website
                        </motion.h1>
                        <motion.p
                          className="text-xl opacity-90 mb-12 max-w-2xl mx-auto leading-relaxed"
                          style={{ fontSize: `${customizations.fontSize + 4}px` }}
                        >
                          Watch your design come to life as you customize colors, spacing, and effects in real-time!
                        </motion.p>
                        <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto">
                          {[...Array(3)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="h-32 bg-white/20 backdrop-blur-sm border border-white/30"
                              style={{
                                borderRadius: `${customizations.borderRadius}px`,
                                margin: `${customizations.spacing / 4}px`,
                                boxShadow: customizations.shadows ? "0 20px 40px rgba(0,0,0,0.3)" : "none",
                                background: customizations.gradients
                                  ? `linear-gradient(45deg, ${customizations.accentColor}40, ${customizations.secondaryColor}40)`
                                  : `${customizations.accentColor}40`,
                              }}
                              animate={
                                customizations.animations
                                  ? {
                                      y: [0, -15, 0],
                                      rotateY: [0, 5, 0],
                                    }
                                  : {}
                              }
                              transition={{
                                duration: 2.5,
                                repeat: Number.POSITIVE_INFINITY,
                                delay: i * 0.3,
                              }}
                            >
                              <div className="h-full flex items-center justify-center">
                                <div
                                  className="w-12 h-12 bg-white/30 flex items-center justify-center text-white font-bold text-xl"
                                  style={{ borderRadius: `${customizations.borderRadius / 2}px` }}
                                >
                                  {i + 1}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
