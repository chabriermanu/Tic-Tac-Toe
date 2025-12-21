import { useState } from 'react';
import Board from './components/Board';
import PlayerForm from './components/PlayerForm';
import GameHistory from './components/GameHistory';

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [playerX, setPlayerX] = useState('');
  const [playerO, setPlayerO] = useState('');
  const [gameStarted, setGameStarted] = useState(false);
  
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function startGame(e) {
    e.preventDefault();
    if (playerX.trim() && playerO.trim()) {
      setGameStarted(true);
    }
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
    setGameStarted(false);
    setPlayerX('');
    setPlayerO('');
  }

  if (!gameStarted) {
    return (
      <PlayerForm
        playerX={playerX}
        setPlayerX={setPlayerX}
        playerO={playerO}
        setPlayerO={setPlayerO}
        onStartGame={startGame}
      />
    );
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex gap-4 items-center bg-white/80 backdrop-blur px-6 py-3 rounded-full shadow-lg">
        <div className="text-center">
          <p className="text-sm text-purple-600 font-semibold">Player X</p>
          <p className="font-bold text-red-500">{playerX}</p>
        </div>
        <div className="w-px h-10 bg-purple-300"></div>
        <div className="text-center">
          <p className="text-sm text-purple-600 font-semibold">Player O</p>
          <p className="font-bold text-blue-500">{playerO}</p>
        </div>
      </div>
      
      <Board 
        xIsNext={xIsNext} 
        squares={currentSquares} 
        onPlay={handlePlay}
        playerX={playerX}
        playerO={playerO}
      />
      
      <GameHistory history={history} onJumpTo={jumpTo} />
      
      <button
        onClick={resetGame}
        className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
      >
        New Game 🔄
      </button>
    </div>
  );
}