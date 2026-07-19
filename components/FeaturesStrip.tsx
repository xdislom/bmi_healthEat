export default function FeaturesStrip() {
  const features = [
    { icon: '🌱', title: 'Organik', sub: "100% tabiiy" },
    { icon: '⚡', title: 'Energiya', sub: "Kun bo'yi faol" },
    { icon: '🧬', title: 'Ilmiy Asosda', sub: 'Ekspert maslahat' },
    { icon: '📱', title: 'Qulay', sub: 'Haftalik menyu' },
    { icon: '❤️', title: "Yurak Sog'ligi", sub: 'Holesterin nazorati' },
    { icon: '🏃', title: 'Faol Hayot', sub: 'Sport + ovqat' },
  ];
  return (
    <div className="bg-[#1B4332] py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap gap-8 lg:gap-14 items-center justify-center">
          {features.map((f, i) => (
            <div key={i} className="flex items-center gap-3 text-white whitespace-nowrap">
              <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center text-xl">{f.icon}</div>
              <div>
                <p className="font-semibold text-sm">{f.title}</p>
                <p className="text-xs text-white/60">{f.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
