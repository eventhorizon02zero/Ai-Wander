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

const INITIAL_TRIPS: Trip[] = [
  { id: '1', tabIndex: 0, title: '京都秋枫纪行', date: '11月12日 - 11月18日', duration: '7 天', status: '进行中', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGbGO9Sn-FHLALUZ1SCe3Aq1HUDRSS5rm8pRPYwD0ji5Ui9_S98UZg01rVHBiCKyEAuX8NYz5PLt_7kKCQpOmfJp54M5hRm4aBYxedAWpy3oSva9OLLp5tcCTDCyPJMGwqredt-_uN_mfsiynjaqxYEiS6Oja6MA6uBjK7muZa2bxKpNlasNEKYbTy0c8xJGl82Hu0SD6clH5WbiFR6W56aZIjg1hr-m7iSAvdAl1Es8goRTcUqExTuTP9GSG9d1Lk7eOoe05TZhan' },
  { id: '2', tabIndex: 1, title: '瑞士冰川快车', date: '12月20日 - 12月28日', duration: '9 天', status: '即将开始', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkCb-_-QlDnMHviM8DbINVRcMLnqPE56NerB1KSUvgjcVXsT44Qu_LzByM7FIzWzk6H0V6po1kcIi239gL1C3SDJ4t55EbkQj_yNWfnxeA9HHV1J6b_iPAt5PUP1tnstvFavKvkHGqtrhxzq0q5qy41nTxhYCu-Tiymb6MG29LttgQIvLJPAxjgiU-hn2dS083CEf-cnr2wV_Ll0qoeKGphUKdwMcgmNG32ihS8jnwdQXQKF3ms-ncaJCTgH2mX3j1SNuRaSz9oluD' },
  { id: '3', tabIndex: 2, title: '泰国普吉岛潜水', date: '08月05日 - 08月12日', duration: '8 天', status: '已结束', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5YLxKF4P46awZ7YWLdczeBof6gRV93Sa6wDpj_CWOjiWDcj2d6OEbSezs2W5SM-MHC356OccsUEpALRqm5ynLjGN1eNkK4FlTswgUxk3JCFUP4hzxQcuNb_By8_D6AnwtPeo25WEyjflwBtoisp649HkIolMC-OpJxSepjPSPp-t6ytSGkMoRVRGm6tYbdoZc-QNjpfhM95mkPwqWpCoatLYgezVIBL6Ru84EuBozwFex3SwqkAZRYajEJjHLmIRvBsxOV3khezLt' },
];

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 1, type: 'trip', title: '航班动态变更', content: '您前往苏黎世的 LX161 航班登机口已变更为 A22。', time: '10:45', unread: true },
  { id: 2, type: 'system', title: '新的分账通知', content: 'Julian Vance 发起了分账请求，您的份额为 ¥1,250.00。', time: '09:12', unread: true },
];

export default function App() {
  const [user, setUser] = useState<string | null>(null);
  const [screen, setScreen] = useState<Screen>('landing');
  const [trips, setTrips] = useState<Trip[]>(INITIAL_TRIPS);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [currentTripId, setCurrentTripId] = useState<string | null>(null);
  const [history, setHistory] = useState<Screen[]>(['landing']);

  // Fetch initial data
  useEffect(() => {
    if (user) {
      const fetchData = async () => {
        try {
          const [fetchedTrips, fetchedNotifs] = await Promise.all([
            tripService.getTrips(),
            notificationService.getNotifications()
          ]);
          if (fetchedTrips.length > 0) setTrips(fetchedTrips);
          if (fetchedNotifs.length > 0) setNotifications(fetchedNotifs);
        } catch (error) {
          console.error("Failed to fetch data:", error);
        }
      };
      fetchData();
    }
  }, [user]);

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

  const handlePublish = (newTrip: Trip) => {
    setTrips(prev => [newTrip, ...prev]);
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
  }, [screen, navigate, goBack, trips, notifications, user, currentTripId]);

  const showNav = ['home', 'discover', 'album', 'profile'].includes(screen);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      <AnimatePresence mode="wait">
        {renderScreen}
      </AnimatePresence>
      {showNav && <BottomNav active={screen} onChange={navigate} />}
    </div>
  );
}
