'use client';

import Image from 'next/image';

export default function Hero() {
  const go = (id: string) => (e: React.MouseEvent) => { 
    e.preventDefault(); 
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); 
  };

  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* BG radial gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[#74C69D]/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[#2D6A4F]/08 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left */}
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-2 text-xs font-bold text-[#40916C] uppercase tracking-widest">
              <span className="w-8 h-0.5 bg-[#40916C] rounded-full" />
              To'g'ri ovqatlanish
            </div>
            <h1 className="font-serif text-5xl lg:text-6xl font-bold leading-tight text-[#1A2E23]">
              Sog'lom Hayot<br />
              <span className="gradient-text">Sog'lom Ovqat</span><br />
              Bilan Boshlanadi
            </h1>
            <p className="text-lg text-[#5A7A65] leading-relaxed max-w-lg">
              Ilmiy asosda ishlab chiqilgan ovqatlanish dasturi bilan sog'liq va energiya kasbini egallang. Har kuni yangi ta'm, yangi hayot!
            </p>
            <div className="flex gap-4 flex-wrap">
              <a href="#meals" onClick={go('meals')}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#40916C] to-[#2D6A4F] text-white font-semibold rounded-full shadow-[0_8px_24px_rgba(45,106,79,0.3)] hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(45,106,79,0.4)] transition-all duration-300">
                Retseptlarni Ko'rish →
              </a>
              <a href="#calculator" onClick={go('calculator')}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#2D6A4F] font-semibold rounded-full border-2 border-[#D0EBDA] hover:border-[#40916C] hover:bg-[#D8F3DC] hover:-translate-y-1 transition-all duration-300">
                BMI Hisoblash
              </a>
            </div>
            <div className="flex gap-10 pt-2">
              {[
                ['200+', 'Retsept'],
                ['50k+', 'Foydalanuvchi'],
                ['98%', 'Mamnunlik']
              ].map(([n, l]) => (
                <div key={l} className="flex flex-col gap-0.5">
                  <span className="text-3xl font-extrabold text-[#2D6A4F] leading-none">{n}</span>
                  <span className="text-xs text-[#8BA898] font-medium">{l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-[0_40px_80px_rgba(45,106,79,0.2)] group">
              <Image src="/hero_food.png" alt="Sog'lom oziq-ovqatlar" fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 1024px) 100vw, 50vw" priority />
            </div>
            {/* Floating badges */}
            <div className="hidden lg:flex absolute -top-5 right-6 bg-white rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(45,106,79,0.12)] items-center gap-3 animate-float">
              <div className="w-9 h-9 bg-[#D8F3DC] rounded-xl flex items-center justify-center text-lg">🥗</div>
              <div>
                <p className="font-semibold text-sm text-[#1A2E23]">Bugungi Tavsiya</p>
                <p className="text-xs text-[#8BA898]">Quinoa Salad — 480 kcal</p>
              </div>
            </div>
            <div className="hidden lg:flex absolute -bottom-5 left-6 bg-white rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(45,106,79,0.12)] items-center gap-3 animate-float-delayed">
              <div className="w-9 h-9 bg-[#FFF3E8] rounded-xl flex items-center justify-center text-lg">🔥</div>
              <div>
                <p className="font-semibold text-sm text-[#1A2E23]">1850 kcal/kun</p>
                <p className="text-xs text-[#8BA898]">Maqbul me'yor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
