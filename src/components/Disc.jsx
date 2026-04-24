import { BLACK } from '../utils/gameLogic'

export default function Disc({ player, flipping }) {
  const isBlack = player === BLACK

  return (
    <div
      className={[
        'w-11 h-11 rounded-full',
        isBlack ? 'disc-black' : 'disc-white',
        flipping ? 'animate-flip' : 'animate-popIn',
      ].join(' ')}
    />
  )
}
