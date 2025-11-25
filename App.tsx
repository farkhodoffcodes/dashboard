import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Hero } from './components/Hero';
import { LiveWins } from './components/LiveWins';
import { GameGrid } from './components/GameGrid';
import { Header } from './components/Header';
import { ChatWidget } from './components/ChatWidget';
import { PageView } from './types';
import { Trophy, Gift, Dices, ShieldCheck, FileText, HelpCircle, Smartphone, Bitcoin, Target } from 'lucide-react';

// --- Page Components (Inline for simplicity given file constraints, but structured cleanly) ---

const SportsbookPage = () => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="bg-[#181b21] rounded-3xl p-8 flex items-center justify-between relative overflow-hidden">
      <div className="relative z-10">
        <h1 className="text-3xl font-bold text-white mb-2">Sportsbook</h1>
        <p className="text-gray-400 max-w-md">Bet on your favorite teams and matches. Live odds, instant payouts.</p>
      </div>
      <Dices className="text-brand-accent opacity-20 w-32 h-32 absolute -right-4 -bottom-4" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[
        { sport: 'Football', live: 12, icon: '⚽' },
        { sport: 'Basketball', live: 5, icon: '🏀' },
        { sport: 'Tennis', live: 3, icon: '🎾' },
        { sport: 'Esports', live: 8, icon: '🎮' },
        { sport: 'Cricket', live: 1, icon: '🏏' },
        { sport: 'Hockey', live: 4, icon: '🏒' },
      ].map((s, i) => (
        <div key={i} className="bg-[#181b21] p-6 rounded-xl border border-gray-800 hover:border-brand-accent transition-all cursor-pointer group">
          <div className="flex justify-between items-start mb-4">
            <span className="text-4xl">{s.icon}</span>
            <span className="bg-red-500/20 text-red-500 text-xs font-bold px-2 py-1 rounded animate-pulse">LIVE</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-1">{s.sport}</h3>
          <p className="text-sm text-gray-500">{s.live} matches in play</p>
        </div>
      ))}
    </div>
  </div>
);

const ContentPage = ({ title, icon: Icon, content }: { title: string, icon: any, content: string }) => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="bg-[#181b21] rounded-3xl p-8 flex items-center gap-6">
      <div className="bg-brand-card p-4 rounded-2xl border border-gray-700">
        <Icon className="text-brand-accent w-8 h-8" />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-white">{title}</h1>
      </div>
    </div>
    <div className="bg-[#181b21] rounded-xl p-8 border border-gray-800 text-gray-300 leading-relaxed whitespace-pre-line">
      {content}
    </div>
  </div>
);

const PromotionPage = ({ type }: { type: string }) => {
  const promos = [
    { title: 'Welcome Bonus', desc: '100% up to $500 + 100 Free Spins', color: 'from-purple-600 to-blue-600' },
    { title: 'Crypto Cashback', desc: 'Get 20% cashback on all crypto deposits', color: 'from-yellow-600 to-orange-600' },
    { title: 'Weekly Reload', desc: '50% reload bonus every Friday', color: 'from-green-600 to-emerald-600' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-[#181b21] rounded-3xl p-8 mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 capitalize">{type}</h1>
        <p className="text-gray-400">Exclusive offers just for you.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {promos.map((p, i) => (
          <div key={i} className={`h-48 rounded-2xl bg-gradient-to-br ${p.color} p-6 relative overflow-hidden group cursor-pointer transition-transform hover:-translate-y-2`}>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
                <p className="text-white/80 text-sm">{p.desc}</p>
              </div>
              <button className="bg-white/20 hover:bg-white/30 text-white text-sm font-bold py-2 px-4 rounded-lg w-max backdrop-blur-sm transition-colors">
                Claim Now
              </button>
            </div>
            <Gift className="absolute -bottom-4 -right-4 w-32 h-32 text-white/10 rotate-12 group-hover:rotate-45 transition-transform duration-500" />
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<PageView>('dashboard');

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <>
            <Hero />
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-accent"></span>
                </span>
                <h2 className="text-xl font-bold text-white">The Thrill of the Win, Live!</h2>
              </div>
              <LiveWins />
            </div>

            <div className="space-y-4">
               <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                     <span>🎰</span> Casino
                  </h2>
                  <div className="flex items-center gap-2 bg-brand-card p-1 rounded-lg self-start">
                     <button className="px-4 py-1.5 rounded-md bg-brand-accent text-black font-bold text-sm">Recommended</button>
                     <button className="px-4 py-1.5 rounded-md text-gray-400 hover:text-white font-medium text-sm transition-colors">Recently played</button>
                     <button className="px-4 py-1.5 rounded-md text-gray-400 hover:text-white font-medium text-sm transition-colors">Favorites</button>
                  </div>
               </div>
               <GameGrid />
            </div>
          </>
        );
      
      case 'sportsbook':
        return <SportsbookPage />;
      
      case 'bonuses':
      case 'loyalty':
      case 'tournaments':
      case 'crypto':
      case 'mobile':
      case 'wheel':
        return <PromotionPage type={currentView} />;
        
      case 'about':
        return <ContentPage 
          title="About U-Casino" 
          icon={ShieldCheck} 
          content={`Welcome to U-Casino, the premier destination for next-generation online gaming.\n\nEstablished in 2024, we combine cutting-edge technology with a user-first approach to deliver a seamless, secure, and exhilarating casino experience. Our mission is to provide a platform that is fair, transparent, and endlessly entertaining.\n\nWe are licensed and regulated, ensuring that your gameplay is safe and your data is protected with state-of-the-art encryption.`} 
        />;
        
      case 'terms':
        return <ContentPage 
          title="Terms & Conditions" 
          icon={FileText} 
          content={`1. Acceptance of Terms\nBy accessing and using U-Casino, you agree to be bound by these Terms & Conditions.\n\n2. Eligibility\nYou must be at least 18 years old or of legal age in your jurisdiction to participate.\n\n3. Account Security\nYou are responsible for maintaining the confidentiality of your account login credentials.\n\n4. Responsible Gaming\nWe are committed to responsible gaming. Please set limits and play within your means.`} 
        />;
        
      case 'faq':
        return <ContentPage 
          title="Frequently Asked Questions" 
          icon={HelpCircle} 
          content={`Q: How do I deposit funds?\nA: Go to your wallet, select your preferred payment method (Crypto, Card, etc.), and follow the instructions.\n\nQ: How long do withdrawals take?\nA: Crypto withdrawals are typically instant. Bank transfers may take 1-3 business days.\n\nQ: Is U-Casino provably fair?\nA: Yes, our games use certified RNGs, and many support provably fair verification.`} 
        />;

      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <div className="flex h-screen bg-brand-dark overflow-hidden text-brand-text font-sans selection:bg-brand-accent selection:text-black">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Component */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        currentView={currentView}
        onNavigate={setCurrentView}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full relative overflow-y-auto overflow-x-hidden scroll-smooth">
        <Header onMenuClick={toggleSidebar} />
        
        <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-8 max-w-[1600px] mx-auto w-full">
          {renderContent()}
        </main>
        
        {/* Footer placeholder */}
        <footer className="p-8 text-center text-gray-600 text-sm border-t border-gray-800 mt-8">
           &copy; 2024 U-Casino. All rights reserved. 18+ Play Responsibly.
        </footer>
      </div>

      <ChatWidget />
    </div>
  );
}