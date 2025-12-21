import Square from './Square';
import { calculateWinner } from '../utils/gameLogic.js';

export default function Board({ xIsNext, squares, onPlay, playerX, playerO }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  const currentPlayer = xIsNext ? playerX : playerO;
  const winnerName = winner === 'X' ? playerX : playerO;
  
  let status;
  if (winner) {
    status = `🎉 Winner: ${winnerName} 🎉`;
  } else {
    status = `Next player: ${currentPlayer} ${xIsNext ? '❌' : '⭕'}`;
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-2xl font-bold text-white bg-purple-600/80 px-8 py-3 rounded-full shadow-lg backdrop-blur">
        {status}
      </div>
      <div className="grid grid-cols-3 gap-3 bg-purple-500/30 p-4 rounded-2xl backdrop-blur shadow-2xl">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <Square key={i} value={squares[i]} onSquareClick={() => handleClick(i)} />
        ))}
      </div>
    </div>
  );
}