import React from 'react';
import { Landmark, MessageCircle, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <>
      <footer className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800/80 mt-16 py-10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center justify-center md:justify-start gap-2">
              <Landmark className="w-5 h-5 text-emerald-500" />
              <span>Sahabat Kafa</span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1">
              Menebar manfaat, mempermudah ibadah umat.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.instagram.com/sahabatkafa"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 transition-all hover:-translate-y-0.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              <Instagram className="w-4 h-4 text-pink-500" />
              <span>@sahabatkafa</span>
            </a>

            <a
              href="https://wa.me/6285718780084"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 transition-all hover:-translate-y-0.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              <MessageCircle className="w-4 h-4 text-emerald-500" />
              <span>0857-1878-0084</span>
            </a>
          </div>
        </div>
      </footer>

      {/* FAB WhatsApp Consultation */}
      <a
        href="https://wa.me/6285718780084?text=Halo%20Sahabat%20Kafa,%20saya%20ingin%20konsultasi%20mengenai%20perhitungan%20Zakat."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg border border-white/50 dark:border-slate-700/50 shadow-2xl p-2 pr-4 rounded-full hover:scale-105 transition-all group cursor-pointer"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-75"></div>
          <div className="relative bg-gradient-to-r from-emerald-500 to-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
            <MessageCircle className="w-6 h-6" />
          </div>
        </div>
        <div className="hidden sm:block">
          <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
            Tanya Ustadz
          </p>
          <p className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-emerald-500 transition-colors">
            Konsultasi Zakat
          </p>
        </div>
      </a>
    </>
  );
};
