const letters = [
  [-32, -45, 0, "Martı", "İki tahta dil uzanır suya. Batıdakinin ucunda, son vapurun düdüğünü duyduğun yerdeyim.", "Nuri her sabah ilk balığı denize atar. “Senin de kahvaltın olsun,” der Haliç’e. Ben de her sabah tam o anda denize bakarım."],
  [-20, 13, 0, "Kömür", "Kuytu Bahçe’nin taş çeşmesini bul. Güneşin battığı yana doğru beş metre say.", "İlk kar yağdığında beni bir kömür çuvalında bulmuşlar. Beyaz patilerimi temizlemeleri üç gün, adımı koymaları üç saniye sürmüş."],
  [15, 31, 0, "Duman", "Kuleye deniz tarafından bak. Mavi kapının eşiğinde bir kâğıt kıpırdıyor.", "Kulenin gölgesine bakarak saati söyleyebilirim. Şimdi saat kaç mı? Balıkçının önündeki kasa boşsa çok geç."],
  [44, 12, 0, "Udî", "Bakırın sesini hatırla. Beş vuruşun sonunda üç ses duyduğun yere dön.", "Nuri’nin şarkısını ilk kez bir vapur makinesinden duydum. Bir gün sustu motor. O zaman anladım, şarkının yarısı suymuş."],
  [38, -45, 0, "Pamuk", "Haliç’teki kardeşimin karşısında, doğudaki iskelenin en uç tahtasındayım.", "Yüzmeyi bilmem. Ama suyun üstünde yürüyen ışıkları izledim mi, sanki dünyanın öbür ucuna gitmiş gibi uyurum."],
  [-45, 61, 0, "Zeytin", "Eski Çarşı’da iki simit arabası birbirini gözler. Tam ortalarında dur.", "Korktuğumda bana “Korkma” demedin. Sadece yavaşladın. Birlikte yürümeyi o gece öğrendim."],
  [-45, -11, 10.8, "Sütlaç", "Rıhtımın en batıdaki çatısına çık. İki bacanın ortasını ara.", "Büyükannem martıları sayarmış. Bir gün birini iki kere saymış. O günden beri bu mahallede fazladan bir martı var."],
  [0, 65, 10.8, "Tarçın", "Yokuşun en üst sırasında, iki orta çatıyı birleştiren köprünün tam ortası.", "İnsanlar bu kadar yukarıya çıkınca hep uzaklara bakıyor. Ben aşağıya, evden çıkanların yüzüne bakarım. Kimin ne zaman döneceğini biliyorum."],
  [17, -17, 10.8, "Nuri", "Son mektubu, sabahın ilk ışığında yeniden buluştuğumuz kiremitlerin arasına bıraktım.", "Bir zamanlar dokuzunuza nasıl bakarım diye düşünürdüm. Sonra, her akşam dokuzunuzun da beni kapıda beklediğini gördüm. Meğer bana siz bakıyormuşsunuz."]
].map(([x, z, y, from, hint, story]) => ({ ...point(x, z, y), from, hint, story }));
let envelope, letterGlow, replyAt = 0;
function makeLetters() {
  envelope = group();
  let paper = lam(16772026, { emissive: 7751187 }), seal = lam(11739668);
  part(envelope, geom.cube, paper, 0, 0, 0, 0.38, 0.025, 0.26);
  part(envelope, geom.tube, seal, 0, 0.021, 0, 0.045, 0.019, 0.045);
  letterGlow = mesh(geom.quad, halo, envelope, 0, 0.12, 0);
  letterGlow.scale.setScalar(0.86);
}
function letterTick() {
  let l = letters[state.letters];
  envelope.visible = !!(state.ending && l && gap(l, player) < 16);
  if (!envelope.visible) return;
  envelope.position.set(l.x, l.y + 0.064, l.z);
  envelope.rotation.y = -0.48;
  letterGlow.quaternion.copy(cam.quaternion);
  letterGlow.rotateY(0.48);
  if (closeTo(l, 6) && t > replyAt && meowLeft > 1.27) {
    replyAt = t + 4;
    chime(988, 0.35);
    announce("Yakınlarda kâğıt hışırdıyor.");
  }
}
function showHint() {
  let l = letters[state.letters];
  if (!l) {
    announce("Dokuz mektup da defterinde.");
    return;
  }
  say(l.from, l.hint, 10);
}
function readLetter() {
  let l = letters[state.letters];
  if (!l) return;
  state.letters++;
  save();
  chime(523);
  chime(784, 0.22);
  let bonus = state.letters % 3 === 0 ? '<p style="color:#ffd38e">Yeni bir tüy rengi açıldı. Pati’nin defterinden seçebilirsin.</p>' : "";
  let next = letters[state.letters];
  modal(
    "letter",
    l.from + " yazmış",
    "KİREMİTLERİN ARASINDA　/　" + state.letters + " / 9",
    '<p style="font:600 25px/1.28 Story">“' + l.story + "”</p>" + bonus + (next ? '<div class="eyebrow">SIRADAKİ İPUCU</div><p>' + next.hint + "</p>" : "<p>Dokuz mektup. Dokuz can. Hepsinin hikâyesi defterinde.</p>") + btn("resume", "Mektubu sakla", true)
  );
  updateHUD();
}
function letterBook() {
  let l = letters[state.letters], txt = '<div class="eyebrow">KİREMİTLERİN ARASINDA　·　' + state.letters + " / 9</div>";
  if (l) txt += "<h3>" + l.from + "</h3><p>" + l.hint + "</p><p>Doğru yere yaklaştığında miyavla. Mektubun sesi sana yol gösterecek.</p>";
  for (let a of letters.slice(0, state.letters).reverse()) txt += '<div class="eyebrow">' + a.from + "</div><p>" + a.story + "</p>";
  return txt;
}
function setLook(index) {
  if (index === state.look) return;
  let old = hero;
  hero = cat(index, true);
  hero.root.scale.setScalar(1.17);
  hero.leather.color.setHex(collars[state.collar][1]);
  hero.head.add(bagFish);
  hero.root.position.copy(old.root.position);
  hero.root.rotation.copy(old.root.rotation);
  scene.remove(old.root);
  const shared = new Set(Object.values(geom)), materials = /* @__PURE__ */ new Set();
  old.root.traverse((o) => {
    if (o.geometry && !shared.has(o.geometry)) o.geometry.dispose();
    if (o.material) materials.add(o.material);
  });
  for (let m of materials) m.dispose();
  state.look = index;
  save();
}
