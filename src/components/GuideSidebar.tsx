import React from 'react';
import { ZakatCategory } from '../types';
import { FIQH_GUIDES } from '../data/fiqhGuides';
import { BookOpen, CheckCircle, Scale, Quote, Lightbulb } from 'lucide-react';

interface GuideSidebarProps {
  activeTab: ZakatCategory;
}

export const GuideSidebar: React.FC<GuideSidebarProps> = ({ activeTab }) => {
  const guide = FIQH_GUIDES[activeTab] || FIQH_GUIDES.penghasilan;

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-700/60 lg:sticky lg:top-24 space-y-6 overflow-hidden relative">
      {/* Background Accent */}
      <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

      <div className="flex items-center gap-3 border-b border-slate-700/80 pb-4">
        <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-xl">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold font-serif tracking-wide">{guide.title}</h3>
          <p className="text-xs text-slate-400">Panduan Fiqih & Landasan Hukum</p>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{guide.desc}</p>

      {/* Syarat & Nisab Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700">
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Nisab Minimum
          </span>
          <span className="font-bold text-xs sm:text-sm text-white">{guide.nisab}</span>
        </div>

        <div className="bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700">
          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block mb-1">
            Kadar Zakat
          </span>
          <span className="font-bold text-xs sm:text-sm text-white">{guide.kadar}</span>
        </div>
      </div>

      {/* Syarat Utama */}
      <div className="bg-slate-800/50 p-3.5 rounded-2xl border border-slate-700/80">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-1">
          <CheckCircle className="w-4 h-4" />
          <span>Syarat Ketentuan:</span>
        </div>
        <p className="text-xs text-slate-300">{guide.syarat}</p>
      </div>

      {/* Dalil Quran / Hadits */}
      {guide.dalil && (
        <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
            <Quote className="w-4 h-4" />
            <span>Dalil Syariah ({guide.dalil.source}):</span>
          </div>
          <p className="text-xs text-slate-300 italic leading-relaxed">"{guide.dalil.text}"</p>
        </div>
      )}

      {/* Notes / Catatan Tambahan */}
      {guide.notes && guide.notes.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-slate-700/60">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
            <Lightbulb className="w-4 h-4" />
            <span>Catatan Penting:</span>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
            {guide.notes.map((note, idx) => (
              <li key={idx} className="leading-relaxed">
                {note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
