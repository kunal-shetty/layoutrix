"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RotateCcw, Trophy, Zap } from "lucide-react"

type Player = "X" | "O" | null
type Board = Player[]

export default function TicTacToeGame() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null))
  const [isPlayerTurn, setIsPlayerTurn] = useState(true)
  const [winner, setWinner] = useState<Player | "tie" | null>(null)
  const [playerScore, setPlayerScore] = useState(0)
  const [computerScore, setComputerScore] = useState(0)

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

  const makeComputerMove = (currentBoard: Board) => {
    const availableMoves = currentBoard
      .map((cell, index) => (cell === null ? index : null))
      .filter((val) => val !== null) as number[]

    if (availableMoves.length === 0) return currentBoard

    // Computer makes a random move
    const randomMove = availableMoves[Math.floor(Math.random() * availableMoves.length)]
    const newBoard = [...currentBoard]
    newBoard[randomMove] = "O"

    return newBoard
  }

  const handleCellClick = (index: number) => {
    if (board[index] || winner || !isPlayerTurn) return

    const newBoard = [...board]
    newBoard[index] = "X"
    setBoard(newBoard)

    const gameResult = checkWinner(newBoard)
    if (gameResult) {
      setWinner(gameResult)
      if (gameResult === "X") setPlayerScore((prev) => prev + 1)
      else if (gameResult === "O") setComputerScore((prev) => prev + 1)
      return
    }

    setIsPlayerTurn(false)
  }

  // Computer move effect
  useEffect(() => {
    if (!isPlayerTurn && !winner) {
      const timer = setTimeout(() => {
        const newBoard = makeComputerMove(board)
        setBoard(newBoard)

        const gameResult = checkWinner(newBoard)
        if (gameResult) {
          setWinner(gameResult)
          if (gameResult === "X") setPlayerScore((prev) => prev + 1)
          else if (gameResult === "O") setComputerScore((prev) => prev + 1)
        } else {
          setIsPlayerTurn(true)
        }
      }, 500)

      return () => clearTimeout(timer)
    }
  }, [isPlayerTurn, board, winner])

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsPlayerTurn(true)
    setWinner(null)
  }

  const resetScores = () => {
    setPlayerScore(0)
    setComputerScore(0)
    resetGame()
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center">
      <Card className="bg-white/5 dark:bg-black/20 border-cyan-300/30 dark:border-red-400/30 backdrop-blur-sm shadow-xl w-full max-w-md">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-white flex items-center justify-center text-xl">
            <Zap className="w-5 h-5 mr-2 text-cyan-400 dark:text-red-400" />
            Tic Tac Toe
          </CardTitle>

          {/* Score Display */}
          <div className="flex justify-between items-center mt-4 px-4">
            <div className="text-center">
              <div className="text-cyan-400 dark:text-red-400 font-bold text-lg">{playerScore}</div>
              <div className="text-white/70 text-sm">You (X)</div>
            </div>
            <div className="text-white/50 text-2xl font-bold">VS</div>
            <div className="text-center">
              <div className="text-purple-400 font-bold text-lg">{computerScore}</div>
              <div className="text-white/70 text-sm">AI (O)</div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Game Status */}
          <div className="text-center">
            {winner ? (
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="flex items-center justify-center space-x-2"
              >
                {winner === "tie" ? (
                  <span className="text-yellow-400 font-semibold">It's a tie! 🤝</span>
                ) : winner === "X" ? (
                  <>
                    <Trophy className="w-5 h-5 text-cyan-400 dark:text-red-400" />
                    <span className="text-cyan-400 dark:text-red-400 font-semibold">You won! 🎉</span>
                  </>
                ) : (
                  <span className="text-purple-400 font-semibold">AI wins! 🤖</span>
                )}
              </motion.div>
            ) : (
              <span className="text-white/70">{isPlayerTurn ? "Your turn" : "AI is thinking..."}</span>
            )}
          </div>

          {/* Game Board */}
          <div className="grid grid-cols-3 gap-2 p-4">
            {board.map((cell, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: cell ? 1 : 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCellClick(index)}
                className={`
                  aspect-square bg-white/10 dark:bg-black/20 rounded-lg border-2 
                  ${cell ? "border-white/30" : "border-cyan-400/50 dark:border-red-400/50 hover:border-cyan-400 dark:hover:border-red-400"}
                  flex items-center justify-center text-3xl font-bold transition-all
                  ${!cell && isPlayerTurn && !winner ? "cursor-pointer" : "cursor-not-allowed"}
                `}
                disabled={!!cell || !!winner || !isPlayerTurn}
              >
                {cell && (
                  <motion.span
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className={cell === "X" ? "text-cyan-400 dark:text-red-400" : "text-purple-400"}
                  >
                    {cell}
                  </motion.span>
                )}
              </motion.button>
            ))}
          </div>

          {/* Control Buttons */}
          <div className="flex space-x-2">
            <Button
              onClick={resetGame}
              variant="outline"
              className="flex-1 border-cyan-400/50 dark:border-red-400/50 text-cyan-400 dark:text-red-400 hover:bg-cyan-400/10 dark:hover:bg-red-400/10 bg-transparent"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              New Game
            </Button>
            <Button
              onClick={resetScores}
              variant="outline"
              className="flex-1 border-purple-400/50 text-purple-400 hover:bg-purple-400/10 bg-transparent"
            >
              Reset Scores
            </Button>
          </div>

          {/* Game Info */}
          <div className="text-center text-white/50 text-sm">
            <p>Play against our AI while your website generates!</p>
            <p className="text-xs mt-1">The AI plays randomly for a fair game 🎲</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
