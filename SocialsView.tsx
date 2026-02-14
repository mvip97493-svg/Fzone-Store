
import React from 'react';

const SocialsView: React.FC = () => {
  const socials = [
    {
      name: "تيك توك",
      handle: "Fire Zone Max",
      url: "https://www.tiktok.com/@firezonemaxtn",
      color: "from-[#ff0050] to-[#00f2ea]",
      icon: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.39-.14-.09-.27-.19-.4-.3-.03 2.14.01 4.28.01 6.42 0 1.25-.19 2.51-.69 3.65-1.12 2.68-4.04 4.54-6.91 4.21-3.11-.31-5.61-3.26-5.26-6.42.18-1.57.94-3.08 2.15-4.08 1.34-1.08 3.16-1.53 4.86-1.2v4.02c-.93-.16-1.92.1-2.61.76-.64.6-1.01 1.49-.93 2.37.13 1.19 1.25 2.17 2.44 2.12 1.43-.03 2.5-1.42 2.35-2.82l.06-11.14z"/>
        </svg>
      )
    },
    {
      name: "يوتيوب",
      handle: "Fire Zone Max",
      url: "https://www.youtube.com/@FireZoneMax2026",
      color: "from-red-600 to-red-800",
      icon: (
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z"/>
        </svg>
      )
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-24 text-center">
      <div className="mb-16 animate-in fade-in slide-in-from-top-10 duration-1000">
        <h2 className="text-6xl font-black text-white mb-4 tracking-tighter uppercase">Fire Zone <span className="text-blue-500">Max</span></h2>
        <p className="text-neutral-500 font-bold uppercase tracking-[0.5em] text-xs">اكتشف عالمنا عبر المنصات</p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {socials.map((social, index) => (
          <a 
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative p-1 rounded-[3.5rem] transition-all duration-500 hover:scale-[1.05] active:scale-95 animate-in fade-in zoom-in-95 duration-1000"
            style={{ animationDelay: `${index * 200}ms` }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500`}></div>
            <div className="relative bg-neutral-900 border border-neutral-800 p-12 rounded-[3.4rem] flex flex-col items-center gap-8 shadow-2xl">
              <div className={`w-24 h-24 bg-gradient-to-br ${social.color} rounded-[2rem] flex items-center justify-center text-white shadow-[0_15px_40px_rgba(0,0,0,0.5)] group-hover:rotate-[10deg] transition-transform duration-500`}>
                {social.icon}
              </div>
              <div>
                <h3 className="text-3xl font-black text-white mb-2">{social.name}</h3>
                <p className="text-neutral-500 font-bold text-xl">{social.handle}</p>
              </div>
              <div className="mt-4 px-10 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-black uppercase text-sm tracking-widest group-hover:bg-white group-hover:text-black transition-all shadow-xl">
                زيارة القناة
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-24 p-16 bg-neutral-900/30 border border-neutral-800 rounded-[4rem] backdrop-blur-xl animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
        <div className="inline-block p-4 bg-blue-500/10 rounded-3xl mb-8">
          <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h4 className="text-white font-black text-3xl mb-6 tracking-tight">انضم لعائلة Fire Zone</h4>
        <p className="text-neutral-400 font-medium leading-relaxed text-lg max-w-2xl mx-auto">كن جزءاً من مجتمع Fire Zone Max الحصري، وتابع آخر التحديثات والمحتوى الحصري الذي نقدمه يومياً عبر جميع منصاتنا.</p>
      </div>
    </div>
  );
};

export default SocialsView;
