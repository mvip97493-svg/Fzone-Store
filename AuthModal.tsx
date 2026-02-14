
import React, { useState } from 'react';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (username: string, code: string) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin }) => {
  const [username, setUsername] = useState('');
  const [code, setCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onLogin(username, code);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-neutral-900 w-full max-w-md rounded-[3rem] border border-neutral-800 shadow-[0_0_100px_rgba(37,99,235,0.1)] overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-10 sm:p-14 relative">
          <button 
            onClick={onClose}
            className="absolute top-8 left-8 text-neutral-500 hover:text-white transition-colors"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white mb-3 tracking-tighter">انضم إلينا</h2>
            <p className="text-neutral-500 font-bold uppercase text-xs tracking-[0.2em]">Fzone Store Community</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-xs font-black text-neutral-400 uppercase tracking-[0.2em] mb-4 mr-2">اسم المستخدم</label>
              <input 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="أدخل اسمك..."
                className="w-full bg-black border border-neutral-800 focus:border-blue-500 focus:ring-0 rounded-2xl px-6 py-5 text-white placeholder-neutral-700 transition-all font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-neutral-400 uppercase tracking-[0.2em] mb-4 mr-2">الكود السري للتوثيق</label>
              <input 
                type="password" 
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black border border-neutral-800 focus:border-blue-500 focus:ring-0 rounded-2xl px-6 py-5 text-white placeholder-neutral-700 transition-all font-bold tracking-widest"
              />
              <p className="mt-4 text-[11px] text-neutral-500 font-bold px-2 leading-relaxed">أدخل الكود السري للحصول على علامة التوثيق الزرقاء الخاصة بالمميزين.</p>
            </div>

            <button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-6 rounded-2xl shadow-2xl shadow-blue-900/20 transition-all active:scale-[0.98] text-lg uppercase tracking-widest mt-4"
            >
              تسجيل الدخول
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
