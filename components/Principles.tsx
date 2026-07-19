import { principles } from '../data';

export default function Principles() {
  return (
    <section id="principles" className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#D8F3DC] text-[#2D6A4F] rounded-full text-xs font-bold uppercase tracking-wider">🌿 Asoslar</span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1A2E23]">To'g'ri Ovqatlanish Tamoyillari</h2>
          <p className="text-lg text-[#5A7A65] max-w-lg leading-relaxed">Sog'lom turmush tarzini boshlash uchun bu asosiy tamoyillarni hayotingizga tatbiq qiling</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {principles.map((p, i) => (
            <div key={i} className="group bg-white rounded-2xl p-9 border border-[#D0EBDA] hover:-translate-y-2 hover:shadow-[0_24px_64px_rgba(45,106,79,0.16)] hover:border-[#B7E4C7] transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#40916C] to-[#74C69D] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <div className="w-16 h-16 bg-[#D8F3DC] rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-[#2D6A4F] group-hover:scale-110 transition-all duration-300">{p.icon}</div>
              <h3 className="font-serif text-xl font-bold text-[#1A2E23] mb-3">{p.title}</h3>
              <p className="text-sm text-[#5A7A65] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
