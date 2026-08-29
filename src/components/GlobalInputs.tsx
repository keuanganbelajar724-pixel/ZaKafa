import React from 'react';
import { Coins, Clock, CalendarCheck, HelpCircle } from 'lucide-react';
import { MarketPrices, HaulResult, ZakatCategory } from '../types';
import { formatRupiah, formatRupiahInput, parseRawNumber, calculateHijriHaul } from '../utils/formatters';

interface GlobalInputsProps {
  activeTab: ZakatCategory;
  marketPrices: MarketPrices;
  onChangePrices: (prices: MarketPrices) => void;
  haulDateStr: string;
  onChangeHaulDate: (dateStr: string) => void;
}

export const GlobalInputs: React.FC<GlobalInputsProps> = ({
  activeTab,
  marketPrices,
  onChangePrices,
  haulDateStr,
  onChangeHaulDate,
}) => {
  const showPriceContainer = ['penghasilan', 'mal', 'emas', 'perdagangan'].includes(activeTab);
  const showHaulContainer = ['mal', 'emas', 'perdagangan'].includes(activeTab);

  const haulResult: HaulResult | null = haulDateStr ? calculateHijriHaul(haulDateStr) : null;

  const handleEmasChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = parseRawNumber(e.target.value);
    onChangePrices({ ...marketPrices, emasPerGram: raw });
  };

  const handlePerakChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = parseRawNumber(e.target.value);
    onChangePrices({ ...marketPrices, perakPerGram: raw });
  };

  return (
    <div className="space-y-4 mb-6">
      {/* 1. Referensi Harga Pasar Container */}
      {showPriceContainer && (
        <div className="bg-gradient-to-br from-amber-50 to-amber-100/60 dark:from-amber-950/40 dark:to-amber-900/20 p-5 rounded-2xl border border-amber-200/80 dark:border-amber-800/50 shadow-sm transition-all duration-300">
          <div className="flex flex-wrap justify-between items-center mb-3 gap-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-amber-500/20 text-amber-600 dark:text-amber-400 rounded-lg">
                <Coins className="w-4 h-4" />
              </div>
              <label className="text-sm font-bold text-amber-900 dark:text-amber-300">
                Referensi Harga Pasar (Standar Nisab)
              </label>
            </div>
            <span className="text-[10px] font-extrabold bg-amber-200 dark:bg-amber-800/80 text-amber-900 dark:text-amber-200 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Nisab = 85g Emas
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Harga Emas */}
            <div>
              <label className="block text-xs font-bold text-amber-800 dark:text-amber-400 mb-1">
                Harga Emas (per Gram)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-600 dark:text-amber-500 font-bold text-sm">
                  Rp
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formatRupiahInput(marketPrices.emasPerGram.toString())}
                  onChange={handleEmasChange}
                  className="w-full pl-10 pr-3 py-2.5 bg-white dark:bg-slate-900 border border-amber-300/80 dark:border-amber-700/60 rounded-xl font-bold text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none shadow-inner"
                  placeholder="1.200.000"
                />
              </div>
              <p className="text-[11px] text-amber-700 dark:text-amber-400/80 mt-1">
                Nisab Tahunan: <span className="font-bold">{formatRupiah(85 * marketPrices.emasPerGram)}</span>
              </p>
            </div>

            {/* Harga Perak */}
            <div>
              <label className="block text-xs font-bold text-amber-800 dark:text-amber-400 mb-1">
                Harga Perak (per Gram)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-600 dark:text-amber-500 font-bold text-sm">
                  Rp
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formatRupiahInput(marketPrices.perakPerGram.toString())}
                  onChange={handlePerakChange}
                  className="w-full pl-10 pr-3 py-2.5 bg-white dark:bg-slate-900 border border-amber-300/80 dark:border-amber-700/60 rounded-xl font-bold text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none shadow-inner"
                  placeholder="15.000"
                />
              </div>
              <p className="text-[11px] text-amber-700 dark:text-amber-400/80 mt-1">
                Nisab Perak (595g): <span className="font-bold">{formatRupiah(595 * marketPrices.perakPerGram)}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 2. Kalkulator Haul Container */}
      {showHaulContainer && (
        <div className="bg-indigo-50/70 dark:bg-indigo-950/30 p-5 rounded-2xl border border-indigo-200/70 dark:border-indigo-800/40 shadow-sm transition-all duration-300">
          <div className="flex flex-wrap justify-between items-center mb-2 gap-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-lg">
                <Clock className="w-4 h-4" />
              </div>
              <label className="text-sm font-bold text-indigo-950 dark:text-indigo-200">
                Kalkulator Haul (Pengingat 1 Tahun Hijriah)
              </label>
            </div>
            <span className="text-[10px] font-bold bg-indigo-200 dark:bg-indigo-900 text-indigo-900 dark:text-indigo-200 px-2.5 py-0.5 rounded-full uppercase">
              +354 Hari
            </span>
          </div>

          <p className="text-xs text-indigo-800 dark:text-indigo-300 mb-3">
            Pilih tanggal ketika pertama kali harta Anda mencapai batas Nisab:
          </p>

          <div className="relative mb-3">
            <input
              type="date"
              value={haulDateStr}
              onChange={(e) => onChangeHaulDate(e.target.value)}
              className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-700/60 rounded-xl font-medium text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none cursor-pointer shadow-inner"
            />
          </div>

          {haulResult && (
            <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border-l-4 border-l-indigo-500 shadow-md space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-indigo-50 dark:border-slate-800 pb-2">
                <span className="font-semibold text-slate-500 dark:text-slate-400">Tanggal Mulai (Nisab):</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{haulResult.initialDate}</span>
              </div>
              <div className="flex items-center justify-between border-b border-indigo-50 dark:border-slate-800 pb-2">
                <span className="font-semibold text-slate-500 dark:text-slate-400">Tahun Hijriah Awal:</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{haulResult.hijriAwal}</span>
              </div>
              <div className="pt-1">
                <span className="font-bold text-slate-500 dark:text-slate-400 uppercase text-[10px] tracking-wider block mb-1">
                  Jatuh Tempo Zakat (Haul Hijriah):
                </span>
                <p className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <CalendarCheck className="w-4 h-4" />
                  {haulResult.hijriAkhir}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  Perkiraan Masehi: <span className="font-semibold text-slate-700 dark:text-slate-300">{haulResult.masehiAkhir}</span>
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
