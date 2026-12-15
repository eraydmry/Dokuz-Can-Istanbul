const tramZ = 23.72, stops = [-60, -30, 0, 30, 60, 30, 0, -30];
let tram, tramLight, tramGlow, tramShadow, tramDir = 1, tramMotion = 0, tramStop = 0, onTram = false, boarding = 0, disembark = -3;
function makeTram() {
  for (let a of [-1, 1]) {
    box(0, 0.013, tramZ + a * 0.64, 134, 0.027, 0.12, 3683378);
    box(0, 0.034, tramZ + a * 0.64, 134, 0.017, 0.043, 11775408);
  }
  for (let x = -60; x <= 60; x += 15) {
    pole(x, 2.66, tramZ + 1.95, 0.072, 5.32, steel);
    box(x, 5.08, tramZ + 0.93, 0.052, 0.078, 2.15, steel);
    if (x % 30 === 0) {
      flat(x, 2.17, tramZ + 2.024, 0.54, 0.54, 16777215, label("T", "#99151a", "#ffdfbc", 104));
      flat(x, 2.17, tramZ + 1.876, 0.54, 0.54, 16777215, label("T", "#99151a", "#ffdfbc", 104), PI);
    }
  }
  box(0, 5, tramZ, 134, 0.022, 0.022, steel);
  flush();
  tram = group(scene, 0, 0, tramZ);
  let wine = lam(11542303), scarlet = lam(13706785), bone = lam(16769964), dark = lam(1647401), brass = lam(12953202), rubber = lam(2432539);
  let glass = new T.MeshStandardMaterial({ color: 3428443, emissive: 1777954, roughness: 0.25, metalness: 0.12, transparent: true, opacity: 0.53 });
  let name = label("GALATA", "#131f23", "#ffdfa3", 82), number = label("  34  ", "#a91f1b", "#ffe8b6", 91);
  let b = (x, y, z, w, h, d, m) => part(tram, geom.cube, m, x, y, z, w, h, d);
  b(0, 0.44, 0, 6.69, 0.34, 1.67, dark);
  b(0, 0.688, 0, 7.59, 0.24, 1.88, rubber);
  b(0, 1.144, 0, 7.37, 0.93, 1.95, wine);
  b(0, 1.672, 0, 7.48, 0.165, 2.035, bone);
  b(0, 2.931, 0, 7.54, 0.34, 2.04, wine);
  b(0, 3.131, 0, 7.76, 0.142, 2.2, brass);
  b(0, 3.21, 0, 7.84, 0.089, 2.24, dark);
  b(0, 3.33, 0, 5.72, 0.18, 1.64, woodMat);
  for (let a of [-1, 1]) {
    for (let x of [-2.15, 2.15]) {
      let wheel = part(tram, geom.tube, dark, x, 0.34, a * 0.69, 0.34, 0.27, 0.34);
      wheel.rotation.x = PI / 2;
      part(tram, geom.tube, brass, x, 0.34, a * 0.84, 0.126, 0.04, 0.126).rotation.x = PI / 2;
    }
    for (let x = -3; x <= 3; x++) {
      b(x, 2.25, a * 0.97, 0.84, 1.02, 0.04, glass);
      b(x, 2.25, a * 0.966, 0.903, 0.053, 0.085, woodMat);
      b(x, 1.154, a * 0.977, 0.88, 0.65, 0.062, scarlet);
      b(x, 1.7, a * 0.58, 0.62, 0.34, 0.57, woodMat);
      b(x, 2.74, a * 0.54, 0.55, 0.048, 0.28, bulb);
    }
    for (let i = 0; i <= 7; i++) b(i - 3.5, 2.256, a * 0.969, 0.115, 1.12, 0.116, woodMat);
    for (let yy of [0.82, 1.49, 2.81, 3.05]) b(0, yy, a * 1.022, 7.41, 0.035, 0.038, brass);
    part(tram, geom.quad, number, 0, 1.16, a * 1.019, 1.32, 0.48, 1).rotation.y = a < 0 ? PI : 0;
    part(tram, geom.quad, name, 0, 2.931, a * 1.033, 1.17, 0.244, 1).rotation.y = a < 0 ? PI : 0;
    b(a * 3.59, 2.25, 0, 0.064, 1.087, 1.91, glass);
    for (let k of [-1, 1]) {
      b(a * 3.61, 2.25, 0.91 * k, 0.173, 1.13, 0.142, woodMat);
      b(a * 3.61, 2.25, 0.349 * k, 0.092, 1.13, 0.083, woodMat);
      b(a * 3.82, 0.72, 0.65 * k, 0.089, 0.88, 0.067, dark);
    }
    b(a * 3.8, 0.38, 0, 0.18, 0.196, 2.2, dark);
    b(a * 3.92, 0.63, 0, 0.23, 0.16, 1.22, rubber);
    part(tram, geom.quad, name, 3.784 * a, 2.936, 0, 1.51, 0.26, 1).rotation.y = a * PI / 2;
    part(tram, geom.tube, brass, 3.73 * a, 1.31, 0, 0.203, 0.145, 0.203).rotation.z = PI / 2;
    orb(tram, bulb, 3.82 * a, 1.31, 0, 0.051, 0.164, 0.164);
  }
  b(0, 3.47, 0, 1.42, 0.16, 0.72, dark);
  b(-1, 4.25, 0, 2.59, 0.057, 0.074, dark).rotation.z = -0.62;
  tramShadow = mesh(geom.quad, occlusion, tram, 0, 0.046, 0);
  tramShadow.scale.set(11, 3.9, 1);
  tramShadow.rotation.x = -PI / 2;
  tramGlow = mesh(geom.quad, halo, tram);
  packParts(tram);
  tramLight = new T.PointLight(16758894, 4.1, 6);
  tram.add(tramLight);
}
function transit(dt) {
  let k = (t + 20) % 80, j = floor(k / 10), a = stops[j], b = stops[(j + 1) % 8], u = clamp((k % 10 - 3) / 7);
  tramDir = Math.sign(b - a);
  tramMotion = sin(PI * u);
  tram.position.x = mix(a, b, u * u * (3 - 2 * u));
  if (j !== tramStop && gap(player, tram.position) < 35) {
    chime(966);
    chime(966, 0.24);
  }
  tramStop = j;
  tramLight.position.set(4.34 * tramDir, 1.3, 0);
  tramGlow.position.set(3.98 * tramDir, 1.31, 0);
  tramGlow.scale.setScalar(1.54);
  tramGlow.quaternion.copy(cam.quaternion);
  if (onTram) {
    if (jumpBuffer > 0 && t - boarding > 0.62) {
      exitTram();
      return;
    }
    let l = clamp((t - boarding) / 0.61);
    player.x = mix(onTram.x, tram.position.x + 2.1, l);
    player.z = mix(onTram.z, tramZ, l);
    player.y = mix(onTram.y, 3.44, l) + 0.9 * sin(l * PI);
    heading += angle(-tramDir * PI / 2 - heading) * min(1, dt * 8);
    grounded = false;
    vx = vz = vy = speed = jumpBuffer = 0;
  }
}
function enterTram() {
  onTram = { ...player };
  boarding = t;
  sitting = false;
  state.rides++;
  announce("Boşluk veya E ile tramvaydan in.", 3);
  chime(740);
}
function exitTram() {
  disembark = t;
  onTram = false;
  vy = 2.82;
  grounded = false;
  player.z = tramZ + 1.68;
  player.y = 3.47;
  jumpBuffer = 0;
  announce("İyi yolculuklar, Pati!", 2);
}
function tramNear() {
  return abs(player.z - tramZ) < 2.52 && abs(player.x - tram.position.x) < 4.64 && player.y < 1.7 && t - disembark > 1.2;
}
