import React from 'react';
import { GameCard } from './GameCard';
import { GAMES } from '../constants';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export const GameGrid: React.FC = () => {
  return (
    <div className="relative">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {GAMES.map((game) => (
                <GameCard key={game.id} game={game} />
            ))}
        </div>
        
        <div className="flex justify-end mt-4 gap-2">
            <button className="bg-[#181b21] p-2 rounded hover:bg-gray-700 text-gray-400">
                <ChevronLeft size={16} />
            </button>
            <button className="bg-brand-accent p-2 rounded text-black font-bold flex items-center gap-1 text-xs px-4">
                VIEW ALL
            </button>
        </div>
    </div>
  );
};