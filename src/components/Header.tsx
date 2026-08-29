import React from 'react';
import { Scale, Moon, Sun, BookOpen, Sparkles, History, CheckSquare, MessageCircle } from 'lucide-react';

interface HeaderProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  magicCursorEnabled: boolean;
  onToggleMagicCursor: () => void;
  onOpenHistory: () => void;
  onOpenChecklist: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isDarkMode,
  onToggleDarkMode,
  magicCursorEnabled,
  onToggleMagicCursor,
  onOpenHistory,
  onOpenChecklist,
}) => {
  return (
    <nav className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl sticky top-0 z-40 border-b border-slate-200/60 dark:border-slate-800/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 text-white p-2.5 rounded-2xl shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform duration-300">
            <Scale className="w-6 h-6" />
          </div>
          <div className="leading-tight">
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
              Zakat<span className="text-emerald-600 dark:text-emerald-400">Pro</span>
            </h1>
            <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
              by Sahabat Kafa
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Syarat Zakat Modal Button */}
          <button
            onClick={onOpenChecklist}
            className="hidden md:flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            title="Cek Syarat Wajib Zakat"
          >
            <CheckSquare className="w-4 h-4 text-emerald-500" />
            <span>Syarat Wajib</span>
          </button>

          {/* History Button */}
          <button
            onClick={onOpenHistory}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            title="Riwayat Perhitungan"
          >
            <History className="w-4 h-4 text-amber-500" />
            <span className="hidden sm:inline">Riwayat</span>
          </button>

          {/* Magic Cursor Toggle */}
          <button
            onClick={onToggleMagicCursor}
            className={`p-2.5 rounded-xl text-xs font-semibold transition-all ${
              magicCursorEnabled
                ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 ring-2 ring-emerald-500/50'
                : 'text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
            title={magicCursorEnabled ? 'Nonaktifkan Magic Cursor' : 'Aktifkan Magic Cursor'}
          >
            <Sparkles className="w-4 h-4" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2.5 rounded-xl text-slate-600 dark:text-amber-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
            title={isDarkMode ? 'Mode Terang' : 'Mode Gelap'}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          {/* Guide Badge */}
          <div className="hidden lg:flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100/80 dark:bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-200/50 dark:border-slate-700/50">
            <BookOpen className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span>Fiqih Syariah</span>
          </div>
        </div>
      </div>
    </nav>
  );
};
