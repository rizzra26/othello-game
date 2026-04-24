import { BLACK } from '../utils/gameLogic'

const COL_LABELS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']

export default function MoveHistory({ history }) {
  if (!history.length) return null

  return (
    <div className="w-full max-w-xs bg-stone-900 border border-stone-700/50 rounded-lg p-4">
      <h3 className="text-[10px] uppercase tracking-widest text-stone-500 mb-3">
        Riwayat Langkah
      </h3>
      <div className="flex flex-col gap-1 max-h-40 overflow-y-auto pr-1
        scrollbar-thin scrollbar-thumb-stone-700 scrollbar-track-transparent">
        {history.map((move, i) => (
          <div key={i} className="flex items-center gap-2 text-[11px] text-stone-400">
            <span className="text-stone-600 tabular-nums w-5 text-right">{i + 1}.</span>
            <div className={[
              'w-3 h-3 rounded-full flex-shrink-0',
              move.player === BLACK ? 'disc-black' : 'disc-white',
            ].join(' ')} />
            <span className="font-mono tracking-wider">
              {COL_LABELS[move.c]}{move.r + 1}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
