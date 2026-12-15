const fresh = () => ({ step: 0, island: false, isleStep: 0, letters: 0, look: 0, rides: 0, caught: 0, fed: [], species: [], parcel: null, collar: 0, sky: 0, x: 0, z: -24, y: 0, yaw: 0, found: [], visited: [], friends: [], records: {}, time: 0, walk: 0, jumps: 0, ending: "", marks: [], started: false });
let state = Object.assign(fresh(), stored(key)), player = point(state.x, state.z, state.y), yaw = state.yaw, pitch = 0.25, dist = 2.95, heading = yaw, hero, keys = /* @__PURE__ */ new Set(), speed = 0, vy = 0, grounded = true, crouching = false, sitting = false;
let vx = 0, vz = 0, jumpBuffer = 0, coyote = 0, leap = null, stickX = 0, stickY = 0, meowLeft = 0, lastSave = 0, captionUntil = 0, noteUntil = 0, region = "", regionUntil = 0, action = null, search = 0, checkpoint = 0, course = null, waypoint = null, unlock = 0, nearStep = null;
let fish, swirl, ring, rain, trail = [], marker, playerLight, beadMeshes = [], nextSniff = 0, companion = null;
const routeStart = steps.findIndex((s) => s.type === "raceStart");
if (steps[state.step]?.type === "race") state.step = routeStart;
const task = () => state.island || crossing ? null : steps[state.step], closeTo = (q, r = 1.56) => q && gap(player, q) < r && abs(q.y - player.y) < 1.02;
function save() {
  if (!state.started) return;
  if (grounded && !leap && !crossing) Object.assign(state, { x: player.x, y: player.y, z: player.z, yaw });
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
  }
}
function announce(msg, duration = 3) {
  $("#note").textContent = msg;
  $("#note").hidden = false;
  noteUntil = t + duration;
}
function say(who, msg, duration = 6.4) {
  if (!msg) return;
  $("#caption").innerHTML = "<b>" + who + "</b>" + msg;
  $("#caption").hidden = false;
  captionUntil = t + duration;
}
function mark() {
  if (crossing) return null;
  if (state.island) return islandMark();
  let s = task();
  if (course) return courses[course.id].points[course.n];
  if (waypoint) return waypoint;
  if (delivery) return cats[state.parcel];
  if (s?.type === "hide" && !state.marks.includes(state.step)) return point(s.x + 3.8, s.z - 3.8);
  return s;
}
function advance() {
  let s = task();
  if (!s || delivery || course || onTram) return;
  if (s.type === "raceStart") checkpoint = t + 42;
  if (s.type === "race" && steps[state.step + 1].type !== "race") checkpoint = 0;
  if (s.type === "horn") horn();
  if (s.type === "final") {
    ending();
    return;
  }
  if (s.npc !== void 0) {
    if (!state.friends.includes(s.npc)) state.friends.push(s.npc);
    meow(1.18);
  }
  say(s.type === "horn" ? "Kaptan" : cats[s.npc]?.name || "Pati", s.text);
  state.step++;
  waypoint = null;
  unlock = t + 0.45;
  if (s.ch !== task()?.ch) {
    chime(523);
    chime(659, 0.21);
    chime(784, 0.47);
    announce("Bölüm " + chMarks[task().ch] + "  ·  " + chapters[task().ch][0], 4);
  } else chime(s.type === "race" || s.type === "trail" ? 494 + state.step % 5 * 74 : 659);
  if (s.npc === 8) companion = point(s.x, s.z);
  search = 0;
  updateHUD();
  save();
}
function finish(choice) {
  state.ending = choice;
  state.step = steps.length;
  closeModal();
  updateHUD();
  save();
  announce("Yeni macera  ·  Kiremitlerin arasında  ·  M ile ipucunu oku", 8);
  say("Nuri", choice === "ev" ? "Kucağımda hâlâ sana yer var. Bu defa hepimiz bir aradayız." : "Kapı hep aralık kalacak, Pati. İstanbul sana emanet.", 10);
  sitting = choice === "ev";
  if (!sitting) {
    meow();
    meowLeft = 1.6;
  }
  chime(392);
  chime(493, 0.31);
  chime(587, 0.69);
  chime(784, 1.02);
}
function makeProps() {
  hero = cat(state.look, true);
  hero.root.scale.setScalar(1.17);
  for (let c of cats) {
    c.model = cat(c.kind);
    c.model.root.scale.setScalar(c.kit ? 0.82 : 1.11);
    c.model.root.position.set(c.x, c.y, c.z);
  }
  for (let b of blocks.filter((b2) => b2.w === 22)) {
    beads.push(point(b.x + 7, b.z - 5, 10.8));
  }
  let disk = new T.CylinderGeometry(0.133, 0.133, 0.05, 32), blue = lam(1198254, { emissive: 401003 }), w = basic(16775918), iris = basic(5687788), dot = basic(1187895);
  beads.forEach((q, i) => {
    let o = group(scene, q.x, q.y + 0.43, q.z);
    part(o, disk, blue, 0, 0, 0, 1, 1, 1).rotation.x = PI / 2;
    for (let [r, m, h] of [[0.092, w, 0.034], [0.058, iris, 0.042], [0.032, dot, 0.052]]) orb(o, m, 0, 0, 0, r, r, h);
    beadMeshes.push(o);
  });
  ring = mesh(new T.TorusGeometry(1.14, 0.033, 9, 52), basic(16765570, { transparent: true, opacity: 0.85 }));
  marker = mesh(geom.quad, halo);
  swirl = mesh(new T.RingGeometry(0.965, 1, 64), basic(16772013, { side: T.DoubleSide, transparent: true, depthWrite: false }));
  swirl.rotation.x = -PI / 2;
  fish = group(scene, 7, 1.31, -20.27);
  orb(fish, lam(10667725), 0, 0, 0, 0.244, 0.072, 0.064);
  orb(fish, lam(steel), 0.166, 0.031, 0.05, 0.018, 0.018, 0.018);
  part(fish, new T.ConeGeometry(0.09, 0.14, 6), lam(6523030), -0.247, 0, 0, 1, 1, 0.22).rotation.z = -PI / 2;
  let brass = lam(13273923, { emissive: 7619344 });
  for (let [i, x] of [43, 44, 45].entries()) {
    pole(x, 0.115, 12, 0.215 + 0.026 * i, 0.23, 16777215, brass);
    pole(x, 0.24, 12, 0.175 + i * 0.026, 0.02, 3747370);
  }
  flush();
  playerLight = new T.PointLight(16763265, 1.12, 4, 1.8);
  scene.add(playerLight);
  let data = new Float32Array(1200 * 6);
  for (let i = 0; i < data.length; i += 6) {
    let x = rand() * 24 - 12, y = rand() * 16, z = rand() * 24 - 12;
    data.set([x, y, z, x + 0.032, y + 0.29, z], i);
  }
  let rainG = new T.BufferGeometry();
  rainG.setAttribute("position", new T.BufferAttribute(data, 3));
  rain = new T.LineSegments(rainG, new T.LineBasicMaterial({ color: 13953023, transparent: true, opacity: 0.36, depthWrite: false }));
  scene.add(rain);
  let scent = basic(16767378, { transparent: true, depthWrite: false });
  for (let i = 0; i < 72; i++) trail.push(mesh(geom.sphere, scent));
}
function pulse() {
  if (meowLeft > 1.08) return;
  meowLeft = 1.6;
  meow();
  let s = task();
  if (s?.type === "hide" && gap(player, s) < 14) {
    if (!state.marks.includes(state.step)) state.marks.push(state.step);
    setTimeout(() => meow(1.69), 640);
    announce("Bir yavru karşılık verdi!", 3);
    updateHUD();
  }
  if ((s?.type === "call" || s?.type === "final") && closeTo(s, 2.4) && !course) advance();
  if (!delivery && s?.type === "lead" && companion) {
    companion.x = player.x + 0.56;
    companion.z = player.z + 0.36;
    announce("Zeytin yanında.");
  }
}
function spawnReset() {
  if (crossing) {
    dock();
    return;
  }
  if (state.island) {
    Object.assign(player, islePort);
    leap = null;
    grounded = true;
    vy = vx = vz = 0;
    updateHUD();
    save();
    return;
  }
  onTram = false;
  let s = task(), p = point(0, -24);
  if (s) {
    if (s.y > 8) p = s.ch === 8 ? point(7, -22.4) : point(-23, -22.4);
    else if (s.type === "lead") p = point(-30, 50);
    else if (s.ch >= 3) p = point(0, 25);
  }
  if (s?.type === "race") {
    state.step = routeStart;
    p = point(-47, -30);
    checkpoint = 0;
  }
  delivery = false;
  Object.assign(player, p);
  vy = vx = vz = 0;
  leap = null;
  yaw = heading = 0;
  pitch = 0.25;
  grounded = true;
  course = null;
  waypoint = null;
  companion = null;
  updateHUD();
  save();
  announce("Güvenli bir yere döndün.");
}
function nearestPlatform() {
  if (!grounded || leap || course && course.id !== 2) return null;
  const stage = ledges.find((v) => v.climb && abs(v.h - player.y) < 0.065 && inside(player.x, player.z, v, 0.09));
  if (stage) {
    let next = ledges.find((v) => v.climb === stage.climb + 1 && v.z === stage.z && abs(v.x - stage.x) < 2);
    if (next) return point(next.x, next.z, next.h);
    if (stage.climb === 9) return point(stage.x, stage.z + 1.94, 10.8);
  }
  let best = null, d = 3.04;
  for (let q of ledges) {
    if (q.h <= player.y + 0.27 || q.h > player.y + 1.45 || q.w < 0.7 || q.d < 0.7 || q.w > 8) continue;
    let x = clamp(player.x, q.x0 + 0.35, q.x1 - 0.35), z = clamp(player.z, q.z0 + 0.35, q.z1 - 0.35);
    let l = hypot(player.x - x, player.z - z);
    if (l < d && !solids.some((a) => a !== q && a.h > q.h + 0.05 && inside(x, z, a, 0.19))) {
      best = point(x, z, q.h);
      d = l;
    }
  }
  return best;
}
function leapTo(q) {
  leap = { origin: { ...player }, q, start: t };
  vy = 0;
  vx = vz = 0;
  grounded = false;
  state.jumps++;
  sitting = false;
  chime(420);
}
function movement(dt) {
  if (crossing) {
    shipRide(dt);
    return;
  }
  transit(dt);
  if (onTram) return;
  let held = (k) => keys.has(k);
  if (held("ArrowLeft")) yaw += dt * 2.6;
  if (held("ArrowRight")) yaw -= dt * 2.6;
  pitch = clamp(pitch + dt * ((held("ArrowDown") ? 1 : 0) - (held("ArrowUp") ? 1 : 0)), -0.32, 1.13);
  crouching = held("KeyC") || held("ControlLeft");
  let f = Number(held("KeyW")) - Number(held("KeyS")) - stickY, r = Number(held("KeyD")) - Number(held("KeyA")) + stickX, len = hypot(f, r);
  let rate = (crouching ? 1.07 : held("ShiftLeft") || held("ShiftRight") || hypot(stickX, stickY) > 0.86 ? 6.35 : 3.17) / max(1, len);
  if (len > 0.04 || jumpBuffer > 0) sitting = false;
  if (leap) {
    let u = clamp((t - leap.start) / 0.56), { origin: a, q: b } = leap;
    heading = atan2(a.x - b.x, a.z - b.z);
    player.x = mix(a.x, b.x, u);
    player.z = mix(a.z, b.z, u);
    player.y = mix(a.y, b.y, u) + sin(u * PI) * 0.82;
    vy = 2 + 4 * cos(PI * u);
    if (u >= 1) {
      leap = null;
      grounded = true;
      vy = 0;
      tone(186, 0.12, 0.06);
    }
    speed = 0;
    return;
  }
  let dx = (r * cos(yaw) - f * sin(yaw)) * rate, dz = (-f * cos(yaw) - r * sin(yaw)) * rate;
  if (len > 0.04) {
    heading += angle(atan2(-dx, -dz) - heading) * (1 - Math.exp(-15 * dt));
  }
  vx = damp(vx, dx, grounded ? 16 : 7, dt);
  vz = damp(vz, dz, grounded ? 16 : 7, dt);
  speed = hypot(vx, vz);
  if (grounded) coyote = 0.123;
  else coyote -= dt;
  if (jumpBuffer > 0 && coyote > 0) {
    vy = 7.56;
    grounded = false;
    coyote = jumpBuffer = 0;
    state.jumps++;
    tone(195, 0.165, 0.055, "triangle", 0, 420);
  }
  jumpBuffer -= dt;
  let sub = Math.ceil(dt / 0.014);
  for (let i = 0; i < sub; i++) {
    let h = dt / sub, old = player.y;
    vy -= 17 * h;
    player.y += vy * h;
    for (let axis of ["x", "z"]) {
      let v = axis === "x" ? vx : vz;
      if (abs(v) < 1e-5) continue;
      let oldAxis = player[axis];
      player[axis] += v * h;
      for (let b of solids) {
        if (player.y > b.h - 0.13 || player.y + 0.38 < b.b || !inside(player.x, player.z, b, 0.18)) continue;
        if (!inside(axis === "x" ? oldAxis : player.x, axis === "z" ? oldAxis : player.z, b, 0.179)) {
          player[axis] = oldAxis;
          break;
        }
      }
    }
    if (player.y < 3.15 && abs(player.z - tramZ) < 1.19 && abs(player.x - tram.position.x) < 3.98) player.z = tramZ + (player.z < tramZ ? -1.2 : 1.2);
    if (state.island) islandBounds();
    else {
      player.x = clamp(player.x, -65.2, 65.2);
      player.z = clamp(player.z, -45.9, 74.5);
      if (player.z < -35.82 && abs(player.x + 32) > 2.33 && abs(player.x - 38) > 2.33) {
        if (player.z < -36.05) player.x = player.x < 0 ? clamp(player.x, -34.32, -29.68) : clamp(player.x, 35.68, 40.32);
        else player.z = -35.82;
      }
    }
    let base = floorAt(player.x, player.z, old + 0.135);
    if (player.y <= base && vy <= 0) {
      if (!grounded && vy < -3) tone(154, 0.16, 0.12, "sine", 0, 65);
      player.y = base;
      vy = 0;
      grounded = true;
    } else grounded = false;
  }
  if (grounded && speed > 0.6) {
    state.walk += speed * dt;
    if (t > patTime) {
      patTime = t + 0.12 + 0.18 / speed;
      tone(114 + rand() * 43, 0.095, crouching ? 0.017 : 0.045, "triangle", 0, 61);
    }
  }
}
function cameraUpdate(photo = false) {
  let pivot = new V(player.x, player.y + (photo ? photoUp : 0.47), player.z);
  let dir = new V(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch));
  let d = photo ? photoDist : crossing ? 6.15 : onTram ? max(dist, 4.25) : dist;
  if (!photo && !crossing) {
    let car = tram.position;
    let obstacles = blocks;
    if (!onTram && pivot.y < 3.46 && abs(car.x - player.x) < 10 && abs(player.z - tramZ) < 7) obstacles = [...blocks, { x0: car.x - 3.9, x1: car.x + 3.9, z0: tramZ - 1.08, z1: tramZ + 1.08, h: 3.4 }];
    for (let q of obstacles) {
      let x1 = (q.x0 - 0.1 - pivot.x) / (dir.x || 1e-7), x2 = (q.x1 + 0.1 - pivot.x) / (dir.x || 1e-7), z1 = (q.z0 - 0.1 - pivot.z) / (dir.z || 1e-7), z2 = (q.z1 + 0.1 - pivot.z) / (dir.z || 1e-7);
      let a = max(min(x1, x2), min(z1, z2)), b = min(max(x1, x2), max(z1, z2));
      if (a < b && a > 0 && a < d && pivot.y + dir.y * a < q.h + 0.08) d = max(0.44, a - 0.1);
    }
  }
  cam.position.copy(pivot).addScaledVector(dir, d);
  cam.position.y = max(0.251, cam.position.y, player.y + 0.085);
  cam.lookAt(pivot);
  cam.updateMatrixWorld();
  hero.root.visible = photo || d > 0.58;
}
function getPath(goal) {
  if (!goal) return [];
  let start = point(player.x, player.z, player.y), finish2 = { ...goal };
  if (state.island) {
    if (state.isleStep === 5) {
      let i = stairs.findIndex((a) => gap(player, a) < 1.5 && abs(player.y - a.y) < 0.4);
      return [start, ...stairs.slice(i + 1), finish2];
    }
    if ((start.x < 0 && finish2.x > 10 || start.x > 10 && finish2.x < 0) && min(start.z, finish2.z) < -137) return [start, point(start.x, -135), point(finish2.x, -135), finish2];
    return [start, finish2];
  }
  const roofs = blocks.filter((q) => q.w === 22);
  function on(q) {
    return roofs.find((b) => inside(q.x, q.z, b, 2.1));
  }
  if (finish2.y > 8 && player.y < 10.5) {
    let b = on(finish2);
    if (!waypoint && !delivery && task()?.ch === 2) b = roofs.find((p) => p.x === -15 && p.z === -11);
    if (b) {
      finish2 = point(b.x - 8, b.z - 9.27, 1.2);
      if (abs(start.z - finish2.z) < 2 && start.y > 1 && start.x > b.x - 9 && start.x < b.x + 10) {
        const climb = [start];
        for (let n = 1; n <= 8; n++) if (start.y < n * 1.2 + 0.14) climb.push(point(b.x - 8 + n * 1.92, finish2.z, 1.2 * (n + 1)));
        climb.push(point(b.x + 7, b.z - 6, 10.8));
        return climb;
      }
    }
  }
  if (start.y >= 10.5 && finish2.y > 8) {
    let src = on(start), dst = on(finish2);
    if (src && dst) {
      let queue = [[src]], seen = /* @__PURE__ */ new Set([src]);
      while (queue.length) {
        let way = queue.shift(), u = way.at(-1);
        if (u === dst) {
          let result = [start];
          for (let i = 1; i < way.length; i++) {
            let a = way[i - 1], b = way[i];
            if (a.x === b.x) result.push(point(a.x + 5, a.z, 10.8), point(a.x + 5, b.z, 10.8));
            else result.push(point(a.x, a.z + 4, 10.8), point(b.x, b.z + 4, 10.8));
          }
          return [...result, finish2];
        }
        for (let b of roofs) if (!seen.has(b) && (b.x === u.x && abs(u.z - b.z) === 24 || b.z === u.z && abs(u.x - b.x) === 30)) {
          seen.add(b);
          queue.push([...way, b]);
        }
      }
    }
  }
  return groundPath(start, finish2);
}
function sniff() {
  if (crossing) return;
  search = t + 10;
  chime(877);
  nextSniff = 0;
  if (!mark()) {
    if (state.ending && state.letters < 9) showHint();
    let near = beads.filter((q, i) => !state.found.includes(i)).sort((a, b) => gap(a, player) - gap(b, player))[0];
    if (near) waypoint = near;
  }
  if (state.island) announce("Köpük’ün izini takip et.");
  else if (mark()?.y > 8 && player.y < 9) announce("Deniz tarafındaki ahşap iskeleye çık. E ile tırman.", 4);
  else announce("Koku izini takip et.", 2);
}
function trace() {
  if (search <= t || !mark()) {
    for (let p of trail) p.visible = false;
    return;
  }
  if (nextSniff > t) return;
  nextSniff = t + 0.35;
  let points = getPath(mark()), i = 0;
  for (let j = 1; j < points.length && i < trail.length; j++) {
    let a = points[j - 1], b = points[j], d = gap(a, b);
    for (let u = 0.3; u < d && i < trail.length; u += 0.61) {
      let p = trail[i++];
      p.visible = true;
      p.position.set(mix(a.x, b.x, u / d), mix(a.y, b.y, u / d) + 0.113, mix(a.z, b.z, u / d));
      p.scale.set(0.044, 0.032, 0.083);
      p.rotation.y = atan2(b.x - a.x, b.z - a.z);
    }
  }
  while (i < trail.length) trail[i++].visible = false;
}
