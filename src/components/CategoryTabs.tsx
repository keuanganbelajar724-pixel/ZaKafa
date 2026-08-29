import React from 'react';
import { ZakatCategory } from '../types';
import { Wallet, Landmark, Coins, Store, Wheat, Beef, HeartHandshake } from 'lucide-react';

interface CategoryTabsProps {
  activeTab: ZakatCategory;
  onSelectTab: (category: ZakatCategory) => void;
}

interface TabItem {
  id: ZakatCategory;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  isCore?: boolean;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({ activeTab, onSelectTab }) => {
  const tabs: TabItem[] = [
    {
      id: 'penghasilan',
      label: 'Penghasilan',
      sublabel: 'Gaji / Profesi',
      icon: <Wallet className="w-5 h-5" />,
    },
    {
      id: 'mal',
      label: 'Mal (Harta)',
      sublabel: 'Uang & Tabungan',
      icon: <Landmark className="w-5 h-5" />,
      isCore: true,
    },
    {
      id: 'emas',
      label: 'Emas & Perak',
      sublabel: 'Logam Mulia',
      icon: <Coins className="w-5 h-5" />,
      isCore: true,
    },
    {
      id: 'perdagangan',
      label: 'Perdagangan',
      sublabel: 'Aset Usaha',
      icon: <Store className="w-5 h-5" />,
    },
    {
      id: 'pertanian',
      label: 'Pertanian',
      sublabel: 'Hasil Panen',
      icon: <Wheat className="w-5 h-5" />,
    },
    {
      id: 'peternakan',
      label: 'Peternakan',
      sublabel: 'Hewan Ternak',
      icon: <Beef className="w-5 h-5" />,
    },
    {
      id: 'fitrah',
      label: 'Fitrah',
      sublabel: 'Zakat Jiwa',
      icon: <HeartHandshake className="w-5 h-5" />,
    },
  ];

  return (
    <div className="mb-6">
      <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 ml-1 flex items-center gap-2">
        <span>Pilih Jenis Zakat</span>
      </h3>

      <div className="flex overflow-x-auto gap-3 scrollbar-hide pb-2 px-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          let btnClass =
            'snap-center shrink-0 group relative px-5 py-3.5 rounded-2xl transition-all duration-300 flex flex-col items-start min-w-[150px] border cursor-pointer hover:-translate-y-1 ';

          if (isActive) {
            if (tab.isCore) {
              btnClass +=
                'bg-gradient-to-b from-amber-50 to-amber-100/80 dark:from-amber-950/80 dark:to-slate-800 border-amber-400 dark:border-amber-500 shadow-lg shadow-amber-500/20';
            } else {
              btnClass +=
                'bg-emerald-50/90 dark:bg-emerald-950/60 border-emerald-500 dark:border-emerald-500 shadow-lg shadow-emerald-500/20';
            }
          } else {
            btnClass +=
              'bg-white/80 dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/60 hover:shadow-md';
          }

          let iconBg =
            'p-2.5 rounded-xl mb-2 transition-all duration-300 shadow-sm ';
          if (isActive) {
            iconBg += tab.isCore
              ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-white scale-110 shadow-amber-500/30'
              : 'bg-gradient-to-br from-emerald-500 to-emerald-600 text-white scale-110 shadow-emerald-500/30';
          } else {
            iconBg +=
              'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 group-hover:scale-105';
          }

          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={btnClass}
            >
              <div className={iconBg}>{tab.icon}</div>
              <span
                className={`font-bold text-sm text-left transition-colors ${
                  isActive
                    ? tab.isCore
                      ? 'text-amber-900 dark:text-amber-200'
                      : 'text-emerald-900 dark:text-emerald-200'
                    : 'text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
                }`}
              >
                {tab.label}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {tab.sublabel}
              </span>

              {tab.isCore && (
                <span className="text-[9px] font-extrabold bg-amber-100 dark:bg-amber-900/80 text-amber-800 dark:text-amber-200 px-2 py-0.5 rounded-md mt-1.5 uppercase tracking-wider border border-amber-300 dark:border-amber-700/50">
                  Pokok Modul
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
