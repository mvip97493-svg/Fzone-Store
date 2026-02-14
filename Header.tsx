
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
  onLoginClick: () => void;
  onProfileClick: () => void;
  onHomeClick: () => void;
  onChatClick: () => void;
  onSocialsClick: () => void;
  currentView: string;
}

const Header: React.FC<HeaderProps> = ({ 
  user, onLogout, onLoginClick, onProfileClick, onHomeClick, onChatClick, onSocialsClick, currentView 
}) => {
  return (
    <nav className="bg-black/90 backdrop-blur-xl sticky top-0 z-40 border-b border-neutral-800 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center space-x-reverse space-x-3 cursor-pointer group"
            onClick={onHomeClick}
          >
            <div className="bg-white p-2 rounded-xl group-hover:bg-blue-500 transition-colors duration-300">
              <svg className="w-6 h-6 text-black group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <span className="text-2xl font-black tracking-tighter text-white">FZONE <span className="text-blue-500">STORE</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button onClick={onHomeClick} className={`font-bold transition-colors ${currentView === 'home' ? 'text-blue-500' : 'text-neutral-400 hover:text-white'}`}>المتجر</button>
            <button onClick={onChatClick} className={`font-bold transition-colors ${currentView === 'chat' ? 'text-blue-500' : 'text-neutral-400 hover:text-white'}`}>الدردشة</button>
            <button onClick={onSocialsClick} className={`font-bold transition-colors ${currentView === 'socials' ? 'text-blue-500' : 'text-neutral-400 hover:text-white'}`}>التواصل</button>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            {user ? (
              <div className="flex items-center gap-4 sm:gap-6">
                <button 
                  onClick={onProfileClick}
                  className="flex items-center gap-3 hover:bg-neutral-900 px-3 py-2 rounded-2xl transition-all border border-transparent hover:border-neutral-800"
                >
                  <img src={user.avatar} alt={user.username} className="w-9 h-9 rounded-full ring-2 ring-neutral-800 object-cover" />
                  <span className="hidden sm:flex font-bold text-white items-center gap-1.5">
                    {user.username}
                    {user.isVerified && (
                      <span className="verified-glow">
                        <svg className="w-5 h-5 text-blue-400 fill-current" viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                      </span>
                    )}
                  </span>
                </button>
                <button 
                  onClick={onLogout}
                  className="text-neutral-500 hover:text-red-500 transition-colors text-[10px] font-black uppercase tracking-widest border border-neutral-800 px-3 py-1.5 rounded-full"
                >
                  خروج
                </button>
              </div>
            ) : (
              <button 
                onClick={onLoginClick}
                className="bg-white hover:bg-neutral-200 text-black px-6 py-2.5 rounded-full font-black transition-all active:scale-95 text-sm"
              >
                تسجيل الدخول
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
