import { useState, useCallback, useMemo, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Screen, Trip, Notification } from './types';
import { tripService, notificationService } from './services/api';

// Components
import { BottomNav } from './components/BottomNav';

// Screens
import { LandingScreen } from './screens/LandingScreen';
import { HomeScreen } from './screens/HomeScreen';
import { DiscoverScreen } from './screens/DiscoverScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { LedgerScreen } from './screens/LedgerScreen';
import { ItineraryScreen } from './screens/ItineraryScreen';
import { AlbumScreen } from './screens/AlbumScreen';
import { MessagesScreen } from './screens/MessagesScreen';
import { CreateScreen } from './screens/CreateScreen';
import { AIPlanningScreen } from './screens/AIPlanningScreen';
import { SearchScreen } from './screens/SearchScreen';
import { LogDetailScreen } from './screens/LogDetailScreen';
import { ExpenseScannerScreen } from './screens/ExpenseScannerScreen';
import { TripSettingsScreen } from './screens/TripSettingsScreen';
import { ItineraryDetailsScreen } from './screens/ItineraryDetailsScreen';
import { OfflineDownloadsScreen } from './screens/OfflineDownloadsScreen';
import { LedgerImportScreen } from './screens/LedgerImportScreen';
import { PreferencesScreen } from './screens/PreferencesScreen';
import { GalleryScreen } from './screens/GalleryScreen';

export default function App() {
  const [user, setUser] = useState<string | null>(null);
  const [screen, setScreen] = useState<Screen>('landing');
  const [trips, setTrips] = useState<Trip[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [currentTripId, setCurrentTripId] = useState<string | null>(null);
  const [history, setHistory] = useState<Screen[]>(['landing']);
  const [loading, setLoading] = useState(false);

  // Fetch initial data
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [fetchedTrips, fetchedNotifs] = await Promise.all([
        tripService.getTrips(),
        notificationService.getNotifications()
      ]);
      setTrips(fetchedTrips);
      setNotifications(fetchedNotifs);
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user, fetchData]);

  const navigate = useCallback((target: Screen, tripId: string | null = null) => {
    if (tripId) setCurrentTripId(tripId);
    setHistory(prev => [...prev, target]);
    setScreen(target);
  }, []);

  const goBack = useCallback(() => {
    if (history.length <= 1) return;
    const newHistory = [...history];
    newHistory.pop();
    const prevScreen = newHistory[newHistory.length - 1];
    setHistory(newHistory);
    setScreen(prevScreen);
  }, [history]);

  const handleLogin = (username: string) => {
    setUser(username);
    setScreen('home');
    setHistory(['home']);
  };

  const handlePublish = async (newTrip: Partial<Trip>) => {
    try {
      const created = await tripService.createTrip(newTrip);
      setTrips(prev => [created, ...prev]);
    } catch (error) {
      console.error("Failed to publish trip:", error);
    }
  };

  const renderScreen = useMemo(() => {
    switch (screen) {
      case 'landing': 
        return <LandingScreen onEnter={handleLogin} onRegister={handleLogin} />;
      case 'home': 
        return <HomeScreen onNavigate={navigate} onBell={() => navigate('messages')} trips={trips} notifications={notifications} />;
      case 'discover': 
        return <DiscoverScreen onSearch={() => navigate('search')} onNavigate={navigate} />;
      case 'profile': 
        return <ProfileScreen onNavigate={navigate} user={user} />;
      case 'ledger': 
        return <LedgerScreen onBack={goBack} onImport={() => navigate('ledger_import')} onScan={() => navigate('expense_scanner')} />;
      case 'itinerary': 
        return <ItineraryScreen onBack={goBack} onDetail={() => navigate('itinerary_details')} onSettings={() => navigate('trip_settings')} tripId={currentTripId} trips={trips} />;
      case 'album': 
        return <AlbumScreen onNavigate={navigate} />;
      case 'messages': 
        return <MessagesScreen onBack={goBack} notifications={notifications} />;
      case 'create': 
        return <CreateScreen onClose={goBack} onPublish={handlePublish} />;
      case 'ai_planning': 
        return <AIPlanningScreen onBack={goBack} onComplete={goBack} />;
      case 'search': 
        return <SearchScreen onBack={goBack} />;
      case 'log_detail': 
        return <LogDetailScreen onBack={goBack} />;
      case 'expense_scanner': 
        return <ExpenseScannerScreen onBack={goBack} onConfirm={goBack} />;
      case 'trip_settings': 
        return <TripSettingsScreen onBack={goBack} />;
      case 'itinerary_details': 
        return <ItineraryDetailsScreen onBack={goBack} />;
      case 'offline_downloads': 
        return <OfflineDownloadsScreen onBack={goBack} />;
      case 'ledger_import': 
        return <LedgerImportScreen onBack={goBack} onImportComplete={goBack} />;
      case 'preferences': 
        return <PreferencesScreen onBack={goBack} />;
      case 'gallery': 
        return <GalleryScreen onBack={goBack} />;
      default: 
        return <HomeScreen onNavigate={navigate} onBell={() => navigate('messages')} trips={trips} notifications={notifications} />;
    }
  }, [screen, navigate, goBack, trips, notifications, user, currentTripId, handlePublish]);

  const showNav = ['home', 'discover', 'album', 'profile'].includes(screen);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      {loading && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/50 backdrop-blur-sm">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        </div>
      )}
      <AnimatePresence mode="wait">
        {renderScreen}
      </AnimatePresence>
      {showNav && <BottomNav active={screen} onChange={navigate} />}
    </div>
  );
}
