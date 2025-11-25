import React from 'react';
import { Play } from 'lucide-react';
import { Game } from '../types';

interface GameCardProps {
  game: Game;
}

export const GameCard: React.FC<GameCardProps> = ({ game }) => {
  return (
    <div className="group relative rounded-xl overflow-hidden cursor-pointer bg-[#181b21] aspect-[3/4] sm:aspect-[4/3] md:aspect-[3/2] lg:aspect-[4/3] transition-all hover:-translate-y-1">
      <img 
        src={game.image} 
        alt={game.title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
      />
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90"></div>

      {/* Badges */}
      <div className="absolute top-2 left-2 flex flex-col gap-1">
        {game.isHot && (
            <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-lg animate-pulse">HOT</span>
        )}
        {game.isNew && (
            <span className="bg-brand-accent text-black text-[10px] font-bold px-2 py-0.5 rounded shadow-lg">NEW</span>
        )}
      </div>

      {/* Hover Play Button */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="bg-brand-accent w-12 h-12 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.6)] transform scale-50 group-hover:scale-100 transition-transform">
            <Play fill="black" className="text-black ml-1" size={20} />
        </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-3">
        <div className="text-white font-bold text-sm truncate">{game.title}</div>
        <div className="text-gray-400 text-xs">{game.provider}</div>
      </div>
    </div>
  );
};