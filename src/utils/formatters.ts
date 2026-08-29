import { HaulResult } from '../types';

export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 2,
  }).format(amount);
};

export const parseRawNumber = (str: string | number): number => {
  if (typeof str === 'number') return str;
  if (!str) return 0;
  const cleaned = str.toString().replace(/[^0-9]/g, '');
  return parseFloat(cleaned) || 0;
};

export const formatRupiahInput = (value: string): string => {
  const digitsOnly = value.replace(/[^0-9]/g, '');
  if (!digitsOnly) return '';
  return new Intl.NumberFormat('id-ID').format(parseInt(digitsOnly, 10));
};

export const calculateHijriHaul = (startDateStr: string): HaulResult | null => {
  if (!startDateStr) return null;
  
  const startDate = new Date(startDateStr);
  if (isNaN(startDate.getTime())) return null;

  // 1 tahun Hijriah = 354 hari
  const haulTime = startDate.getTime() + 354 * 24 * 60 * 60 * 1000;
  const haulDate = new Date(haulTime);

  try {
    const hijriFormatter = new Intl.DateTimeFormat('id-ID-u-ca-islamic', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const masehiFormatter = new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    let textAwal = hijriFormatter.format(startDate);
    let textAkhirHijri = hijriFormatter.format(haulDate);

    if (!textAwal.includes('H') && !textAwal.includes('AH')) textAwal += ' H';
    if (!textAkhirHijri.includes('H') && !textAkhirHijri.includes('AH')) textAkhirHijri += ' H';

    return {
      initialDate: masehiFormatter.format(startDate),
      hijriAwal: textAwal,
      hijriAkhir: textAkhirHijri,
      masehiAkhir: masehiFormatter.format(haulDate),
    };
  } catch {
    const masehiFormatter = new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    return {
      initialDate: masehiFormatter.format(startDate),
      hijriAwal: 'Tercatat',
      hijriAkhir: '1 Tahun Hijriah (+354 Hari)',
      masehiAkhir: masehiFormatter.format(haulDate),
    };
  }
};
