import React from 'react';
import { Menu, MessageSquare, Bell } from 'lucide-react';

interface HeaderProps {
    onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header className="flex items-center justify-between p-4 md:px-8 border-b border-gray-800 bg-[#0f1115]/95 backdrop-blur z-40 sticky top-0">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden text-white hover:text-brand-accent"
        >
          <Menu size={24} />
        </button>
        {/* Mobile Logo */}
        <div className="md:hidden flex items-center gap-2">
            <div className="w-6 h-6 rounded border border-white flex items-center justify-center font-bold text-white text-xs">U</div>
            <span className="font-bold text-white">CASINO</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-gray-400 hover:text-white relative hidden sm:block">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="text-gray-400 hover:text-white hidden sm:block">
            <MessageSquare size={20} />
        </button>
        
        <div className="h-6 w-px bg-gray-700 hidden sm:block"></div>

        <button className="text-xs sm:text-sm font-bold text-gray-300 hover:text-white px-3 py-2 transition-colors uppercase tracking-wide">
            Log In
        </button>
        <button className="bg-brand-accent hover:bg-brand-accentHover text-black text-xs sm:text-sm font-extrabold px-5 py-2 rounded-lg shadow-lg shadow-brand-accent/20 transition-all uppercase tracking-wide">
            Sign Up
        </button>
      </div>
    </header>
  );
};