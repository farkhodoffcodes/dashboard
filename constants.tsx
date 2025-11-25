import React from 'react';
import { 
  Gamepad2, 
  Trophy, 
  Flame, 
  Gift, 
  Target, 
  CreditCard, 
  HelpCircle, 
  FileText, 
  Settings,
  Dices
} from 'lucide-react';
import { Game, SidebarLink, WinEvent } from './types';

export const SIDEBAR_LINKS: SidebarLink[] = [
  { id: 'dashboard', icon: <Gamepad2 size={20} />, label: "All games" },
  { id: 'sportsbook', icon: <Dices size={20} />, label: "Sportsbook" },
  { id: 'bonuses', icon: <Gift size={20} />, label: "Bonuses" },
  { id: 'loyalty', icon: <Trophy size={20} />, label: "Loyalty" },
  { id: 'tournaments', icon: <Target size={20} />, label: "Tournaments" },
];

export const FOOTER_LINKS: SidebarLink[] = [
  { id: 'about', icon: <Settings size={20} />, label: "About" },
  { id: 'terms', icon: <FileText size={20} />, label: "Terms & Conditions" },
  { id: 'faq', icon: <HelpCircle size={20} />, label: "FAQ" },
];

export const LIVE_WINS: WinEvent[] = [
  { id: '1', gameTitle: 'Lava Lava', gameImage: 'https://picsum.photos/seed/lava/200/200', username: 'Michael_928...', amount: 500.00, currency: '$' },
  { id: '2', gameTitle: 'Jungle Gorilla', gameImage: 'https://picsum.photos/seed/jungle/200/200', username: 'Sarah_Win...', amount: 1250.00, currency: '$' },
  { id: '3', gameTitle: 'Lightning Dice', gameImage: 'https://picsum.photos/seed/dice/200/200', username: 'Tom_Roller', amount: 89.50, currency: '$' },
  { id: '4', gameTitle: 'Fruit Zen', gameImage: 'https://picsum.photos/seed/fruit/200/200', username: 'Anna_Spin', amount: 2300.00, currency: '$' },
  { id: '5', gameTitle: 'Space Rocks', gameImage: 'https://picsum.photos/seed/space/200/200', username: 'Cosmo_K', amount: 450.00, currency: '$' },
  { id: '6', gameTitle: 'Book of Dead', gameImage: 'https://picsum.photos/seed/book/200/200', username: 'Ra_Seeker', amount: 150.00, currency: '$' },
];

export const GAMES: Game[] = [
  { id: '1', title: 'Amun\'s Book', image: 'https://picsum.photos/seed/amuns/300/200', provider: 'PlayGo', isHot: true },
  { id: '2', title: 'Pocket Rocket', image: 'https://picsum.photos/seed/rocket/300/200', provider: 'NetEnt' },
  { id: '3', title: 'Flaming Hot', image: 'https://picsum.photos/seed/flaming/300/200', provider: 'EGT', isNew: true },
  { id: '4', title: 'Extra Juicy', image: 'https://picsum.photos/seed/juicy/300/200', provider: 'Pragmatic' },
  { id: '5', title: 'Sweet Bonanza', image: 'https://picsum.photos/seed/sweet/300/200', provider: 'Pragmatic', isHot: true },
  { id: '6', title: 'Gates of Oly', image: 'https://picsum.photos/seed/gates/300/200', provider: 'Pragmatic' },
  { id: '7', title: 'Starburst', image: 'https://picsum.photos/seed/star/300/200', provider: 'NetEnt' },
  { id: '8', title: 'Big Bass', image: 'https://picsum.photos/seed/bass/300/200', provider: 'ReelKing' },
];