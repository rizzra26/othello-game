import { EMPTY } from '../utils/gameLogic'
import Disc from './Disc'

export default function Cell({ value, isValid, isLast, isFlipping, showHints, onClick }) {
  const hasDisc   = value !== EMPTY
  const showHint  = isValid && showHints && !hasDisc

  return (
    <div
      onClick={isValid && !hasDisc ? onClick : undefined}
      className={[
        'w-14 h-14 border border-board-line flex items-center justify-center relative',
        'bg-board-green transition-colors duration-100',
        isValid && !hasDisc
          ? 'cursor-pointer board-cell-valid'
          : 'cursor-default',
        isLast ? 'ring-2 ring-inset ring-yellow-400/40' : '',
      ].join(' ')}
    >
      {hasDisc && (
        <Disc player={value} flipping={isFlipping} />
      )}

      {showHint && (
        <div className="w-3 h-3 rounded-full bg-white/30 pointer-events-none" />
      )}
    </div>
  )
}
