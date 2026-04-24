export default function Controls({ showHints, mustPass, status, onNewGame, onToggleHints, onPass }) {
  const isFinished = status === 'finished'

  return (
    <div className="flex items-center gap-3 flex-wrap justify-center">
      <button
        onClick={onNewGame}
        className="font-mono text-[11px] tracking-widest uppercase px-5 py-2
          bg-stone-100 text-stone-900 rounded-md
          hover:bg-white transition-colors duration-150 font-medium"
      >
        Mulai Baru
      </button>

      {!isFinished && (
        <button
          onClick={onToggleHints}
          className="font-mono text-[11px] tracking-widest uppercase px-5 py-2
            border border-stone-600 text-stone-300 rounded-md
            hover:bg-stone-800 transition-colors duration-150"
        >
          {showHints ? 'Sembunyikan Hint' : 'Tampilkan Hint'}
        </button>
      )}

      {mustPass && !isFinished && (
        <button
          onClick={onPass}
          className="font-mono text-[11px] tracking-widest uppercase px-5 py-2
            border border-rose-600 text-rose-400 rounded-md
            hover:bg-rose-900/30 transition-colors duration-150 animate-fadeIn"
        >
          Lewati Giliran
        </button>
      )}
    </div>
  )
}
