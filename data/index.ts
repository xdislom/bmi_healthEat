import { MealsData, WeeklyPlanDay, Principle, Tip } from '../types';

export const mealsData: MealsData = {
  breakfast: [
    { id: 1, name: 'Açaí Bowl', desc: 'Toza mevalar, granola va asal bilan boyitilgan superfood bowl', image: '/meal_breakfast.png', tag: 'Nonushta', time: '10 daq', kcal: '380 kcal', nutrients: ['Oqsil: 12g', 'Karbohidrat: 54g', 'Yog: 8g'] },
    { id: 2, name: 'Yumshoq Suli', desc: 'Bodring, tut va charm bilan tayyorlangan issiq nonushta', image: '/meal_breakfast.png', tag: 'Nonushta', time: '15 daq', kcal: '320 kcal', nutrients: ['Oqsil: 10g', 'Karbohidrat: 60g', 'Yog: 5g'] },
    { id: 3, name: 'Avocado Toast', desc: 'Javdar non, pishloq va yangi sabzavotlar bilan', image: '/meal_breakfast.png', tag: 'Nonushta', time: '8 daq', kcal: '290 kcal', nutrients: ['Oqsil: 8g', 'Karbohidrat: 32g', 'Yog: 14g'] },
    { id: 13, name: 'Suli Pancake', desc: 'Sog\'lom suli unidan qilingan pancake, rezavorlar bilan', image: '/meal_breakfast2.png', tag: 'Nonushta', time: '20 daq', kcal: '350 kcal', nutrients: ['Oqsil: 14g', 'Karbohidrat: 45g', 'Yog: 12g'] },
  ],
  lunch: [
    { id: 4, name: 'Quinoa Salad', desc: 'Rang-barang sabzavotlar, avokado va limon suvi bilan', image: '/meal_lunch.png', tag: 'Tushlik', time: '20 daq', kcal: '480 kcal', nutrients: ['Oqsil: 18g', 'Karbohidrat: 58g', 'Yog: 12g'] },
    { id: 5, name: 'Buddha Bowl', desc: "Tofu, bug'doyiqo'ng'ir guruch va taze sabzavotlar", image: '/meal_lunch.png', tag: 'Tushlik', time: '25 daq', kcal: '520 kcal', nutrients: ['Oqsil: 22g', 'Karbohidrat: 68g', 'Yog: 10g'] },
    { id: 6, name: 'Grillangan Tovuq', desc: "O'tlar va limon bilan grillangan, taze salat bilan", image: '/meal_lunch.png', tag: 'Tushlik', time: '30 daq', kcal: '440 kcal', nutrients: ['Oqsil: 38g', 'Karbohidrat: 20g', 'Yog: 10g'] },
    { id: 14, name: 'Tovuqli Wrap', desc: 'Butun donli non, yengil qatiq sousi va sabzavotlar bilan', image: '/meal_lunch2.png', tag: 'Tushlik', time: '15 daq', kcal: '410 kcal', nutrients: ['Oqsil: 30g', 'Karbohidrat: 35g', 'Yog: 12g'] },
  ],
  dinner: [
    { id: 7, name: 'Grillangan Losos', desc: "O'tlar bilan grillangan losos, brokoli va battat bilan", image: '/meal_dinner.png', tag: 'Kechki', time: '35 daq', kcal: '560 kcal', nutrients: ['Oqsil: 42g', 'Karbohidrat: 30g', 'Yog: 18g'] },
    { id: 8, name: 'Sabzavotli Kari', desc: 'Hindiston yong\'og\'i suvi bilan pishirilgan lentil kari', image: '/meal_dinner.png', tag: 'Kechki', time: '40 daq', kcal: '490 kcal', nutrients: ['Oqsil: 20g', 'Karbohidrat: 65g', 'Yog: 14g'] },
    { id: 9, name: 'Mol Go\'shti', desc: "Grillangan mol go'shti, qovurilgan sabzavotlar bilan", image: '/meal_dinner.png', tag: 'Kechki', time: '45 daq', kcal: '620 kcal', nutrients: ['Oqsil: 48g', 'Karbohidrat: 28g', 'Yog: 22g'] },
    { id: 15, name: 'Pishirilgan Tovuq', desc: 'Oltin rangda pishirilgan tovuq ko\'kragi sarsabil va quinoa bilan', image: '/meal_dinner2.png', tag: 'Kechki', time: '40 daq', kcal: '510 kcal', nutrients: ['Oqsil: 45g', 'Karbohidrat: 25g', 'Yog: 15g'] },
  ],
  snacks: [
    { id: 10, name: "Yong'oq Aralashmasi", desc: "Quritilgan mevalar va asal bilan aralashtirilgan yong'oqlar", image: '/meal_snack.png', tag: 'Gazak', time: '2 daq', kcal: '220 kcal', nutrients: ['Oqsil: 6g', 'Karbohidrat: 18g', 'Yog: 14g'] },
    { id: 11, name: 'Grek Yogurti', desc: "Taze mevalar va zig'ir urug'lari bilan", image: '/meal_snack.png', tag: 'Gazak', time: '3 daq', kcal: '180 kcal', nutrients: ['Oqsil: 15g', 'Karbohidrat: 22g', 'Yog: 3g'] },
    { id: 12, name: 'Sabzavot Stiklari', desc: 'Xummus sousi bilan serv qilingan rang-barang sabzavotlar', image: '/meal_snack.png', tag: 'Gazak', time: '5 daq', kcal: '150 kcal', nutrients: ['Oqsil: 6g', 'Karbohidrat: 20g', 'Yog: 5g'] },
    { id: 16, name: 'Energiya Sharlari', desc: 'Xurmo, yong\'oq va kakao kukunidan tayyorlangan shirinlik', image: '/meal_snack2.png', tag: 'Gazak', time: '10 daq', kcal: '190 kcal', nutrients: ['Oqsil: 5g', 'Karbohidrat: 22g', 'Yog: 10g'] },
  ],
};

