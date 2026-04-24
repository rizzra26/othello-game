import { BLACK, WHITE } from '../utils/gameLogic'

function PlayerTag({ player, score, isActive, isWinner }) {
  const isBlack = player === BLACK
  const label   = isBlack ? 'Hitam' : 'Putih'

  return (
    <div className={[
      'flex items-center gap-2 transition-opacity duration-200',
      !isActive && !isWinner ? 'opacity-40' : 'opacity-100',
    ].join(' ')}>
      {/* Active dot */}
      {isActive && (
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
      )}

      {/* Disc preview */}
      <div className={[
        'w-5 h-5 rounded-full flex-shrink-0',
        isBlack ? 'disc-black' : 'disc-white',
      ].join(' ')} />

      <span className="text-xs tracking-widest uppercase text-stone-300">{label}</span>

      <span className={[
        'text-xl font-mono font-bold tabular-nums',
        isActive ? 'text-white' : 'text-stone-400',
      ].join(' ')}>
        {score}
      </span>

      {isWinner && (
        <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold">
          Menang!
        </span>
      )}
    </div>
  )
}

export default function ScoreBar({ scores, currentPlayer, status, winner }) {
  const isFinished = status === 'finished'

  return (
    <div className="flex items-center gap-6 bg-stone-900 border border-stone-700/50 rounded-full px-7 py-3">
      <PlayerTag
        player={BLACK}
        score={scores.black}
        isActive={!isFinished && currentPlayer === BLACK}
        isWinner={isFinished && winner === BLACK}
      />
      <span className="text-stone-600 text-lg">—</span>
      <PlayerTag
        player={WHITE}
        score={scores.white}
        isActive={!isFinished && currentPlayer === WHITE}
        isWinner={isFinished && winner === WHITE}
      />
    </div>
  )
}
