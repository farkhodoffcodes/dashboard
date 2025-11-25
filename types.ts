import { ReactNode } from 'react';

export type PageView = 
  | 'dashboard' 
  | 'sportsbook' 
  | 'bonuses' 
  | 'loyalty' 
  | 'tournaments' 
  | 'about' 
  | 'terms' 
  | 'faq'
  | 'crypto'
  | 'mobile'
  | 'wheel';

export interface Game {
  id: string;
  title: string;
  image: string;
  provider?: string;
  isHot?: boolean;
  isNew?: boolean;
}

export interface SidebarLink {
  id: PageView;
  icon: ReactNode;
  label: string;
  active?: boolean;
  hasSubmenu?: boolean;
  badge?: string;
}

export interface WinEvent {
  id: string;
  gameTitle: string;
  gameImage: string;
  username: string;
  amount: number;
  currency: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}