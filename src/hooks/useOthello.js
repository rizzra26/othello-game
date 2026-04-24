import { useState, useCallback } from 'react'
import {
  BLACK, WHITE,
  createInitialBoard,
  getFlips,
  getValidMoves,
  applyMove,
  countDiscs,
  opponent,
  getGameStatus,
} from '../utils/gameLogic'

export function useOthello() {
  const [board, setBoard]               = useState(() => createInitialBoard())
  const [currentPlayer, setCurrentPlayer] = useState(BLACK)
  const [flippedCells, setFlippedCells] = useState(new Set())
  const [status, setStatus]             = useState('playing')   // 'playing' | 'finished'
  const [mustPass, setMustPass]         = useState(false)
  const [lastMove, setLastMove]         = useState(null)
  const [scores, setScores]             = useState({ black: 2, white: 2 })
  const [moveHistory, setMoveHistory]   = useState([])
  const [showHints, setShowHints]       = useState(true)

  const validMoves = getValidMoves(board, currentPlayer)
  const validSet   = new Set(validMoves.map(([r, c]) => `${r},${c}`))

  const handleCellClick = useCallback((r, c) => {
    if (status !== 'playing' || mustPass) return
    const flips = getFlips(board, r, c, currentPlayer)
    if (!flips.length) return

    const result = applyMove(board, r, c, currentPlayer)
    if (!result) return

    const { newBoard, flips: flippedList } = result
    const flipSet = new Set(flippedList.map(([fr, fc]) => `${fr},${fc}`))

    setBoard(newBoard)
    setFlippedCells(flipSet)
    setLastMove([r, c])
    setScores(countDiscs(newBoard))
    setMoveHistory(prev => [...prev, { r, c, player: currentPlayer }])

    const nextPlayer = opponent(currentPlayer)
    const gameStatus = getGameStatus(newBoard, nextPlayer)

    if (gameStatus.status === 'finished') {
      setStatus('finished')
      setMustPass(false)
      setCurrentPlayer(nextPlayer)
    } else if (gameStatus.mustPass) {
      setMustPass(true)
      setCurrentPlayer(nextPlayer)
    } else {
      setMustPass(false)
      setCurrentPlayer(nextPlayer)
    }

    setTimeout(() => setFlippedCells(new Set()), 400)
  }, [board, currentPlayer, status, mustPass])

  const handlePass = useCallback(() => {
    if (!mustPass) return
    setMustPass(false)
    setCurrentPlayer(prev => opponent(prev))
  }, [mustPass])

  const resetGame = useCallback(() => {
    setBoard(createInitialBoard())
    setCurrentPlayer(BLACK)
    setFlippedCells(new Set())
    setStatus('playing')
    setMustPass(false)
    setLastMove(null)
    setScores({ black: 2, white: 2 })
    setMoveHistory([])
  }, [])

  const toggleHints = useCallback(() => setShowHints(v => !v), [])

  const winner = status === 'finished'
    ? scores.black > scores.white ? BLACK
    : scores.white > scores.black ? WHITE
    : null
    : null

  return {
    board,
    currentPlayer,
    flippedCells,
    status,
    mustPass,
    lastMove,
    scores,
    moveHistory,
    showHints,
    validSet,
    winner,
    handleCellClick,
    handlePass,
    resetGame,
    toggleHints,
  }
}
