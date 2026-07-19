'use client';

export default function Footer() {
  const go = (id: string) => (e: React.MouseEvent) => { 
    e.preventDefault(); 
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); 
  };

  return (
    <footer className="bg-[#1A2E23] text-white/60 pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 pb-14 border-b border-white/10">
          <div className="flex flex-col gap-4 lg:col-span-1">
            <div className="flex items-center gap-2.5 font-serif text-xl font-bold text-white">
              <div className="w-9 h-9 bg-gradient-to-br from-[#40916C] to-[#74C69D] rounded-xl flex items-center justify-center text-lg">🌿</div>
              HealthyEat
            </div>
            <p className="text-sm leading-relaxed max-w-xs">To'g'ri ovqatlanish orqali sog'lom va baxtli hayot kechirish — bu bizning maqsadimiz.</p>
            <div className="flex gap-2.5">
              {['📘','📸','▶️','✉️'].map((icon, i) => (
                <button key={i} className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-lg hover:bg-[#40916C] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">{icon}</button>
              ))}
            </div>
          </div>
          {[
            { title: 'Navigatsiya', links: [['hero','Bosh sahifa'],['principles','Tamoyillar'],['meals','Retseptlar'],['plan','Haftalik menyu']] },
            { title: 'Kategoriyalar', links: [['meals','Nonushta'],['meals','Tushlik'],['meals','Kechki ovqat'],['meals','Gazaklar']] },
            { title: "Ma'lumot", links: [['#','Biz haqimizda'],['#','Blog'],['#','FAQ'],['#','Bog\'lanish']] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="font-bold text-white text-sm mb-5 tracking-wide">{col.title}</h4>
              <ul className="flex flex-col gap-2.5 list-none">
                {col.links.map(([id, label]) => (
                  <li key={label}>
                    <a href={`#${id}`} onClick={id !== '#' ? go(id) : undefined}
                      className="text-sm text-white/55 hover:text-[#B7E4C7] hover:pl-1 transition-all duration-200">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 pt-8 text-sm">
          <p>Iskandarov Islom 2026</p>
          <p className="text-white/30">Sog'lom ovqatlanish — sog'lom hayot 🌱</p>
        </div>
      </div>
    </footer>
  );
}
