import { LucideIcon } from 'lucide-react';

export type Screen = 
  | 'landing' 
  | 'home' 
  | 'discover' 
  | 'search' 
  | 'create' 
  | 'album' 
  | 'profile' 
  | 'messages' 
  | 'ledger' 
  | 'itinerary' 
  | 'offline_downloads' 
  | 'ledger_import' 
  | 'itinerary_details' 
  | 'discover_coastal' 
  | 'discover_mountain' 
  | 'discover_city' 
  | 'ai_planning' 
  | 'log_detail' 
  | 'expense_scanner' 
  | 'trip_settings' 
  | 'preferences' 
  | 'gallery';

export interface Trip {
  id: string;
  tabIndex: number;
  title: string;
  date: string;
  duration: string;
  status: string;
  img: string;
}

export interface Notification {
  id: number;
  type: 'system' | 'trip';
  title: string;
  content: string;
  time: string;
  unread: boolean;
}

export interface Category {
  label: string;
  id: string;
}

export interface TabItem {
  id: Screen;
  label: string;
  icon: LucideIcon;
}