export const weeklyPlan: WeeklyPlanDay[] = [
  { day: 'DU', icon: '🥗', kcal: '1850', meals: [
    { time: '08:00', icon: '🌅', name: 'Açaí Bowl', desc: 'Granola, mevalar, asal', kcal: '380 kcal' },
    { time: '10:30', icon: '🍎', name: 'Meva Gazagi', desc: "Olma, yong'oq", kcal: '180 kcal' },
    { time: '13:00', icon: '🥙', name: 'Quinoa Salad', desc: 'Avokado, pomidor, limon', kcal: '480 kcal' },
    { time: '16:00', icon: '🥛', name: 'Grek Yogurti', desc: "Zig'ir urug'i, mevalar", kcal: '200 kcal' },
    { time: '19:00', icon: '🐟', name: 'Losos + Sabzavot', desc: 'Brokoli, battat', kcal: '560 kcal' },
  ]},
  { day: 'SE', icon: '🥦', kcal: '1780', meals: [
    { time: '08:00', icon: '🌅', name: 'Avocado Toast', desc: 'Javdar non, tuxum', kcal: '290 kcal' },
    { time: '10:30', icon: '🫐', name: 'Smoothie', desc: "Ko'k o't, banana, tut", kcal: '210 kcal' },
    { time: '13:00', icon: '🍗', name: 'Grillangan Tovuq', desc: 'Taze salat bilan', kcal: '440 kcal' },
    { time: '16:00', icon: '🥜', name: "Yong'oq", desc: 'Arashid, bodom', kcal: '200 kcal' },
    { time: '19:00', icon: '🍲', name: 'Lentil Kari', desc: 'Hindiston yong\'og\'i', kcal: '490 kcal' },
  ]},
  { day: 'CH', icon: '🍗', kcal: '1920', meals: [
    { time: '08:00', icon: '🌅', name: 'Yumshoq Suli', desc: 'Mevalar, asal', kcal: '320 kcal' },
    { time: '10:30', icon: '🍊', name: 'Sitrus Sharbati', desc: 'Apelsin, greyfurt', kcal: '150 kcal' },
    { time: '13:00', icon: '🥗', name: 'Buddha Bowl', desc: 'Tofu, guruch', kcal: '520 kcal' },
    { time: '16:00', icon: '🥚', name: 'Qaynatilgan Tuxum', desc: '2 dona', kcal: '155 kcal' },
    { time: '19:00', icon: '🥩', name: "Mol Go'shti", desc: 'Grillangan, sabzavot', kcal: '620 kcal' },
  ]},
  { day: 'PA', icon: '🍳', kcal: '1820', meals: [
    { time: '08:00', icon: '🌅', name: 'Pishloq Omlet', desc: "Ko'kati va pomidor", kcal: '350 kcal' },
    { time: '10:30', icon: '🍌', name: 'Banana + Arashid', desc: "Tabiiy yog'i", kcal: '240 kcal' },
    { time: '13:00', icon: '🌮', name: 'Tovuq Tacos', desc: 'Avokado, salsa', kcal: '480 kcal' },
    { time: '16:00', icon: '🥦', name: 'Sabzavot Stiklari', desc: 'Xummus bilan', kcal: '150 kcal' },
    { time: '19:00', icon: '🐟', name: 'Tunets Salat', desc: "Taze ko'katlar bilan", kcal: '420 kcal' },
  ]},
  { day: 'JU', icon: '🌾', kcal: '1750', meals: [
    { time: '08:00', icon: '🌅', name: 'Chia Pudding', desc: 'Kokosy suti, mango', kcal: '310 kcal' },
    { time: '10:30', icon: '🍎', name: 'Meva Salati', desc: 'Aralash taze mevalar', kcal: '160 kcal' },
    { time: '13:00', icon: '🥗', name: 'Niçoise Salati', desc: 'Tunets, tuxum, zaytun', kcal: '460 kcal' },
    { time: '16:00', icon: '🧃', name: "Ko'k Smoothie", desc: 'Spinat, olma, zanjabil', kcal: '180 kcal' },
    { time: '19:00', icon: '🍲', name: "Sabzavot Sho'rva", desc: "Loviya va o'tlar", kcal: '380 kcal' },
  ]},
  { day: 'SH', icon: '🥑', kcal: '2050', meals: [
    { time: '09:00', icon: '🌅', name: 'Pancake', desc: 'Sog\'lom un, mevalar', kcal: '420 kcal' },
    { time: '12:00', icon: '🥗', name: 'Katta Salat', desc: 'Barcha sevimli sabzavotlar', kcal: '380 kcal' },
    { time: '15:00', icon: '🍰', name: 'Meva Tort', desc: 'Past qandli dessert', kcal: '280 kcal' },
    { time: '19:00', icon: '🍕', name: "Sog'lom Pizza", desc: 'Sabzavotli, thin crust', kcal: '560 kcal' },
  ]},
  { day: 'YA', icon: '🍵', kcal: '1680', meals: [
    { time: '09:00', icon: '🌅', name: 'Dam Olish', desc: 'Choy va meva', kcal: '150 kcal' },
    { time: '12:00', icon: '🥗', name: 'Yengil Tushlik', desc: 'Salat va non', kcal: '360 kcal' },
    { time: '15:00', icon: '🫖', name: "O't Choy", desc: 'Zanjabil, limon', kcal: '20 kcal' },
    { time: '18:30', icon: '🍲', name: 'Dam Olish Kechkisi', desc: 'Yengil sabzavot taomi', kcal: '420 kcal' },
  ]},
];

