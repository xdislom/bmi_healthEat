'use client';

import { useState } from 'react';
import { weeklyPlan } from '../data';

export default function WeeklyPlan() {
  const [activeDay, setActiveDay] = useState(0);
  const dayNames = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba', 'Yakshanba'];
  const selected = weeklyPlan[activeDay];

  return (
    <section id="plan" className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center gap-4 mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#D8F3DC] text-[#2D6A4F] rounded-full text-xs font-bold uppercase tracking-wider">📅 Haftalik Menyu</span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1A2E23]">7 Kunlik Ovqatlanish Rejasi</h2>
          <p className="text-lg text-[#5A7A65] max-w-lg leading-relaxed">Muvozanatli va lazzatli haftalik menyu — sog'lom turmush tarziga birinchi qadam</p>
        </div>
        
        {/* Day buttons */}
        <div className="grid grid-cols-4 md:grid-cols-7 gap-3">
          {weeklyPlan.map((d, i) => (
            <button key={i} id={`day-${i}`} type="button" onClick={() => setActiveDay(i)}
              className={`rounded-xl p-5 text-center transition-all duration-200 cursor-pointer border-2 ${activeDay === i ? 'border-[#40916C] bg-[#D8F3DC]' : 'border-[#D0EBDA] bg-white hover:border-[#74C69D] hover:-translate-y-1'}`}>
              <p className="text-xs font-bold uppercase tracking-wider text-[#8BA898] mb-2">{d.day}</p>
              <p className="text-2xl mb-2">{d.icon}</p>
              <p className="text-xs font-semibold text-[#2D6A4F] whitespace-nowrap">{d.kcal} kcal</p>
            </button>
          ))}
        </div>
        
        {/* Day detail */}
        <div className="mt-10 bg-white rounded-3xl p-10 border border-[#D0EBDA] shadow-sm animate-fade-up">
          <h3 className="font-serif text-2xl font-bold text-[#1A2E23] mb-6">{dayNames[activeDay]} — {selected.kcal} kcal</h3>
          <div className="flex flex-col gap-4">
            {selected.meals.map((m, i) => (
              <div key={i} className="flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-xl bg-[#FAFDF9] hover:bg-[#D8F3DC] transition-colors duration-200">
                <span className="text-xs font-bold text-[#2D6A4F] bg-white px-3 py-1.5 rounded-full border border-[#D0EBDA] whitespace-nowrap w-fit">{m.time}</span>
                <span className="text-2xl">{m.icon}</span>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-[#1A2E23]">{m.name}</p>
                  <p className="text-xs text-[#5A7A65]">{m.desc}</p>
                </div>
                <span className="text-xs font-bold text-[#F4A261] bg-[#FFF3E8] px-3 py-1.5 rounded-full whitespace-nowrap w-fit">{m.kcal}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
