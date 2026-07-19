'use client';

import { useState, useEffect } from 'react';

export default function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <button id="scroll-top-btn" type="button" aria-label="Yuqoriga"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-8 right-8 w-12 h-12 bg-[#2D6A4F] text-white rounded-full flex items-center justify-center text-xl shadow-[0_8px_32px_rgba(45,106,79,0.3)] hover:bg-[#1B4332] hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(45,106,79,0.4)] transition-all duration-300 z-50 cursor-pointer ${visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      ↑
    </button>
  );
}
