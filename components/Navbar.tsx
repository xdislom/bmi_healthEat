'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => { 
    e.preventDefault(); 
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); 
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#FAFDF9]/90 backdrop-blur-xl border-b border-[#D8F3DC] shadow-sm py-3' : 'py-4'}`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5 font-serif text-xl font-bold text-[#1B4332]">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#40916C] to-[#74C69D] flex items-center justify-center text-xl">🌿</div>
          HealthyEat
        </div>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-1 list-none">
          {[
            ['principles', 'Tamoyillar'],
            ['meals', 'Retseptlar'],
            ['calculator', 'Kalkulyator'],
            ['plan', 'Menyu']
          ].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={go(id)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-[#5A7A65] hover:text-[#2D6A4F] hover:bg-[#D8F3DC] transition-all duration-200">
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href="#cta" onClick={go('cta')}
              className="px-5 py-2.5 bg-[#2D6A4F] text-white rounded-full text-sm font-semibold hover:bg-[#1B4332] hover:-translate-y-0.5 transition-all duration-200 shadow-md">
              Boshlash
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
