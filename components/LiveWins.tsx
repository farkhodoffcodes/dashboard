import React, { useRef, useEffect } from 'react';
import { LIVE_WINS } from '../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const LiveWins: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative group">
        <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-brand-accent hover:text-black text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
        >
            <ChevronLeft size={20} />
        </button>
        
        <div 
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4 pt-2 no-scrollbar scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
            {LIVE_WINS.map((win) => (
                <div key={win.id} className="min-w-[200px] sm:min-w-[240px] bg-[#181b21] rounded-xl p-3 border border-gray-800 flex items-center gap-3 hover:border-brand-accent/30 transition-colors cursor-default">
                    <img 
                        src={win.gameImage} 
                        alt={win.gameTitle} 
                        className="w-16 h-16 rounded-lg object-cover shadow-sm"
                    />
                    <div className="flex flex-col">
                        <span className="text-xs text-brand-purple font-semibold">{win.gameTitle}</span>
                        <span className="text-xs text-gray-400">{win.username}</span>
                        <span className="text-brand-accent font-bold text-sm">{win.currency}{win.amount.toFixed(2)}</span>
                    </div>
                </div>
            ))}
        </div>

        <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-brand-accent hover:text-black text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
        >
            <ChevronRight size={20} />
        </button>
    </div>
  );
};