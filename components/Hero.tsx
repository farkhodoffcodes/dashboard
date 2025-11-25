import React from 'react';
import { Twitter, Disc, CircuitBoard } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative w-full rounded-3xl overflow-hidden bg-[#181b21] min-h-[400px] flex items-center">
      {/* Background Image / Gradient */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 opacity-40"
        style={{ backgroundImage: `url('https://picsum.photos/seed/cyberpunk/1200/600')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-[#0f1115] to-transparent z-10"></div>

      {/* Content */}
      <div className="relative z-20 px-8 md:px-16 py-12 w-full flex flex-col md:flex-row items-center justify-between">
        
        <div className="max-w-xl space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl border-2 border-white flex items-center justify-center font-bold text-white text-2xl">
                U
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-wide">CASINO</h1>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-gray-200 leading-tight">
            Your Luck, <br />
            <span className="text-brand-accent">Your Game,</span> <br />
            Your Win.
          </h2>

          <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <button className="bg-brand-accent hover:bg-brand-accentHover text-black text-sm font-extrabold py-4 px-10 rounded-xl shadow-[0_0_20px_rgba(57,255,20,0.4)] transition-all transform hover:scale-105">
              REGISTER NOW
            </button>
            
            <div className="flex items-center gap-4 text-gray-400">
              <span className="text-xs font-semibold uppercase tracking-wider">OR USE</span>
              <div className="flex gap-3">
                <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
                <a href="#" className="hover:text-white transition-colors"><Disc size={20} /></a> 
                {/* Disc as Discord placeholder */}
                <a href="#" className="hover:text-white transition-colors"><CircuitBoard size={20} /></a>
              </div>
            </div>
          </div>
        </div>

        {/* Mascot / 3D Character */}
        <div className="hidden lg:block relative w-[450px] h-[450px]">
           {/* Glow Effect behind mascot */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-brand-accent/20 rounded-full blur-[80px]"></div>
           
           {/* 3D Panda Character */}
           <img 
            src="https://cdn.pixabay.com/photo/2024/02/26/19/39/panda-8598715_1280.png" 
            alt="3D Panda Mascot"
            className="w-full h-full object-contain relative z-10 drop-shadow-2xl transform hover:scale-105 transition-transform duration-500 animate-in slide-in-from-right-10 fade-in duration-1000"
            style={{ 
              filter: "drop-shadow(0 0 20px rgba(0,0,0,0.5))"
            }}
           />
           {/* Floating elements */}
           <div className="absolute top-20 right-10 animate-bounce delay-700">
             <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 shadow-lg transform rotate-12">
                <span className="text-3xl">⚽</span>
             </div>
           </div>
           <div className="absolute bottom-20 left-10 animate-bounce delay-1000">
             <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 shadow-lg transform -rotate-12">
                <span className="text-3xl">🎰</span>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};