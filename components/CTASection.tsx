'use client';

import { useState } from 'react';

export default function CTASection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { 
      setSubmitted(true); 
      setTimeout(() => setSubmitted(false), 3000); 
      setEmail(''); 
    }
  };

  return (
    <section id="cta" className="py-28 bg-gradient-to-br from-[#1B4332] to-[#2D6A4F] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#74C69D]/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/4" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center gap-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/15 text-[#B7E4C7] rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">🚀 Boshlang</span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white max-w-xl leading-tight">Bugun Sog'lom Hayot Yo'lini Tanlang</h2>
          <p className="text-lg text-white/70 max-w-md leading-relaxed">Haftalik ovqatlanish rejasi, yangi retseptlar va ekspert maslahatlarini bepul oling</p>
          
          {submitted ? (
            <div className="px-10 py-5 bg-white/15 rounded-full text-white font-semibold text-base backdrop-blur-sm">
              ✅ Rahmat! Sizning email manzili saqlandi!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-3 w-full max-w-md mt-2">
              <input id="cta-email" type="email" required placeholder="Email manzilingizni kiriting..."
                className="flex-1 px-5 py-4 rounded-full text-sm font-medium bg-white/95 text-[#1A2E23] outline-none placeholder:text-[#8BA898]"
                value={email} onChange={e => setEmail(e.target.value)} />
              <button id="cta-submit" type="submit"
                className="px-7 py-4 bg-[#F4A261] text-white font-bold rounded-full whitespace-nowrap hover:bg-[#FFBA85] hover:-translate-y-0.5 transition-all duration-200 shadow-[0_8px_24px_rgba(244,162,97,0.4)] cursor-pointer">
                Boshlash →
              </button>
            </form>
          )}
          <p className="text-xs text-white/40 mt-2">Spam yo'q. Istalgan vaqt obunadan chiqishingiz mumkin.</p>
        </div>
      </div>
    </section>
  );
}
