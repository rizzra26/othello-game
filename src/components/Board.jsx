import Cell from './Cell'
import { EMPTY } from '../utils/gameLogic'

const COL_LABELS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
const ROW_LABELS = ['1', '2', '3', '4', '5', '6', '7', '8']

export default function Board({
  board,
  validSet,
  flippedCells,
  lastMove,
  showHints,
  onCellClick,
}) {
  return (
    <div className="select-none">
      {/* Column labels */}
      <div className="flex pl-5">
        {COL_LABELS.map(l => (
          <div key={l} className="w-14 text-center text-[10px] tracking-widest text-stone-500 pb-1">
            {l}
          </div>
        ))}
      </div>

      <div className="flex">
        {/* Row labels */}
        <div className="flex flex-col">
          {ROW_LABELS.map(l => (
            <div key={l} className="w-5 h-14 flex items-center justify-center text-[10px] tracking-widest text-stone-500">
              {l}
            </div>
          ))}
        </div>

        {/* Board grid */}
        <div className="border border-stone-700/60 rounded-sm overflow-hidden shadow-2xl">
          <div className="grid grid-cols-8">
            {board.map((row, r) =>
              row.map((cell, c) => {
                const key = `${r},${c}`
                return (
                  <Cell
                    key={key}
                    value={cell}
                    isValid={validSet.has(key)}
                    isLast={lastMove && lastMove[0] === r && lastMove[1] === c}
                    isFlipping={flippedCells.has(key)}
                    showHints={showHints}
                    onClick={() => onCellClick(r, c)}
                  />
                )
              })
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
