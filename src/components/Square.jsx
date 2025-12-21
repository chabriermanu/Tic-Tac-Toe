import { XMarkIcon } from '@heroicons/react/24/solid';
export default function Square({ value, onSquareClick }) {
  return (
    <button 
      className="w-24 h-24 bg-white/90 backdrop-blur border-4 border-purple-400 rounded-xl hover:bg-purple-100 hover:scale-105 flex items-center justify-center transition-all duration-200 shadow-lg hover:shadow-xl"
      onClick={onSquareClick}
    >
      {value === 'X' && <XMarkIcon className="w-16 h-16 text-red-500 drop-shadow-lg" />}
      {value === 'O' && <div className="w-16 h-16 border-[6px] border-blue-500 rounded-full drop-shadow-lg" />}
    </button>
  );
}