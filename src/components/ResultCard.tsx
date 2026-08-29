import React from 'react';
import { CalculationResult } from '../types';
import { CheckCircle2, AlertCircle, Sparkles, Copy, Share2, Calculator } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResultCardProps {
  result: CalculationResult | null;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  if (!result) return null;

  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#22c55e', '#f59e0b', '#3b82f6'],
    });
  };

  const handleCopyResult = () => {
    const lines = [
      `*${result.title}*`,
      `Status: ${result.isWajib ? 'WAJIB ZAKAT' : 'BELUM WAJIB ZAKAT'}`,
      `Rincian:`,
      ...result.mathRows.map((r) => `- ${r.label}: ${r.value}`),
      `Jumlah Zakat: ${result.amountStr}`,
      `Dihitung via ZakatPro (Sahabat Kafa)`,
    ];
    navigator.clipboard.writeText(lines.join('\n'));
    alert('Hasil perhitungan berhasil disalin!');
  };

  const themeColor = result.isCore ? 'amber' : 'emerald';

  return (
    <div className="mt-6 animate-on-load">
      <div
        className={`bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-3xl border ${
          result.isWajib
            ? result.isCore
              ? 'border-amber-400 dark:border-amber-500 shadow-xl shadow-amber-500/10'
              : 'border-emerald-500 dark:border-emerald-500 shadow-xl shadow-emerald-500/10'
            : 'border-slate-200 dark:border-slate-700'
        } overflow-hidden relative transition-all duration-500`}
      >
        {/* Left Indicator Bar */}
        <div
          className={`absolute left-0 top-0 bottom-0 w-3 ${
            result.isWajib
              ? result.isCore
                ? 'bg-amber-500'
                : 'bg-emerald-500'
              : 'bg-slate-300 dark:bg-slate-600'
          }`}
        ></div>

        <div className="p-6 sm:p-8 ml-3">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Result Icon */}
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 text-2xl shadow-inner ${
                result.isWajib
                  ? result.isCore
                    ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400'
                    : 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
              }`}
            >
              <Calculator className="w-7 h-7 animate-bounce" />
            </div>

            <div className="w-full">
              {/* Header Title & Badge */}
              <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                <div>
                  <h3 className="font-bold text-2xl text-slate-800 dark:text-white font-serif tracking-wide">
                    {result.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-0.5">
                    {result.desc}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-3.5 py-1 rounded-full text-[11px] font-extrabold tracking-widest border ${
                      result.isWajib
                        ? result.isCore
                          ? 'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 animate-pulse'
                          : 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 animate-pulse'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {result.isWajib ? 'WAJIB ZAKAT' : 'BELUM WAJIB'}
                  </span>
                </div>
              </div>

              {/* Math Breakdown Box */}
              <div className="bg-slate-50 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-700/60 rounded-2xl p-4 sm:p-5 mb-5 relative shadow-inner space-y-2">
                <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">
                  Rincian Perhitungan
                </span>

                {result.mathRows.map((row, idx) => (
                  <div
                    key={idx}
                    className={`flex justify-between items-center text-xs sm:text-sm ${
                      row.highlight
                        ? 'font-bold text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-700'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <span>{row.label}:</span>
                    <span className={row.colorClass || ''}>{row.value}</span>
                  </div>
                ))}
              </div>

              {/* Final Amount & Action buttons */}
              <div className="border-t border-slate-100 dark:border-slate-700/80 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">
                    {result.amountLabel || 'Zakat yang Harus Dibayar:'}
                  </p>
                  <div
                    className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight ${
                      result.isWajib
                        ? result.isCore
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {result.amountStr}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyResult}
                    className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold text-xs transition-all"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Salin</span>
                  </button>
                  {result.isWajib && (
                    <button
                      onClick={triggerConfetti}
                      className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs transition-all shadow-md shadow-amber-500/20"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Rayakan</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
