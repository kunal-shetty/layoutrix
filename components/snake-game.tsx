"use client"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { Play, Pause, RotateCcw, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Position {
  x: number
  y: number
}

const GRID_SIZE = 20
const INITIAL_SNAKE = [{ x: 10, y: 10 }]
const INITIAL_FOOD = { x: 15, y: 15 }
const INITIAL_DIRECTION = { x: 0, y: -1 }

export default function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE)
  const [food, setFood] = useState<Position>(INITIAL_FOOD)
  const [direction, setDirection] = useState<Position>(INITIAL_DIRECTION)
  const [isPlaying, setIsPlaying] = useState(false)
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [highScore, setHighScore] = useState(0)

  useEffect(() => {
    const savedHighScore = localStorage.getItem("snakeHighScore")
    if (savedHighScore) {
      setHighScore(Number.parseInt(savedHighScore))
    }
  }, [])

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    }
    return newFood
  }, [])

  const resetGame = () => {
    setSnake(INITIAL_SNAKE)
    setFood(INITIAL_FOOD)
    setDirection(INITIAL_DIRECTION)
    setScore(0)
    setGameOver(false)
    setIsPlaying(false)
  }

  const moveSnake = useCallback(() => {
    if (!isPlaying || gameOver) return

    setSnake((currentSnake) => {
      const newSnake = [...currentSnake]
      const head = { ...newSnake[0] }

      head.x += direction.x
      head.y += direction.y

      // Check wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true)
        setIsPlaying(false)
        return currentSnake
      }

      // Check self collision
      if (newSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true)
        setIsPlaying(false)
        return currentSnake
      }

      newSnake.unshift(head)

      // Check food collision
      if (head.x === food.x && head.y === food.y) {
        const newScore = score + 10
        setScore(newScore)

        // Update high score
        if (newScore > highScore) {
          setHighScore(newScore)
          localStorage.setItem("snakeHighScore", newScore.toString())
        }

        setFood(generateFood())
      } else {
        newSnake.pop()
      }

      return newSnake
    })
  }, [direction, food, isPlaying, gameOver, generateFood, score, highScore])

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isPlaying) return

      switch (e.key.toLowerCase()) {
        case "arrowup":
        case "w":
          if (direction.y === 0) setDirection({ x: 0, y: -1 })
          break
        case "arrowdown":
        case "s":
          if (direction.y === 0) setDirection({ x: 0, y: 1 })
          break
        case "arrowleft":
        case "a":
          if (direction.x === 0) setDirection({ x: -1, y: 0 })
          break
        case "arrowright":
        case "d":
          if (direction.x === 0) setDirection({ x: 1, y: 0 })
          break
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [direction, isPlaying])

  useEffect(() => {
    const gameInterval = setInterval(moveSnake, 120)
    return () => clearInterval(gameInterval)
  }, [moveSnake])

  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-2xl mx-auto">
      <Card className="bg-white/5 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm shadow-2xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center text-xl">
              <Play className="w-6 h-6 mr-3 text-cyan-400 dark:text-red-400" />
              Snake Game
            </CardTitle>
            <div className="flex items-center space-x-6">
              <div className="text-cyan-300 dark:text-red-300 font-bold text-lg">Score: {score}</div>
              <div className="flex items-center text-yellow-400">
                <Trophy className="w-4 h-4 mr-1" />
                <span className="font-bold">Best: {highScore}</span>
              </div>
            </div>
          </div>
          <p className="text-cyan-100/70 dark:text-red-100/70">
            Play while your website generates! Use arrow keys to control the snake.
          </p>
        </CardHeader>
        <CardContent>
          <div className="mb-6 flex justify-center space-x-3">
            <Button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={gameOver}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:hover:from-red-600 dark:hover:to-blue-600 shadow-lg shadow-cyan-500/25 dark:shadow-red-500/25"
            >
              {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
              {isPlaying ? "Pause" : "Play"}
            </Button>
            <Button
              onClick={resetGame}
              variant="outline"
              className="border-cyan-400/60 dark:border-red-400/60 text-cyan-400 dark:text-red-400 hover:bg-cyan-400/10 dark:hover:bg-red-400/10 hover:text-cyan-300 dark:hover:text-red-300 bg-transparent"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>

          <div
            className="relative bg-gradient-to-br from-cyan-900/30 via-blue-900/30 to-teal-900/30 dark:from-red-900/30 dark:via-blue-900/30 dark:to-purple-900/30 border-2 border-cyan-400/40 dark:border-red-400/40 rounded-xl mx-auto shadow-inner backdrop-blur-sm"
            style={{
              width: `${GRID_SIZE * 20}px`,
              height: `${GRID_SIZE * 20}px`,
            }}
          >
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-10">
              {[...Array(GRID_SIZE)].map((_, i) => (
                <div key={i}>
                  <div
                    className="absolute border-cyan-400/20 dark:border-red-400/20"
                    style={{
                      left: 0,
                      right: 0,
                      top: `${i * 20}px`,
                      borderTopWidth: i === 0 ? 0 : "1px",
                    }}
                  />
                  <div
                    className="absolute border-cyan-400/20 dark:border-red-400/20"
                    style={{
                      top: 0,
                      bottom: 0,
                      left: `${i * 20}px`,
                      borderLeftWidth: i === 0 ? 0 : "1px",
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Snake */}
            {snake.map((segment, index) => (
              <motion.div
                key={index}
                className={`absolute ${
                  index === 0
                    ? "bg-gradient-to-r from-cyan-300 to-blue-300 dark:from-red-300 dark:to-blue-300 shadow-lg shadow-cyan-300/50 dark:shadow-red-300/50"
                    : "bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500"
                } rounded-sm border border-white/30`}
                style={{
                  left: `${segment.x * 20 + 1}px`,
                  top: `${segment.y * 20 + 1}px`,
                  width: "18px",
                  height: "18px",
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.1 }}
              />
            ))}

            {/* Food */}
            <motion.div
              className="absolute bg-gradient-to-r from-yellow-400 to-orange-400 dark:from-yellow-500 dark:to-red-500 rounded-full shadow-lg shadow-yellow-400/50 dark:shadow-red-500/50 border border-white/30"
              style={{
                left: `${food.x * 20 + 2}px`,
                top: `${food.y * 20 + 2}px`,
                width: "16px",
                height: "16px",
              }}
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 1,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />

            {/* Game Over Overlay */}
            {gameOver && (
              <motion.div
                className="absolute inset-0 bg-black/80 flex items-center justify-center rounded-xl backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="text-center text-white p-6">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}>
                    <h3 className="text-3xl font-bold mb-4">Game Over!</h3>
                    <div className="space-y-2 mb-6">
                      <p className="text-cyan-300 dark:text-red-300 text-xl">Final Score: {score}</p>
                      {score === highScore && score > 0 && (
                        <motion.p
                          className="text-yellow-400 font-bold flex items-center justify-center"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 0.5, repeat: 2 }}
                        >
                          <Trophy className="w-5 h-5 mr-2" />
                          New High Score!
                        </motion.p>
                      )}
                    </div>
                    <Button
                      onClick={resetGame}
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:hover:from-red-600 dark:hover:to-blue-600 shadow-lg"
                    >
                      Play Again
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </div>

          <div className="mt-6 text-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-cyan-300/70 dark:text-red-300/70">
              <div>↑↓←→ Arrow keys or WASD to move</div>
              <div>Eat food to grow and score points</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
