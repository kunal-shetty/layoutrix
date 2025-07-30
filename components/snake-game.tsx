"use client"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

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
  const [gameStarted, setGameStarted] = useState(false)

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

      // Move head based on direction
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

      // Check wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true)
        return currentSnake
      }

      // Check self collision
      if (newSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true)
        return currentSnake
      }

      newSnake.unshift(head)

      // Check food collision
      if (head.x === food.x && head.y === food.y) {
        setScore((prev) => prev + 10)
        setFood(generateFood())
      } else {
        newSnake.pop()
      }

      return newSnake
    })
  }, [direction, food, gameOver, gameStarted, generateFood])

  // Handle keyboard input (WASD)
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

  // Game loop
  useEffect(() => {
    if (!gameStarted || gameOver) return

    const gameInterval = setInterval(moveSnake, 150)
    return () => clearInterval(gameInterval)
  }, [moveSnake, gameStarted, gameOver])

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl mx-auto">
      <Card className="bg-white/10 dark:bg-black/30 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm shadow-xl">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-white text-xl flex items-center justify-center space-x-2">
            <span>🐍</span>
            <span>Snake Game</span>
          </CardTitle>
          <div className="flex justify-center space-x-6 text-lg">
            <span className="text-cyan-300 dark:text-red-300">Score: {score}</span>
            {gameOver && <span className="text-red-400 font-bold">Game Over!</span>}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="relative bg-black/50 rounded-lg p-4 mx-auto" style={{ width: "fit-content" }}>
            <div
              className="grid gap-0 border-2 border-cyan-400/50 dark:border-red-400/50 rounded"
              style={{
                gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
                width: "400px",
                height: "400px",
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
                    className={`aspect-square border border-gray-800/30 ${
                      isFood
                        ? "bg-red-500 rounded-full shadow-lg shadow-red-500/50"
                        : isSnake
                          ? isHead
                            ? "bg-gradient-to-r from-cyan-400 to-blue-500 dark:from-red-400 dark:to-blue-500 rounded shadow-lg"
                            : "bg-cyan-500/80 dark:bg-red-500/80 rounded-sm"
                          : "bg-gray-900/20"
                    }`}
                  />
                )
              })}
            </div>
          </div>

          <div className="text-center space-y-4">
            <div className="text-white/80 text-sm">
              Use <kbd className="px-2 py-1 bg-white/20 rounded text-cyan-400 dark:text-red-400 font-mono">W A S D</kbd>{" "}
              keys to control the snake
            </div>

            {!gameStarted ? (
              <Button
                onClick={resetGame}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:hover:from-red-600 dark:hover:to-blue-600 text-white px-8 py-3 text-lg shadow-lg"
              >
                Start Game
              </Button>
            ) : gameOver ? (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="space-y-3">
                <div className="text-white text-lg">Final Score: {score}</div>
                <Button
                  onClick={resetGame}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:hover:from-red-600 dark:hover:to-blue-600 text-white px-8 py-3 text-lg shadow-lg"
                >
                  Play Again
                </Button>
              </motion.div>
            ) : (
              <div className="text-cyan-300/80 dark:text-red-300/80">Game in progress... Use WASD to move!</div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
