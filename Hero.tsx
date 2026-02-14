
import React from 'react';
import { AppStats } from '../types';

interface HeroProps {
  stats: AppStats;
  onDownload: () => void;
}

const Hero: React.FC<HeroProps> = ({ stats, onDownload }) => {
  return (
    <section className="relative py-24 lg:py-40 overflow-hidden bg-black">
      {/* Dynamic Background Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="bg-blob absolute top-1/4 -right-20 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="bg-blob absolute bottom-1/4 -left-20 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] mix-blend-screen" style={{ animationDelay: '-5s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:flex lg:items-center lg:gap-20">
          <div className="lg:w-3/5 text-center lg:text-right mb-16 lg:mb-0">
            <div className="inline-block px-4 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-blue-400 text-sm font-bold mb-6 tracking-widest uppercase animate-in fade-in slide-in-from-top-4 duration-700">
              النسخة الرسمية 1.0.0
            </div>
            <h1 className="text-6xl md:text-9xl font-black text-white leading-[0.95] mb-8 tracking-tighter animate-in fade-in slide-in-from-right-8 duration-1000">
              FZONE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 via-blue-600 to-indigo-600">STORE</span>
            </h1>
            <p className="text-xl text-neutral-400 mb-12 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light animate-in fade-in slide-in-from-right-4 duration-1000 delay-200">
              وجهتك الأولى لأفضل التطبيقات والأدوات الحصرية. استمتع بتجربة مستخدم لا مثيل لها وبسرعة تحميل فائقة في عالم Fire Zone.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 lg:justify-start justify-center animate-in fade-in zoom-in-95 duration-1000 delay-500">
              <div className="flex flex-col items-center">
                <button 
                  onClick={onDownload}
                  className="group relative bg-blue-600 hover:bg-blue-500 text-white text-xl font-black px-12 py-6 rounded-[2.5rem] flex items-center gap-4 transition-all shadow-[0_0_40px_rgba(37,99,235,0.3)] hover:shadow-[0_0_60px_rgba(37,99,235,0.5)] active:scale-95 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <svg className="w-7 h-7 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  تحميل التطبيق
                </button>
                <div className="mt-4 text-center">
                   <div className="text-neutral-500 text-[10px] mb-1 font-black uppercase tracking-[0.3em]">إجمالي التنزيلات</div>
                   <div className="text-4xl font-black text-white tracking-tighter tabular-nums">
                     {stats.downloadCount.toLocaleString()}
                   </div>
                </div>
              </div>

              <div className="flex items-center gap-4 px-8 py-5 bg-neutral-900/50 backdrop-blur-xl rounded-[2.5rem] border border-neutral-800/50 shadow-2xl">
                 <div className="flex -space-x-reverse -space-x-3">
                   {[1, 2, 3].map(i => (
                     <img key={i} className="w-12 h-12 rounded-full border-4 border-black shadow-xl" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`} alt="" />
                   ))}
                 </div>
                 <div className="text-right">
                    <div className="text-white font-black text-lg">+5,000</div>
                    <div className="text-xs text-neutral-500 font-bold uppercase tracking-widest">عضو موثق</div>
                 </div>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700">
              <div className="bg-neutral-900/40 border border-neutral-800 p-6 rounded-[2.5rem] backdrop-blur-sm group hover:border-blue-500/50 transition-colors">
                <div className="text-3xl font-black text-white mb-1 group-hover:text-blue-400 transition-colors">{stats.averageRating || '5.0'}</div>
                <div className="text-[10px] text-neutral-500 font-black uppercase tracking-widest">التقييم</div>
              </div>
              <div className="bg-neutral-900/40 border border-neutral-800 p-6 rounded-[2.5rem] backdrop-blur-sm group hover:border-blue-500/50 transition-colors">
                <div className="text-3xl font-black text-white mb-1 group-hover:text-blue-400 transition-colors">32MB</div>
                <div className="text-[10px] text-neutral-500 font-black uppercase tracking-widest">الحجم</div>
              </div>
              <div className="bg-neutral-900/40 border border-neutral-800 p-6 rounded-[2.5rem] backdrop-blur-sm group hover:border-blue-500/50 transition-colors">
                <div className="text-3xl font-black text-white mb-1 group-hover:text-blue-400 transition-colors">1.0.0</div>
                <div className="text-[10px] text-neutral-500 font-black uppercase tracking-widest">الإصدار</div>
              </div>
            </div>
          </div>

          <div className="lg:w-2/5 flex justify-center lg:justify-end animate-in fade-in zoom-in-90 duration-1000 delay-300">
            <div className="relative group animate-float">
               <div className="absolute -inset-8 bg-blue-600/20 rounded-[5rem] blur-3xl group-hover:bg-blue-600/30 transition-all duration-700"></div>
               <div className="relative w-72 md:w-80 h-[580px] md:h-[680px] bg-neutral-900 rounded-[4rem] border-[12px] border-neutral-800 shadow-[0_0_80px_rgba(0,0,0,1)] overflow-hidden">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-neutral-800 rounded-b-[2rem] z-20"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=800" 
                    alt="Fzone Preview" 
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                  <div className="absolute bottom-12 left-0 w-full px-8">
                    <div className="bg-black/40 backdrop-blur-3xl p-6 rounded-[2.5rem] border border-white/10 shadow-2xl">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center font-black text-white text-xl shadow-lg">F</div>
                        <div className="text-white font-black text-lg">Fzone Store</div>
                      </div>
                      <div className="space-y-3">
                        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full w-full bg-blue-500/50 animate-pulse"></div>
                        </div>
                        <div className="h-2 w-3/4 bg-white/10 rounded-full"></div>
                      </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
