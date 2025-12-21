export default function PlayerForm({ playerX, setPlayerX, playerO, setPlayerO, onStartGame }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="bg-white/90 backdrop-blur rounded-2xl p-8 shadow-2xl max-w-md w-full">
        <h1 className="text-3xl font-bold text-purple-600 mb-6 text-center">
          Tic-Tac-Toe 🎮
        </h1>
        <form onSubmit={onStartGame} className="space-y-4">
          <div>
            <label className="block text-purple-700 font-semibold mb-2">
              Player X ❌
            </label>
            <input
              type="text"
              value={playerX}
              onChange={(e) => setPlayerX(e.target.value)}
              placeholder="Enter name for Player X"
              className="w-full px-4 py-2 border-2 border-purple-300 rounded-lg focus:outline-none focus:border-purple-500"
              required
            />
          </div>
          <div>
            <label className="block text-purple-700 font-semibold mb-2">
              Player O ⭕
            </label>
            <input
              type="text"
              value={playerO}
              onChange={(e) => setPlayerO(e.target.value)}
              placeholder="Enter name for Player O"
              className="w-full px-4 py-2 border-2 border-purple-300 rounded-lg focus:outline-none focus:border-purple-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Start Game 🚀
          </button>
        </form>
      </div>
    </div>
  );
}