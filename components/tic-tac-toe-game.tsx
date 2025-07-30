"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type Player = "X" | "O" | null
type Board = Player[]

export default function TicTacToeGame() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null))
  const [isPlayerTurn, setIsPlayerTurn] = useState(true)
  const [winner, setWinner] = useState<Player | "tie" | null>(null)
  const [gameActive, setGameActive] = useState(true)

  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columns
    [0, 4, 8],
    [2, 4, 6], // diagonals
  ]

  const checkWinner = (currentBoard: Board): Player | "tie" | null => {
    // Check for winner
    for (const combination of winningCombinations) {
      const [a, b, c] = combination
      if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
        return currentBoard[a]
      }
    }

    // Check for tie
    if (currentBoard.every((cell) => cell !== null)) {
      return "tie"
    }

    return null
  }

  const makePlayerMove = (index: number) => {
    if (board[index] || !isPlayerTurn || !gameActive) return

    const newBoard = [...board]
    newBoard[index] = "X"
    setBoard(newBoard)
    setIsPlayerTurn(false)

    const gameResult = checkWinner(newBoard)
    if (gameResult) {
      setWinner(gameResult)
      setGameActive(false)
    }
  }

  const makeComputerMove = () => {
    const availableMoves = board
      .map((cell, index) => (cell === null ? index : null))
      .filter((val) => val !== null) as number[]

    if (availableMoves.length === 0 || !gameActive) return

    // Random move
    const randomIndex = Math.floor(Math.random() * availableMoves.length)
    const computerMove = availableMoves[randomIndex]

    setTimeout(() => {
      const newBoard = [...board]
      newBoard[computerMove] = "O"
      setBoard(newBoard)
      setIsPlayerTurn(true)

      const gameResult = checkWinner(newBoard)
      if (gameResult) {
        setWinner(gameResult)
        setGameActive(false)
      }
    }, 500)
  }

  useEffect(() => {
    if (!isPlayerTurn && gameActive && !winner) {
      makeComputerMove()
    }
  }, [isPlayerTurn, gameActive, board])

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsPlayerTurn(true)
    setWinner(null)
    setGameActive(true)
  }

  const getStatusMessage = () => {
    if (winner === "X") return "🎉 You Win!"
    if (winner === "O") return "🤖 Computer Wins!"
    if (winner === "tie") return "🤝 It's a Tie!"
    if (!isPlayerTurn) return "🤖 Computer's Turn..."
    return "🎯 Your Turn"
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md mx-auto">
      <Card className="bg-white/10 dark:bg-black/30 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm shadow-xl">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-white text-xl">🎮 Tic Tac Toe</CardTitle>
          <p className="text-cyan-300/90 dark:text-red-300/90 text-lg font-medium">{getStatusMessage()}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-3 gap-2 aspect-square max-w-xs mx-auto">
            {board.map((cell, index) => (
              <motion.button
                key={index}
                onClick={() => makePlayerMove(index)}
                disabled={!gameActive || !isPlayerTurn || cell !== null}
                className="aspect-square bg-white/20 dark:bg-black/40 border-2 border-cyan-400/50 dark:border-red-400/50 rounded-lg flex items-center justify-center text-3xl font-bold text-white hover:bg-white/30 dark:hover:bg-black/50 transition-all duration-200 disabled:cursor-not-allowed"
                whileHover={{ scale: cell === null && gameActive && isPlayerTurn ? 1.05 : 1 }}
                whileTap={{ scale: 0.95 }}
              >
                {cell === "X" && <span className="text-cyan-400 dark:text-red-400">✕</span>}
                {cell === "O" && <span className="text-emerald-400 dark:text-blue-400">◯</span>}
              </motion.button>
            ))}
          </div>

          <div className="text-center space-y-4">
            <div className="flex justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-cyan-400 dark:text-red-400 text-lg">✕</span>
                <span className="text-white/80">You</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-emerald-400 dark:text-blue-400 text-lg">◯</span>
                <span className="text-white/80">Computer</span>
              </div>
            </div>

            {winner && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="space-y-3">
                <Button
                  onClick={resetGame}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 dark:from-red-500 dark:to-blue-500 hover:from-cyan-600 hover:to-blue-600 dark:hover:from-red-600 dark:hover:to-blue-600 text-white px-6 py-2 shadow-lg"
                >
                  Play Again
                </Button>
              </motion.div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
