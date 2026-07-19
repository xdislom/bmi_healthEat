import { tips } from '../data';

export default function Tips() {
  return (
    <section id="tips" className="py-28 bg-[#F0FAF2]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#D8F3DC] text-[#2D6A4F] rounded-full text-xs font-bold uppercase tracking-wider">💡 Maslahatlar</span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-[#1A2E23]">Foydali Maslahatlar</h2>
          <p className="text-lg text-[#5A7A65] max-w-lg leading-relaxed">Sog'lom ovqatlanishga o'tish uchun amaliy va ishlash kafolatlangan maslahatlar</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {tips.map((tip, i) => (
            <div key={i} className="flex gap-5 bg-white rounded-2xl p-7 border border-[#D0EBDA] hover:translate-x-2 hover:shadow-[0_8px_32px_rgba(45,106,79,0.12)] hover:border-[#B7E4C7] transition-all duration-300">
              <div className="w-12 h-12 min-w-[48px] bg-gradient-to-br from-[#40916C] to-[#74C69D] rounded-xl flex items-center justify-center font-extrabold text-white text-sm">{tip.num}</div>
              <div>
                <h3 className="font-bold text-base text-[#1A2E23] mb-2">{tip.title}</h3>
                <p className="text-sm text-[#5A7A65] leading-relaxed">{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
