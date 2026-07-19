'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Meal } from '../types';

export default function MealCard({ meal }: { meal: Meal }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#D0EBDA] hover:-translate-y-1.5 hover:shadow-[0_24px_64px_rgba(45,106,79,0.16)] hover:border-[#B7E4C7] transition-all duration-300 animate-fade-up">
      <div className="relative h-52 overflow-hidden">
        <Image src={meal.image} alt={meal.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        <span className="absolute top-3 left-3 px-3 py-1 bg-[#2D6A4F] text-white text-xs font-semibold rounded-full">{meal.tag}</span>
        <button id={`fav-${meal.id}`} onClick={() => setLiked(!liked)}
          className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center text-base shadow-md transition-all duration-200 hover:scale-110 cursor-pointer z-10 ${liked ? 'bg-red-50' : 'bg-white'}`}>
          {liked ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="p-6 relative z-10">
        <h3 className="font-serif text-lg font-bold text-[#1A2E23] mb-2">{meal.name}</h3>
        <p className="text-sm text-[#5A7A65] leading-relaxed mb-3">{meal.desc}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {meal.nutrients.map((n, i) => (
            <span key={i} className="px-2.5 py-1 bg-[#D8F3DC] text-[#1B4332] text-xs font-medium rounded-full">{n}</span>
          ))}
        </div>
        <div className="flex gap-4 pt-4 border-t border-[#D0EBDA]">
          <span className="flex items-center gap-1.5 text-sm text-[#5A7A65] font-medium">⏱ {meal.time}</span>
          <span className="flex items-center gap-1.5 text-sm text-[#5A7A65] font-medium">🔥 {meal.kcal}</span>
        </div>
      </div>
    </div>
  );
}
