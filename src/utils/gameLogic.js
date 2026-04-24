export const EMPTY = 0
export const BLACK = 1
export const WHITE = 2

const DIRS = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1],           [0, 1],
  [1, -1],  [1, 0],  [1, 1],
]

export function createInitialBoard() {
  const board = Array.from({ length: 8 }, () => Array(8).fill(EMPTY))
  board[3][3] = WHITE
  board[3][4] = BLACK
  board[4][3] = BLACK
  board[4][4] = WHITE
  return board
}

function inBounds(r, c) {
  return r >= 0 && r < 8 && c >= 0 && c < 8
}

export function getFlips(board, r, c, player) {
  if (board[r][c] !== EMPTY) return []
  const opp = player === BLACK ? WHITE : BLACK
  const flips = []
  for (const [dr, dc] of DIRS) {
    let nr = r + dr
    let nc = c + dc
    const line = []
    while (inBounds(nr, nc) && board[nr][nc] === opp) {
      line.push([nr, nc])
      nr += dr
      nc += dc
    }
    if (line.length && inBounds(nr, nc) && board[nr][nc] === player) {
      flips.push(...line)
    }
  }
  return flips
}

export function getValidMoves(board, player) {
  const moves = []
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (getFlips(board, r, c, player).length > 0) {
        moves.push([r, c])
      }
    }
  }
  return moves
}

export function applyMove(board, r, c, player) {
  const flips = getFlips(board, r, c, player)
  if (flips.length === 0) return null

  const newBoard = board.map(row => [...row])
  newBoard[r][c] = player
  for (const [fr, fc] of flips) {
    newBoard[fr][fc] = player
  }
  return { newBoard, flips }
}

export function countDiscs(board) {
  let black = 0
  let white = 0
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === BLACK) black++
      else if (board[r][c] === WHITE) white++
    }
  }
  return { black, white }
}

export function opponent(player) {
  return player === BLACK ? WHITE : BLACK
}

export function getGameStatus(board, currentPlayer) {
  const currentMoves = getValidMoves(board, currentPlayer)
  if (currentMoves.length > 0) {
    return { status: 'playing', mustPass: false }
  }
  const oppMoves = getValidMoves(board, opponent(currentPlayer))
  if (oppMoves.length > 0) {
    return { status: 'playing', mustPass: true }
  }
  return { status: 'finished', mustPass: false }
}
