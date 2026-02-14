
import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';

interface ChatViewProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isLoggedIn: boolean;
  userAvatar: string;
}

const ChatView: React.FC<ChatViewProps> = ({ messages, onSendMessage, isLoggedIn, userAvatar }) => {
  const [text, setText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSendMessage(text);
      setText('');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 h-[calc(100vh-160px)] flex flex-col">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-white tracking-tighter">دردشة المجتمع</h2>
        <p className="text-neutral-500 font-bold mt-1 text-sm uppercase tracking-widest">تواصل مع مستخدمي Fzone Store</p>
      </div>

      <div className="flex-grow bg-neutral-900/30 border border-neutral-800 rounded-[2.5rem] flex flex-col overflow-hidden backdrop-blur-sm">
        <div 
          ref={scrollRef}
          className="flex-grow p-6 overflow-y-auto space-y-6 scrollbar-hide"
        >
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-neutral-600 space-y-4">
              <svg className="w-16 h-16 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="font-bold">ابدأ المحادثة الآن...</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className="flex items-start gap-4 animate-in slide-in-from-bottom-2 duration-300">
                <img src={msg.avatar} alt={msg.username} className="w-10 h-10 rounded-xl bg-neutral-800 flex-shrink-0 object-cover" />
                <div className="flex flex-col max-w-[80%]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-black text-white text-sm flex items-center gap-1">
                      {msg.username}
                      {msg.isVerified && (
                        <span className="verified-glow">
                          <svg className="w-3.5 h-3.5 text-blue-400 fill-current" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                          </svg>
                        </span>
                      )}
                    </span>
                    <span className="text-[10px] text-neutral-600 font-bold">{msg.timestamp}</span>
                  </div>
                  <div className="bg-neutral-800/50 border border-neutral-700/50 px-5 py-3 rounded-2xl rounded-tr-none text-neutral-200 font-medium">
                    {msg.text}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-neutral-800 bg-black/40">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <input 
              type="text" 
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={isLoggedIn ? "اكتب رسالتك..." : "يجب تسجيل الدخول للمشاركة"}
              disabled={!isLoggedIn}
              className="flex-grow bg-black border border-neutral-800 focus:border-blue-500 focus:ring-0 rounded-2xl px-6 py-4 text-white placeholder-neutral-700 font-bold transition-all"
            />
            <button 
              type="submit"
              disabled={!isLoggedIn || !text.trim()}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:bg-neutral-800 text-white px-8 py-4 rounded-2xl font-black transition-all active:scale-95 flex items-center gap-2"
            >
              <span>إرسال</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatView;
