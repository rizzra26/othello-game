import { BLACK, WHITE } from '../utils/gameLogic'

export default function StatusBar({ currentPlayer, status, mustPass, winner, validSet }) {
  const isFinished = status === 'finished'
  const moveCount  = validSet.size
  const playerName = currentPlayer === BLACK ? 'Hitam' : 'Putih'

  if (isFinished) {
    const msg = winner === null
      ? 'Seri! Permainan selesai.'
      : `${winner === BLACK ? 'Hitam' : 'Putih'} menang!`
    return (
      <p className="text-sm tracking-widest uppercase text-amber-400 font-bold animate-fadeIn">
        {msg}
      </p>
    )
  }

  if (mustPass) {
    return (
      <p className="text-sm tracking-widest uppercase text-rose-400 animate-fadeIn">
        {playerName} tidak punya langkah — harus pass
      </p>
    )
  }

  return (
    <p className="text-xs tracking-widest uppercase text-stone-500 animate-fadeIn">
      Giliran {playerName} · {moveCount} langkah tersedia
    </p>
  )
}
