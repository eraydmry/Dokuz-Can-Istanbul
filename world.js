function tower(x, z) {
  const stone = stoneMap;
  towerMat = lam(16768689, { map: stone, emissiveMap: stone, emissive: 7492409 });
  const ring = (y, top, bottom, h, m) => {
    let o = mesh(new T.CylinderGeometry(top, bottom, h, 48), m.isMaterial ? m : lam(m), scene, x, y, z);
    o.castShadow = o.receiveShadow = true;
  };
  ring(11, 4.83, 5.24, 22, towerMat);
  let lower = towerMat.clone();
  let low = stoneMap.clone();
  low.repeat.set(7, 1.14);
  low.needsUpdate = true;
  lower.map = lower.emissiveMap = low;
  ring(2, 5.29, 5.4, 4, lower);
  for (let y of [4, 11, 17, 20.4, 22]) ring(y, 5.27, 5.34, 0.22, 12297353);
  ring(22.6, 5.78, 5, 0.9, 11573888);
  ring(23.21, 5.96, 5.96, 0.34, cream);
  ring(24.95, 4.98, 4.98, 3.4, towerMat);
  ring(26.79, 5.8, 5.4, 0.52, 4405557);
  ring(31.7, 0.075, 5.67, 9.55, 3293258);
  pole(x, 37, z, 0.065, 1.7, 13872473);
  ball(x, 36.9, z, 0.25, 0.25, 0.25, 15120199);
  for (let j = 0; j < 32; j++) {
    let a = j * TAU / 32;
    for (let y of [6, 13, 18.9, 21.42, 24.86]) {
      if (y < 21 && j % 2) continue;
      let r = y < 10 ? 5.17 : y < 17 ? 5.04 : y < 23 ? 4.93 : 5.01, X = x + sin(a) * r, Z = z + cos(a) * r, w = y > 23 ? 0.65 : 0.43;
      box(X, y, Z, w, y > 23 ? 2 : 1.16, 0.12, y > 23 ? 16757067 : 3747625, a, 0, 0, y > 23 ? bulb : matte);
      ball(X, y + (y > 23 ? 1 : 0.58), Z, w * 0.53, w * 0.61, w * 0.53, y > 23 ? 16755266 : 4206890, y > 23 ? bulb : matte);
    }
    box(x + sin(a) * 5.86, 23.91, z + cos(a) * 5.86, 0.058, 1, 0.058, steel, a);
    box(x + sin(a) * 5.86, 24.39, z + cos(a) * 5.86, 1.19, 0.079, 0.11, steel, a);
    box(x + sin(a) * 2.817, 31.7, z + cos(a) * 2.817, 0.068, 11.1, 0.084, 5398634, a, -0.528);
  }
  blocks.push(wall(x, z, 9.35, 9.35, 35));
  shade(x, z, 17, 17);
  flat(x, 1.78, z - 5.38, 2.9, 3.56, 16777215, stores[3], PI);
}
function pier(x) {
  box(x, -0.27, -41, 5, 0.46, 10.4, oak);
  for (let j = 0; j < 32; j++) box(x, -0.03, -36.15 - j * 0.32, 5, 0.06, 0.304, j % 2 ? 11897441 : 11171664);
  for (let j = 0; j < 4; j++) for (let k of [-1, 1]) {
    pole(x + k * 2.35, -0.34, -36.8 - j * 2.94, 0.118, 1.68, oak);
    pole(x + k * 2.35, 0.45, -36.8 - j * 2.94, 0.131, 0.136, cream);
  }
  flat(x - 3.9, 2.04, -35.42, 2.9, 0.73, 16777215, label(x < 0 ? "HALİÇ" : "KARAKÖY"));
  for (let k of [-1, 1]) pole(x - 3.9 + k * 1.22, 1, -35.47, 0.046, 2.17, steel);
}
function vapor() {
  let g = group(), wh = lam(16511450), dk = lam(2438202), ye = lam(16757034), rd = lam(red);
  const b = (x, y, z, w, h, d, m) => part(g, geom.cube, m, x, y, z, w, h, d);
  const p = (x, y, z, r, h, m) => part(g, geom.tube, m, x, y, z, r, h, r);
  orb(g, dk, 0, 0.2, 0, 12, 1.2, 3.4);
  orb(g, wh, 0, 0.8, 0, 11.67, 0.85, 3.28);
  for (let y of [1.71, 3.06]) {
    b(0, y, 0, 16.4, 1.35, 5.02, wh);
    b(0, y + 0.71, 0, 19.3, 0.135, 5.7, wh);
    for (let k of [-1, 1]) {
      b(0, y + 0.55, k * 2.76, 19, 0.082, 0.077, oak);
      for (let i = -10; i <= 10; i++) {
        b(i * 0.9, y, k * 2.745, 0.045, 1.3, 0.05, wh);
        if (abs(i) <= 8) b(i * 0.913, y + 0.05, k * 2.528, 0.73, 0.72, 0.067, i % 3 ? dk : bulb);
      }
    }
  }
  b(4, 4.44, 0, 4.86, 1.34, 4, wh);
  b(4, 4.64, 0, 5, 0.6, 4.07, dk);
  b(4, 5.16, 0, 5.23, 0.11, 4.27, woodMat);
  for (let j = -3; j <= 3; j++) {
    b(6.517, 4.65, j * 0.576, 0.05, 0.61, 0.064, wh);
    b(1.481, 4.65, j * 0.576, 0.05, 0.61, 0.064, wh);
    b(4 + j * 0.7, 4.65, 2.057, 0.064, 0.61, 0.043, wh);
    b(4 + j * 0.7, 4.65, -2.057, 0.064, 0.61, 0.043, wh);
  }
  p(-2, 5.26, 0, 0.86, 3, ye);
  p(-2, 6.63, 0, 0.872, 0.67, dk);
  p(-2, 5.96, 0, 0.874, 0.26, rd);
  for (let k of [-1, 1]) {
    for (let x of [-7, -4, 4, 7]) {
      part(g, new T.TorusGeometry(0.31, 0.081, 7, 20), rd, x, 3.02, k * 2.85);
      b(x, 3.32, k * 2.88, 0.118, 0.15, 0.11, wh);
      b(x, 2.72, k * 2.88, 0.118, 0.15, 0.11, wh);
    }
    b(0, 1, k * 2.99, 16, 0.106, 0.1, dk);
    for (let x of [-6, -4, 0, 2]) {
      orb(g, wh, x, 4.12, k * 1.74, 1.52, 0.34, 0.53);
      b(x, 4.21, k * 1.74, 2.38, 0.095, 1.03, rd);
    }
    for (let x = -8; x <= 8; x += 0.4) b(x, 4.06, k * 2.67, 0.022, 0.5, 0.025, wh);
    b(0, 4.31, k * 2.67, 16, 0.035, 0.035, dk);
  }
  for (let x of [-7, 6]) {
    p(x, 6, 0, 0.054, 5.2, dk);
    b(x, 7.43, 0, 0.068, 0.075, 2.33, dk);
  }
  part(g, geom.quad, flagMat, -8, 7.72, 0, 2, 1.32, 1);
  packParts(g);
  return g;
}
function bird(gull = true) {
  let g = group(), m = lam(gull ? 15263967 : pick([6580089, 4343889, 10130578]));
  orb(g, m, 0, 0, 0, 0.091, 0.102, 0.193);
  orb(g, m, 0, 0.092, -0.141, 0.074, 0.077, 0.085);
  orb(g, lam(13337385), 0, 0.079, -0.232, 0.026, 0.024, 0.067);
  let wings = [];
  for (let i of [-1, 1]) {
    let j = group(g);
    wings.push(j);
    orb(j, m, i * 0.178, 0, 0.01, 0.21, 0.029, 0.087);
    let o = orb(j, lam(gull ? 5527393 : 2500401), i * 0.419, 0, 0.083, 0.17, 0.021, 0.056);
    o.rotation.y = -i * 0.48;
  }
  return { g, wings };
}
function animateWorld(dt) {
  let camPos = cam.position;
  for (let [o, x, y, z, s] of lamps) {
    let d = hypot(camPos.x - x, camPos.z - z);
    o.visible = d < 42;
    if (o.visible) {
      o.position.set(x, y, z);
      o.quaternion.copy(cam.quaternion);
      o.scale.setScalar(s * (1 + night * 0.44));
    }
  }
  halo.opacity = 0.72 + 0.27 * night;
  lightPool.opacity = 0.14 + 0.32 * night;
  ferry.position.set(96 * sin(t * 0.025 + 2.82), -0.79 + 0.055 * sin(t), -65 + 5 * sin(t * 0.05));
  boat2.position.set(-100 * sin(t * 0.018 + 0.59), -0.76 + 0.068 * cos(t), -95);
  for (let [i, b] of gulls.entries()) {
    let a = t * (0.09 + 0.012 * (i % 7)) + i * 4, r = 12 + i % 5 * 4;
    b.g.position.set((i % 4 - 1.5) * 28 + r * sin(a), 6 + i % 9 * 1.45 + 1.44 * sin(3 * a), -38 + cos(a) * r);
    b.g.rotation.y = a - PI / 2;
    b.g.rotation.z = 0.24 * cos(a);
    b.wings[0].rotation.z = sin(5 * t + i) * 0.43 - 0.18;
    b.wings[1].rotation.z = -b.wings[0].rotation.z;
  }
  for (let [i, b] of pigeons.entries()) {
    if (player.y < 1 && !crouching && gap(player, b.g.position) < 2.7 || meowLeft > 1.3 && gap(player, b.g.position) < 7) b.fly = 2.45;
    b.fly = max(0, b.fly - dt);
    let f = b.fly > 0 ? sin(b.fly / 2.45 * PI) : 0;
    b.g.position.set(b.x + f * 4 * cos(i), 0.136 + f * 3.7 + 0.017 * sin(i + t * 9), b.z + f * 3 * sin(i));
    b.wings[0].rotation.z = f > 0 ? sin(t * 16) * 0.8 : -1.5;
    b.wings[1].rotation.z = -b.wings[0].rotation.z;
    b.g.rotation.y = i + sin(t * 2 + i) * 0.22;
  }
}
function makeWorld() {
  createMaterials();
  let id = 0;
  for (let x of [-45, -15, 15, 45]) for (let z of [-11, 13, 37, 61]) {
    if ((x === -15 || x === 45) && z === 13 || x === 15 && z === 37 || x === -45 && z === 61) continue;
    block(x, z, id++);
  }
  for (let x of [-45, -15, 15, 45]) {
    for (let z of [1, 25, 49]) {
      if (blocks.some((b) => b.x === x && b.z === z - 12) && blocks.some((b) => b.x === x && b.z === z + 12)) {
        box(x + 5, 10.73, z, 1.92, 0.16, 8.25, oak);
        wall(x + 5, z, 1.92, 8.25, 10.81, 10.65, false);
        line(x - 4, z, 0, 8, 6.5, true);
      }
    }
  }
  for (let x of [-30, 0, 30]) for (let z of [-11, 13, 37, 61]) {
    if (blocks.some((b) => b.x === x - 15 && b.z === z) && blocks.some((b) => b.x === x + 15 && b.z === z)) {
      box(x, 10.765, z + 4, 8.3, 0.11, 2, oak);
      wall(x, z + 4, 8.3, 2, 10.82, 10.7, false);
      line(x, z - 3, 1, 8, 7, true);
      line(x, z + 5, 1, 8, 5.2, false);
    }
  }
  tower(15, 37);
  for (let x = -69; x <= 69; x += 6) {
    for (let z of [-24, 76]) {
      if (z === -24) {
        if (x % 12 === 3 || x % 12 === -9) tree(x, z, 0.93);
        continue;
      }
      let h = 9 + rand() * 12;
      flat(x, h / 2, z, 6.02, h, 16777215, pick(facades), PI);
    }
    for (let k of [-1, 1]) {
      let h = 10 + rand() * 10;
      flat(k * 68, h / 2, x + 44, 6.1, h, 16777215, pick(facades), -k * PI / 2);
    }
  }
  for (let x = -60; x <= 60; x += 12) {
    streetlamp(x + 3, -33.9);
    if (abs(x) !== 36) bench(x, -33.4, PI);
    if (x % 24 === 0) line(x + 3, -34, 1, 12, 4.37, false);
    for (let z of [1, 25, 49, 72]) if (x % 24 === 0) {
      streetlamp(x + 2, z + 2.4);
      tree(x - 1.8, z + 2, 1.03);
    }
  }
  for (let x of [-15, 45, -45]) {
    let z = x === -45 ? 61 : 13;
    for (let i = -1; i <= 1; i++) for (let s of [-1, 1]) {
      tree(x + i * 8, z + s * 7, 1.37);
      bench(x + i * 8, z + s * 5, s === 1 ? PI : 0);
    }
    for (let i of [-1, 1]) {
      streetlamp(x + i * 9, z);
      flowers(x + i * 8, 0, z + 1, 0.48);
    }
    if (x === -15) {
      pole(x, 0.34, z, 2.62, 0.68, 11703929);
      pole(x, 0.7, z, 2.36, 0.07, 3900297);
      pole(x, 1.33, z, 0.3, 1.5, cream);
      pole(x, 1.88, z, 1.03, 0.19, cream);
      ball(x, 2.44, z, 0.34, 0.52, 0.34, 8483161);
      wall(x, z, 4.75, 4.75, 0.735);
      wall(x, z, 0.89, 0.89, 2.9);
    } else {
      for (let i of [-6, 6]) {
        cart(x + i, z);
        table(x + i, z + 2.7);
        table(x + i, z - 2.7);
      }
    }
  }
  for (let x of [-32, 38]) pier(x);
  for (let x of [-52, -21, 10, 52]) {
    cart(x, -26);
    table(x + 4, -26);
    table(x - 4, -26);
  }
  for (let x of [-58, -29, 1, 32, 59]) for (let z of [9, 33, 57]) {
    flowers(x - 2, 0, z, 0.45);
    if (x !== 1) table(x + 1, z);
  }
  for (let [x, z] of [[-7, -23], [21, -32], [48, -30], [-52, -32], [-22, 26], [34, 43], [-33, 17], [9, 29]]) {
    crate(x, z);
    crate(x + 1.24, z, 1.17);
    crate(x + 0.7, z - 1.21);
  }
  for (let x = -65; x < 66; x += 2) {
    box(x, -0.26, -36, 1.97, 0.54, 0.28, 11576978);
    if (x % 4 === 1) pole(x, 0.23, -35.59, 0.147, 0.46, steel);
  }
  for (let i = 0; i < 590; i++) box(rand() * 126 - 63, 0.021, rand() * 106 - 35, 0.05 + rand() * 0.08, 8e-3, 0.035 + rand() * 0.048, pick([12617030, 14265688, 8669236]), rand() * PI);
  flush();
  for (let a of glows) {
    let o = mesh(geom.quad, halo);
    lamps.push([o, ...a]);
  }
  ferry = vapor();
  boat2 = vapor();
  boat2.scale.setScalar(0.78);
  for (let i = 0; i < 19; i++) gulls.push(bird());
  for (let i = 0; i < 13; i++) {
    let b = bird(false);
    b.x = i === 0 ? -12.6 : (i < 7 ? -14 : 13) + rand() * 3;
    b.z = i === 0 ? 9.6 : (i < 7 ? 9 : -31) + rand() * 2;
    b.fly = 0;
    pigeons.push(b);
  }
}
