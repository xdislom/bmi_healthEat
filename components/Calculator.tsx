'use client';

import { useState } from 'react';

export default function Calculator() {
  const [form, setForm] = useState({ height: '', weight: '', age: '', gender: 'male' });
  const [result, setResult] = useState<{ bmi: string; status: string; advice: string; style: string; left: string } | null>(null);

  const calc = () => {
    const h = parseFloat(form.height) / 100;
    const w = parseFloat(form.weight);
    if (!h || !w || h <= 0 || w <= 0) return;
    const bmiVal = w / (h * h);
    let status, advice, style, left;
    
    if (bmiVal < 18.5) { 
      status = 'Tana vazni yetishmaydi'; 
      advice = "Kaloriyani oshiring va oqsil ko'p iste'mol qiling"; 
      style = 'border-blue-400 bg-blue-50 text-blue-900'; 
      left = '8%'; 
    }
    else if (bmiVal < 25) { 
      status = 'Maqbul vazn ✓'; 
      advice = "Ajoyib! Sog'lom ovqatlanishni davom ettiring"; 
      style = 'border-[#40916C] bg-[#D8F3DC] text-[#1B4332]'; 
      left = '33%'; 
    }
    else if (bmiVal < 30) { 
      status = 'Ortiqcha vazn'; 
      advice = 'Kaloriyani kamaytiring, harakatni oshiring'; 
      style = 'border-amber-400 bg-amber-50 text-amber-900'; 
      left = '62%'; 
    }
    else { 
      status = 'Semizlik'; 
      advice = 'Mutaxassis maslahatini oling'; 
      style = 'border-red-400 bg-red-50 text-red-900'; 
      left = '88%'; 
    }
    
    setResult({ bmi: bmiVal.toFixed(1), status, advice, style, left });
  };

  return (
    <section id="calculator" className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Info */}
          <div className="flex flex-col gap-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#D8F3DC] text-[#2D6A4F] rounded-full text-xs font-bold uppercase tracking-wider w-fit">📊 Kalkulyator</span>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1A2E23]">BMI & Kaloriya Hisoblash</h2>
            <p className="text-lg text-[#5A7A65] leading-relaxed max-w-md">Tana massa indeksingizni hisoblang va shaxsiy ovqatlanish rejangizni tuzing</p>
            <ul className="flex flex-col gap-3 list-none">
              {[
                'BMI 18.5—24.9 maqbul, sog\'lom diapazon',
                'Kunlik kaloriya ehtiyojingizni bilib oling',
                'Shaxsiy ovqatlanish rejasini oling',
                'Vazn nazorati uchun maslahatlar',
                'Ekspert dietologlar tavsiyalari'
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#5A7A65]">
                  <span className="w-5 h-5 min-w-5 bg-[#D8F3DC] text-[#2D6A4F] rounded-full flex items-center justify-center text-xs font-bold mt-0.5">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          {/* Card */}
          <div className="bg-white rounded-3xl p-12 shadow-[0_24px_64px_rgba(45,106,79,0.12)] border border-[#D0EBDA]">
            <div className="flex flex-col gap-5">
              {/* Gender */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#1A2E23]">Jins</label>
                <div className="flex gap-2">
                  {[
                    ['male', '👨 Erkak'],
                    ['female', '👩 Ayol']
                  ].map(([val, label]) => (
                    <button key={val} id={`gender-${val}`} type="button" onClick={() => setForm({...form, gender: val})}
                      className={`flex-1 py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all duration-200 border-2 cursor-pointer ${form.gender === val ? 'border-[#40916C] bg-[#D8F3DC] text-[#1B4332] font-semibold' : 'border-[#D0EBDA] text-[#5A7A65] hover:border-[#74C69D] hover:bg-[#F0FAF2]'}`}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Height & Weight */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  ['height-input', "Bo'y (sm)", 'height', '170'],
                  ['weight-input', 'Vazn (kg)', 'weight', '70']
                ].map(([id, label, key, ph]) => (
                  <div key={id} className="flex flex-col gap-2">
                    <label htmlFor={id} className="text-sm font-semibold text-[#1A2E23]">{label}</label>
                    <input id={id} type="number" placeholder={ph}
                      className="px-4 py-3 border-2 border-[#D0EBDA] rounded-xl text-sm text-[#1A2E23] bg-[#FAFDF9] outline-none focus:border-[#40916C] focus:bg-white focus:shadow-[0_0_0_4px_rgba(64,145,108,0.1)] transition-all duration-200"
                      value={form[key as keyof typeof form]} onChange={e => setForm({...form, [key]: e.target.value})} />
                  </div>
                ))}
              </div>
              
              {/* Age */}
              <div className="flex flex-col gap-2">
                <label htmlFor="age-input" className="text-sm font-semibold text-[#1A2E23]">Yosh</label>
                <input id="age-input" type="number" placeholder="25"
                  className="px-4 py-3 border-2 border-[#D0EBDA] rounded-xl text-sm text-[#1A2E23] bg-[#FAFDF9] outline-none focus:border-[#40916C] focus:bg-white focus:shadow-[0_0_0_4px_rgba(64,145,108,0.1)] transition-all duration-200"
                  value={form.age} onChange={e => setForm({...form, age: e.target.value})} />
              </div>
              
              {/* Submit */}
              <button id="calc-submit" type="button" onClick={calc}
                className="w-full py-4 bg-gradient-to-r from-[#40916C] to-[#2D6A4F] text-white font-bold text-base rounded-full shadow-[0_8px_24px_rgba(45,106,79,0.3)] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(45,106,79,0.4)] transition-all duration-300 cursor-pointer">
                BMI Hisoblash 🔍
              </button>
              
              {/* Result */}
              {result && (
                <div className={`p-6 rounded-2xl border-2 animate-slide-in ${result.style}`}>
                  <p className="font-serif text-4xl font-bold leading-none">BMI: {result.bmi}</p>
                  <p className="font-semibold text-base mt-1">{result.status}</p>
                  <p className="text-sm mt-2 leading-relaxed">{result.advice}</p>
                  <div className="mt-4 h-2 rounded-full bg-gradient-to-r from-blue-400 via-green-400 via-yellow-400 to-red-400 relative">
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-white border-[3px] border-[#2D6A4F] rounded-full transition-all duration-500" style={{ left: result.left }} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
