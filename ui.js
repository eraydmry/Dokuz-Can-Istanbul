const icons = {
  play: '<path fill="currentColor" d="M6 4L20 12 6 20Z"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="m10 2-.6 2.2-2 .9L5 4.4 2.8 8l1.8 2v4l-1.8 2L5 19.6l2.4-.7 2 .9L10 22h4l.6-2.2 2-.9 2.4.7 2.2-3.6-1.8-2v-4l1.8-2L19 4.4l-2.4.7-2-.9L14 2Z"/>',
  keys: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8"/>',
  sound: '<path d="M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6M19 5q6 7 0 14"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6"/>',
  full: '<path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6"/>',
  pause: '<path stroke-width="3" d="M8 5v14m8-14v14"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Zm6-3v15m6-12v15"/>',
  camera: '<path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="4"/>',
  bead: '<circle cx="12" cy="12" r="10" fill="#1963bc" stroke="#a2dbff"/><circle cx="12" cy="12" r="6" fill="#61b6eb" stroke="white" stroke-width="3"/><circle cx="12" cy="12" r="2" fill="#092340" stroke="none"/>',
  paw: '<g fill="currentColor" stroke="none"><ellipse cx="5" cy="9" rx="2.4" ry="3.1"/><ellipse cx="10" cy="5.5" rx="2.4" ry="3.1"/><ellipse cx="16" cy="6" rx="2.4" ry="3.2"/><ellipse cx="20" cy="10" rx="2.2" ry="3"/><path d="M5 18C4 15 9 10 12 10S21 17 19 20C17 23 14 20 12 20S6 23 5 18"/></g>'
};
const icon = (n) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + icons[n] + "</svg>";
const pad = (n) => String(n).padStart(2, "0"), format = (s) => pad(floor(s / 60)) + ":" + pad(floor(s) % 60);
let modalBack = "title", dialog = "", photoDist = 2.3, photoUp = 0.53, showPhoto = true, photoPose = null;
function updateHUD() {
  let s = task(), i = s?.ch ?? 8;
  $("#chapter").textContent = course ? "PARKUR  /  " + courses[course.id].name : waypoint ? "ÖZEL İŞARET" : delivery ? "SOFRA DOSTLARI" : s ? chMarks[i] + "   /   " + chapters[i][0].toLocaleUpperCase("tr") : state.letters < 9 ? "KİREMİTLERİN ARASINDA" : "SERBEST KEŞİF";
  $("#goal").textContent = course ? "Halkalardan geç  ·  " + (course.n + 1) + " / " + courses[course.id].points.length : waypoint ? "Haritada işaretlediğin yere git" : delivery ? "Balığı " + cats[state.parcel].name + " ile paylaş" : s?.desc || (state.letters < 9 ? "Mektupları bul  ·  " + state.letters + " / 9   ·   M ile ipucunu oku" : "Boncukları topla ve manzaraları keşfet");
  if (state.island || crossing) islandHUD();
  $("#stats").innerHTML = icon("bead") + state.found.length + " / " + beads.length;
  $("#tips").style.visibility = opt.hints ? "visible" : "hidden";
}
function drawMap(c, small = false) {
  const g = c.getContext("2d"), w = c.width, h = c.height, scale = small ? 6.5 : state.island ? w / 79 : w / 143;
  g.save();
  g.clearRect(0, 0, w, h);
  g.translate(w * 0.5, h * 0.5);
  if (small) g.rotate(yaw);
  g.scale(scale, scale);
  g.translate(small ? -player.x : state.island ? -10 : 0, small ? -player.z : state.island ? 142 : -14);
  function rect(x, z, s, d, color) {
    g.fillStyle = color;
    g.fillRect(x - s / 2, z - d / 2, s, d);
  }
  function circle(x, z, r, color) {
    g.fillStyle = color;
    g.beginPath();
    g.arc(x, z, r, 0, TAU);
    g.fill();
  }
  function textAt(s, x, z, size = 2.6, c2 = "#f5ddaf") {
    g.fillStyle = c2;
    g.font = "800 " + size + "px Sans";
    g.textAlign = "center";
    g.fillText(s, x, z);
  }
  rect(0, 0, 500, 500, "#112932");
  rect(0, -106, 500, 140, "#21505e");
  rect(0, 19, 133, 110, "#516360");
  for (let x of [-32, 38]) rect(x, -41, 5, 12, "#9a8669");
  rect(10, -145, 68, 42, "#556460");
  rect(38, -120, 5, 9, "#a48256");
  if (!small && state.island) {
    textAt("KIZ KULESİ", 5, -155, 2.1);
    textAt("İSKELE", 35, -119, 2);
    textAt("ÇAY BAHÇESİ", -14, -136, 1.5);
  }
  for (let b of blocks) rect(b.x, b.z, b.w, b.d, "#223739");
  for (let b of ledges) if (b.h > 10.7 && b.w < 9 && b.d < 9) rect(b.x, b.z, b.w, b.d, "#b0845b");
  for (let a of [[-15, 13], [45, 13], [-45, 61]]) rect(...a, 22, 16, "#38584c");
  rect(0, tramZ, 131, 0.25, "#dc9c74");
  if (tram) rect(tram.position.x, tramZ, 5, 1.94, "#e34c31");
  for (let a of ports) circle(a.x, a.z, 1, "#ffb171");
  if (!small) {
    textAt("H A L İ Ç", 0, -42, 3, "#97d5d6");
    textAt("KARAKÖY", 16, -25);
    textAt("GALATA", 15, 38);
    textAt("ÇARŞI", -45, 62);
    textAt("ŞİŞHANE", 12, 72);
    textAt("AVLU", 45, 14);
    textAt("BAHÇE", -15, 14);
  }
  for (let [i, a] of beads.entries()) if (!state.found.includes(i) && (!small || search > t || gap(a, player) < 6)) circle(a.x, a.z, small ? 0.55 : 0.73, "#6fcbff");
  for (let [i, a] of vistas.entries()) if (!state.visited.includes(i)) {
    rect(a.x, a.z, 1.36, 1.36, "#f59fa2");
  }
  for (let r of courses) {
    let a = r.points[0];
    circle(a.x, a.z, 1.17, "#80eac1");
    circle(a.x, a.z, 0.65, "#193b3d");
  }
  for (let a of cats) if (a.model.root.visible || !a.kit) circle(a.x, a.z, 0.64, "#fff3df");
  let m = mark();
  if (m) {
    let x = m.x, z = m.z;
    if (small && gap(player, m) > 21) {
      let k = 21 / gap(player, m);
      x = mix(player.x, m.x, k);
      z = mix(player.z, m.z, k);
    }
    circle(x, z, 1.69, "#ffbd60");
    circle(x, z, 0.84, "#452f1c");
  }
  g.translate(player.x, player.z);
  g.rotate(-heading);
  g.beginPath();
  g.moveTo(0, -2.15);
  g.lineTo(1.39, 1.34);
  g.lineTo(0, 0.83);
  g.lineTo(-1.39, 1.34);
  g.closePath();
  g.strokeStyle = "#11212c";
  g.lineWidth = 0.57;
  g.stroke();
  g.fillStyle = "white";
  g.fill();
  g.restore();
}
function modal(id, title, sub, html, wide = false, allowClose = true) {
  if (mode !== "modal") modalBack = mode;
  mode = "modal";
  dialog = id;
  keys.clear();
  stopTouch();
  $("#hud").hidden = true;
  $("#modal").hidden = false;
  $("#close").hidden = !allowClose;
  $(".panel").classList.toggle("wide", wide);
  $(".panel").scrollTop = 0;
  $("#body").innerHTML = '<div class="eyebrow">' + sub + "</div><h2>" + title + "</h2>" + html;
}
function closeModal() {
  $("#modal").hidden = true;
  mode = modalBack;
  $("#hud").hidden = mode !== "play";
  dialog = "";
  keys.clear();
  last = performance.now();
}
function back() {
  if (dialog === "end") return;
  if (["settings", "controls", "new", "wardrobe"].includes(dialog) && modalBack === "play") pauseMenu();
  else closeModal();
}
function btn(id, txt, main = false) {
  return '<button data-do="' + id + '" class="' + (main ? "primary" : "") + '">' + txt + "</button>";
}
function pauseMenu() {
  save();
  modal(
    "pause",
    "Biraz soluklan",
    "DOKUZ CAN   /   " + district(player),
    btn("resume", icon("play") + "Devam et", true) + btn("map", icon("map") + "Harita ve günlük") + btn("wardrobe", icon("paw") + "Tasmalar ve balık defteri") + btn("photo", icon("camera") + "Fotoğraf modu") + btn("controls", icon("keys") + "Kontroller") + btn("settings", icon("gear") + "Ayarlar") + btn("reset", "Güvenli yere dön") + btn("home", "Kaydet ve ana menüye dön")
  );
}
function controls() {
  let content = [["Yürü ve koş", "W A S D  ·  Shift"], ["Kamerayı çevir", "Fareyi sürükle / Oklar"], ["Yaklaş veya uzaklaş", "Fare tekerleği"], ["Zıpla / Basamağa atla", "Boşluk / E"], ["Etkileşim / Miyavla", "E / F"], ["Koku al / Sessiz yürü", "Q / C"], ["Otur / Fotoğraf modu", "X / P"], ["Harita ve günlük", "M"], ["Duraklat / Geri", "Esc"]].map(([a, b]) => '<div class="row">' + a + "<span>" + b + "</span></div>").join("");
  modal("controls", "Kontroller", "PATİ REHBERİ", content + "<p>Galata’da kırmızı tramvaya E ile atla. İnmek için Boşluk tuşuna bas.</p><p>Dokunmatik ekranda soldaki çubuğu sonuna kadar iterek koş. Sağda sürükleyerek etrafa bak. Etkileşim yazılarına dokunabilirsin.</p>");
}
function settings() {
  modal("settings", "Ayarlar", "DOKUZ CAN", [["volume", "Genel ses", 1], ["music", "Müzik", 1], ["look", "Kamera hassasiyeti", 2]].map(([k, txt, m]) => '<label class="row">' + txt + '<input data-opt="' + k + '" type="range" min="' + (k === "look" ? 0.25 : 0) + '" max="' + m + '" step=".05" value="' + opt[k] + '"></label>').join("") + '<label class="row">Görüntü kalitesi<select data-opt="quality">' + ["Akıcı", "Dengeli", "Yüksek"].map((a, i) => '<option value="' + i + '" ' + (i === opt.quality ? "selected" : "") + ">" + a + "</option>").join("") + '</select></label><label class="row">Tuş ipuçları<input data-opt="hints" type="checkbox" ' + (opt.hints ? "checked" : "") + "></label><p>Akıcı modda yansımalar kapanır. İlerleme bu tarayıcıda otomatik kaydedilir.</p>" + (state.started ? btn("new", "Yeni oyuna başla") : ""));
}
function journal() {
  if (crossing) {
    closeModal();
    return;
  }
  if (state.island) {
    islandMap();
    return;
  }
  let s = task(), i = s?.ch ?? 8, done = !s;
  let content = '<div class="columns"><div><canvas width="900" height="800" id="map"></canvas><p><span style="color:#ffbd60">◆ Hedef</span>　<span style="color:#6fcbff">● Boncuk</span>　<span style="color:#f59fa2">■ Manzara</span>　<span style="color:#80eac1">○ Parkur</span>　● Kedi</p><p>Haritanın sağ üstündeki Karaköy İskelesi’nin ucunda E ile Kız Kulesi vapuruna bin. İki iskelede de balık yakalayabilirsin. Bir hedef belirlemek için haritaya tıkla. Binaların denize bakan tarafındaki ahşap basamaklar çatılara çıkar.</p></div><div id="book"><div class="eyebrow">' + (done ? "SONSÖZ" : "BÖLÜM " + chMarks[i]) + "</div><h3>" + chapters[i][0] + "</h3><p>" + chapters[i][1] + '</p><p style="color:#ffd492">' + (s?.desc || chapters[i][2]) + "</p>";
  if (done) content += letterBook();
  if (!course && !checkpoint && !delivery && s?.type !== "lead" && s?.type !== "moth") content += btn("port", "Kız Kulesi vapurunu işaretle");
  if (s?.y > 8) content += "<p>Q ile ahşap iskeleyi bul. E ile basamaklara çık. Çatılar arasındaki kahverengi köprüleri izle.</p>";
  content += btn("wardrobe", icon("paw") + "Tasmalar ve balık defteri");
  if (waypoint) content += btn("cancelpin", "İşareti kaldır");
  if (course) content += btn("stopcourse", "Parkuru bırak");
  content += '<div class="eyebrow">KEŞİF DEFTERİ</div>';
  for (let [k, v] of [["Kız Kulesi", state.isleStep + " / 7"], ["Doyurulan kediler", state.fed.length + " / 14"], ["Balık türleri", state.species.length + " / 9"], ["Nazar boncukları", state.found.length + " / " + beads.length], ["Manzaralar", state.visited.length + " / 9"], ["Dost kediler", state.friends.length + " / " + cats.length], ["Mesafe", floor(state.walk) + " m"], ["Tramvay yolculukları", state.rides], ["Atlayışlar", state.jumps], ["Oyun süresi", format(state.time)]]) content += '<div class="row">' + k + "<span>" + v + "</span></div>";
  content += '<div class="eyebrow">PARKUR REKORLARI</div>';
  courses.forEach((r, j) => content += '<div class="row">' + r.name + "<span>" + (state.records[j] ? state.records[j].toFixed(2) + " sn" : "—") + "</span></div>");
  if (state.visited.length) content += "<p>" + state.visited.map((j) => vistas[j].name).join(" · ") + "</p>";
  for (let j = i - 1; j >= 0; j--) content += '<div class="eyebrow">' + chMarks[j] + " / " + chapters[j][0] + "</div><p>" + chapters[j][2] + "</p>";
  modal("map", "Harita ve günlük", "İSTANBUL   /   " + district(player), content + "</div></div>", true);
  drawMap($("#map"));
  const portButton = $('#body [data-do="port"]');
  if (portButton) portButton.onclick = () => {
    waypoint = jetty;
    closeModal();
    updateHUD();
    sniff();
  };
  $("#map").onclick = (e) => {
    if (course || task()?.type === "race") {
      return;
    }
    let r = e.target.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) * 143 / r.width, z = (e.clientY - r.top - r.height / 2) * 143 / r.width + 14;
    if (abs(x) > 65 || z > 74 || z < -36 && min(abs(x + 32), abs(x - 38)) > 2.5) return;
    waypoint = point(x, z, blocks.some((b) => b.w === 22 && inside(x, z, b)) ? 10.8 : 0);
    closeModal();
    updateHUD();
    sniff();
  };
}
function bells() {
  let sequence = [0, 2, 1, 0, 1], n = 0, notes = [392, 493.88, 587.33], waiting = false;
  modal("bells", "Üç tas", "UDÎ   /   HAFIZA", '<p id="mel">Beş vuruşu dinle. Aynı sırayla taslara dokun.</p><div style="display:flex;gap:8px;margin:20px 0">' + notes.map((a, i) => '<button style="border:1px solid #ffd89c55;justify-content:center;border-radius:8px;font:600 30px Story;padding:24px 0" id="bell' + i + '">' + (i + 1) + "</button>").join("") + "</div>" + btn("again", "Ezgi tekrar çalsın"));
  function hit(i) {
    let b = $("#bell" + i);
    if (!b) return;
    b.style.background = "#dfa354";
    b.style.color = "#07191e";
    chime(notes[i]);
    setTimeout(() => {
      b.style.background = "";
      b.style.color = "";
    }, 320);
  }
  function play() {
    if (waiting) return;
    n = 0;
    waiting = true;
    $("#mel").textContent = "Dinle…";
    sequence.forEach((a, i) => setTimeout(() => {
      if (dialog === "bells") hit(a);
    }, 450 + i * 590));
    setTimeout(() => {
      if (dialog === "bells") $("#mel").textContent = "Şimdi sıra sende.";
      waiting = false;
    }, 3420);
  }
  notes.forEach((a, i) => $("#bell" + i).onclick = () => {
    if (waiting) return;
    hit(i);
    if (sequence[n] !== i) {
      n = 0;
      $("#mel").textContent = "Bir ses eksik kaldı. Baştan dene.";
      return;
    }
    n++;
    $("#mel").textContent = n + " / 5";
    if (n === 5) {
      closeModal();
      advance();
    }
  });
  $('#body [data-do="again"]').onclick = play;
  play();
}
function ending() {
  modal("end", "Hoş geldin, Pati.", "IX   /   DOKUZUNCU CAN", '<img alt="Nuri ile Pati" style="width:100%;border-radius:8px" src="' + ASSETS.finale + '"><p>“Dokuzuncusu da geldi.” Nuri, avucunun içinde küçük bir pirinç çıngırak tutuyor. Tasmana takıyor. Sekiz çift göz kapının ardından sana bakıyor.</p><p>“Bu ev hepinizin. İster içeride uyu, ister bütün şehri kendine ev bil.”</p>' + btn("ev", "Nuri’nin kucağına kıvrıl", true) + btn("sokak", "Çatıdan mahalleye seslen") + "<p>Her iki seçimden sonra da İstanbul’u keşfetmeye devam edebilirsin.</p>", false, false);
}
function photoMode() {
  if (mode === "modal") closeModal();
  mode = "photo";
  keys.clear();
  photoPose = { yaw, pitch };
  photoDist = dist;
  photoUp = 0.53;
  showPhoto = true;
  $("#hud").hidden = true;
  $("#photoInfo").innerHTML = '<button data-do="capture">Fotoğrafı kaydet</button> · <button data-do="hide">Gizle</button> · <button data-do="leave">Geri dön</button>';
  $("#photoInfo").hidden = false;
}
function leavePhoto() {
  yaw = photoPose.yaw;
  pitch = photoPose.pitch;
  mode = "play";
  $("#hud").hidden = false;
  $("#photoInfo").hidden = true;
  keys.clear();
}
function capture() {
  cameraUpdate(true);
  render();
  let a = document.createElement("a");
  a.download = "Dokuz-Can-" + Date.now() + ".png";
  a.href = $("#world").toDataURL("image/png");
  a.click();
}
