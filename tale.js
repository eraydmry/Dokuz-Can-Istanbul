const chapters = [
  ["Tuz kokusu", "Gün batarken Karaköy’de uyandım. Boynumdaki çıngırak susmuştu. Beni büyüten balıkçı Nuri’nin ıslığını da duyamıyordum.", "Martı, Nuri’nin sabah vapuruna binmediğini görmüş. Kâğıttan bir kayık bırakmış bana."],
  ["Bir martının sırrı", "Kayığın içinde bir tüy var. Kanat seslerini ürkütmeden dinlemeliyim.", "Kanadın altında bir iplik. Nuri’nin mavi kazağından. Rüzgâr onu çatıya taşımış."],
  ["Kiremitlerin üstünde", "Rüzgâr hep denizden eser. Bu kez ardında bir şeyler bırakarak.", "Bir fotoğraf buldum. Nuri’nin avuçlarında dokuz küçük burun. Biri benim."],
  ["Üç tas", "Kuytu avluda, çocukluğumun sesini bilen bir kedi yaşıyor.", "Nuri bizi bu ezgiyle çağırırdı. Üç tas, beş vuruş. Sekiz kardeşimden üçünün sesini duydum."],
  ["Kayıp sesler", "Yağmur kokusu yaklaşıyor. Yavrulara sokaklardan seslenmeliyim.", "Üç yavru da güvende. En küçüğü, Nuri’nin anahtarını simitçinin önünde düşürdüğünü söyledi."],
  ["Son sefer", "İskeledeki son vapur, düdüğünü iki kez çalar. Vakit daralıyor.", "Kaptan, Nuri’nin eski dükkânı boşalttığını anlatıyor. Anahtarsa sıcacık bir ekmek gibi hâlâ patilerimin arasında."],
  ["Lambacı", "Bir ışık, beni yağmurun altında eski evlere doğru çağırıyor.", "O küçük ışık her akşam Nuri’nin penceresinde dönen pervaneymiş. Şimdi yanımdan ayrılmıyor."],
  ["Yağmurun içinden", "Bir tek Zeytin eksik. Karanlıkta yalnız yürümekten korkuyor.", "Kapının altından dokuz ayrı mama kabının kokusu geliyor. Ve o tanıdık tütün kokusu."],
  ["Dokuzuncu can", "Bir kapı, bir anahtar ve dokuz kişilik bir aile.", "Nuri başka bir dükkân açmamış. Bu kez kapısını, yağmurdan kaçacak yeri olmayan bütün kedilere açmış."]
];
const cats = [
  ["Martı", -4.8, -31.6, 3],
  ["Kömür", -20, 11, 1],
  ["Tarçın", -16, 39, 4, 10.8],
  ["Udî", 46, 16, 2],
  ["Mercan", -39, 65, 4, 0, true],
  ["Çakıl", -58, -14, 2, 0, true],
  ["Pamuk", 59, 36, 3, 0, true],
  ["Poyraz", -47, -28.5, 2],
  ["Zeytin", -28, 65, 1, 0, true],
  ["Duman", 17, 29, 2],
  ["Sütlaç", -44, -13, 3, 10.8],
  ["Gofret", 44, 60, 4, 10.8],
  ["Kestane", -60, 45, 4],
  ["Misket", 55, -30, 3]
].map(([name, x, z, kind, y = 0, kit = false]) => ({ ...point(x, z, y), name, kind, kit }));
const steps = [];
function job(ch, desc, action, x, z, text, y = 0, type = "use", extra = {}) {
  steps.push({ ...point(x, z, y), ch, desc, action, text, type, ...extra });
}
function talk(ch, i, desc, text, type = "talk") {
  let a = cats[i];
  job(ch, desc, a.name + " ile konuş", a.x, a.z, text, a.y, type, { npc: i });
}
talk(0, 0, "Rıhtımdaki Martı’ya seslen", "Pati! Nuri’yi mi arıyorsun? Önce şu kasadan bir istavrit kap. İki gündür bir şey yemedim.", "call");
job(0, "Balıkçının önündeki kasaya çık", "İstavriti al", 7, -20.27, "Tuzlu, serin ve biraz da kaygan. Martı bekliyor.", 1.2, "fish");
talk(0, 0, "İstavriti Martı’ya götür", "Sağ ol. Nuri bu kâğıt kayığı sana bıraktı. Kuytu Bahçe’deki Kömür, içindeki tüyü tanır.");
talk(1, 1, "Kuytu Bahçe’de Kömür’ü bul", "Şu güvercinin ayağındaki ipliği görüyor musun? C ile sessizce yaklaş. Kanat çırparsa geri çekil, yeniden dene.");
job(1, "C ile sessiz yaklaş ve mavi ipliği al", "İpliği çek", -12.6, 9.6, "Mavi yün! Bu kokuyu bin kedinin arasında tanırım.", 0, "sneak");
job(1, "İpliğin ucunu çeşmenin başında ara", "Taşı kokla", -15, 11.32, "Taşın üstünde çatı tozu var. İplik, denize bakan ahşap iskelede devam ediyor.", 0.735);
job(2, "Ahşap iskelenin ilk kasasına çık", "İzi kokla", -23, -20.27, "Kenarına yaklaş ve E ile üst basamağa atla. En tepede sokağın sesini dinle.", 1.2);
job(2, "E ile basamakları tırman, çatıya çık", "Kâğıdı patile", -10, -13, "Bir fotoğrafın yarısı. Arkasında tek kelime yazıyor. “Aile.”", 10.8);
job(2, "Batıdaki tahta köprüden karşıya geç", "Yün ipliği izle", -42, -7, "İpliğin öbür ucu yukarıdaki çatılara uzanıyor.", 10.8);
job(2, "Tahta köprüleri izleyip yokuşa ilerle", "Fotoğrafı tamamla", -40, 17, "Öbür yarıda dokuz yavru var. En soldakinin kulağı tıpkı benimki gibi kıvrık.", 10.8);
talk(2, 2, "Tarçın’ın çatısına ulaş", "Nuri’nin çağrısını hatırlıyor musun? Bakırcılar Avlusu’nda Udî’ye sor. Benim kulaklar artık eskisi gibi değil.");
talk(3, 3, "Bakırcılar Avlusu’nda Udî’yi bul", "Nuri her akşam bu üç tasa vururdu. Önce dinle, sonra patinle aynı sırayı çal.");
job(3, "Üç tasın ezgisini tekrarla", "Ezgiye kulak ver", 44, 12, "Üç ayrı sokaktan ince birer miyav geldi. Biri çarşıdan, biri denizden, biri kulenin doğusundan.", 0, "bells");
for (let [i, desc, txt] of [[4, "Çarşıda Mercan’a seslen", "Ben iyiyim. Kardeşimi balık kasalarının orada gördüm."], [5, "Rıhtımın batısında Çakıl’ı çağır", "Bir martı beni kovaladı! Pamuk kaçarken kulenin öte yanına gitti."], [6, "Doğu sokağında Pamuk’u bul", "Nuri’nin anahtarı simitçinin yanındaydı. Poyraz aldı, vapura yetişecekmiş."]]) talk(4, i, desc, txt, "hide");
talk(5, 7, "Poyraz’dan anahtarı al", "Anahtarı kaptana göster. Altın halkalardan sırayla geç. Zamanın biterse yanıma dönersin.", "raceStart");
const race = [[-54, -22], [-60, 0], [-32, 1], [-29, -23], [-32, -42]];
race.forEach(([x, z], i) => job(5, "İskeleye koş  ·  " + (i + 1) + " / 5", "", x, z, i === 4 ? "İşte son vapur! Kaptanın kokusu hâlâ burada." : "", 0, "race"));
job(5, "İskelede kaptanı dinle", "Vapur düdüğünü dinle", -32, -45, "Nuri mi? Dükkânı dün kapattı evlat. Yokuştaki pencereyi bul. Orada bir ışık yanar hep.", 0, "horn");
job(6, "Karaköy İskelesi’nde ışığı bul", "Pervaneye dokun", 38, -44, "Bir pervane. Islak kanatlarıyla bana yol gösteriyor.", 0, "moth");
const mothPath = [[38, -28], [30, -23], [30, 1], [51, 5], [59, 23], [60, 49], [31, 49], [29, 71], [0, 70], [-1, 49], [-30, 49], [-32, 58]];
mothPath.forEach(([x, z], i) => job(6, "Pervaneyi takip et  ·  " + (i + 1) + " / " + mothPath.length, "", x, z, i === mothPath.length - 1 ? "Kırık bir pencere. Arkasından bir nefes sesi geliyor." : "", 0, "trail"));
talk(7, 8, "Çarşıda Zeytin’e seslen", "Beni bırakma. Birlikte gidelim. Uzaklaşırsan durup seni beklerim. Miyavlarsan peşinden gelirim.", "call");
const escort = [[-30, 51], [-30, 27], [-16, 25], [0, 25], [3, 35], [15, 29]];
escort.forEach(([x, z], i) => job(7, "Zeytin’i kuleye götür  ·  " + (i + 1) + " / 6", "", x, z, i === 5 ? "Duman burada! Nuri’nin yeni evini o biliyor." : "", 0, "lead"));
talk(8, 9, "Kulenin dibinde Duman’ı dinle", "Bir son kez Haliç’e bak. Nuri, hep birlikte fotoğraf çektirdiğimiz çatıda seni bekliyor.");
job(8, "Son iskeleye tırman", "Kokuyu hatırla", 7, -20.27, "Eski dükkânın, taze balığın, sıcak ekmeğin kokusu. Hepsi yukarıdan geliyor.", 1.2);
job(8, "Gün doğarken çatıya çık ve seslen", "Nuri’ye seslen", 17, -17, "Dokuzuncusu da geldi. Hoş geldin Pati. Hadi, evimize gidelim.", 10.8, "final");
const beads = [];
for (let b of [[-56, -29], [-32, -44], [38, -41], [25, -34], [-24, -27.6], [52, -33], [-60, 1], [-32, 13], [-10, 14], [19, 1], [49, 19], [62, -8], [61, 52], [-59, 64], [-49, 59], [-30, 40], [0, 41], [22, 40], [4, 50], [-15, 72], [56, 70], [-35, 26], [33, 31], [0, -9]]) beads.push(point(...b));
const vistas = [[-32, -45, 0, "Haliç"], [38, -42.52, 0, "Son vapur"], [-19, -17, 10.8, "Eski rıhtım"], [-50, 32, 10.8, "Kiremitler"], [14, 26, 0, "Galata"], [47, 7, 0, "Avlu"], [-11, 20, 0, "Bahçe"], [21, 68, 10.8, "Yokuş"], [-52, 54, 0, "Çarşı"]].map(([x, z, y, name]) => ({ ...point(x, z, y), name }));
const courses = [
  { name: "Sahil koşusu", points: [[-54, -31], [-32, -31], [-9, -29], [14, -31], [38, -31], [58, -32]] },
  { name: "Kule turu", points: [[0, 25], [30, 25], [30, 49], [0, 49], [0, 25]] },
  { name: "Kiremit ustası", points: [[-45, 37, 10.8], [-15, 41, 10.8], [-10, 60, 10.8], [15, 65, 10.8], [45, 65, 10.8]] }
];
for (let r of courses) r.points = r.points.map((a) => point(...a));
const chMarks = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];
function district(a) {
  if (crossing) return "Boğaz vapuru";
  if (state.island) return "Kız Kulesi";
  if (a.z < -35) return a.x < 0 ? "Haliç İskelesi" : "Karaköy İskelesi";
  if (a.z < -19) return "Karaköy Rıhtımı";
  if (a.y > 9) return "İstanbul Çatıları";
  if (a.z < 3) return "Bankalar Caddesi";
  if (a.z < 24) return a.x > 30 ? "Bakırcılar Avlusu" : a.x < 0 ? "Kuytu Bahçe" : "Kamondo Sokağı";
  if (a.z < 50) return a.x > 0 ? "Galata Kulesi" : "Serdar-ı Ekrem";
  return a.x < -28 ? "Eski Çarşı" : "Şişhane";
}
