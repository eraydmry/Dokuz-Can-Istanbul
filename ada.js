const jetty = point(38, -44.8), islePort = point(38, -117), lighthouse = point(5, -145), stairs = [];
let crossing = null, ship, isleGround, keeper, lens, beacon, beaconLamp, beamPivot, isleSparkles;
const isleSteps = [
  [31, -129, 0, "Fener bekçisi Köpük’ü bul", "Köpük ile konuş", "Dün gece fener söndü. Balıkçıların yolu karanlık. Rüzgâr camları üç ayrı yere savurdu."],
  [38, -157, 0, "Doğudaki kayalıklarda mavi camı bul", "Mavi camı al", "Su kadar soğuk. İkinci parça çay bahçesindeki masaların altında olmalı."],
  [-16, -129, 0, "Çay bahçesinde yeşil camı bul", "Yeşil camı al", "Bu da tamam. Son parçayı taşıyan martı batıdaki kulübeye doğru uçtu."],
  [-18, -159, 1.2, "Batıdaki kasanın üzerine çık", "Kırmızı camı al", "Üç cam da burada. Kulenin denize bakan yüzündeki ilk basamağa çıkmalıyım."],
  [1, -139, 1.2, "Kulenin ahşap basamaklarına ulaş", "Feneri kokla", "Merdiveni sarmal bir kuyruk gibi takip et. En tepede aynalar var."],
  [1, -151, 18, "E ile kuleyi tırman ve aynaları düzelt", "Aynaları çevir", "Fener yeniden yanıyor. Köpük aşağıda bizi bekliyor."],
  [31, -129, 0, "Işığı Köpük’e göster", "Köpük’e seslen", "Şuna bak, kıyıdaki bütün pencereler bize göz kırpıyor. Bu gece senin sayende herkes evini bulacak."]
].map(([x, z, y, desc, action, text]) => ({ ...point(x, z, y), desc, action, text }));
function islandMark() {
  return isleSteps[state.isleStep] || islePort;
}
function buildIsle() {
  // Detached quay. Coordinates keep the two shores in one continuous scene.
  let tile = new T.PlaneGeometry(68, 42), uv = tile.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 19.6, uv.getY(i) * 12.1);
  isleGround = mesh(tile, ground.material, scene, 10, 0, -145);
  isleGround.rotation.x = -PI / 2;
  isleGround.receiveShadow = true;
  box(10, -0.82, -145, 68, 1.61, 42, 11443331);
  for (let j = 0; j < 34; j++) for (let sign of [-1, 1]) {
    let x = -23 + j * 2, z = -145 + sign * 20.88;
    box(x, 0.075, z, 1.96, 0.17, 0.36, cream);
    if (j % 2 === 0) pole(x, 0.31, z, 0.088, 0.62, steel);
    if (j % 6 === 0) streetlamp(x, z - sign * 1.39);
  }
  for (let a of [-1, 1]) for (let j = 0; j < 21; j++) {
    let z = -165 + j * 2, x = 10 + a * 33.87;
    box(x, 0.071, z, 0.34, 0.17, 1.95, cream);
    put(newRock, matte, 8812644, x + a * (rand() + 0.38), -0.38, z, 1.2, 0.72, 1.26, rand(), rand());
  }
  for (let j = 0; j < 20; j++) box(38, -0.067, -123.95 + j * 0.43, 5.2, 0.14, 0.423, oak);
  for (let j = 0; j < 4; j++) for (let a of [-1, 1]) pole(38 + 2.4 * a, -0.06, -123.9 + j * 2.62, 0.097, 1.22, oak);
  for (let z of [-127, -162]) for (let x of [-19, -8, 18, 30]) bench(x, z, z < -140 ? 0 : PI);
  for (let x of [-19, -13, -7]) for (let z of [-129, -133]) table(x, z);
  for (let x of [-21, -5, 26, 36]) for (let z of [-131, -160]) flowers(x, 0, z, 0.48);
  for (let z of [-157, -131]) {
    streetlamp(-10, z);
    streetlamp(34, z);
  }
  for (let x of [-19, -16, -13]) crate(x, -154);
  crate(-18, -159, 1.2);
  crate(39, -160);
  crate(37, -160);
  shade(5, -145, 21, 21);
  let stone = lam(15388583, { map: stoneMap, emissiveMap: stoneMap, emissive: 6636338 });
  function building(x, z, w, h, d, m) {
    box(x, h / 2, z, w, h, d, 16777215, 0, 0, 0, m);
    blocks.push(wall(x, z, w, d, h));
  }
  building(-14, -145, 16, 5.75, 10, stone);
  for (let k of [-1, 1]) {
    for (let i = 0; i < 3; i++) flat(-14 + (i - 1) * 5.3, 1.65, -145 + 5.02 * k, 5.3, 3.31, 16777215, stores[i === 1 ? 2 : 3], k > 0 ? 0 : PI);
    box(-14, 5.8, -145 + 2.61 * k, 16.73, 0.32, 5.63, 11357489, 0, k * 0.24);
    box(-14, 4.87, -145 + 5.02 * k, 16.4, 0.32, 0.29, cream);
    for (let i = -1; i <= 1; i++) flat(-14 + 5.24 * i, 4.1, -145 + 5.25 * k, 5.82, 2.27, 16762064, vineMat, k > 0 ? 0 : PI);
  }
  building(5, -145, 9.42, 18, 9.42, stone);
  let glaze = lam(1520191, { emissive: 2364947 }), offWhite = 16772040;
  for (let y of [1, 6.2, 11.4, 16.7, 18.04]) {
    box(5, y, -145, 9.81, 0.24, 9.81, offWhite);
    box(5, y - 0.16, -145, 9.68, 0.094, 9.68, 8877150);
  }
  for (let x of [0.29, 9.71]) for (let z of [-149.71, -140.29]) for (let j = 0; j < 25; j++) box(x, 0.4 + j * 0.71, z, 0.62, 0.668, 0.62, j % 2 ? 13218452 : 15126192);
  for (let k = 0; k < 4; k++) {
    let a = k * PI / 2, dx = sin(a), dz = cos(a);
    for (let i of [-1, 0, 1]) for (let y of [3.55, 8.8, 14]) {
      let X = 5 + 4.815 * dx + i * 2.78 * dz, Z = -145 + 4.815 * dz - i * 2.78 * dx;
      box(X, y, Z, 1.42, 2.51, 0.29, cream, a);
      box(X + dx * 0.17, y, Z + dz * 0.17, 1.17, 2.27, 0.132, 16777215, a, 0, 0, glaze);
      box(X + dx * 0.262, y, Z + dz * 0.262, 0.064, 2.28, 0.039, cream, a);
      box(X + dx * 0.263, y + 0.36, Z + dz * 0.263, 1.16, 0.065, 0.039, cream, a);
      box(X, y - 1.28, Z, 1.58, 0.16, 0.66, steel, a);
    }
  }
  // Projecting timber gallery and the onion dome.
  box(5, 18.09, -145, 11.03, 0.34, 11.03, oak);
  box(5, 19.8, -145, 8.11, 3.28, 8.11, 15849902);
  blocks.push(wall(5, -145, 8.11, 8.11, 24, 18));
  for (let k = 0; k < 4; k++) {
    let a = k * PI / 2;
    for (let i = -3; i <= 3; i++) {
      let x = 5 + sin(a) * 4.1 + cos(a) * i * 1.12, z = -145 + cos(a) * 4.1 - sin(a) * i * 1.12;
      box(x, 19.94, z, 0.93, 2.14, 0.085, 16777215, a, 0, 0, glaze);
      box(x + sin(a) * 0.06, 20.3, z + cos(a) * 0.06, 0.89, 0.053, 0.042, cream, a);
    }
  }
  box(5, 21.57, -145, 9.9, 0.34, 9.9, steel);
  for (let a of [-1, 1]) {
    box(5, 19.13, -145 + a * 5.42, 10.88, 0.093, 0.093, steel);
    box(5 + a * 5.42, 19.13, -145, 0.093, 0.093, 10.88, steel);
    for (let i = -12; i <= 12; i++) {
      box(5 + i * 0.448, 18.66, -145 + a * 5.42, 0.052, 0.96, 0.052, steel);
      box(5 + a * 5.42, 18.66, -145 + i * 0.448, 0.052, 0.96, 0.052, steel);
    }
  }
  flat(5, 14, -139.95, 2.47, 1.65, 16777215, flagMat);
  let outline = [[0.1, 21.7], [4.88, 21.7], [4.29, 22.05], [3.31, 22.33], [2.51, 22.85], [1.97, 23.87], [1.52, 24.2], [1.41, 25], [1.91, 25.46], [1.87, 26.3], [1.39, 26.89], [0.16, 27.95]].map(([x, y]) => new T.Vector2(x, y));
  let dome = mesh(new T.LatheGeometry(outline, 36), lam(4608602, { side: T.DoubleSide }), scene, 5, 0, -145);
  dome.castShadow = dome.receiveShadow = true;
  for (let [y, r] of [[22, 4.21], [24, 2.1], [25.3, 2.34], [26.52, 1.95]]) pole(5, y, -145, r, 0.16, 9728328);
  pole(5, 30.3, -145, 0.072, 6.66, steel);
  ball(5, 33.68, -145, 0.154, 0.154, 0.154, 15583346);
  flat(7, 31.93, -145, 4, 2.66, 16777215, flagMat);
  for (let k = 0; k < 15; k++) {
    let x = k <= 5 ? 1 + k * 2 : k <= 11 ? 11 : 11 - (k - 11) * 2;
    let z = k <= 5 ? -139 : k <= 11 ? -139 - (k - 5) * 2 : -151;
    let h = 1.2 * (k + 1);
    box(x, h - 0.085, z, 1.98, 0.17, 1.98, oak);
    wall(x, z, 1.98, 1.98, h, h - 0.17, false).isle = k;
    stairs.push(point(x, z, h));
    for (let j of [-1, 1]) pole(x + j * 0.86, h / 2, z + 0.86, 0.052, h, steel);
    box(x, h - 0.19, z, 1.95, 0.095, 1.89, 6640455);
  }
  box(1.9, 17.94, -151, 4, 0.12, 2, oak);
  wall(1.9, -151, 4, 2, 18, 17.88, false);
  for (let x of [15, 22, 31]) for (let z of [-154, -132]) {
    flowers(x, 0, z, 0.38);
    bench(x + 1.7, z);
  }
  glow(5, 24.8, -143.4, 5);
  flush();
  keeper = cat(3);
  keeper.root.position.set(31, 0, -129);
  keeper.root.scale.setScalar(1.17);
  ship = vapor();
  ship.visible = false;
  beamPivot = group(scene, 5, 24.72, -145);
  beacon = mesh(new T.CylinderGeometry(1.61, 1.61, 1.06, 32), basic(16767862), beamPivot);
  for (let i = 0; i < 2; i++) {
    let cone = mesh(new T.CylinderGeometry(0.7, 7, 68, 28, 1, true), basic(16767879, { opacity: 0.124, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending }), beamPivot, 0, 0, i ? 34 : -34);
    cone.rotation.x = i ? -PI * 0.5 : PI * 0.5;
  }
  beaconLamp = new T.PointLight(16761185, 115, 28);
  beaconLamp.position.set(0, 0, -2);
  beamPivot.add(beaconLamp);
  lens = mesh(new T.OctahedronGeometry(0.245), new T.MeshStandardMaterial({ color: 4521983, roughness: 0.15, metalness: 0.3 }));
  let glowData = new Float32Array(360 * 3);
  for (let i = 0; i < glowData.length; i += 3) {
    glowData[i] = rand() * 46 - 23;
    glowData[i + 1] = rand() * 25;
    glowData[i + 2] = rand() * 32 - 16;
  }
  let stars = new T.BufferGeometry();
  stars.setAttribute("position", new T.BufferAttribute(glowData, 3));
  isleSparkles = new T.Points(stars, new T.PointsMaterial({ color: 16764515, size: 0.116, map: tex.glow, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
  scene.add(isleSparkles);
}
const newRock = new T.DodecahedronGeometry(1, 0);
function sail() {
  save();
  crossing = { start: t, back: state.island };
  grounded = false;
  leap = null;
  keys.clear();
  waypoint = null;
  horn();
  search = 0;
  meowLeft = 0;
  yaw = heading = state.island ? PI - 0.51 : 0.7;
  pitch = 0.063;
  captionUntil = 0;
  sitting = false;
  updateHUD();
  announce("Vapur kalkıyor. Yolculuğu geçmek için E’ye bas.", 4);
}
function dock() {
  let back = crossing.back;
  crossing = null;
  state.island = !back;
  Object.assign(player, back ? jetty : islePort);
  heading = yaw = back ? PI : 0.32;
  pitch = 0.22;
  grounded = true;
  vy = vx = vz = speed = 0;
  ship.visible = false;
  unlock = t + 1;
  updateHUD();
  save();
  chime(659);
  if (state.island) say("Pati", state.isleStep < 6 ? "Fener sönmüş. Dalgaların arasında bir miyav duyuyorum." : "Kule yine yol gösteriyor.", 5);
  else announce("Karaköy  ·  Ana maceraya döndün.");
}
function shipRide(dt) {
  let p = clamp((t - crossing.start) / 15), d = p * p * (3 - 2 * p), back = crossing.back;
  if (p === 1) {
    dock();
    return;
  }
  if (keys.has("ArrowLeft")) yaw += 2.1 * dt;
  if (keys.has("ArrowRight")) yaw -= 2.1 * dt;
  let z = back ? mix(-103, -58, d) : mix(-58, -103, d);
  ship.visible = true;
  ship.position.set(38, 0.06 * sin(t * 2) - 0.65, z);
  ship.rotation.y = back ? -PI / 2 : PI / 2;
  player.z = z + (back ? 5.06 : -5.06);
  player.x = back ? 38.94 : 37.06;
  player.y = ship.position.y + 5.22;
  heading = back ? PI : 0;
  speed = vy = vx = vz = 0;
}
function islandBounds() {
  player.x = clamp(player.x, -23.55, 43.55);
  player.z = clamp(player.z, -165.51, -115.96);
  if (player.z > -124.2 && abs(player.x - 38) > 2.33) {
    if (player.z > -123.91) player.x = clamp(player.x, 35.67, 40.33);
    else player.z = -124.2;
  }
}
function lighthouseTick(dt) {
  let l = islandMark();
  lens.visible = state.island && !crossing && state.isleStep >= 1 && state.isleStep <= 3;
  keeper.root.visible = state.island;
  if (keeper.root.visible) {
    keeper.root.rotation.y = atan2(31 - player.x, -129 - player.z);
    keeper.pose(dt, t, 0, 0, false, false, true);
  }
  if (lens.visible) {
    lens.position.set(l.x, l.y + 0.51 + 0.11 * sin(t * 3), l.z);
    lens.rotation.set(t, t * 1.7, 0);
    lens.material.emissive.setHex([0, 1412350, 1486385, 15737625][state.isleStep]);
  }
  beamPivot.visible = state.isleStep >= 6;
  beamPivot.rotation.y = t * 0.53;
  isleSparkles.visible = state.island && state.isleStep >= 6;
  isleSparkles.position.set(5, sin(t * 0.5) * 2, -145);
  isleSparkles.rotation.y = t * 0.026;
  if (crossing) {
    ferry.visible = abs(ferry.position.x - 38) > 22;
    boat2.visible = abs(boat2.position.x - 38) > 20;
  } else ferry.visible = boat2.visible = true;
}
function islandAdvance() {
  let a = islandMark();
  if (state.isleStep === 5 && dialog !== "mirrors") {
    mirrorPuzzle();
    return;
  }
  if (dialog === "mirrors") closeModal();
  say(state.isleStep === 0 || state.isleStep === 6 ? "Köpük" : "Pati", a.text);
  state.isleStep++;
  unlock = t + 0.6;
  chime(654);
  updateHUD();
  save();
  if (state.isleStep === 7) {
    chime(830, 0.27);
    chime(988, 0.52);
    announce("Fenerin bekçisi  ·  Yeni tasma açıldı", 6);
  }
}
function islandAct() {
  if (crossing) return prompt("Yolculuğu geç", dock);
  if (t <= unlock) return;
  if (closeTo(islePort, 1.72)) return prompt("Karaköy’e dön", sail);
  let l = islandMark();
  if (closeTo(l, 1.72) && state.isleStep < 7) return prompt(l.action, islandAdvance);
  if (grounded && state.isleStep >= 4) {
    let step = stairs.findIndex((s) => closeTo(s, 1.39) && abs(s.y - player.y) < 0.24);
    if (step === -1 && gap(player, stairs[0]) < 3.1 && player.y < 0.65) return prompt("Kuleye atla", () => leapTo(stairs[0]));
    if (step === 14 && state.isleStep === 5) return prompt("Merceğe atla", () => leapTo(isleSteps[5]));
    if (step >= 0 && step < 14) return prompt("Yukarı atla  ·  " + (step + 2) + " / 15", () => leapTo(stairs[step + 1]));
  }
  let p = nearestPlatform();
  if (p) return prompt("Yukarı atla", () => leapTo(p));
}
function islandHUD() {
  $("#chapter").textContent = crossing ? "ŞEHİR HATLARI" : "KIZ KULESİ  /  FENERİN BEKÇİSİ";
  $("#goal").textContent = crossing ? crossing.back ? "Karaköy’e yolculuk" : "Kız Kulesi’ne yolculuk" : islandMark().desc || "İskeleye dön veya adayı keşfet";
}
function islandMap() {
  let q = islandMark();
  modal("isleMap", "Fenerin bekçisi", "KIZ KULESİ", '<canvas id="map" width="840" height="650"></canvas><p>' + (q.desc || "Köpük’ün feneri artık yanıyor.") + "</p><p>Üç camı topladıktan sonra kulenin güneyindeki ahşap basamaklara çık. İskelede E ile Karaköy’e dönebilirsin. Ana macera kaldığı yerden devam eder.</p>");
  drawMap($("#map"));
}
