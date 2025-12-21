export default function GameHistory({ history, onJumpTo }) {
  const moves = history.map((squares, move) => {
    const description = move > 0 ? `Go to move #${move}` : 'Go to game start';
    return (
      <li key={move} className="mb-2">
        <button 
          onClick={() => onJumpTo(move)}
          className="bg-white/80 hover:bg-white text-purple-600 font-semibold py-2 px-4 rounded-lg shadow hover:shadow-lg transition-all duration-200 w-full"
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className="bg-white/80 backdrop-blur rounded-xl p-6 shadow-xl">
      <h3 className="text-xl font-bold text-purple-600 mb-4">Game History</h3>
      <ol className="list-none">{moves}</ol>
    </div>
  );
}