function detailedEyes(eye) {
  let g = new T.SphereGeometry(1, 36, 24), p = g.attributes.position, colors = [];
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    let r = hypot(x, y), a = atan2(y, x);
    let vein = 0.82 + rand() * 0.29 + 0.095 * sin(a * 49 + sin(a * 7) * 2);
    let v = new C(12109673).lerp(new C(3635788), clamp((r - 0.35) * 1.8)).lerp(new C(1455650), clamp((r - 0.76) * 5));
    v.multiplyScalar(vein * (0.95 - y * 0.56));
    colors.push(v.r, v.g, v.b);
    p.setY(i, y * (1 - 0.43 * x * x));
  }
  g.computeVertexNormals();
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  part(eye, g, new T.MeshPhongMaterial({ vertexColors: true, shininess: 70, specular: 7827030 }), 0, 0, -6e-3, 0.034, 0.025, 0.013);
  let pupil = orb(eye, new T.MeshPhongMaterial({ color: 329476, shininess: 110, specular: 6447711 }), 0, 1e-3, -0.017, 0.011, 0.022, 5e-3);
  orb(eye, basic(16776696), -9e-3, 9e-3, -0.021, 4e-3, 4e-3, 2e-3);
  orb(eye, basic(16774620), -1e-3, 0.012, -0.022, 19e-4, 19e-4, 2e-3);
  return pupil;
}
function earShape(ear, s, base, stripe) {
  let pos = [], col = [], uv = [], idx = [], n = 26, h = 18;
  for (let j = 0; j <= h; j++) for (let i = 0; i <= n; i++) {
    let v = j / h, u = i / n, ang = u * TAU, a = cos(ang), b = sin(ang), r = (1 - v) ** 0.72;
    let x = 0.067 * r * a + s * (v * 0.044 - 0.016), y = 0.144 * v - 0.031, z = 0.039 * r * b + 0.015 * v;
    let inner = clamp((-b - 0.45) * 5) * clamp((0.965 - v) * 15);
    z += 0.028 * inner * r;
    let color = base.clone().lerp(stripe, 0.18 + 0.4 * v).lerp(new C(12547686), inner * 0.94);
    if (inner > 0.15) color.multiplyScalar((0.46 + v * 0.74) * (0.86 + rand() * 0.36));
    if (b < 0 && b > -0.55) color.lerp(new C(16766101), 0.5);
    pos.push(x, y, z);
    col.push(color.r, color.g, color.b);
    uv.push(u, v);
    let k = j * (n + 1) + i;
    if (i < n && j < h) idx.push(k, k + n + 1, k + 1, k + 1, k + n + 1, k + n + 2);
  }
  let g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  part(ear, g, lam(16777215, { vertexColors: true, side: T.DoubleSide }), 0, 0, 0);
}
function muzzle(head, milk, ink) {
  for (let s of [-1, 1]) {
    let lip = new T.QuadraticBezierCurve3(new V(0, -0.061, -0.152), new V(s * 0.022, -0.086, -0.144), new V(s * 0.057, -0.063, -0.137));
    mesh(new T.TubeGeometry(lip, 9, 18e-4, 4, false), lam(6173734), head);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) {
      let x = 0.023 + 9e-3 * i + 4e-3 * (j % 2), y = -0.042 - 8e-3 * j, d = 0.041 * sqrt(max(0, 1 - ((x - 0.031) / 0.043) ** 2 - ((y + 0.047) / 0.03) ** 2));
      orb(head, lam(9134150), s * x, y, -0.12 - d, 16e-4, 15e-4, 16e-4);
    }
    orb(head, lam(5976100), s * 0.012, -0.031, -0.17, 45e-4, 26e-4, 15e-4).rotation.z = -s * 0.27;
  }
  let g = new T.SphereGeometry(1, 24, 14), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let y = p.getY(i);
    p.setX(i, p.getX(i) * (0.76 + 0.42 * y));
    p.setY(i, y > 0.35 ? 0.35 + (y - 0.35) * 0.36 : y);
  }
  g.computeVertexNormals();
  part(head, g, lam(13332837), 0, -0.029, -0.16, 0.028, 0.016, 0.011);
  orb(head, lam(8538166), 0, -0.05, -0.152, 19e-4, 0.011, 2e-3);
}
