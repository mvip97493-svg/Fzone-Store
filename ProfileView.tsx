
import React, { useRef, useState } from 'react';
import { User } from '../types';

interface ProfileViewProps {
  user: User;
  onUpdate: (user: User) => void;
  onBack: () => void;
}

const SECRET_CODE = "lino2026tml";

const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdate, onBack }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [newUsername, setNewUsername] = useState(user.username);
  const [verificationCode, setVerificationCode] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({
          ...user,
          avatar: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    const isNowVerified = user.isVerified || verificationCode.trim() === SECRET_CODE;
    
    onUpdate({
      ...user,
      username: newUsername,
      isVerified: isNowVerified
    });
    
    setIsSaved(true);
    setVerificationCode(''); // مسح الكود بعد الاستخدام
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 animate-in slide-in-from-bottom-8 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-neutral-400 hover:text-white mb-12 font-bold transition-colors group"
      >
        <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m7 7l-7-7 7-7" />
        </svg>
        الرجوع للمتجر
      </button>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Sidebar / Avatar Section */}
        <div className="lg:col-span-1 flex flex-col items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition-opacity"></div>
            <div className="relative w-48 h-48 rounded-[2.5rem] bg-neutral-900 overflow-hidden border-4 border-neutral-800">
              <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <div className="text-white text-center">
                  <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-xs font-black uppercase tracking-widest">تغيير الصورة</span>
                </div>
              </button>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
          </div>

          <div className="mt-8 text-center">
            <h2 className="text-2xl font-black text-white flex items-center justify-center gap-2">
              {user.username}
              {user.isVerified && (
                <span className="verified-glow">
                  <svg className="w-6 h-6 text-blue-400 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </span>
              )}
            </h2>
            <p className="text-neutral-500 font-bold text-xs uppercase tracking-widest mt-2">
              {user.isVerified ? 'حساب موثق لدى Fzone' : 'عضو في مجتمع Fzone'}
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-neutral-900/40 border border-neutral-800 p-8 rounded-[2.5rem]">
            <h3 className="text-xl font-black text-white mb-8">إعدادات الحساب</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-black text-neutral-500 uppercase tracking-[0.2em] mb-4 mr-2">تعديل اسم المستخدم</label>
                <input 
                  type="text" 
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className="w-full bg-black border border-neutral-800 focus:border-blue-500 focus:ring-0 rounded-2xl px-6 py-5 text-white placeholder-neutral-700 transition-all font-bold"
                />
              </div>

              {!user.isVerified && (
                <div>
                  <label className="block text-xs font-black text-neutral-500 uppercase tracking-[0.2em] mb-4 mr-2">كود التوثيق (سري)</label>
                  <input 
                    type="password" 
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    placeholder="أدخل كود التوثيق هنا لتوثيق حسابك..."
                    className="w-full bg-black border border-neutral-800 focus:border-blue-500 focus:ring-0 rounded-2xl px-6 py-5 text-white placeholder-neutral-700 transition-all font-bold tracking-widest"
                  />
                  <p className="mt-3 text-[10px] text-neutral-500 font-bold px-2">استخدم كود التوثيق السري للحصول على العلامة الزرقاء.</p>
                </div>
              )}

              <div>
                <label className="block text-xs font-black text-neutral-500 uppercase tracking-[0.2em] mb-4 mr-2">حالة الحساب</label>
                <div className="flex items-center gap-4 bg-black/50 p-5 rounded-2xl border border-neutral-800">
                  <div className={`w-3 h-3 rounded-full ${user.isVerified ? 'bg-blue-500 animate-pulse' : 'bg-neutral-600'}`}></div>
                  <span className="font-bold text-neutral-300">
                    {user.isVerified ? 'أنت عضو موثق - استمتع بمميزاتك الحصرية' : 'حساب عادي - استخدم كود التوثيق لتغيير حالتك'}
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={handleSave}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-5 rounded-3xl shadow-xl shadow-blue-900/20 transition-all active:scale-[0.98] text-lg uppercase tracking-widest flex items-center justify-center gap-3"
                >
                  {isSaved ? (
                    <>
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {user.isVerified ? 'تم التوثيق والحفظ' : 'تم الحفظ'}
                    </>
                  ) : 'حفظ التغييرات'}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-neutral-900/20 border border-neutral-800 p-6 rounded-[2rem] text-center">
              <div className="text-2xl font-black text-white">2025</div>
              <div className="text-[10px] text-neutral-600 font-black uppercase tracking-widest">تاريخ الانضمام</div>
            </div>
            <div className="bg-neutral-900/20 border border-neutral-800 p-6 rounded-[2rem] text-center">
              <div className="text-2xl font-black text-white">#1024</div>
              <div className="text-[10px] text-neutral-600 font-black uppercase tracking-widest">رقم العضوية</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
