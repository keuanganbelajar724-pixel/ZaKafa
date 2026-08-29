export type ZakatCategory = 
  | 'penghasilan' 
  | 'mal' 
  | 'emas' 
  | 'perdagangan' 
  | 'pertanian' 
  | 'peternakan' 
  | 'fitrah';

export interface MarketPrices {
  emasPerGram: number;
  perakPerGram: number;
}

export interface MathRow {
  label: string;
  value: string;
  symbol?: string; // e.g. "+", "-", ":"
  highlight?: boolean;
  colorClass?: string;
}

export interface CalculationResult {
  category: ZakatCategory;
  title: string;
  desc: string;
  mathRows: MathRow[];
  isWajib: boolean;
  amountStr: string;
  amountValue: number; // numeric value in IDR or Kg or status
  unit: 'IDR' | 'Kg' | 'Ekor' | 'Status';
  iconClass: string;
  isCore: boolean;
  amountLabel?: string;
  timestamp: string;
}

export interface HaulResult {
  initialDate: string;
  hijriAwal: string;
  hijriAkhir: string;
  masehiAkhir: string;
}

export interface HistoryItem {
  id: string;
  category: ZakatCategory;
  categoryTitle: string;
  timestamp: string;
  amountStr: string;
  isWajib: boolean;
}

export interface FiqhGuideInfo {
  title: string;
  desc: string;
  syarat: string;
  nisab: string;
  kadar: string;
  dalil?: {
    text: string;
    source: string;
  };
  notes?: string[];
}
