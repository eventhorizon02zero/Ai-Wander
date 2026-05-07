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
  user_id: string;
  title: string;
  start_date: string;
  end_date: string;
  duration: string;
  status: string;
  image_url: string;
  tab_index: number;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: 'system' | 'trip' | 'billing';
  title: string;
  content: string;
  is_unread: boolean;
  created_at: string;
}

export interface Expense {
  id: string;
  trip_id: string;
  user_id: string;
  amount: number;
  currency: string;
  category: string;
  description: string;
  date: string;
  is_scanned: boolean;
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
