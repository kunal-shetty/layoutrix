"use client"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Gamepad2 } from "lucide-react"

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT"
type Position = { x: number; y: number }

const GRID_SIZE = 20
const INITIAL_SNAKE = [{ x: 10, y: 10 }]
const INITIAL_FOOD = { x: 15, y: 15 }
const INITIAL_DIRECTION: Direction = "RIGHT"

export default function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE)
  const [food, setFood] = useState<Position>(INITIAL_FOOD)
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("snakeHighScore")
    if (saved) setHighScore(Number.parseInt(saved))
  }, [])

  const generateFood = useCallback((): Position => {
    let newFood: Position
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      }
    } while (snake.some((segment) => segment.x === newFood.x && segment.y === newFood.y))
    return newFood
  }, [snake])

  const resetGame = () => {
    setSnake(INITIAL_SNAKE)
    setFood(INITIAL_FOOD)
    setDirection(INITIAL_DIRECTION)
    setGameOver(false)
    setScore(0)
    setGameStarted(true)
  }

  const moveSnake = useCallback(() => {
    if (gameOver || !gameStarted) return

    setSnake((currentSnake) => {
      const newSnake = [...currentSnake]
      const head = { ...newSnake[0] }

      switch (direction) {
        case "UP":
          head.y -= 1
          break
        case "DOWN":
          head.y += 1
          break
        case "LEFT":
          head.x -= 1
          break
        case "RIGHT":
          head.x += 1
          break
      }

      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true)
        if (score > highScore) {
          setHighScore(score)
          localStorage.setItem("snakeHighScore", score.toString())
        }
        return currentSnake
      }

      if (newSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true)
        if (score > highScore) {
          setHighScore(score)
          localStorage.setItem("snakeHighScore", score.toString())
        }
        return currentSnake
      }

      newSnake.unshift(head)

      if (head.x === food.x && head.y === food.y) {
        setScore((prev) => prev + 10)
        setFood(generateFood())
      } else {
        newSnake.pop()
      }

      return newSnake
    })
  }, [direction, food, gameOver, gameStarted, generateFood, score, highScore])

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!gameStarted || gameOver) return

      const key = e.key.toLowerCase()

      switch (key) {
        case "w":
          if (direction !== "DOWN") setDirection("UP")
          break
        case "s":
          if (direction !== "UP") setDirection("DOWN")
          break
        case "a":
          if (direction !== "RIGHT") setDirection("LEFT")
          break
        case "d":
          if (direction !== "LEFT") setDirection("RIGHT")
          break
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [direction, gameStarted, gameOver])

  useEffect(() => {
    if (!gameStarted || gameOver) return
    const gameInterval = setInterval(moveSnake, 120)
    return () => clearInterval(gameInterval)
  }, [moveSnake, gameStarted, gameOver])

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg mx-auto">
      <Card className="bg-black/50 dark:bg-black/70 border-emerald-500/30 dark:border-red-500/30 backdrop-blur-sm">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-white text-xl flex items-center justify-center space-x-2">
            <Gamepad2 className="w-5 h-5 text-emerald-400 dark:text-red-400" />
            <span>Snake Game</span>
          </CardTitle>
          <div className="flex justify-center space-x-6 text-sm">
            <span className="text-emerald-300 dark:text-red-300">Score: {score}</span>
            <span className="text-emerald-400/60 dark:text-red-400/60">Best: {highScore}</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative bg-black/60 rounded-lg p-2 mx-auto" style={{ width: "fit-content" }}>
            <div
              className="grid gap-0 border-2 border-emerald-500/40 dark:border-red-500/40 rounded"
              style={{
                gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
                width: "320px",
                height: "320px",
              }}
            >
              {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
                const x = index % GRID_SIZE
                const y = Math.floor(index / GRID_SIZE)
                const isSnake = snake.some((segment) => segment.x === x && segment.y === y)
                const isHead = snake[0]?.x === x && snake[0]?.y === y
                const isFood = food.x === x && food.y === y

                return (
                  <div
                    key={index}
                    className={`aspect-square ${
                      isFood
                        ? "bg-red-500 rounded-full shadow-lg shadow-red-500/50"
                        : isSnake
                          ? isHead
                            ? "bg-gradient-to-r from-emerald-400 to-teal-500 dark:from-red-400 dark:to-blue-500 rounded shadow-lg"
                            : "bg-emerald-500/80 dark:bg-red-500/80 rounded-sm"
                          : "bg-gray-900/30"
                    }`}
                  />
                )
              })}
            </div>
          </div>

          <div className="text-center space-y-3">
            <div className="text-white/70 text-sm">
              Use{" "}
              <kbd className="px-2 py-1 bg-emerald-500/20 dark:bg-red-500/20 rounded text-emerald-400 dark:text-red-400 font-mono mx-1">
                W
              </kbd>
              <kbd className="px-2 py-1 bg-emerald-500/20 dark:bg-red-500/20 rounded text-emerald-400 dark:text-red-400 font-mono mx-1">
                A
              </kbd>
              <kbd className="px-2 py-1 bg-emerald-500/20 dark:bg-red-500/20 rounded text-emerald-400 dark:text-red-400 font-mono mx-1">
                S
              </kbd>
              <kbd className="px-2 py-1 bg-emerald-500/20 dark:bg-red-500/20 rounded text-emerald-400 dark:text-red-400 font-mono mx-1">
                D
              </kbd>
              keys to move
            </div>

            {!gameStarted ? (
              <Button
                onClick={resetGame}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-red-500 dark:to-blue-500 text-white px-8 py-3 glow-emerald dark:glow-cyber"
              >
                Start Game
              </Button>
            ) : gameOver ? (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="space-y-2">
                <div className="text-red-400 font-bold">Game Over! Score: {score}</div>
                <Button
                  onClick={resetGame}
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-red-500 dark:to-blue-500 text-white px-8 py-3 glow-emerald dark:glow-cyber"
                >
                  Play Again
                </Button>
              </motion.div>
            ) : (
              <div className="text-emerald-300/60 dark:text-red-300/60 text-sm">Game in progress...</div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
