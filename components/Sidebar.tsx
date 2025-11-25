import React from 'react';
import { 
  Search, 
  ChevronRight, 
  Menu, 
  X, 
  Bitcoin,
  Smartphone,
  Gamepad
} from 'lucide-react';
import { SIDEBAR_LINKS, FOOTER_LINKS } from '../constants';
import { PageView } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: PageView;
  onNavigate: (view: PageView) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, currentView, onNavigate }) => {
  
  const handleNavClick = (view: PageView) => {
    onNavigate(view);
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      <aside 
        className={`
          fixed inset-y-0 left-0 z-50 w-72 bg-[#0f1115] border-r border-gray-800 transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          md:relative md:translate-x-0
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo Area */}
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('dashboard')}>
              <div className="w-8 h-8 rounded-lg bg-transparent border-2 border-white flex items-center justify-center font-bold text-white text-xl">
                U
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">CASINO</span>
            </div>
            <button onClick={onClose} className="md:hidden text-gray-400 hover:text-white">
              <X size={24} />
            </button>
          </div>

          {/* Toggle Switch */}
          <div className="px-6 mb-6">
            <div className="bg-[#181b21] rounded-full p-1 flex">
              <button 
                onClick={() => handleNavClick('dashboard')}
                className={`flex-1 py-2 rounded-full font-bold text-sm shadow-md transition-all ${currentView === 'dashboard' ? 'bg-brand-accent text-black' : 'text-gray-400 hover:text-white'}`}
              >
                Games
              </button>
              <button 
                onClick={() => handleNavClick('sportsbook')}
                className={`flex-1 py-2 rounded-full font-bold text-sm transition-all ${currentView === 'sportsbook' ? 'bg-brand-accent text-black shadow-md' : 'text-gray-400 hover:text-white'}`}
              >
                Sport
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="px-6 mb-6">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-hover:text-brand-accent transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Browse games" 
                className="w-full bg-[#181b21] text-sm text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-brand-accent placeholder-gray-600 transition-all border border-transparent focus:border-brand-accent/30"
              />
            </div>
          </div>

          {/* Scrollable Nav Content */}
          <div className="flex-1 overflow-y-auto px-6 space-y-8 pb-8 custom-scrollbar">
             {/* Categories */}
             <div>
                <button className="w-full flex items-center justify-between text-gray-300 hover:text-white mb-2 group">
                   <span className="flex items-center gap-3 text-sm font-semibold">
                      <span className="w-1 h-4 bg-gray-600 rounded-full group-hover:bg-brand-accent transition-colors"></span>
                      Game categories
                   </span>
                   <ChevronRight size={16} className="text-gray-600 group-hover:text-white transition-colors" />
                </button>
             </div>

             {/* Promotions Section */}
             <div>
                <div className="flex items-center justify-between mb-4">
                   <h3 className="text-white font-bold text-sm">Promotions</h3>
                   <span 
                     className="text-xs text-brand-accent cursor-pointer hover:underline"
                     onClick={() => handleNavClick('bonuses')}
                   >
                     MORE →
                   </span>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-6">
                   <div 
                     onClick={() => handleNavClick('crypto')}
                     className="bg-[#181b21] p-3 rounded-xl border border-gray-800 hover:border-brand-accent/50 cursor-pointer transition-all group"
                   >
                      <div className="bg-purple-900/30 w-8 h-8 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                         <Bitcoin className="text-purple-400" size={18}/>
                      </div>
                      <div className="text-xs font-bold text-white leading-tight">Crypto<br/><span className="text-gray-500 font-normal">payment..</span></div>
                   </div>
                    <div 
                      onClick={() => handleNavClick('mobile')}
                      className="bg-[#181b21] p-3 rounded-xl border border-gray-800 hover:border-brand-accent/50 cursor-pointer transition-all group"
                    >
                      <div className="bg-blue-900/30 w-8 h-8 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                         <Smartphone className="text-blue-400" size={18}/>
                      </div>
                      <div className="text-xs font-bold text-white leading-tight">Mobile<br/><span className="text-gray-500 font-normal">deposit</span></div>
                   </div>
                    <div 
                      onClick={() => handleNavClick('wheel')}
                      className="bg-gradient-to-br from-brand-accent to-green-600 p-3 rounded-xl col-span-2 cursor-pointer relative overflow-hidden group"
                    >
                      <div className="relative z-10 flex items-center justify-between">
                         <div>
                            <div className="text-black font-bold text-sm">Wheel of Fortune</div>
                            <div className="text-black/70 text-xs">Spin and win!</div>
                         </div>
                         <Gamepad className="text-black animate-pulse" size={24} />
                      </div>
                      <div className="absolute right-0 top-0 w-16 h-16 bg-white/20 rounded-full blur-xl -translate-y-1/2 translate-x-1/4"></div>
                   </div>
                </div>
             </div>

             {/* Main Links */}
             <div className="space-y-1">
                {SIDEBAR_LINKS.map((link, idx) => (
                   <button 
                      key={idx} 
                      onClick={() => handleNavClick(link.id)}
                      className={`
                         w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all
                         ${currentView === link.id ? 'bg-[#181b21] text-brand-accent' : 'text-gray-400 hover:text-white hover:bg-[#181b21]'}
                      `}
                   >
                      {link.icon}
                      {link.label}
                   </button>
                ))}
             </div>

             <div className="h-px bg-gray-800 w-full my-4"></div>

             {/* Footer Links */}
             <div className="space-y-1">
                {FOOTER_LINKS.map((link, idx) => (
                   <button 
                      key={idx} 
                      onClick={() => handleNavClick(link.id)}
                      className={`
                        w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all
                        ${currentView === link.id ? 'bg-[#181b21] text-white' : 'text-gray-400 hover:text-white hover:bg-[#181b21]'}
                      `}
                   >
                      {link.icon}
                      {link.label}
                   </button>
                ))}
             </div>
             
             {/* Lang */}
             <div className="flex items-center gap-2 px-3 pt-4 cursor-pointer hover:opacity-80">
                <img src="https://flagcdn.com/w20/gb.png" alt="English" className="w-5 rounded-sm" />
                <span className="text-sm font-medium text-gray-300">English</span>
             </div>
          </div>
        </div>
      </aside>
    </>
  );
};