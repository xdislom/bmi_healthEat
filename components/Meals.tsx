'use client';

import { useState } from 'react';
import { mealsData } from '../data';
import MealCard from './MealCard';

type TabKey = keyof typeof mealsData;

export default function Meals() {
  const [activeTab, setActiveTab] = useState<TabKey>('breakfast');

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'breakfast', label: '🌅 Nonushta' },
    { key: 'lunch', label: '☀️ Tushlik' },
    { key: 'dinner', label: '🌙 Kechki' },
    { key: 'snacks', label: '🍎 Gazak' },
  ];

  return (
    <section id="meals" className="py-28 bg-[#F0FAF2]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-14">
          <div className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#D8F3DC] text-[#2D6A4F] rounded-full text-xs font-bold uppercase tracking-wider w-fit">🍽️ Retseptlar</span>
            <h2 className="font-serif text-4xl font-bold text-[#1A2E23]">Kunlik Taomlar</h2>
          </div>
          <div className="flex gap-2 p-1.5 bg-white rounded-full border border-[#D0EBDA] flex-wrap" role="tablist">
            {tabs.map(t => (
              <button key={t.key} id={`tab-${t.key}`} role="tab"
                onClick={() => setActiveTab(t.key)}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${activeTab === t.key ? 'bg-[#2D6A4F] text-white font-semibold shadow-sm' : 'text-[#5A7A65] hover:text-[#2D6A4F] hover:bg-[#D8F3DC]'}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {mealsData[activeTab].map(meal => <MealCard key={meal.id} meal={meal} />)}
        </div>
      </div>
    </section>
  );
}
