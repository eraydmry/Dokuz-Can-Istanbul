const ports = [point(-32, -40), point(38, -40)];
const species = ["İstavrit", "Hamsi", "İzmarit", "Sardalya", "Tekir", "Lüfer", "Palamut", "Kefal", "Çinekop"];
const favors = [0, 1, 9, 3, 7, 13, 12, 10, 2, 11, 4, 5, 6, 8];
const collars = [
  ["Boğaz mavisi", 94326, () => true, "Başlangıç"],
  ["Nar çiçeği", 15873586, () => state.found.length >= 6, "6 boncuk"],
  ["Erguvan", 13319852, () => state.visited.length >= 3, "3 manzara"],
  ["Kaptan", 2578633, () => state.fed.length >= 4, "4 kediye balık"],
  ["Altın pati", 16755737, () => state.ending, "Hikâyeyi tamamla"],
  ["Ay ışığı", 14938111, () => Object.keys(state.records).length === 3, "3 parkur"],
  ["Mahallenin yıldızı", 4259778, () => state.fed.length >= 14, "14 kediye balık"],
  ["Fenerin bekçisi", 16772952, () => state.isleStep === 7, "Kız Kulesi"]
];
let delivery = false, catchNow = null, bagFish, portSprites = [], moth, clueItem;
function setupSide() {
  let c = canvasTex(256, 256, (g2) => {
    g2.fillStyle = "#12343d";
    g2.beginPath();
    g2.arc(128, 128, 119, 0, TAU);
    g2.fill();
    g2.lineWidth = 7;
    g2.strokeStyle = g2.fillStyle = "#ffe7ad";
    g2.stroke();
    g2.beginPath();
    g2.moveTo(45, 77);
    g2.lineTo(95, 111);
    g2.bezierCurveTo(139, 67, 191, 93, 217, 127);
    g2.bezierCurveTo(183, 165, 139, 183, 95, 144);
    g2.lineTo(45, 178);
    g2.closePath();
    g2.fill();
    g2.fillStyle = "#12343d";
    g2.beginPath();
    g2.arc(180, 122, 7, 0, TAU);
    g2.fill();
  });
  let m = new T.SpriteMaterial({ map: c, transparent: true });
  for (let q of ports) {
    let o = new T.Sprite(m);
    scene.add(o);
    o.position.set(q.x, 1, q.z);
    o.scale.setScalar(0.53);
    portSprites.push(o);
  }
  moth = group();
  let wing = basic(16769696, { side: T.DoubleSide }), shape = new T.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.11, 0.18, 0.24, 0.13, 0.118, 8e-3);
  shape.bezierCurveTo(0.17, -0.14, 0.017, -0.07, 0, 0);
  let g = new T.ShapeGeometry(shape);
  for (let i of [-1, 1]) part(moth, g, wing, 0, 0, 0, i, 1, 1);
  let lantern = new T.PointLight(16758106, 1.56, 4);
  moth.add(lantern);
  clueItem = group();
  let paper = lam(15980973);
  part(clueItem, geom.cube, paper, 0, 0, 0, 0.316, 0.011, 0.234);
  let picture = atlas(tex.houses, 0, 0, 0.25, 0.34, 0.11);
  part(clueItem, geom.quad, picture, 0, 7e-3, -0.019, 0.286, 0.164, 1).rotation.x = -PI * 0.5;
  bagFish = group(hero.head, 0, -0.081, -0.16);
  orb(bagFish, lam(9610667), 0, 0, 0, 0.184, 0.047, 0.034);
  part(bagFish, new T.ConeGeometry(0.064, 0.114, 6), lam(4550281), -0.19, 0, 0, 1, 1, 0.26).rotation.z = -PI / 2;
  orb(bagFish, lam(1053205), 0.128, 0.012, -0.022, 0.012, 0.012, 0.012);
  hero.leather.color.setHex(collars[state.collar][1]);
}
function sideTick() {
  let s = task();
  moth.visible = s?.type === "trail" || s?.type === "moth";
  if (moth.visible) {
    moth.position.set(s.x + cos(t * 2) * 0.44, 0.85 + sin(t * 3.2) * 0.2, s.z + 0.38 * sin(t * 1.3));
    moth.quaternion.copy(cam.quaternion);
    moth.children[0].rotation.y = sin(t * 25) * 1.24;
    moth.children[1].rotation.y = -moth.children[0].rotation.y;
  }
  clueItem.visible = !!(s && s.ch === 2 && s.y > 8 && s.type === "use");
  if (clueItem.visible) {
    clueItem.position.set(s.x, s.y + 0.044, s.z);
    clueItem.rotation.y = 0.5;
  }
  bagFish.visible = !!(delivery || state.step === 2);
  for (let [i, o] of portSprites.entries()) {
    let d = gap(ports[i], player);
    o.visible = d < 19 && d > 1.58;
    o.position.y = 1 + sin(t * 2) * 0.06;
  }
}
function fishMenu(index) {
  let available = favors.filter((i) => !state.fed.includes(i) && (!cats[i].kit || state.friends.includes(i)));
  let next = available[0];
  let txt = next === void 0 ? "Balık defterini tamamlamaya devam edebilirsin." : cats[next].name + " bugün henüz yemek yemedi. Bir balık yakala ve ona götür.";
  modal("fishing", "Bir pati balık", index ? "KARAKÖY İSKELESİ" : "HALİÇ İSKELESİ", "<p>" + txt + '</p><canvas id="pool" width="850" height="340" style="display:block;width:100%;border:1px solid #eee4;border-radius:10px"></canvas><p id="result">Balık altın halkanın içindeyken patini suya daldır. Üç kez isabet ettir.</p>' + btn("hook", "Patile　·　Boşluk", true));
  let canvas = $("#pool"), g = canvas.getContext("2d"), hits = 0, paused = 0, start = performance.now(), r = rand() * TAU, position = 0, active = true;
  let type = (state.caught + index * 3) % 9;
  function paint(now) {
    if (mode !== "modal" || dialog !== "fishing" || !canvas.isConnected || !active) return;
    let a = (now - start) / 1e3, haze = g.createLinearGradient(0, 0, 0, 340);
    haze.addColorStop(0, "#29606a");
    haze.addColorStop(1, "#071f30");
    g.fillStyle = haze;
    g.fillRect(0, 0, 850, 340);
    for (let i = 0; i < 120; i++) {
      g.strokeStyle = "rgba(156,225,226," + (0.095 + 0.066 * sin(i * 8 + a)) + ")";
      let x = (i * 397 + 47 * sin(i + a * 0.51)) % 900;
      g.beginPath();
      g.moveTo(x, i * 113 % 340);
      g.quadraticCurveTo(x + 29, i * 113 % 340 + 9 * sin(i * 8 + a), x + 65, i * 113 % 340);
      g.stroke();
    }
    position = 425 + sin(r + a * (1.67 + type * 0.09)) * 324;
    let on = abs(position - 425) < 104;
    g.beginPath();
    g.arc(425, 158, 104, 0, TAU);
    g.fillStyle = on ? "#ffda8636" : "#ffda8614";
    g.fill();
    g.strokeStyle = "#ffd388";
    g.lineWidth = on ? 6 : 3;
    g.stroke();
    g.lineWidth = 1;
    g.save();
    g.translate(position, 158 + sin(a * 4) * 12);
    g.scale(cos(r + a * (1.67 + type * 0.09)) > 0 ? 1 : -1, 1);
    g.fillStyle = "#0623338c";
    g.beginPath();
    g.ellipse(0, 17, 70, 21, 0, 0, TAU);
    g.fill();
    let silver = g.createLinearGradient(0, -24, 0, 24);
    silver.addColorStop(0, "#2d5e72");
    silver.addColorStop(0.59, "#88b4bf");
    silver.addColorStop(1, "#f6edc0");
    g.fillStyle = silver;
    g.beginPath();
    g.moveTo(-45, 0);
    g.bezierCurveTo(-6, -33, 34, -27, 67, 0);
    g.bezierCurveTo(35, 26, -14, 26, -45, 0);
    g.fill();
    g.beginPath();
    g.moveTo(-38, 0);
    g.lineTo(-79, -23 + sin(a * 22) * 11);
    g.lineTo(-69, sin(a * 22) * 11);
    g.lineTo(-79, 23 + sin(a * 22) * 11);
    g.fill();
    g.fillStyle = "#0e2834";
    g.beginPath();
    g.arc(42, -6, 5, 0, TAU);
    g.fill();
    g.restore();
    for (let i = 0; i < 3; i++) {
      g.fillStyle = i < hits ? "#ffdb8f" : "#ffffff38";
      g.beginPath();
      g.arc(390 + 35 * i, 308, 9, 0, TAU);
      g.fill();
    }
    requestAnimationFrame(paint);
  }
  catchNow = () => {
    if (!active || performance.now() < paused) return;
    paused = performance.now() + 425;
    if (abs(position - 425) >= 104) {
      $("#result").textContent = "Iskaladın. Balığın gövdesi tam ortadayken dene.";
      tone(146, 0.18, 0.14);
      return;
    }
    hits++;
    chime(523 + hits * 104);
    $("#result").textContent = "İsabet!  " + hits + " / 3";
    if (hits < 3) return;
    active = false;
    state.caught++;
    if (!state.species.includes(type)) state.species.push(type);
    if (next !== void 0) {
      state.parcel = next;
      delivery = true;
      waypoint = null;
    }
    catchNow = null;
    closeModal();
    save();
    updateHUD();
    announce(species[type] + " yakaladın!" + (delivery ? "  ·  " + cats[next].name + " seni bekliyor." : ""), 4);
  };
  $('#body [data-do="hook"]').onclick = catchNow;
  canvas.onclick = catchNow;
  requestAnimationFrame(paint);
}
function sidePrompt() {
  if (course || checkpoint) return false;
  if (delivery) {
    let i = state.parcel, c = cats[i];
    if (closeTo(c, 1.85)) {
      prompt("Balığı " + c.name + " ile paylaş", () => {
        if (!state.fed.includes(i)) state.fed.push(i);
        if (!state.friends.includes(i)) state.friends.push(i);
        delivery = false;
        state.parcel = null;
        waypoint = null;
        updateHUD();
        save();
        chime(660);
        chime(830, 0.22);
        say(c.name, ["Kılçığını bile bırakmam!", "Bak, tam şurayı güneş alıyor. Yemeği burada yiyelim.", "Bu akşam seni de soframıza bekleriz."][i % 3]);
        announce("Sofra dostları  ·  " + state.fed.length + " / 14");
      });
      return true;
    }
    return false;
  }
  if (state.parcel !== null) return false;
  for (let [i, q] of ports.entries()) if (closeTo(q, 1.75)) {
    prompt("Balık yakala", () => fishMenu(i));
    return true;
  }
  return false;
}
function wardrobe() {
  let content = "<p>Boncuk toplayarak, arkadaşlarını doyurarak ve parkurları bitirerek yeni tasmalar aç.</p>";
  for (let [i, [name, color, enabled, desc]] of collars.entries()) {
    let label = '<i style="width:16px;height:16px;background:#' + color.toString(16).padStart(6, "0") + ';border-radius:50%;display:inline-block;margin-right:10px"></i>' + name;
    content += enabled() ? btn("wear" + i, label + (state.collar === i ? "　✓" : "")) : '<div class="row"><span>' + label + "</span><span>" + desc + "</span></div>";
  }
  content += '<div class="eyebrow" style="margin-top:24px">BALIK DEFTERİ</div><p>' + species.map((s, i) => state.species.includes(i) ? s : "○").join(" · ") + "</p>";
  content += "<p>İskelelerin ucuna yaklaş. Balık yakalayıp mahalledeki kedilere götür. Yavruları önce hikâyede bulmalısın.</p>";
  if (state.parcel !== null && !state.island && !crossing) content += btn("deliver", delivery ? "Teslimata ara ver" : "Balık götür  ·  " + cats[state.parcel].name, true);
  if (state.ending) {
    content += '<div class="eyebrow" style="margin-top:20px">TÜY RENGİ</div>';
    for (let [i, n] of ["Kızıl tekir", "Gece siyahı", "Gümüş tekir", "Kar beyazı"].entries()) content += state.letters >= 3 * i ? btn("look" + i, n + (state.look === i ? "　✓" : "")) : '<div class="row">' + n + "<span>" + 3 * i + " mektup</span></div>";
    content += '<div class="eyebrow" style="margin-top:20px">İSTANBUL SAATİ</div>';
    for (let [i, n] of ["Gün batımı", "Mavi saat", "Yağmurlu gece", "Şafak"].entries()) content += btn("hour" + i, n + (state.sky === i ? "　✓" : ""));
  }
  modal("wardrobe", "Pati’nin defteri", "DOKUZ CAN", content);
  $("#body").querySelectorAll("[data-do]").forEach((b) => b.onclick = () => {
    let a = b.dataset.do;
    if (a === "deliver") {
      if (checkpoint) return;
      delivery = !delivery;
      waypoint = null;
      course = null;
      updateHUD();
      closeModal();
      return;
    }
    if (a.startsWith("look")) setLook(Number(a.slice(-1)));
    else if (a.startsWith("hour")) state.sky = Number(a.slice(-1));
    else {
      state.collar = Number(a.slice(4));
      hero.leather.color.setHex(collars[state.collar][1]);
    }
    chime(660);
    save();
    wardrobe();
  });
}
