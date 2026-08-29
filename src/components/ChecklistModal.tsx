import React, { useState } from 'react';
import { X, CheckSquare, CheckCircle, ShieldAlert, Sparkles } from 'lucide-react';

interface ChecklistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChecklistModal: React.FC<ChecklistModalProps> = ({ isOpen, onClose }) => {
  const [checks, setChecks] = useState({
    islam: true,
    merdeka: true,
    milikSempurna: true,
    cukupNisab: true,
    genapHaul: true,
  });

  if (!isOpen) return null;

  const toggleCheck = (key: keyof typeof checks) => {
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allChecked = Object.values(checks).every(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <CheckSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-800 dark:text-white">Checklist Syarat Wajib Zakat</h3>
              <p className="text-xs text-slate-400">Pastikan 5 kriteria ini terpenuhi sebelum membayar</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Checkbox List */}
        <div className="space-y-3 text-xs sm:text-sm">
          <label
            onClick={() => toggleCheck('islam')}
            className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
              checks.islam
                ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-400 text-slate-800 dark:text-slate-200'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500'
            }`}
          >
            <input
              type="checkbox"
              checked={checks.islam}
              onChange={() => {}}
              className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
            />
            <div>
              <strong className="block font-bold">1. Beragama Islam</strong>
              <span className="text-slate-500 dark:text-slate-400 text-xs">
                Zakat merupakan rukun Islam ketiga dan ibadah khusus bagi setiap muslim/muslimah.
              </span>
            </div>
          </label>

          <label
            onClick={() => toggleCheck('merdeka')}
            className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
              checks.merdeka
                ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-400 text-slate-800 dark:text-slate-200'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500'
            }`}
          >
            <input
              type="checkbox"
              checked={checks.merdeka}
              onChange={() => {}}
              className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
            />
            <div>
              <strong className="block font-bold">2. Merdeka & Memiliki Akses Penuh</strong>
              <span className="text-slate-500 dark:text-slate-400 text-xs">
                Bukan hamba sahaya dan memiliki kebebasan finansial mengatur hartanya sendiri.
              </span>
            </div>
          </label>

          <label
            onClick={() => toggleCheck('milikSempurna')}
            className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
              checks.milikSempurna
                ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-400 text-slate-800 dark:text-slate-200'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500'
            }`}
          >
            <input
              type="checkbox"
              checked={checks.milikSempurna}
              onChange={() => {}}
              className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
            />
            <div>
              <strong className="block font-bold">3. Kepemilikan Sempurna (Milkus Tām)</strong>
              <span className="text-slate-500 dark:text-slate-400 text-xs">
                Harta secara sah berada di bawah kekuasaan penuh, bukan harta sengketa atau wakaf umum.
              </span>
            </div>
          </label>

          <label
            onClick={() => toggleCheck('cukupNisab')}
            className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
              checks.cukupNisab
                ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-400 text-slate-800 dark:text-slate-200'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500'
            }`}
          >
            <input
              type="checkbox"
              checked={checks.cukupNisab}
              onChange={() => {}}
              className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
            />
            <div>
              <strong className="block font-bold">4. Mencapai Batas Minimal (Nisab)</strong>
              <span className="text-slate-500 dark:text-slate-400 text-xs">
                Jumlah harta telah memenuhi nilai acuan minimum (misal setara 85g emas untuk zakat harta/profesi).
              </span>
            </div>
          </label>

          <label
            onClick={() => toggleCheck('genapHaul')}
            className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
              checks.genapHaul
                ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-400 text-slate-800 dark:text-slate-200'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500'
            }`}
          >
            <input
              type="checkbox"
              checked={checks.genapHaul}
              onChange={() => {}}
              className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500"
            />
            <div>
              <strong className="block font-bold">5. Genap Kepemilikan 1 Tahun Hijriah (Haul)</strong>
              <span className="text-slate-500 dark:text-slate-400 text-xs">
                Berlaku untuk zakat harta/mal, perniagaan, dan ternak (penghasilan/pertanian/fitrah dikecualikan dari haul).
              </span>
            </div>
          </label>
        </div>

        {/* Status banner */}
        <div
          className={`p-4 rounded-2xl flex items-center gap-3 text-xs font-bold ${
            allChecked
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
              : 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
          }`}
        >
          {allChecked ? <CheckCircle className="w-5 h-5 shrink-0 text-emerald-600" /> : <ShieldAlert className="w-5 h-5 shrink-0 text-amber-600" />}
          <span>
            {allChecked
              ? 'Selamat! Seluruh syarat wajib terpenuhi. Anda dapat menunaikan zakat dengan tenang.'
              : 'Beberapa syarat belum dicentang. Pastikan terpenuhi sebelum akad penyerahan zakat.'}
          </span>
        </div>

        <div className="pt-2 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-colors"
          >
            Tutup & Lanjutkan Kalkulator
          </button>
        </div>
      </div>
    </div>
  );
};
