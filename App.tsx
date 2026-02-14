
import React, { useState, useEffect, useCallback } from 'react';
import { User, Review, AppStats, Reply, ChatMessage } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import ReviewSection from './components/ReviewSection';
import AuthModal from './components/AuthModal';
import ProfileView from './components/ProfileView';
import ChatView from './components/ChatView';
import SocialsView from './components/SocialsView';
import IntroAnimation from './components/IntroAnimation';

const SECRET_CODE = "lino2026tml";
const STORAGE_KEY_STATS = "fzone_stats_data_v3";
const STORAGE_KEY_REVIEWS = "fzone_reviews_data_v3";
const STORAGE_KEY_USER = "fzone_current_user_v3";
const STORAGE_KEY_CHAT = "fzone_chat_messages_v3";
const DOWNLOAD_LINK = "https://apk.e-droid.net/apk/app3907252-a3ghsc.apk?v=7";

type View = 'home' | 'profile' | 'chat' | 'socials';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_USER);
    return saved ? JSON.parse(saved) : null;
  });

  const [stats, setStats] = useState<AppStats>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_STATS);
    return saved ? JSON.parse(saved) : { downloadCount: 0, averageRating: 0, totalReviews: 0 };
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_REVIEWS);
    return saved ? JSON.parse(saved) : [];
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CHAT);
    return saved ? JSON.parse(saved) : [];
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
    localStorage.setItem(STORAGE_KEY_REVIEWS, JSON.stringify(reviews));
    localStorage.setItem(STORAGE_KEY_CHAT, JSON.stringify(chatMessages));
    if (user) {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY_USER);
    }
  }, [stats, reviews, user, chatMessages]);

  const handleDownload = useCallback(() => {
    setStats(prev => ({ ...prev, downloadCount: prev.downloadCount + 1 }));
    window.location.href = DOWNLOAD_LINK;
  }, []);

  const handleLogin = (username: string, code: string) => {
    const isVerified = code.trim() === SECRET_CODE;
    const newUser: User = {
      username: username.trim(),
      isVerified,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`
    };
    setUser(newUser);
    setIsAuthModalOpen(false);
    
    // تشغيل أنيميشن البداية على طراز Netflix
    setShowIntro(true);
    setTimeout(() => {
      setShowIntro(false);
    }, 3500); // مدة الأنيميشن
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const addReview = (rating: number, comment: string) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    const newReview: Review = {
      id: Date.now().toString(),
      username: user.username,
      rating,
      comment,
      date: 'الآن',
      isVerified: user.isVerified,
      avatar: user.avatar,
      replies: []
    };

    const newReviews = [newReview, ...reviews];
    setReviews(newReviews);
    
    const totalRating = newReviews.reduce((acc, r) => acc + r.rating, 0);
    setStats(prev => ({
      ...prev,
      totalReviews: newReviews.length,
      averageRating: Number((totalRating / newReviews.length).toFixed(1))
    }));
  };

  const addReply = (reviewId: string, text: string) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    const newReply: Reply = {
      id: Date.now().toString(),
      username: user.username,
      text,
      date: 'الآن',
      isVerified: user.isVerified,
      avatar: user.avatar
    };

    setReviews(prev => prev.map(review => {
      if (review.id === reviewId) {
        return { ...review, replies: [...review.replies, newReply] };
      }
      return review;
    }));
  };

  const sendMessage = (text: string) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      username: user.username,
      text,
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
      isVerified: user.isVerified,
      avatar: user.avatar
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      {showIntro && <IntroAnimation />}
      
      <Header 
        user={user} 
        onLogout={handleLogout} 
        onLoginClick={() => setIsAuthModalOpen(true)} 
        onProfileClick={() => setCurrentView('profile')}
        onHomeClick={() => setCurrentView('home')}
        onChatClick={() => setCurrentView('chat')}
        onSocialsClick={() => setCurrentView('socials')}
        currentView={currentView}
      />
      
      <main className="flex-grow">
        {currentView === 'home' && (
          <>
            <Hero stats={stats} onDownload={handleDownload} />
            <ReviewSection 
              reviews={reviews} 
              stats={stats}
              onAddReview={addReview}
              onAddReply={addReply}
              isLoggedIn={!!user}
            />
          </>
        )}
        {currentView === 'chat' && (
          <ChatView 
            messages={chatMessages} 
            onSendMessage={sendMessage} 
            isLoggedIn={!!user} 
            userAvatar={user?.avatar || ''}
          />
        )}
        {currentView === 'socials' && <SocialsView />}
        {currentView === 'profile' && user && (
          <ProfileView user={user} onUpdate={updateUser} onBack={() => setCurrentView('home')} />
        )}
      </main>

      <footer className="bg-neutral-900 text-neutral-500 py-12 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">© 2025 Fzone Store. جميع الحقوق محفوظة.</p>
        </div>
      </footer>

      {isAuthModalOpen && (
        <AuthModal 
          onClose={() => setIsAuthModalOpen(false)} 
          onLogin={handleLogin} 
        />
      )}
    </div>
  );
};

export default App;
