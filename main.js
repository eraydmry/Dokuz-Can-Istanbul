let last = performance.now(), loading = false, drag = null, stickPointer = null, manualTest = false;
function prompt(text, fn, key2 = "E") {
  action = fn;
  $("#prompt").innerHTML = "<kbd>" + key2 + "</kbd>" + text;
  $("#prompt").hidden = false;
}
function interact() {
  if (mode === "play" && t > unlock && !leap && action) {
    let fn = action;
    action = null;
    $("#prompt").hidden = true;
    unlock = t + 0.29;
    fn();
  }
}
function updateActions() {
  let s = task();
  action = null;
  $("#prompt").hidden = true;
  if (leap) return;
  if (state.island || crossing) return islandAct();
  if (onTram) return prompt("Tramvaydan in", exitTram);
  if (waypoint && closeTo(waypoint, waypoint === jetty ? 1.22 : 2.1)) {
    waypoint = null;
    announce("İşarete ulaştın.");
    updateHUD();
  }
  if (course) {
    let c = courses[course.id];
    if (closeTo(c.points[course.n], 2)) {
      course.n++;
      chime(610);
      if (course.n === c.points.length) {
        let score = t - course.start;
        state.records[course.id] = min(score, state.records[course.id] || Infinity);
        announce(c.name + "  ·  " + score.toFixed(2) + " saniye", 5);
        course = null;
        updateHUD();
        save();
      } else updateHUD();
    }
  }
  if (s?.type === "race" && t > checkpoint) {
    state.step = routeStart;
    checkpoint = 0;
    player.x = -47;
    player.z = -29;
    player.y = 0;
    vy = 0;
    updateHUD();
    announce("Vapur kaçtı. Poyraz’la konuşup tekrar dene.", 5);
    return;
  }
  if (state.ending && !delivery && !course && closeTo(letters[state.letters], 1.67)) return prompt("Mektubu oku", readLetter);
  if (sidePrompt()) return;
  if (!course && !delivery && s && t > unlock) {
    if (["lead", "trail", "race"].includes(s.type)) {
      if (closeTo(s, 2.22)) {
        if (s.type === "lead" && companion && gap(player, companion) > 4) prompt("Zeytin’i çağır", pulse, "F");
        else advance();
      }
    } else if (closeTo(s, s.type === "sneak" ? 1.42 : 1.78)) {
      if (s.type === "sneak" && (!crouching || pigeons[0].fly > 0.1)) return prompt(crouching ? "Sessizce bekle · " + Math.ceil(pigeons[0].fly) + " sn" : "Sessizce bekle", () => announce("C tuşunu basılı tut."), "C");
      if (s.type === "call" || s.type === "final" || s.type === "hide" && !state.marks.includes(state.step)) return prompt("Miyavla", pulse, "F");
      return prompt(s.action, s.type === "bells" ? bells : advance);
    } else if (s.type === "hide" && !state.marks.includes(state.step) && gap(player, s) < 12) return prompt("Yavruya seslen", pulse, "F");
  }
  if (closeTo(jetty, 1.33) && !delivery && !course && !checkpoint && s?.type !== "lead" && s?.type !== "moth") return prompt("Kız Kulesi’ne vapurla git", sail);
  if (tramNear() && !checkpoint && !course && s?.type !== "lead") return prompt("Tramvaya atla", enterTram);
  nearStep = nearestPlatform();
  if (nearStep && (nearStep.y >= 1.18 || player.y > 0.4)) return prompt(nearStep.y === player.y || abs(player.y - nearStep.y) < 2e-3 ? "Çatıya geç" : "Yukarı atla", () => leapTo(nearStep));
  for (let [i, a] of vistas.entries()) if (!state.visited.includes(i) && closeTo(a, 1.9)) return prompt("Manzarayı hatırla", () => {
    state.visited.push(i);
    chime(660);
    chime(988, 0.24);
    announce(a.name + "  ·  " + state.visited.length + " / 9");
    save();
    photoMode();
  });
  for (let [i, c] of cats.entries()) if (!c.kit && closeTo(c, 1.55) && s?.npc !== i && !state.friends.includes(i)) return prompt(c.name + " ile selamlaş", () => {
    state.friends.push(i);
    meow(1.22);
    save();
    say(c.name, pick(["Bu mahallede en iyi güneş çatılarda.", "Mavi boncuklar gece bile parlar.", "Karnın acıkırsa iskeledeki balıkçıya uğra.", "Kırmızı tentenin altında yağmur geçirmez bir köşe var."]));
  });
  if (!course && !delivery && s?.type !== "race" && s?.type !== "lead") {
    for (let [i, c] of courses.entries()) if (closeTo(c.points[0])) return prompt("Parkur  ·  " + c.name, () => {
      course = { id: i, n: 1, start: t };
      waypoint = null;
      chime(523);
      updateHUD();
    });
  }
  if (nearStep) return prompt("Yukarı atla", () => leapTo(nearStep));
}
function props(dt) {
  let s = task(), m = mark(), ch = s?.ch ?? 9;
  if (s?.type === "lead" && !companion) companion = point(player.x + 0.5, player.z);
  if (s?.type !== "lead") companion = null;
  for (let [i, a] of cats.entries()) {
    let o = a.model.root, q = a;
    o.visible = (!a.kit || i === 8 || state.marks.includes(steps.findIndex((s2) => s2.npc === i))) && gap(player, a) < 33;
    let speed2 = 0;
    if (companion && i === 8) {
      o.visible = true;
      q = companion;
      let d = gap(player, q);
      if (d > 1.14 && d < 12) {
        speed2 = min(4.35, d * 2.3);
        q.x += (player.x - q.x) / d * speed2 * dt;
        q.z += (player.z - q.z) / d * speed2 * dt;
      }
      o.position.set(q.x, 0, q.z);
    } else o.position.set(q.x, q.y, q.z);
    if (!o.visible) continue;
    o.rotation.y = atan2(q.x - player.x, q.z - player.z);
    if (gap(q, player) < 18 || frame % 4 === 0) a.model.pose(dt, t + i * 3, speed2, 0, false, false, !speed2 && i % 2 === 0);
  }
  for (let [i, o] of beadMeshes.entries()) {
    let q = beads[i];
    o.visible = !state.found.includes(i) && gap(player, q) < 27;
    if (!o.visible) continue;
    o.rotation.y = t * 1.62 + i;
    o.position.y = q.y + 0.385 + sin(t * 2.87 + i) * 0.083;
    if (closeTo(q, 0.84)) {
      state.found.push(i);
      chime(815);
      chime(1192, 0.105);
      updateHUD();
      save();
      announce(state.found.length === beads.length ? "Bütün nazar boncukları senin!" : "Nazar boncuğu  ·  " + state.found.length + " / " + beads.length);
    }
  }
  fish.visible = s?.type === "fish";
  let isRing = course || !delivery && (s?.type === "race" || s?.type === "lead");
  ring.visible = !!(m && isRing);
  marker.visible = !!m;
  if (m) {
    marker.position.set(m.x, m.y + 0.68 + sin(t * 2.06) * 0.14, m.z);
    marker.scale.setScalar(s?.type === "trail" ? 2.6 : 1.22);
    marker.quaternion.copy(cam.quaternion);
    if (isRing) {
      ring.position.set(m.x, m.y + 1.02, m.z);
      ring.rotation.y = atan2(player.x - m.x, player.z - m.z);
    }
  }
  playerLight.position.set(player.x + sin(yaw + 0.56) * 1.18, player.y + 1.45, player.z + cos(yaw + 0.56) * 1.18);
  playerLight.intensity = 0.74 + night * 4.21;
  meowLeft = max(0, meowLeft - dt);
  swirl.visible = meowLeft > 0;
  if (swirl.visible) {
    swirl.position.set(player.x, player.y + 0.042, player.z);
    swirl.scale.setScalar((1.6 - meowLeft) * 5 + 0.28);
    swirl.material.opacity = meowLeft * 0.52;
  }
  let hour = [18.5, 18.72, 18.89, 19.53, 20.18, 21, 23, 27, 29.25, 18.5][ch];
  if (state.island || crossing) hour = state.isleStep >= 5 ? 21 : 19.31;
  else if (ch === 9) hour = [18.5, 19.85, 23, 29.25][state.sky];
  clockTime = damp(clockTime, hour, 1.23, dt);
  weather = damp(weather, !state.island && !crossing && (ch === 6 || ch === 7 || ch === 9 && state.sky === 2) ? 1 : 0, 1.2, dt);
  rain.visible = weather > 0.02;
  if (rain.visible) {
    rain.material.opacity = weather * 0.28;
    rain.position.set(player.x, player.y, player.z);
    let buf = rain.geometry.attributes.position;
    for (let i = 0; i < buf.count; i += 2) {
      let y = buf.getY(i) - dt * 12;
      if (y < -1) y += 16;
      buf.setY(i, y);
      buf.setY(i + 1, y + 0.34);
    }
    buf.needsUpdate = true;
  }
  trace();
  sideTick();
  letterTick();
  lighthouseTick(dt);
}
function interfaceTick() {
  if (captionUntil < t) $("#caption").hidden = true;
  if (noteUntil < t) $("#note").hidden = true;
  $("#nav").hidden = !!crossing;
  $("#journal").disabled = !!crossing;
  let name = district(player);
  if (name !== region) {
    region = name;
    $("#district").textContent = name;
    $("#loc").textContent = name;
    regionUntil = t + 2.8;
  }
  $("#loc").style.opacity = t < regionUntil && innerWidth > 900 ? "1" : "0";
  let m = mark(), pin = $("#pin");
  pin.hidden = !m || closeTo(m, 1.24);
  if (!pin.hidden) {
    let v = new V(m.x, m.y + 1.43, m.z).project(cam);
    let front = v.z < 1 && v.z > -1;
    if (!front) {
      v.x = (m.x - player.x) * cos(yaw) - (m.z - player.z) * sin(yaw) > 0 ? 1 : -1;
      v.y = 0;
    }
    const xx = clamp(v.x, -0.91, 0.91), yy = clamp(v.y, -0.52, 0.56);
    pin.style.left = 50 + xx * 50 + "%";
    pin.style.top = 50 - yy * 50 + "%";
    $("#distance").textContent = (m.y - player.y > 1.7 ? "↑ " : player.y - m.y > 2 ? "↓ " : "") + Math.ceil(hypot(gap(m, player), player.y - m.y)) + " m";
  }
  $("#timer").hidden = !course && !checkpoint;
  if (course || checkpoint) $("#timer").textContent = course ? (t - course.start).toFixed(1) + " sn" : Math.ceil(checkpoint - t) + " sn";
  drawMap($("#mini"), true);
}
function tick(dt, paint = true) {
  t += dt;
  state.time += dt;
  movement(dt);
  updateActions();
  hero.root.position.set(player.x, player.y, player.z);
  hero.root.rotation.y = heading;
  hero.pose(dt, t, speed, vy, !grounded && !onTram && !crossing, crouching, sitting, meowLeft);
  cameraUpdate();
  props(dt);
  animateWorld(dt);
  interfaceTick();
  soundscape();
  if (t > lastSave + 4) {
    save();
    lastSave = t;
  }
  if (paint) render();
}
function loop(now) {
  const dt = clamp((now - last) / 1e3, 0, 0.079);
  last = now;
  if (!manualTest) {
    if (mode === "play") tick(dt);
    if (mode === "photo") {
      if (keys.has("ArrowLeft")) yaw += dt * 1.6;
      if (keys.has("ArrowRight")) yaw -= dt * 1.6;
      if (keys.has("ArrowUp")) photoUp += dt;
      if (keys.has("ArrowDown")) photoUp -= dt;
      photoUp = clamp(photoUp, 0.12, 4);
      cameraUpdate(true);
      render();
    }
  }
  requestAnimationFrame(loop);
}
async function boot() {
  try {
    await initRender();
    await document.fonts.ready;
    makeWorld();
    skyline();
    makeProps();
    setupSide();
    makeLetters();
    makeTram();
    preparePaths();
    buildIsle();
    delivery = state.parcel !== null;
    ready = true;
    $("#load").innerHTML = icon("paw") + (state.started ? "Kaydedilen macera  ·  " + format(state.time) : "Bir İstanbul kedisinin hikâyesi");
    $("#start").innerHTML = (state.started ? "Devam et" : "Maceraya başla") + icon("arrow");
    if (loading) {
      if (mode === "title") begin();
      else loading = false;
    }
    requestAnimationFrame(loop);
  } catch (e) {
    console.error(e);
    $("#load").textContent = "3B sahne açılamadı. Donanım hızlandırmasını etkinleştirip yeniden dene. " + e.message;
  }
}
function begin() {
  audio();
  if (!ready) {
    loading = true;
    $("#start").textContent = "Yükleniyor…";
    return;
  }
  let freshStart = !state.started;
  state.started = true;
  mode = "play";
  loading = false;
  last = performance.now();
  $("#title").hidden = true;
  $("#hud").hidden = false;
  $("#world").focus();
  if (!freshStart && task()?.type === "race" && !checkpoint) state.step = routeStart;
  if (freshStart || t === 0) {
    Object.assign(player, point(state.x, state.z, state.y));
    yaw = heading = state.yaw;
    pitch = 0.25;
    if (freshStart) say("Pati", "Nuri’nin ıslığı nerede? Martı, rıhtımda bekliyor. " + (matchMedia("(pointer:coarse)").matches ? "Sağda sürükleyerek etrafına bak." : "Fareyi sürükleyerek etrafına bak."), 8);
  }
  if (task()?.ch) clockTime = [18.5, 18.72, 18.89, 19.53, 20.18, 21, 23, 27, 29.25][task().ch];
  updateHUD();
  save();
  tick(0);
}
function home() {
  save();
  closeModal();
  mode = "title";
  $("#title").hidden = false;
  $("#hud").hidden = true;
  $("#start").innerHTML = "Devam et" + icon("arrow");
  $("#load").innerHTML = icon("paw") + "Kaydedilen macera  ·  " + format(state.time);
}
function newGame() {
  setLook(0);
  state = fresh();
  try {
    localStorage.removeItem(key);
  } catch {
  }
  crossing = null;
  ship.visible = false;
  onTram = false;
  delivery = false;
  hero.leather.color.setHex(collars[0][1]);
  t = lastSave = checkpoint = unlock = captionUntil = noteUntil = 0;
  leap = course = waypoint = companion = null;
  vx = vz = vy = weather = search = 0;
  clockTime = 18.5;
  grounded = true;
  sitting = false;
  region = "";
  closeModal();
  begin();
}
function onKey(code) {
  if (mode === "modal") {
    if (dialog === "fishing" && code === "Space") {
      catchNow?.();
      return;
    }
    if (code === "Escape" || code === "KeyM" && (dialog === "map" || dialog === "isleMap")) back();
    return;
  }
  if (mode === "title") {
    if (code === "Enter") begin();
    return;
  }
  if (mode === "photo") {
    if (code === "Escape" || code === "KeyP") leavePhoto();
    else if (code === "Enter") capture();
    else if (code === "KeyH") $("#photoInfo").hidden = !$("#photoInfo").hidden;
    return;
  }
  if (code === "Escape") pauseMenu();
  if (code === "KeyM" && !crossing) journal();
  if (code === "KeyP") photoMode();
  if (code === "KeyX") sitting = !sitting;
  if (code === "Space") jumpBuffer = 0.16;
  if (code === "KeyF") pulse();
  if (code === "KeyE") interact();
  if (code === "KeyQ") sniff();
}
window.addEventListener("keydown", (e) => {
  if (["Space", "ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.code) && mode === "play") e.preventDefault();
  if (mode === "modal" && dialog === "fishing" && e.code === "Space") e.preventDefault();
  if (!e.repeat) {
    keys.add(e.code);
    onKey(e.code);
  }
});
window.addEventListener("keyup", (e) => keys.delete(e.code));
window.addEventListener("blur", () => {
  keys.clear();
  stopTouch();
  drag = null;
  if (mode === "play") pauseMenu();
});
window.addEventListener("pagehide", save);
const canvas = $("#world");
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointerdown = (e) => {
  if (mode === "photo" && $("#photoInfo").hidden) $("#photoInfo").hidden = false;
  canvas.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, p: e.pointerId };
};
canvas.onpointermove = (e) => {
  if (drag && drag.p === e.pointerId && (mode === "play" || mode === "photo")) {
    yaw -= (e.clientX - drag.x) * opt.look * 5e-3;
    pitch = clamp(pitch + (e.clientY - drag.y) * opt.look * 4e-3, -0.3, 1.2);
    drag.x = e.clientX;
    drag.y = e.clientY;
  }
};
canvas.onlostpointercapture = () => drag = null;
canvas.onwheel = (e) => {
  if (mode === "photo") photoDist = clamp(photoDist + e.deltaY * 3e-3, 0.67, 10);
  else dist = clamp(dist + e.deltaY * 3e-3, 1.44, 5.9);
};
function stopTouch() {
  stickX = stickY = 0;
  stickPointer = null;
  $("#stick i").style.transform = "none";
}
$("#stick").onpointerdown = (e) => {
  stickPointer = e.pointerId;
  e.currentTarget.setPointerCapture(e.pointerId);
  moveStick(e);
};
function moveStick(e) {
  if (stickPointer !== e.pointerId) return;
  let b = $("#stick").getBoundingClientRect(), x = (e.clientX - b.left - 57) / 45, y = (e.clientY - b.top - 57) / 45, f = max(1, hypot(x, y));
  stickX = x / f;
  stickY = y / f;
  $("#stick i").style.transform = "translate(" + stickX * 42 + "px," + stickY * 42 + "px)";
}
$("#stick").onpointermove = moveStick;
$("#stick").onlostpointercapture = stopTouch;
for (let o of document.querySelectorAll("[data-key]")) {
  o.onpointerdown = (e) => {
    o.setPointerCapture(e.pointerId);
    keys.add(o.dataset.key);
    onKey(o.dataset.key);
  };
  o.onlostpointercapture = () => keys.delete(o.dataset.key);
}
$("#prompt").onclick = interact;
$("#pause").innerHTML = icon("pause");
$("#pause").onclick = pauseMenu;
$("#journal").innerHTML = icon("map");
$("#journal").onclick = $("#mini").onclick = journal;
$(".controls").innerHTML = icon("keys") + "Kontroller";
$(".controls").onclick = controls;
$(".settings").innerHTML = icon("gear") + "Ayarlar";
$(".settings").onclick = settings;
$("#full").innerHTML = icon("full");
$("#full").onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen()?.catch(() => {
  });
};
$("#sound").innerHTML = icon("sound");
$("#sound").onclick = () => {
  audio();
  musicOff = !musicOff;
  syncAudio();
  $("#sound").innerHTML = icon(musicOff ? "mute" : "sound");
  if (!musicOff) chime(554);
};
$("#close").onclick = back;
$("#start").innerHTML = (state.started ? "Devam et" : "Maceraya başla") + icon("arrow");
$("#start").onclick = begin;
$("#body").oninput = (e) => {
  let o = e.target, k = o.dataset.opt;
  if (!k) return;
  opt[k] = o.type === "checkbox" ? o.checked : +o.value;
  if (k === "quality") resize();
  else if (k === "volume" || k === "music") {
    audio();
    musicOff = false;
    syncAudio();
    $("#sound").innerHTML = icon("sound");
  }
  try {
    localStorage.setItem(key + "opt", JSON.stringify(opt));
  } catch {
  }
  updateHUD();
};
document.addEventListener("click", (e) => {
  let id = e.target.closest("[data-do]")?.dataset.do;
  if (!id) return;
  let actions = {
    resume: closeModal,
    wardrobe,
    map: journal,
    controls,
    settings,
    home,
    photo: photoMode,
    reset: () => {
      closeModal();
      spawnReset();
    },
    ev: () => finish("ev"),
    sokak: () => finish("sokak"),
    cancelpin: () => {
      waypoint = null;
      closeModal();
      updateHUD();
    },
    stopcourse: () => {
      course = null;
      closeModal();
      updateHUD();
    },
    new: () => modal("new", "Başa dönülsün mü?", "YENİ OYUN", "<p>Bu tarayıcıdaki hikâye ilerlemesi, koleksiyonlar ve rekorlar silinecek.</p>" + btn("restart", "Evet, yeni oyuna başla", true) + btn("settings", "Vazgeç")),
    restart: newGame,
    capture,
    leave: leavePhoto,
    hide: () => $("#photoInfo").hidden = true
  };
  actions[id]?.();
});
for (let i = 0; i < 70; i++) {
  let p = document.createElement("i"), r = 1 + rand() * 2;
  p.style.cssText = "width:" + r + "px;height:" + r + "px;top:" + rand() * 110 + "%;left:" + rand() * 98 + "%;animation-delay:-" + rand() * 10 + "s;animation-duration:" + (7 + rand() * 8) + "s";
  $("#dust").append(p);
}
boot();