export const principles: Principle[] = [
  { icon: '🥦', title: "Ko'proq Sabzavot", desc: "Har kuni kamida 5 ta sabzavot yoki meva iste'mol qiling. Ular vitamin, mineral va kletchatkaga boy." },
  { icon: '💧', title: 'Suv Ichish', desc: "Kuniga 2-2.5 litr toza suv iching. Bu metabolizmni tezlashtiradi va organizmni tozalaydi." },
  { icon: '⚖️', title: 'Balans', desc: "Oqsil, yog' va karbohidratlarni to'g'ri nisbatda iste'mol qiling: 30/20/50 formulasi." },
  { icon: '🕐', title: 'Muntazam Ovqatlanish', desc: "Har 3-4 soatda ovqatlaning. Bu qon qandini barqaror saqlaydi va overeating'ni oldini oladi." },
  { icon: '🌿', title: 'Natural Mahsulotlar', desc: "Qayta ishlangan va sun'iy qo'shimchali mahsulotlardan qoching. Tabiiy va organik mahsulotlarga ustunlik bering." },
  { icon: '🍽️', title: 'Ulchov', desc: "Porsiya o'lchamiga e'tibor bering. Kichik plastinka katta plastinkadan 20% kam kaloriya bildiradi." },
];

export const tips: Tip[] = [
  { num: '01', title: "Nonushtani O'tkazib Yubormang", desc: "Nonushta kuni eng muhim ovqatidir. U metabolizmni ishga tushiradi va energiya beradi." },
  { num: '02', title: 'Sekin Yeng', desc: "Har bir luqmani 20-30 marta chaynang. Bu hazm qilishni yaxshilaydi." },
  { num: '03', title: 'Ovqat Rejalang', desc: "Haftaga oldindan menyu tuzing. Bu sog'lom tanlov qilishga yordam beradi." },
  { num: '04', title: 'Uyda Pishiring', desc: "Uyda tayyorlangan taomlar tarkibini bilasiz va tuzni, yog'ni nazorat qilishingiz mumkin." },
  { num: '05', title: 'Colorful Plate', desc: "Plastikaingiz rang-barang bo'lsin. Har xil rang sabzavotlar turli vitaminlarni bildiradi." },
  { num: '06', title: 'Shakarsiz Vaqt', desc: "Har hafta kamida 2 kun qo'shimcha shakar iste'molini to'xtatib ko'ring." },
  { num: '07', title: 'Harakat + Ovqat', desc: "Jismoniy faollik bilan to'g'ri ovqatlanish birgalikda eng yaxshi natija beradi." },
  { num: '08', title: 'Stress Nazorat', desc: "Stress ovqatlanish odatlarini buzadi. Meditatsiya va nafas mashqlari yordam beradi." },
];
