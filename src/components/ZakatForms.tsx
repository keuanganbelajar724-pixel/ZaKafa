import React, { useState } from 'react';
import { ZakatCategory, MarketPrices, CalculationResult, MathRow } from '../types';
import { formatRupiah, formatRupiahInput, parseRawNumber, formatNumber } from '../utils/formatters';
import { Calculator, Info, Star } from 'lucide-react';

interface ZakatFormsProps {
  activeTab: ZakatCategory;
  marketPrices: MarketPrices;
  onCalculate: (result: CalculationResult) => void;
}

export const ZakatForms: React.FC<ZakatFormsProps> = ({ activeTab, marketPrices, onCalculate }) => {
  // 1. Penghasilan States
  const [pGaji, setPGaji] = useState<string>('5.000.000');
  const [pTambahan, setPTambahan] = useState<string>('');
  const [pHutang, setPHutang] = useState<string>('');

  // 2. Mal States
  const [mTabungan, setMTabungan] = useState<string>('100.000.000');
  const [mEmasGram, setMEmasGram] = useState<string>('');
  const [mPerakGram, setMPerakGram] = useState<string>('');

  // 3. Emas & Perak States
  const [eEmasGram, setEEmasGram] = useState<string>('');
  const [ePerakGram, setEPerakGram] = useState<string>('');

  // 4. Perdagangan States
  const [dModal, setDModal] = useState<string>('');
  const [dKas, setDKas] = useState<string>('');
  const [dPiutang, setDPiutang] = useState<string>('');
  const [dHutang, setDHutang] = useState<string>('');

  // 5. Pertanian States
  const [tPanen, setTPanen] = useState<string>('1000');
  const [tPengairan, setTPengairan] = useState<'alami' | 'buatan'>('alami');

  // 6. Peternakan States
  const [nJenis, setNJenis] = useState<'kambing' | 'sapi'>('kambing');
  const [nJumlah, setNJumlah] = useState<string>('45');

  // 7. Fitrah States
  const [fJiwa, setFJiwa] = useState<string>('1');
  const [fNominal, setFNominal] = useState<string>('45.000');

  const nowTimestamp = () => new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });

  // Calculation logic handlers
  const handleHitungPenghasilan = () => {
    const kotor = parseRawNumber(pGaji) + parseRawNumber(pTambahan);
    const hutang = parseRawNumber(pHutang);
    const bersih = Math.max(0, kotor - hutang);
    const nisabBulan = (85 * marketPrices.emasPerGram) / 12;
    const isWajib = bersih >= nisabBulan;
    const zakatBulan = isWajib ? bersih * 0.025 : 0;

    onCalculate({
      category: 'penghasilan',
      title: 'Zakat Penghasilan / Profesi',
      desc: 'Perhitungan pendapatan bulanan dikurangi hutang jatuh tempo.',
      mathRows: [
        { label: 'Pendapatan Kotor', value: formatRupiah(kotor) },
        { label: 'Hutang Bulan Ini', value: `-${formatRupiah(hutang)}`, colorClass: 'text-red-500 dark:text-red-400' },
        { label: 'Pendapatan Bersih', value: formatRupiah(bersih), highlight: true },
        { label: 'Nisab Bulanan (85g Emas / 12)', value: formatRupiah(nisabBulan), colorClass: 'text-amber-600 dark:text-amber-400' },
      ],
      isWajib,
      amountStr: isWajib ? formatRupiah(zakatBulan) : 'Rp 0',
      amountValue: zakatBulan,
      unit: 'IDR',
      iconClass: 'fa-solid fa-wallet',
      isCore: false,
      timestamp: nowTimestamp(),
    });
  };

  const handleHitungMal = () => {
    const tabungan = parseRawNumber(mTabungan);
    const emasG = parseFloat(mEmasGram) || 0;
    const perakG = parseFloat(mPerakGram) || 0;
    const valEmas = emasG * marketPrices.emasPerGram;
    const valPerak = perakG * marketPrices.perakPerGram;
    const totalHarta = tabungan + valEmas + valPerak;
    const nisab = 85 * marketPrices.emasPerGram;
    const isWajib = totalHarta >= nisab;
    const zakat = isWajib ? totalHarta * 0.025 : 0;

    const mathRows: MathRow[] = [
      { label: 'Uang / Tabungan', value: formatRupiah(tabungan) },
    ];
    if (emasG > 0) {
      mathRows.push({ label: `Emas (${emasG}g)`, value: `+${formatRupiah(valEmas)}`, colorClass: 'text-amber-600 dark:text-amber-400' });
    }
    if (perakG > 0) {
      mathRows.push({ label: `Perak (${perakG}g)`, value: `+${formatRupiah(valPerak)}`, colorClass: 'text-slate-500' });
    }
    mathRows.push(
      { label: 'Total Harta Likuid', value: formatRupiah(totalHarta), highlight: true },
      { label: 'Nisab Haul (85g Emas)', value: formatRupiah(nisab), colorClass: 'text-amber-600 dark:text-amber-400' }
    );

    onCalculate({
      category: 'mal',
      title: 'Zakat Mal (Harta Simpanan)',
      desc: 'Penggabungan total uang tunai, tabungan, dan nilai logam mulia.',
      mathRows,
      isWajib,
      amountStr: isWajib ? formatRupiah(zakat) : 'Rp 0',
      amountValue: zakat,
      unit: 'IDR',
      iconClass: 'fa-solid fa-money-bill-wave',
      isCore: true,
      timestamp: nowTimestamp(),
    });
  };

  const handleHitungEmasPerak = () => {
    const emasG = parseFloat(eEmasGram) || 0;
    const perakG = parseFloat(ePerakGram) || 0;
    const isWajibEmas = emasG >= 85;
    const isWajibPerak = perakG >= 595;

    const valEmasZakat = isWajibEmas ? emasG * marketPrices.emasPerGram * 0.025 : 0;
    const valPerakZakat = isWajibPerak ? perakG * marketPrices.perakPerGram * 0.025 : 0;
    const totalZakat = valEmasZakat + valPerakZakat;

    const mathRows = [
      {
        label: `Emas Simpanan (${emasG} Gram)`,
        value: isWajibEmas ? `Wajib (${formatRupiah(valEmasZakat)})` : 'Belum Mencapai Nisab (85g)',
        colorClass: isWajibEmas ? 'text-amber-600 font-bold' : 'text-slate-400',
      },
      {
        label: `Perak Simpanan (${perakG} Gram)`,
        value: isWajibPerak ? `Wajib (${formatRupiah(valPerakZakat)})` : 'Belum Mencapai Nisab (595g)',
        colorClass: isWajibPerak ? 'text-slate-700 font-bold dark:text-slate-300' : 'text-slate-400',
      },
    ];

    onCalculate({
      category: 'emas',
      title: 'Zakat Logam Mulia (Emas & Perak)',
      desc: 'Perhitungan kepemilikan emas (min 85g) dan perak (min 595g).',
      mathRows,
      isWajib: totalZakat > 0,
      amountStr: totalZakat > 0 ? formatRupiah(totalZakat) : 'Rp 0',
      amountValue: totalZakat,
      unit: 'IDR',
      iconClass: 'fa-solid fa-coins',
      isCore: true,
      timestamp: nowTimestamp(),
    });
  };

  const handleHitungPerdagangan = () => {
    const modal = parseRawNumber(dModal);
    const kas = parseRawNumber(dKas);
    const piutang = parseRawNumber(dPiutang);
    const hutang = parseRawNumber(dHutang);

    const totalAset = modal + kas + piutang;
    const bersih = Math.max(0, totalAset - hutang);
    const nisab = 85 * marketPrices.emasPerGram;
    const isWajib = bersih >= nisab;
    const zakat = isWajib ? bersih * 0.025 : 0;

    onCalculate({
      category: 'perdagangan',
      title: 'Zakat Perdagangan / Usaha',
      desc: 'Aset lancar perniagaan (stok barang + kas + piutang) dikurangi hutang.',
      mathRows: [
        { label: 'Stok Barang + Kas + Piutang', value: formatRupiah(totalAset) },
        { label: 'Hutang Usaha Jatuh Tempo', value: `-${formatRupiah(hutang)}`, colorClass: 'text-red-500' },
        { label: 'Aset Bersih Perniagaan', value: formatRupiah(bersih), highlight: true },
        { label: 'Nisab (85g Emas)', value: formatRupiah(nisab), colorClass: 'text-amber-600' },
      ],
      isWajib,
      amountStr: isWajib ? formatRupiah(zakat) : 'Rp 0',
      amountValue: zakat,
      unit: 'IDR',
      iconClass: 'fa-solid fa-shop',
      isCore: false,
      timestamp: nowTimestamp(),
    });
  };

  const handleHitungPertanian = () => {
    const panen = parseFloat(tPanen) || 0;
    const rate = tPengairan === 'alami' ? 0.1 : 0.05;
    const isWajib = panen >= 653; // Nisab 5 wasaq (~653 kg)
    const zakatKg = isWajib ? panen * rate : 0;

    onCalculate({
      category: 'pertanian',
      title: 'Zakat Pertanian & Hasil Panen',
      desc: 'Dikeluarkan setiap kali panen tanpa menunggu haul 1 tahun.',
      mathRows: [
        { label: 'Total Hasil Panen', value: `${formatNumber(panen)} Kg` },
        { label: 'Sistem Pengairan', value: tPengairan === 'alami' ? 'Alami / Tadah Hujan (Kadar 10%)' : 'Irigasi Berbayar (Kadar 5%)' },
        { label: 'Batas Nisab', value: '653 Kg (5 Wasaq)', colorClass: 'text-emerald-600 font-bold' },
      ],
      isWajib,
      amountStr: isWajib ? `${formatNumber(zakatKg)} Kg` : '0 Kg',
      amountValue: zakatKg,
      unit: 'Kg',
      iconClass: 'fa-solid fa-wheat-awn',
      isCore: false,
      amountLabel: 'Zakat dalam Hasil Panen:',
      timestamp: nowTimestamp(),
    });
  };

  const handleHitungPeternakan = () => {
    const jumlah = parseInt(nJumlah, 10) || 0;
    let isWajib = false;
    let statusDesc = '';

    if (nJenis === 'kambing') {
      if (jumlah >= 40) {
        isWajib = true;
        if (jumlah <= 120) statusDesc = '1 Ekor Kambing / Domba (Umur 1-2 Thn)';
        else if (jumlah <= 200) statusDesc = '2 Ekor Kambing / Domba';
        else if (jumlah <= 399) statusDesc = '3 Ekor Kambing / Domba';
        else statusDesc = `${Math.floor(jumlah / 100)} Ekor Kambing (1 ekor/100 ekor)`;
      } else {
        statusDesc = 'Belum Nisab (Minimal 40 ekor kambing/domba)';
      }
    } else {
      // sapi / kerbau
      if (jumlah >= 30) {
        isWajib = true;
        if (jumlah <= 39) statusDesc = '1 Ekor Sapi Tabi\' (Jantan/Betina 1 Thn)';
        else if (jumlah <= 59) statusDesc = '1 Ekor Sapi Musinnah (Betina 2 Thn)';
        else statusDesc = 'Sesuai kombinasi kelipatan 30 (Tabi\') & 40 (Musinnah)';
      } else {
        statusDesc = 'Belum Nisab (Minimal 30 ekor sapi/kerbau)';
      }
    }

    onCalculate({
      category: 'peternakan',
      title: 'Zakat Peternakan (Hewan An\'am)',
      desc: 'Hanya berlaku untuk hewan yang digembalakan di padang terbuka.',
      mathRows: [
        { label: 'Jenis Hewan Ternak', value: nJenis === 'kambing' ? 'Kambing / Domba' : 'Sapi / Kerbau' },
        { label: 'Jumlah Ekor', value: `${jumlah} Ekor` },
        { label: 'Syarat Syariat', value: 'Digembalakan (Saa\'imah) & Genap 1 Tahun' },
      ],
      isWajib,
      amountStr: isWajib ? statusDesc : 'Belum Wajib Zakat',
      amountValue: isWajib ? 1 : 0,
      unit: 'Ekor',
      iconClass: 'fa-solid fa-cow',
      isCore: false,
      amountLabel: 'Rincian Kewajiban Ternak:',
      timestamp: nowTimestamp(),
    });
  };

  const handleHitungFitrah = () => {
    const jiwa = parseInt(fJiwa, 10) || 1;
    const nominal = parseRawNumber(fNominal);
    const total = jiwa * nominal;

    onCalculate({
      category: 'fitrah',
      title: 'Zakat Fitrah',
      desc: 'Wajib ditunaikan per jiwa di bulan Ramadhan.',
      mathRows: [
        { label: 'Jumlah Jiwa (Anggota Keluarga)', value: `${jiwa} Orang / Jiwa` },
        { label: 'Harga Beras / Nominal per Jiwa', value: formatRupiah(nominal) },
        { label: 'Kebutuhan Fisik (Beras)', value: `${formatNumber(jiwa * 2.5)} Kg Beras` },
      ],
      isWajib: true,
      amountStr: formatRupiah(total),
      amountValue: total,
      unit: 'IDR',
      iconClass: 'fa-solid fa-hands-holding-child',
      isCore: false,
      timestamp: nowTimestamp(),
    });
  };

  return (
    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/60 dark:border-slate-700/60 transition-all duration-300">
      {/* 1. Form Penghasilan */}
      {activeTab === 'penghasilan' && (
        <div className="space-y-4">
          <div className="bg-blue-50/80 dark:bg-blue-950/40 p-4 rounded-2xl border border-blue-100 dark:border-blue-900/50 flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
            <div className="text-xs text-blue-800 dark:text-blue-300 leading-relaxed">
              <strong className="block mb-0.5">Pendapat Fiqih Kontemporer</strong>
              Zakat profesi dapat dikeluarkan setiap kali menerima gaji atau diakumulasikan secara tahunan sesuai pendapat ulama MUI.
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Pendapatan / Gaji Pokok (Bulan ini)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={pGaji}
                onChange={(e) => setPGaji(formatRupiahInput(e.target.value))}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="5.000.000"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Tunjangan / Bonus / Honor Tambahan (Opsional)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={pTambahan}
                onChange={(e) => setPTambahan(formatRupiahInput(e.target.value))}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Hutang / Cicilan Jatuh Tempo Bulan Ini (Opsional)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={pHutang}
                onChange={(e) => setPHutang(formatRupiahInput(e.target.value))}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="0"
              />
            </div>
          </div>

          <button
            onClick={handleHitungPenghasilan}
            className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/30 transition-all flex justify-center items-center gap-2 hover:scale-[1.01]"
          >
            <Calculator className="w-5 h-5" />
            <span>Hitung Zakat Penghasilan</span>
          </button>
        </div>
      )}

      {/* 2. Form Mal */}
      {activeTab === 'mal' && (
        <div className="space-y-4">
          <div className="bg-amber-50/80 dark:bg-amber-950/40 p-4 rounded-2xl border border-amber-200 dark:border-amber-900/50 flex items-start gap-3">
            <Star className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 dark:text-amber-300 leading-relaxed">
              <strong>Zakat Mal (Pokok Modul):</strong> Masukkan seluruh uang tabungan, deposito, serta nilai simpanan emas & perak Anda di bawah ini untuk dikalkulasikan secara terpadu.
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Total Uang (Tabungan / Deposito / Tunai)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={mTabungan}
                onChange={(e) => setMTabungan(formatRupiahInput(e.target.value))}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none"
                placeholder="100.000.000"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Emas Simpanan
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={mEmasGram}
                  onChange={(e) => setMEmasGram(e.target.value)}
                  className="w-full pl-4 pr-14 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="0"
                  min="0"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded">
                  Gram
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Perak Simpanan
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={mPerakGram}
                  onChange={(e) => setMPerakGram(e.target.value)}
                  className="w-full pl-4 pr-14 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="0"
                  min="0"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded">
                  Gram
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={handleHitungMal}
            className="w-full mt-4 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-amber-500/30 transition-all flex justify-center items-center gap-2 hover:scale-[1.01]"
          >
            <Calculator className="w-5 h-5" />
            <span>Hitung Total Zakat Mal</span>
          </button>
        </div>
      )}

      {/* 3. Form Emas */}
      {activeTab === 'emas' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Emas Simpanan (Gram)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={eEmasGram}
                  onChange={(e) => setEEmasGram(e.target.value)}
                  className="w-full pl-4 pr-14 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="0"
                  min="0"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded">
                  Gram
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Nisab = Min 85 Gram</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Perak Simpanan (Gram)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={ePerakGram}
                  onChange={(e) => setEPerakGram(e.target.value)}
                  className="w-full pl-4 pr-14 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="0"
                  min="0"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded">
                  Gram
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Nisab = Min 595 Gram</p>
            </div>
          </div>

          <button
            onClick={handleHitungEmasPerak}
            className="w-full mt-4 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-amber-500/30 transition-all flex justify-center items-center gap-2 hover:scale-[1.01]"
          >
            <Calculator className="w-5 h-5" />
            <span>Hitung Zakat Logam Mulia</span>
          </button>
        </div>
      )}

      {/* 4. Form Perdagangan */}
      {activeTab === 'perdagangan' && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Nilai Barang Dagangan (Stok pada Harga Jual)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={dModal}
                onChange={(e) => setDModal(formatRupiahInput(e.target.value))}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Uang Kas Usaha (Tangan & Rekening Bank)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={dKas}
                onChange={(e) => setDKas(formatRupiahInput(e.target.value))}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="0"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Piutang Lancar Usaha
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                  Rp
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={dPiutang}
                  onChange={(e) => setDPiutang(formatRupiahInput(e.target.value))}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                  placeholder="0"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Hutang Usaha Jatuh Tempo
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                  Rp
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={dHutang}
                  onChange={(e) => setDHutang(formatRupiahInput(e.target.value))}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleHitungPerdagangan}
            className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/30 transition-all flex justify-center items-center gap-2 hover:scale-[1.01]"
          >
            <Calculator className="w-5 h-5" />
            <span>Hitung Zakat Perniagaan</span>
          </button>
        </div>
      )}

      {/* 5. Form Pertanian */}
      {activeTab === 'pertanian' && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Total Hasil Panen (Gabah / Beras / Makanan Pokok)
            </label>
            <div className="relative">
              <input
                type="number"
                value={tPanen}
                onChange={(e) => setTPanen(e.target.value)}
                className="w-full pl-4 pr-14 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="1000"
                min="0"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded">
                Kg
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Batas Nisab = 653 Kg (5 Wasaq)</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Jenis Pengairan Sawah / Kebun
            </label>
            <select
              value={tPengairan}
              onChange={(e) => setTPengairan(e.target.value as 'alami' | 'buatan')}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none cursor-pointer"
            >
              <option value="alami">Tadah Hujan / Sungai Alami (Kadar Zakat 10%)</option>
              <option value="buatan">Irigasi Berbayar / Pompa BBM (Kadar Zakat 5%)</option>
            </select>
          </div>

          <button
            onClick={handleHitungPertanian}
            className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/30 transition-all flex justify-center items-center gap-2 hover:scale-[1.01]"
          >
            <Calculator className="w-5 h-5" />
            <span>Hitung Zakat Pertanian</span>
          </button>
        </div>
      )}

      {/* 6. Form Peternakan */}
      {activeTab === 'peternakan' && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Jenis Hewan Ternak
            </label>
            <select
              value={nJenis}
              onChange={(e) => setNJenis(e.target.value as 'kambing' | 'sapi')}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none cursor-pointer"
            >
              <option value="kambing">Kambing / Domba (Nisab Min. 40 Ekor)</option>
              <option value="sapi">Sapi / Kerbau (Nisab Min. 30 Ekor)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Jumlah Ekor Hewan
            </label>
            <div className="relative">
              <input
                type="number"
                value={nJumlah}
                onChange={(e) => setNJumlah(e.target.value)}
                className="w-full pl-4 pr-16 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="45"
                min="0"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded">
                Ekor
              </span>
            </div>
          </div>

          <button
            onClick={handleHitungPeternakan}
            className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/30 transition-all flex justify-center items-center gap-2 hover:scale-[1.01]"
          >
            <Calculator className="w-5 h-5" />
            <span>Cek Kewajiban Zakat Ternak</span>
          </button>
        </div>
      )}

      {/* 7. Form Fitrah */}
      {activeTab === 'fitrah' && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Jumlah Jiwa / Anggota Keluarga
            </label>
            <div className="relative">
              <input
                type="number"
                value={fJiwa}
                onChange={(e) => setFJiwa(e.target.value)}
                className="w-full pl-4 pr-16 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="1"
                min="1"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded">
                Jiwa
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Harga Beras per 2.5 Kg (Setara 1 Sha')
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={fNominal}
                onChange={(e) => setFNominal(formatRupiahInput(e.target.value))}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="45.000"
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Standar BAZNAS ~Rp 45.000 - Rp 55.000 per jiwa</p>
          </div>

          <button
            onClick={handleHitungFitrah}
            className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/30 transition-all flex justify-center items-center gap-2 hover:scale-[1.01]"
          >
            <Calculator className="w-5 h-5" />
            <span>Hitung Zakat Fitrah</span>
          </button>
        </div>
      )}
    </div>
  );
};
