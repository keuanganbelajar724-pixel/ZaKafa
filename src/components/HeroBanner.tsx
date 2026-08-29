import React from 'react';
import { CheckCircle2, ShieldCheck, CalendarHeart, Sparkles } from 'lucide-react';

interface HeroBannerProps {
  onOpenChecklist: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onOpenChecklist }) => {
  return (
    <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 overflow-hidden mb-8 shadow-2xl border border-slate-700/60 p-6 sm:p-10 md:p-12 text-white">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Pattern Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5" /> Sesuai Syariat Islam
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" /> Sahabat Kafa Standard
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight">
            Hitung Kewajiban Zakat Anda dengan{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-yellow-400">
              Akurat & Mudah
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            Lengkap dengan <strong>Kalkulator Tanggal Haul (1 Tahun Hijriah)</strong> & rincian nisab otomatis. Modul utama ditandai khusus.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onOpenChecklist}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-500/30 transition-all hover:scale-105"
            >
              <Sparkles className="w-4 h-4" />
              <span>Verifikasi Syarat Zakat Saya</span>
            </button>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 font-medium text-xs sm:text-sm">
              <CalendarHeart className="w-4 h-4 text-amber-400" />
              <span>Satu Tahunan (Haul Hijriah)</span>
            </div>
          </div>
        </div>

        {/* Calligraphy / Shape Graphic */}
        <div className="hidden lg:flex items-center justify-center p-6 bg-slate-800/40 rounded-3xl border border-slate-700/50 backdrop-blur-sm">
          <div className="text-center space-y-2">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500/30 to-amber-500/30 flex items-center justify-center border border-emerald-500/30 shadow-inner">
              <span className="text-3xl font-serif text-amber-300">ﺯﻛﺎﺓ</span>
            </div>
            <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
              Pembersih Harta
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
