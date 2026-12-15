const coats = [
  [15046729, 8863518, 16771528],
  [4736843, 1447972, 15130066],
  [11903376, 4602937, 16773082],
  [15263706, 11835521, 16775142],
  [10582096, 3350817, 15189398]
];
function cat(kind = 0, hero = false) {
  const root = group(), body = group(root), head = group(body, 0, 0.487, -0.319), tail = group(body, 0, 0.408, 0.324);
  const [base, stripe, white] = coats[kind].map((c) => new C(c)), fur = lam(16777215, { vertexColors: true, side: T.DoubleSide }), milk = lam(coats[kind][2]), ink = lam(1708049), leather = lam(hero ? 25452 : 11286323), gold = new T.MeshStandardMaterial({ color: 16758846, roughness: 0.27, metalness: 0.34, emissive: 6631680 });
  const eyes = [], ears = [], legs = [], bones = [], pupils = [];
  function coat(p, x, y, z, w, h, d, type = "leg") {
    let g = new T.SphereGeometry(1, hero ? type === "solid" ? 20 : 56 : 18, hero ? type === "solid" ? 14 : 42 : 14), ps = g.attributes.position, cols = [];
    let hairs = [], hairC = [];
    for (let i = 0; i < ps.count; i++) {
      let a = ps.getX(i), b = ps.getY(i), c = ps.getZ(i), X = a * w, Y = b * h, Z = c * d;
      let s = cos(b * 12 + 2 * a + c), light = clamp(-b * 3 - 1.8);
      if (type === "body") {
        let f = 1 - 0.069 * cos(c * 6);
        X *= f;
        Y *= f;
        Y += 0.024 * c + 0.022 * cos(c * 4);
        s = sin(c * 24 + sin(a * 7) * 0.94 + b * 3 + sin(b * 9) * 0.48 + rand() * 0.35);
        light = max(light, clamp((-c - 0.55) * 6 - b * 3 - 0.9));
      } else if (type === "face") {
        s = c < -0.1 ? max(cos(abs(a) * 23 + b * 4 + sin(b * 9)) * clamp((b + 0.08) * 2), cos(b * 22 + abs(a) * 5 + 1.6) * clamp((abs(a) - 0.51) * 6)) : sin(a * 17 + b * 5 + sin(c * 6) * 0.9);
        if (c < -0.25) {
          X *= 1 + 0.073 * Math.exp(-((b + 0.2) ** 2) * 10);
          Z -= 0.017 * Math.exp(-a * a * 18) * clamp(-b * 4 + 0.69);
        }
        light = max(light, clamp((-b - 0.18) * 4 + max(0, 0.2 - abs(a)) * 4 - 0.9));
      } else if (type === "chest") light = clamp(-c * 4 - 1);
      else if (type === "solid") light = 0;
      let color = base.clone().lerp(stripe, clamp((s - 0.27) * 1.72) * 0.91).lerp(white, light);
      if (type === "face" && c < -0.23) {
        let socket = hypot((abs(a) - 0.425) * 0.84, b - 0.1);
        color.lerp(white, 0.72 * clamp(1 - abs(socket - 0.246) * 11));
        color.lerp(stripe, 0.77 * clamp((0.26 - socket) * 13));
      }
      color.multiplyScalar(0.8 + rand() * 0.42);
      ps.setXYZ(i, X, Y, Z);
      cols.push(color.r, color.g, color.b);
    }
    g.setAttribute("color", new T.Float32BufferAttribute(cols, 3));
    g.computeVertexNormals();
    let o = part(p, g, fur, x, y, z);
    if (hero) {
      const idx = g.index.array;
      for (let j = 0; j < idx.length; j += 3) {
        let i = idx[j], l = idx[j + 1], n = idx[j + 2];
        for (let k = 0; k < (type === "body" ? 5 : type === "face" ? 3 : 1); k++) {
          let u = rand(), v = rand() * (1 - u), a = 1 - u - v;
          let A = new V().fromBufferAttribute(ps, i).multiplyScalar(a).addScaledVector(new V().fromBufferAttribute(ps, l), u).addScaledVector(new V().fromBufferAttribute(ps, n), v);
          let normal = new V(A.x / w ** 2, A.y / h ** 2, A.z / d ** 2).normalize(), shift = new V(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize().multiplyScalar(105e-5);
          let B = A.clone().addScaledVector(normal, 3e-3 + rand() * 9e-3);
          if (type === "face") {
            B.x += normal.x * 9e-3;
            B.y -= 3e-3;
            B.z += 6e-3;
          } else {
            B.y -= 6e-3;
            B.z += 8e-3;
          }
          hairs.push(A.x - shift.x, A.y - shift.y, A.z - shift.z, A.x + shift.x, A.y + shift.y, A.z + shift.z, B.x, B.y, B.z);
          let br = 0.56 + rand() * 0.8;
          for (let r of [br, br, br * 1.32]) hairC.push(cols[i * 3] * r, cols[i * 3 + 1] * r, cols[i * 3 + 2] * r);
        }
      }
      let strands = new T.BufferGeometry();
      strands.setAttribute("position", new T.Float32BufferAttribute(hairs, 3));
      strands.setAttribute("color", new T.Float32BufferAttribute(hairC, 3));
      strands.computeVertexNormals();
      const ns = strands.attributes.normal;
      for (let i = 0; i < ns.count; i++) {
        let k = i * 3, vec = new V(hairs[k] / w ** 2, hairs[k + 1] / h ** 2, hairs[k + 2] / d ** 2).normalize();
        ns.setXYZ(i, vec.x, vec.y, vec.z);
      }
      mesh(strands, fur, o).receiveShadow = true;
    }
    return o;
  }
  coat(body, 0, 0.351, 0.012, 0.131, 0.142, 0.347, "body");
  let bib = coat(body, 0, 0.395, -0.226, 0.125, 0.158, 0.122, "chest");
  bib.rotation.x = -0.4;
  coat(head, 0, 0, 0, 0.148, 0.13, 0.135, "face");
  const collar = part(body, new T.TorusGeometry(0.111, 0.014, 9, 40), leather, 0, 0.451, -0.262, 1, 1, 1);
  collar.rotation.x = 1.01;
  orb(body, gold, 0, 0.382, -0.374, 0.024, 0.024, 0.024);
  const iris = lam(10341464, { emissive: 2569220 }), pink = lam(14253428);
  for (let s of [-1, 1]) {
    const ear = group(head, 0.092 * s, 0.073, 5e-3);
    ears.push(ear);
    if (hero) earShape(ear, s, base, stripe);
    else {
      let g = new T.ConeGeometry(0.067, 0.151, 16, 6);
      let po = g.attributes.position;
      for (let j = 0; j < po.count; j++) {
        let k = po.getY(j);
        po.setX(j, po.getX(j) + s * k * 0.28);
        po.setZ(j, po.getZ(j) + k * 0.13);
      }
      g.computeVertexNormals();
      part(ear, g, lam(coats[kind][0]), 0, 0.052, 0, 1, 1, 0.65);
      part(ear, g, pink, 0, 0.049, -0.019, 0.68, 0.82, 0.53);
    }
    let eye = group(head, s * 0.062, 0.013, -0.119);
    eyes.push(eye);
    eye.rotation.y = -s * 0.43;
    eye.rotation.z = s * 0.2;
    orb(eye, ink, 0, 0, 0, 0.038, 0.026, 0.013);
    if (hero) pupils.push(detailedEyes(eye));
    else {
      orb(eye, iris, 0, 0, -5e-3, 0.034, 0.023, 0.012);
      orb(eye, ink, 0, 0, -0.016, 9e-3, 0.022, 4e-3);
      orb(eye, basic(16777215), -9e-3, 9e-3, -0.02, 5e-3, 5e-3, 3e-3);
    }
    orb(head, milk, s * 0.031, -0.047, -0.12, 0.043, 0.03, 0.041);
    if (hero) for (let j = 0; j < 7; j++) {
      let h = (j - 3) * 6e-3;
      let line = new T.QuadraticBezierCurve3(new V(s * 0.053, -0.046 + h, -0.15), new V(s * 0.16, -0.032 + h * 2, -0.18), new V(s * (0.19 + rand() * 0.067), -0.061 + h * 3, -0.139 + rand() * 0.05));
      mesh(new T.TubeGeometry(line, 8, 54e-5, 3, false), basic(16772041, { transparent: true, opacity: 0.78 }), head);
    }
    for (let back of [false, true]) {
      let hip = group(root, s * 0.078, 0.36, back ? 0.226 : -0.214), knee = group(hip, 0, -0.155, 0), ankle = group(knee, 0, -0.141, 0), paw = group(ankle, 0, -0.053, 0);
      coat(hip, 0, -0.064, 0, back ? 0.068 : 0.051, back ? 0.135 : 0.114, back ? 0.095 : 0.057);
      coat(knee, 0, -0.057, 0, 0.038, 0.11, 0.041);
      orb(ankle, milk, 0, -0.023, 0, 0.028, 0.063, 0.032);
      orb(paw, milk, 0, 0, -0.018, 0.04, 0.033, 0.061);
      if (hero) for (let toe = -1; toe <= 1; toe++) orb(paw, milk, toe * 0.019, -3e-3, -0.058 + 6e-3 * abs(toe), 0.015, 0.022, 0.028);
      legs.push({ hip, knee, ankle, paw, back, s });
    }
  }
  orb(head, milk, 0, -0.074, -0.113, 0.046, 0.021, 0.035);
  if (hero) muzzle(head, milk, ink);
  else orb(head, pink, 0, -0.029, -0.158, 0.024, 0.014, 0.011);
  let prev = tail;
  for (let j = 0; j < 15; j++) {
    let joint = group(prev, 0, 0, j ? 0.034 : 0), r = 0.035 - j * 58e-5;
    let m = lam(j >= 13 ? coats[kind][2] : j % 3 === 1 ? coats[kind][1] : coats[kind][0]);
    if (hero) {
      let seg = coat(joint, 0, 0, 0.017, r, r, 0.042, "solid");
      let col = seg.geometry.attributes.color;
      for (let n = 0; n < col.count; n++) {
        let v = m.color.clone().lerp(base, 0.18).multiplyScalar(0.76 + rand() * 0.43);
        col.setXYZ(n, v.r, v.g, v.b);
      }
    } else orb(joint, m, 0, 0, 0.017, r, r, 0.045);
    bones.push(joint);
    prev = joint;
  }
  const shadow = mesh(geom.quad, basic(1050373, { map: tex.shadow, transparent: true, depthWrite: false }), root, 0, 0.013, 0);
  shadow.scale.set(0.58, 1.02, 1);
  shadow.rotation.x = -PI / 2;
  let phase = 0, rest = 0;
  function pose(dt, time, speed = 0, vy = 0, air = false, low = false, sit = false, speak = 0) {
    let gait = clamp(speed / 2.25), run = clamp((speed - 2.9) / 2.4);
    phase += dt * min(23, speed * 10.7 + 1.6);
    rest = damp(rest, sit ? 1 : 0, 6, dt);
    let bounce = sin(phase * 2) * 0.012 * gait + sin(time * 3.4) * 3e-3 + run * sin(phase) * 0.023;
    let crouch = low ? 0.074 : 0;
    body.position.y = bounce - crouch - 0.07 * rest;
    body.rotation.x = (air ? clamp(vy * 0.054, -0.35, 0.35) : run * cos(phase) * 0.1) + rest * 0.38;
    body.rotation.y = sin(phase) * 0.044 * gait;
    head.rotation.y = sin(time * 1.21) * 0.22 * (1 - gait);
    head.rotation.x = -0.08 + sin(time * 2.3) * 0.07 - 0.32 * rest + 0.29 * clamp(speak * 2) - 0.12 * gait;
    head.rotation.z = 0.08 * sin(time * 1.05) * (1 - gait);
    let blink = 1 - 0.94 * Math.pow(max(0, cos(time * 1.57 + 2)), 330);
    for (let pupil of pupils) pupil.scale.x = 9e-3 + night * 0.012;
    eyes.forEach((e) => e.scale.y = blink);
    ears.forEach((e, i) => e.rotation.z = (i ? 1 : -1) * (0.15 + 0.39 * Math.pow(max(0, sin(time * 3 + i * 3)), 18)));
    for (let { hip, knee, ankle, paw, back, s } of legs) {
      let f = phase + (s === 1 ? mix(PI, 0.61, run) : 0) + (back ? mix(PI * 0.76, PI, run) : 0);
      let bend = back ? 1 : -1, lift = max(0, sin(f)) * gait, reach = -cos(f) * gait * (0.52 + 0.24 * run);
      let kneeAngle = 0.29 + lift * 0.52 + crouch * 5.1 + (back ? rest * 0.93 : 0);
      let a = reach + bend * kneeAngle, b = -bend * kneeAngle * 1.94;
      if (air) {
        a = back ? -0.86 : 0.79;
        b = back ? -0.43 : 0.33;
      }
      hip.rotation.x = a;
      knee.rotation.x = b;
      ankle.rotation.x = -(a + b) * 0.74;
      paw.rotation.x = -(a + b) * 0.26 + lift * 0.28;
      hip.position.y = 0.362 + bounce - crouch - (back ? rest * 0.177 : 0) - 0.05 * abs(reach);
    }
    tail.rotation.y = sin(time * 1.76) * 0.42 + 0.27 + rest * 0.8;
    tail.rotation.x = -0.66 + gait * 0.63 + rest * 1.24;
    bones.forEach((j, i) => {
      j.rotation.x = -0.074 + 0.21 * (i / 14) ** 3 + 0.055 * sin(time * 3 + i * 0.39);
      j.rotation.y = 0.075 * cos(time * 2.34 - i * 0.25) + rest * 0.16;
    });
    shadow.position.y = 0.016 - (root.position.y - floorAt(root.position.x, root.position.z, root.position.y + 0.08)) / root.scale.x;
    shadow.material.opacity = clamp(1 + shadow.position.y * 0.45, 0.16, 1);
  }
  return { root, pose, head, leather };
}
