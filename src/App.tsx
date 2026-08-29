/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ZakatCategory, MarketPrices, CalculationResult, HistoryItem } from './types';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { CategoryTabs } from './components/CategoryTabs';
import { GlobalInputs } from './components/GlobalInputs';
import { ZakatForms } from './components/ZakatForms';
import { ResultCard } from './components/ResultCard';
import { GuideSidebar } from './components/GuideSidebar';
import { HistoryModal } from './components/HistoryModal';
import { ChecklistModal } from './components/ChecklistModal';
import { Footer } from './components/Footer';

export default function App() {
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('color-theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Magic Cursor
  const [magicCursorEnabled, setMagicCursorEnabled] = useState<boolean>(true);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: -100, y: -100 });

  // Main Zakat states
  const [activeTab, setActiveTab] = useState<ZakatCategory>('penghasilan');
  const [marketPrices, setMarketPrices] = useState<MarketPrices>({
    emasPerGram: 1200000,
    perakPerGram: 15000,
  });
  const [haulDateStr, setHaulDateStr] = useState<string>('');
  const [calculationResult, setCalculationResult] = useState<CalculationResult | null>(null);

  // History state
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('zakatpro_history');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return [];
        }
      }
    }
    return [];
  });

  // Modals
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isChecklistOpen, setIsChecklistOpen] = useState<boolean>(false);

  // Sync dark mode class
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      document.body.classList.add('dark');
      localStorage.setItem('color-theme', 'dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
      localStorage.setItem('color-theme', 'light');
    }
  }, [isDarkMode]);

  // Magic Cursor Mouse Movements
  useEffect(() => {
    if (!magicCursorEnabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleClick = (e: MouseEvent) => {
      const ripple = document.createElement('div');
      ripple.className = 'cursor-click-ripple';
      ripple.style.left = `${e.clientX - 10}px`;
      ripple.style.top = `${e.clientY - 10}px`;
      ripple.style.width = '20px';
      ripple.style.height = '20px';
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, [magicCursorEnabled]);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('zakatpro_history', JSON.stringify(history));
  }, [history]);

  const handleSelectTab = (category: ZakatCategory) => {
    setActiveTab(category);
    setCalculationResult(null); // Clear result when switching tab
  };

  const handleCalculate = (result: CalculationResult) => {
    setCalculationResult(result);

    // Save to history
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      category: result.category,
      categoryTitle: result.title,
      timestamp: result.timestamp,
      amountStr: result.amountStr,
      isWajib: result.isWajib,
    };
    setHistory((prev) => [newItem, ...prev.slice(0, 19)]); // Keep last 20
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('zakatpro_history');
  };

  return (
    <div className="min-h-screen flex flex-col relative antialiased selection:bg-emerald-500 selection:text-white bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Magic Cursor Element */}
      {magicCursorEnabled && (
        <div
          id="magic-cursor"
          className="hidden md:block"
          style={{
            transform: `translate(${cursorPos.x}px, ${cursorPos.y}px)`,
          }}
        />
      )}

      {/* Background Animated Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-600/15 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute -bottom-20 left-1/2 w-96 h-96 bg-amber-500/10 dark:bg-amber-600/15 rounded-full blur-3xl animate-float-slow"></div>
      </div>

      {/* Header Navigation */}
      <Header
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        magicCursorEnabled={magicCursorEnabled}
        onToggleMagicCursor={() => setMagicCursorEnabled(!magicCursorEnabled)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenChecklist={() => setIsChecklistOpen(true)}
      />

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Hero Banner */}
        <HeroBanner onOpenChecklist={() => setIsChecklistOpen(true)} />

        {/* Category Tabs */}
        <CategoryTabs activeTab={activeTab} onSelectTab={handleSelectTab} />

        {/* Layout: Main Calculator & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Global Inputs & Calculator Form & Result */}
          <div className="lg:col-span-7">
            <GlobalInputs
              activeTab={activeTab}
              marketPrices={marketPrices}
              onChangePrices={setMarketPrices}
              haulDateStr={haulDateStr}
              onChangeHaulDate={setHaulDateStr}
            />

            <ZakatForms
              activeTab={activeTab}
              marketPrices={marketPrices}
              onCalculate={handleCalculate}
            />

            <ResultCard result={calculationResult} />
          </div>

          {/* Right Column: Fiqh Guide Sidebar */}
          <div className="lg:col-span-5">
            <GuideSidebar activeTab={activeTab} />
          </div>
        </div>
      </main>

      {/* Footer & FAB */}
      <Footer />

      {/* Modals */}
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClearHistory={handleClearHistory}
      />

      <ChecklistModal
        isOpen={isChecklistOpen}
        onClose={() => setIsChecklistOpen(false)}
      />
    </div>
  );
}
