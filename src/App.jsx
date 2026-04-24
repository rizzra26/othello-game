import { useOthello } from './hooks/useOthello'
import Board       from './components/Board'
import ScoreBar    from './components/ScoreBar'
import StatusBar   from './components/StatusBar'
import Controls    from './components/Controls'
import MoveHistory from './components/MoveHistory'

export default function App() {
  const game = useOthello()

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col items-center justify-center gap-6 px-4 py-10">

      {/* Header */}
      <div className="text-center">
        <h1 className="font-serif text-4xl font-bold tracking-[0.12em] uppercase text-stone-100">
          Othello
        </h1>
        <p className="text-[10px] tracking-[0.2em] uppercase text-stone-600 mt-1">
          Reversi · Board Game
        </p>
      </div>

      {/* Score */}
      <ScoreBar
        scores={game.scores}
        currentPlayer={game.currentPlayer}
        status={game.status}
        winner={game.winner}
      />

      {/* Status */}
      <StatusBar
        currentPlayer={game.currentPlayer}
        status={game.status}
        mustPass={game.mustPass}
        winner={game.winner}
        validSet={game.validSet}
      />

      {/* Board */}
      <Board
        board={game.board}
        validSet={game.validSet}
        flippedCells={game.flippedCells}
        lastMove={game.lastMove}
        showHints={game.showHints}
        onCellClick={game.handleCellClick}
      />

      {/* Controls */}
      <Controls
        showHints={game.showHints}
        mustPass={game.mustPass}
        status={game.status}
        onNewGame={game.resetGame}
        onToggleHints={game.toggleHints}
        onPass={game.handlePass}
      />

      {/* Move History */}
      <MoveHistory history={game.moveHistory} />

      {/* Footer */}
      <p className="text-[9px] uppercase tracking-widest text-stone-700">
        Klik kotak valid untuk menempatkan bidak
      </p>
    </div>
  )
}
