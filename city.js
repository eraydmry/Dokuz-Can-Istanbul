const blocks = [], solids = [], ledges = [], lamps = [], gulls = [], pigeons = [], sails = [], glows = [], batch = /* @__PURE__ */ new Map(), steel = 2241078, cream = 15324595, red = 12069666, oak = 9656116;
let ferry, boat2, towerMat, flock = [], flagMat, bulb, halo, occlusion, lightPool, facades, stores, signM, leafGeo, leafM;
const point = (x, z, y = 0) => ({ x, y, z }), gap = (a, b) => hypot(a.x - b.x, a.z - b.z);
function wall(x, z, w, d, h, b = 0, hard = true) {
  let v = { x, z, w, d, h, b, hard, x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 };
  ledges.push(v);
  if (hard) solids.push(v);
  return v;
}
function inside(x, z, q, r = 0) {
  return x >= q.x0 - r && x <= q.x1 + r && z >= q.z0 - r && z <= q.z1 + r;
}
function floorAt(x, z, y = 30) {
  let h = 0;
  for (let q of ledges) if (q.h > h && q.h <= y && inside(x, z, q, 0.055)) h = q.h;
  return h;
}
const matte = lam(16777215), obj = new T.Object3D(), tint = new C();
function put(g, m, col, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
  let k = g.id + ":" + m.id;
  let arr = batch.get(k);
  if (!arr) batch.set(k, arr = { g, m, v: [] });
  obj.position.set(x, y, z);
  obj.scale.set(w, h, d);
  obj.rotation.set(rx, ry, rz, "YXZ");
  obj.updateMatrix();
  arr.v.push([obj.matrix.clone(), col]);
}
function box(x, y, z, w, h, d, c, ry = 0, rx = 0, rz = 0, m = matte) {
  if (m === matte && [oak, 12946780, 11237196, 13078623, 6833199, 7097141, 11171664, 11897441].includes(c)) {
    m = woodMat;
    c = c === oak ? 15847342 : 16775389;
  } else if (m === matte && c === steel) {
    m = trimMat;
    c = 9872812;
  }
  put(geom.cube, m, c, x, y, z, w, h, d, rx, ry, rz);
}
function ball(x, y, z, w, h, d, c, m = matte) {
  put(geom.sphere, m, c, x, y, z, w, h, d);
}
function pole(x, y, z, r, h, c, m = matte) {
  put(geom.tube, m, c, x, y, z, r, h, r);
}
function flat(x, y, z, w, h, c, m, ry = 0, rx = 0) {
  put(geom.quad, m, c, x, y, z, w, h, 1, rx, ry);
}
function shade(x, z, w, d, y = 0.012) {
  flat(x, y, z, w, d, 16777215, occlusion, 0, -PI / 2);
}
function glow(x, y, z, size) {
  glows.push([x, y, z, size]);
}
function flush() {
  for (let { g, m, v } of batch.values()) {
    let o = new T.InstancedMesh(g, m, v.length);
    v.forEach(([a, c], i) => {
      o.setMatrixAt(i, a);
      o.setColorAt(i, tint.set(c));
    });
    o.castShadow = o.receiveShadow = !m.transparent && !m.isMeshBasicMaterial;
    o.frustumCulled = false;
    scene.add(o);
  }
  batch.clear();
}
function atlas(texture, x, y, w, h, lit) {
  let a = texture.clone();
  a.offset.set(x + 2e-3, y + 3e-3);
  a.repeat.set(w - 4e-3, h - 6e-3);
  a.needsUpdate = true;
  let m = lam(16777215, { map: a, emissiveMap: a, emissive: new C().setScalar(lit) });
  return m;
}
function label(str, bg = "#184558", fg = "#ffebbe", size = 64) {
  let a = canvasTex(512, 128, (c) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, 512, 128);
    c.strokeStyle = fg;
    c.lineWidth = 4;
    c.strokeRect(7, 7, 498, 114);
    c.font = "800 " + size + "px Sans";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = fg;
    c.fillText(str, 256, 66, 476);
  });
  return lam(16777215, { map: a, emissiveMap: a, emissive: 5592405 });
}
let vineMat, roofMat, woodMat, wallMat, trimMat, barkMat, flowerMat, stoneMap;
function createMaterials() {
  vineMat = lam(16777215, { map: tex.vine, side: T.DoubleSide, alphaTest: 0.4, emissiveMap: tex.vine, emissive: 3748152 });
  tex.roof.wrapS = tex.roof.wrapT = T.RepeatWrapping;
  tex.roof.repeat.set(6, 6);
  roofMat = new T.MeshStandardMaterial({ map: tex.roof, bumpMap: tex.roof, bumpScale: 0.034, roughness: 0.84 });
  woodMat = atlas(tex.extra, 0, 0.5, 0.5, 0.5, 0.05);
  wallMat = atlas(tex.extra, 0.5, 0.5, 0.5, 0.5, 0.06);
  trimMat = atlas(tex.extra, 0.5, 0, 0.5, 0.5, 0.06);
  barkMat = atlas(tex.extra, 0, 0.5, 0.5, 0.5, 0.02);
  barkMat.map.rotation = PI / 2;
  barkMat.map.center.set(0.5, 0.5);
  stoneMap = canvasTex(640, 640, (c, w, h) => {
    let a = tex.extra.image;
    c.drawImage(a, 0, a.height / 2, a.width / 2, a.height / 2, 0, 0, w, h);
  });
  stoneMap.wrapS = stoneMap.wrapT = T.RepeatWrapping;
  stoneMap.repeat.set(7, 5);
  stoneMap.anisotropy = 4;
  let blossoms = canvasTex(256, 256, (c) => {
    for (let i = 0; i < 110; i++) {
      let a = rand() * TAU, R = rand() ** 0.65 * 104, x = 128 + cos(a) * R, y = 128 + sin(a) * R;
      let v = 42 + rand() * 56;
      for (let j = 0; j < 5; j++) {
        c.beginPath();
        c.ellipse(x + cos(j * 1.26) * 8, y + sin(j * 1.26) * 8, 10, 7, j * 1.26, 0, TAU);
        c.fillStyle = "hsl(28,23%," + (v + rand() * 10) + "%)";
        c.fill();
      }
      c.beginPath();
      c.arc(x, y, 3, 0, TAU);
      c.fillStyle = "#ffdc8c";
      c.fill();
    }
  });
  flowerMat = lam(16777215, { map: blossoms, side: T.DoubleSide, alphaTest: 0.45 });
  matte.onBeforeCompile = (s) => {
    s.uniforms.details = { value: tex.road };
    s.vertexShader = "varying vec3 surfacePos;\n" + s.vertexShader.replace("#include <project_vertex>", `
 vec4 sp=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 sp=instanceMatrix*sp;
 #endif
 surfacePos=(modelMatrix*sp).xyz;
 #include <project_vertex>`);
    s.fragmentShader = "uniform sampler2D details;varying vec3 surfacePos;\n" + s.fragmentShader.replace("#include <color_fragment>", `
 #include <color_fragment>
 vec2 p=vec2(surfacePos.x+surfacePos.z*.75,surfacePos.y+surfacePos.z*.65-surfacePos.x*.36);
 float noise=texture2D(details,p*.43).g;
 diffuseColor.rgb*=.67+clamp(noise*2.4,0.,.73);
 diffuseColor.rgb*=.62+.38*smoothstep(.01,.39,surfacePos.y);
 `);
  };
  facades = [0, 1, 2, 3].map((i) => atlas(tex.houses, i * 0.25, 0, 0.25, 1, 0.09));
  stores = [0, 1, 2, 3].map((i) => atlas(tex.shops, i % 2 * 0.5, i < 2 ? 0.5 : 0, 0.5, 0.5, i === 3 ? 0.11 : 0.59));
  bulb = basic(16769441);
  halo = basic(16764804, { map: tex.glow, transparent: true, blending: T.AdditiveBlending, depthWrite: false });
  occlusion = basic(16777215, { map: tex.shadow, transparent: true, depthWrite: false, opacity: 0.86 });
  lightPool = basic(16757069, { map: tex.shadow.clone(), transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: 0.18 });
  lightPool.map = radial([[0, "#ffdaac"], [1, "#ffb67700"]]);
  signM = ["KARAKÖY", "GALATA", "ŞİŞHANE", "KULE ÇIKMAZI", "YELDEĞİRMENİ", "SERDAR-I EKREM", "BANKALAR", "KÖPRÜALTI"].map((a) => label(a, "#82242a"));
  let flag = canvasTex(384, 256, (c) => {
    c.fillStyle = "#cf1323";
    c.fillRect(0, 0, 384, 256);
    c.fillStyle = "white";
    c.beginPath();
    c.arc(136, 128, 65, 0, TAU);
    c.fill();
    c.fillStyle = "#cf1323";
    c.beginPath();
    c.arc(152, 128, 52, 0, TAU);
    c.fill();
    c.fillStyle = "#fff";
    c.beginPath();
    for (let j = 0; j < 10; j++) {
      let r = j % 2 ? 13 : 33;
      c.lineTo(224 - cos(j * PI / 5) * r, 128 + sin(j * PI / 5) * r);
    }
    c.closePath();
    c.fill();
  });
  flagMat = lam(16777215, { map: flag, side: T.DoubleSide, emissiveMap: flag, emissive: 5592405 });
  leafGeo = new T.PlaneGeometry(1, 1);
  let leaves = canvasTex(256, 256, (c) => {
    for (let i = 0; i < 520; i++) {
      let angle = rand() * TAU, l = rand() ** 0.55 * 110, x = 128 + cos(angle) * l, y = 128 + sin(angle) * l;
      c.fillStyle = "hsl(76, " + (28 + rand() * 40) + "%, " + (19 + rand() * 51) + "%)";
      c.beginPath();
      c.ellipse(x, y, 4 + rand() * 6, 2 + rand() * 3, rand() * PI, 0, TAU);
      c.fill();
    }
  });
  leafM = lam(16777215, { map: leaves, alphaTest: 0.45, side: T.DoubleSide });
}
function crate(x, z, h = 0.84, y = 0, w = 1.23) {
  wall(x, z, w, w, y + h, y);
  box(x, y + h / 2, z, w - 0.06, h - 0.05, w - 0.06, 6833199);
  for (let i = 0; i < 4; i++) {
    let a = i * PI / 2, X = x + sin(a) * w / 2, Z = z + cos(a) * w / 2;
    for (let j = 0; j < 4; j++) box(X, y + h * (j + 0.5) / 4, Z, w, h * 0.22, 0.05, j % 2 ? 12946780 : 11237196, a);
    for (let s of [-1, 1]) box(X + cos(a) * s * w * 0.42, y + h * 0.5, Z - sin(a) * s * w * 0.42, 0.092, h, 0.095, oak, a);
  }
  for (let j = -2; j < 3; j++) box(x + w * j * 0.19, y + h, z, w * 0.18, 0.03, w, 13078623);
  shade(x, z, w * 1.7, w * 1.7, y + 0.014);
}
function flowers(x, y, z, r = 0.24) {
  pole(x, y + r * 0.64, z, r, r * 1.26, 13993064, wallMat);
  pole(x, y + r * 1.2, z, r * 1.1, r * 0.23, 13399889);
  for (let i = 0; i < 4; i++) {
    let a = i * 1.57;
    put(leafGeo, leafM, 11320961, x, y + r * 1.98, z, r * 2.8, r * 2.5, 1, 0.23, a);
  }
  let c = pick([14555992, 16772547, 11796793]);
  for (let j = 0; j < 6; j++) {
    let a = j * 2.4, X = x + sin(a) * r * 0.81, Y = y + r * (2.35 + rand() * 0.9), Z = z + cos(a) * r * 0.81;
    for (let k = 0; k < 2; k++) put(leafGeo, flowerMat, c, X, Y, Z, r * 1.4, r * 1.16, 1, -0.55, a + k * 1.57, 0);
  }
}
function tree(x, z, s = 1) {
  wall(x, z, 0.55, 0.55, 4);
  shade(x, z, s * 6, s * 5);
  pole(x, 1.7 * s, z, 0.2 * s, 3.4 * s, 8810077, barkMat);
  for (let i = 0; i < 8; i++) {
    let a = i * 2.4, r = (0.6 + rand()) * s, Y = 3.25 * s + rand() * 1.6 * s;
    put(geom.tube, matte, 5982264, x + sin(a) * r * 0.55, Y * 0.75, z + cos(a) * r * 0.55, 0.075 * s, 2.3 * s, 0.075 * s, 0.62, a);
    for (let j = 0; j < 6; j++) put(leafGeo, leafM, pick([10070630, 11712890, 15059847, 8098395]), x + sin(a) * r, Y + rand() * 0.94, z + cos(a) * r, 2.4 * s, 2.3 * s, 1, rand() * PI, rand() * PI, rand() * PI);
  }
}
function streetlamp(x, z) {
  wall(x, z, 0.32, 0.32, 3.6);
  shade(x, z, 1.1, 1.1);
  for (let [y, r, h] of [[0.19, 0.17, 0.38], [0.45, 0.115, 0.24], [1.7, 0.061, 2.8], [2.86, 0.13, 0.12], [3, 0.245, 0.07], [3.51, 0.27, 0.09], [3.6, 0.18, 0.1], [3.73, 0.055, 0.23]]) pole(x, y, z, r, h, steel);
  pole(x, 3.25, z, 0.188, 0.46, 16777215, bulb);
  glow(x, 3.25, z, 2.75);
  for (let i = 0; i < 4; i++) pole(x + cos(i * PI / 2) * 0.19, 3.25, z + sin(i * PI / 2) * 0.19, 0.016, 0.48, steel);
  flat(x, 0.018, z, 5, 5, 16777215, lightPool, 0, -PI / 2);
}
function bench(x, z, ang = 0) {
  const b = (i, j, k, w, h, d, c) => box(x + i * cos(ang) + k * sin(ang), j, z - i * sin(ang) + k * cos(ang), w, h, d, c, ang);
  for (let i = 0; i < 5; i++) b(0, 0.53, (i - 2) * 0.13, 2, 0.08, 0.115, oak);
  for (let i = 0; i < 3; i++) b(0, 0.72 + i * 0.145, -0.285, 2, 0.117, 0.07, oak);
  for (let s of [-0.8, 0.8]) {
    b(s, 0.52, -0.28, 0.06, 1.04, 0.06, steel);
    b(s, 0.25, 0.22, 0.06, 0.5, 0.06, steel);
    b(s, 0.47, 0, 0.075, 0.075, 0.67, steel);
  }
  wall(x, z, ang === PI / 2 ? 0.65 : 2, ang === PI / 2 ? 2 : 0.65, 0.57);
  shade(x, z, 2.9, 1.3);
}
function table(x, z) {
  pole(x, 0.38, z, 0.05, 0.76, steel);
  pole(x, 0.75, z, 0.47, 0.065, oak);
  pole(x, 0.06, z, 0.29, 0.07, steel);
  wall(x, z, 0.82, 0.82, 0.79);
  shade(x, z, 1.45, 1.45);
  for (let s of [-1, 1]) {
    pole(x + s * 0.25, 0.802, z, 0.095, 0.026, cream);
    pole(x + s * 0.25, 0.88, z, 0.048, 0.14, 10565919);
    pole(x + s * 0.25, 0.95, z, 0.052, 0.016, 15962700);
    let a = x + s * 0.8;
    pole(a, 0.41, z, 0.24, 0.08, oak);
    for (let j of [-1, 1]) for (let k of [-1, 1]) pole(a + 0.133 * j, 0.2, z + k * 0.133, 0.025, 0.4, oak);
    wall(a, z, 0.44, 0.44, 0.45);
  }
}
function cart(x, z) {
  wall(x, z, 2, 1.05, 1.23);
  wall(x, z, 2.38, 1.36, 2.24, 2, false);
  box(x, 0.84, z, 1.9, 0.77, 1, red);
  box(x, 1.24, z, 2.12, 0.09, 1.13, cream);
  flat(x, 0.87, z + 0.51, 1.56, 0.39, 16777215, label("S İ M İ T", "#b22a1f"));
  for (let i of [-1, 1]) for (let j of [-1, 1]) {
    box(x + i * 0.9, 1.62, z + j * 0.46, 0.052, 0.84, 0.053, red);
    put(geom.tube, matte, steel, x + i * 0.74, 0.34, z + j * 0.53, 0.34, 0.1, 0.34, PI / 2);
    put(geom.tube, matte, cream, x + i * 0.74, 0.34, z + j * 0.53, 0.25, 0.108, 0.25, PI / 2);
  }
  for (let i = -5; i <= 5; i++) box(x + i * 0.215, 2.09, z, 0.217, 0.25, 1.36, i % 2 ? cream : red);
  const ring = new T.TorusGeometry(0.12, 0.034, 7, 18);
  for (let i = 0; i < 21; i++) put(ring, matte, i % 2 ? 14190390 : 12080159, x + (i % 5 - 2) * 0.31, 1.33 + floor(i / 10) * 0.075, z + (floor(i / 5) % 2 - 0.5) * 0.36, 1, 1, 1, PI / 2);
  shade(x, z, 3, 2);
}
function line(x, z, axis, length, height, cloth) {
  for (let i = 0; i < 12; i++) {
    let u = (i + 0.5) / 12, y = height - sin(u * PI) * 0.84, X = x + axis * (u - 0.5) * length, Z = z + (1 - axis) * (u - 0.5) * length;
    box(X, y, Z, length / 12 + 0.014, 0.024, 0.024, steel, axis ? 0 : -PI / 2, 0, -cos(u * PI) * 2.6 / length);
    if (cloth && i > 1 && i < 10 && i % 2) {
      let m = pick([15653295, 8943774, 14706765, 4818585]);
      box(X, y - 0.59, Z, 1, 1.24, 0.038, m, axis ? 0 : PI / 2, 0.12);
    }
    if (!cloth) {
      pole(X, y - 0.088, Z, 0.022, 0.19, steel);
      ball(X, y - 0.21, Z, 0.069, 0.096, 0.069, 16777215, bulb);
      glow(X, y - 0.21, Z, 0.84);
    }
  }
}
function block(x, z, id) {
  blocks.push(wall(x, z, 22, 16, 10.8));
  box(x, 5.34, z, 21.98, 10.68, 15.98, 9204831);
  box(x, 10.72, z, 22.28, 0.155, 16.27, 9455405);
  flat(x, 10.804, z, 22.28, 16.27, 16777215, roofMat, 0, -PI / 2);
  for (let s of [-1, 1]) {
    box(x + 10.91 * s, 10.827, z, 0.15, 0.09, 16.24, 10438694);
    for (let i = 0; i < 3; i++) box(x + 10.85 * s, 11.1 + i * 0.14, z - 5, 0.85, 0.055, 0.072, steel);
    pole(x + 10.85 * s, 11.95, z - 5, 0.024, 2.42, steel);
  }
  for (let i of [-7, 7]) {
    shade(x + i, z + 2, 2.28, 2.12, 10.823);
    pole(x + i, 12.45, z + 2, 0.13, 0.64, 5649195);
    pole(x + i, 12.79, z + 2, 0.21, 0.11, steel);
  }
  if (id % 3 === 0) {
    for (let i = -2; i <= 2; i++) flowers(x + 9, 10.81, z + i * 1.11, 0.39);
  }
  for (let i of [-7, 7]) {
    box(x + i, 11.45, z + 2, 0.82, 1.3, 0.82, 13413006, 0, 0, 0, wallMat);
    box(x + i, 12.13, z + 2, 0.96, 0.11, 0.96, 5650480);
    wall(x + i, z + 2, 0.85, 0.85, 12.19, 10.8);
  }
  for (let k = 0; k < 4; k++) {
    let a = k * PI / 2, dx = Math.round(sin(a)), dz = Math.round(cos(a)), L = k % 2 ? 16 : 22, n = k % 2 ? 3 : 4, W = L / n;
    for (let i = 0; i < n; i++) {
      let u = W * (i - (n - 1) / 2), X = x + dx * 11 + dz * u, Z = z + dz * 8 - dx * u;
      let b = (l, y, r, w, h, d, c, rx = 0) => box(X + dz * l + dx * r, y, Z - dx * l + dz * r, w, h, d, c, a, rx);
      let f = (l, y, r, w, h, m, c = 16777215) => flat(X + dz * l + dx * r, y, Z - dx * l + dz * r, w, h, c, m, a);
      let type = (id * 3 + i + k * 3) % 4, shop = (id + i + k) % 3 === 0 ? (i + id) % 3 : 3;
      if (k === 2 && x === 15 && z === -11 && i === 3) shop = 0;
      f(0, 1.53, 0.014, W, 3.06, stores[shop]);
      f(0, 6.85, 0.017, W, 7.6, facades[type], pick([16777215, 15260635, 16775661, 14935003]));
      b(0, 0.09, 0.055, W, 0.17, 0.12, 7955278);
      b(0, 3.07, 0.075, W, 0.14, 0.18, cream);
      b(-W * 0.49, 5.28, 0.065, 0.095, 10.56, 0.11, steel);
      for (let yy of [5.62, 8.14, 10.58]) b(0, yy, 0.053, W, 0.089, 0.15, 13481884);
      if (shop !== 3) {
        let c = [1463393, red, 3301460][shop];
        for (let j = -6; j <= 6; j++) b(j * 0.385, 2.96, 0.735, 0.387, 0.084, 1.57, j % 2 ? c : 15785656, 0.225);
        b(0, 2.71, 1.47, 5.02, 0.2, 0.058, c);
        if ((i + id + k) % 2 === 0 || z === -11 && k % 2 === 1) {
          flat(X + dx * 1.53, 2.79, Z + dz * 1.53, 5.08, 1.68, 15377574, vineMat, a, 0.06);
          flat(X + dx * 1.21, 2.93, Z + dz * 1.21, 4.62, 1.21, 15910333, vineMat, a, -0.42);
        }
        wall(X + dx * 0.75, Z + dz * 0.75, dx ? 1.52 : 5, dz ? 1.52 : 5, 2.95, 2.65, false);
        flat(X + dx * 0.48, 0.019, Z + dz * 0.48, 5.4, 3, 16777215, lightPool, a, -PI / 2);
        glow(X + dx * 0.18, 2.15, Z + dz * 0.18, 1.68);
      } else if (rand() < 0.42) flowers(X + dx * 0.41, 0, Z + dz * 0.41, 0.3);
      if (type === 0 || type === 2) {
        let y = type === 0 ? 5.65 : 8.18;
        if ((i + k + id) % 3 === 0) flat(X + dx * 1.08, y + 0.25, Z + dz * 1.08, 4.73, 2.15, 16764141, vineMat, a, 0.045);
        b(0, y, 0.47, W * 0.86, 0.14, 0.98, cream);
        b(0, y + 0.81, 0.93, W * 0.86, 0.062, 0.062, steel);
        for (let j = -8; j <= 8; j++) b(j * 0.29, y + 0.4, 0.93, 0.036, 0.81, 0.036, steel);
        wall(X + dx * 0.48, Z + dz * 0.48, dx ? 0.96 : 4.7, dz ? 0.96 : 4.7, y + 0.07, y - 0.08, false);
      }
      if (i === 0) {
        f(-1.65, 2.26, 0.147, 1.76, 0.44, signM[id % 8]);
        if (k === 0 && id % 2 === 0) f(0, 4.81, 0.25, 1.94, 1.32, flagMat);
      }
    }
  }
  // The northern scaffold is a continuous path from the pavement to the roof.
  for (let j = 0; j < 9; j++) {
    let X = x - 8 + j * 1.92, Z = z - 9.27, Y = (j + 1) * 1.2;
    if (j === 0) {
      crate(X, Z, Y, 0, 1.65);
      ledges.at(-1).climb = 1;
      continue;
    }
    box(X, Y - 0.07, Z, 1.97, 0.14, 1.95, oak);
    wall(X, Z, 1.97, 1.95, Y, Y - 0.14, false).climb = j + 1;
    for (let l of [-0.83, 0.83]) for (let k of [-0.84, 0.84]) pole(X + l, Y / 2, Z + k, 0.038, Y, 5325884);
    box(X, Y - 0.26, Z, 1.92, 0.12, 1.72, 7097141);
  }
  shade(x, z, 32, 24);
}
