let ac, out, musicBus, wind, patTime = 0, nextMusic = 0, bar = 0, ambientAt = 0, musicOff = false;
function syncAudio() {
  if (!ac) return;
  out.gain.setTargetAtTime(musicOff ? 0 : opt.volume, ac.currentTime, 0.06);
  musicBus.gain.setTargetAtTime(opt.music, ac.currentTime, 0.12);
}
function audio() {
  if (ac) {
    ac.resume();
    return;
  }
  try {
    ac = new AudioContext();
    out = ac.createGain();
    out.connect(ac.destination);
    musicBus = ac.createGain();
    musicBus.connect(out);
    let buf = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate), s = buf.getChannelData(0);
    for (let i = 0; i < s.length; i++) s[i] = Math.random() * 2 - 1;
    let n = ac.createBufferSource();
    n.buffer = buf;
    n.loop = true;
    wind = ac.createBiquadFilter();
    wind.type = "lowpass";
    wind.frequency.value = 530;
    let bg = ac.createGain();
    bg.gain.value = 0.14;
    n.connect(wind).connect(bg).connect(out);
    n.start();
    let echo = ac.createDelay(), gain = ac.createGain();
    echo.delayTime.value = 0.334;
    gain.gain.value = 0.22;
    musicBus.connect(echo).connect(gain);
    gain.connect(echo);
    gain.connect(out);
    syncAudio();
  } catch {
  }
}
function tone(f, d = 0.4, level = 0.1, type = "sine", delay = 0, end = f, bus = out, attack = 0.012) {
  if (!ac) return;
  let o = ac.createOscillator(), g = ac.createGain(), a = ac.currentTime + delay;
  o.type = type;
  o.frequency.setValueAtTime(f, a);
  o.frequency.exponentialRampToValueAtTime(end, a + d);
  g.gain.setValueAtTime(1e-5, a);
  g.gain.exponentialRampToValueAtTime(level, a + attack);
  g.gain.exponentialRampToValueAtTime(1e-5, a + d);
  o.connect(g).connect(bus);
  o.start(a);
  o.stop(a + d + 0.02);
}
function chime(f = 659, delay = 0) {
  tone(f, 1.55, 0.133, "sine", delay);
  tone(f * 2.01, 0.8, 0.039, "sine", delay);
  tone(f * 3.04, 0.28, 0.028, "sine", delay);
}
function meow(k = 1) {
  if (!ac) return;
  let a = ac.currentTime;
  for (let i = 1; i < 7; i++) {
    let o = ac.createOscillator(), g = ac.createGain(), f = 510 * k * i;
    o.frequency.setValueAtTime(0.66 * f, a);
    o.frequency.exponentialRampToValueAtTime(f * 1.27, a + 0.13);
    o.frequency.linearRampToValueAtTime(f * 1.17, a + 0.26);
    o.frequency.exponentialRampToValueAtTime(f * 0.69, a + 0.52);
    let v = [0, 0.126, 0.074, 0.058, 0.029, 0.019, 0.01][i];
    g.gain.setValueAtTime(1e-5, a);
    g.gain.linearRampToValueAtTime(v, a + 0.08);
    g.gain.linearRampToValueAtTime(v * 0.91, a + 0.29);
    g.gain.exponentialRampToValueAtTime(1e-4, a + 0.55);
    o.connect(g).connect(out);
    o.start(a);
    o.stop(a + 0.57);
  }
}
function horn() {
  for (let f of [116, 147, 174, 232]) tone(f, 3.6, 0.088, "sine", 0, f * 0.995, out, 0.44);
}
function soundscape() {
  if (!ac) return;
  wind.frequency.setTargetAtTime(330 + weather * 2300 + max(0, -player.z) * 13 + sin(t * 1.2) * 88, ac.currentTime, 0.25);
  if (t > ambientAt) {
    ambientAt = t + 9 + rand() * 18;
    if (rand() < 0.28) horn();
    else if (player.z < 4) for (let i = 0; i < 3; i++) tone(1280, 0.39, 0.02, "triangle", i * 0.45, 690, out, 0.056);
  }
  if (t > nextMusic) {
    let scale = [146.83, 164.81, 174.61, 220, 246.94, 261.63, 293.66, 329.63, 349.23, 440, 493.88, 523.25, 587.33];
    let motif = [[6, 7, 8, 10, 9, 8, 7, 6], [5, 7, 9, 7, 6, 4, 5, 3], [4, 6, 7, 8, 6, 5, 6, 4], [3, 5, 7, 6, 4, 2, 1, 0]][bar % 4];
    let tempo = 0.41;
    for (let i = 0; i < 8; i++) {
      let f = scale[motif[i]];
      if (i > 0 && rand() < 0.28) continue;
      tone(f, 1.62, 0.15, "triangle", i * tempo, f * 0.997, musicBus, 0.017);
      tone(f * 2, 1.1, 0.055, "sine", i * tempo, f * 2, musicBus, 7e-3);
      tone(f * 3, 0.32, 0.02, "sine", i * tempo, f * 3, musicBus);
    }
    let bass = scale[[0, 3, 2, 0][bar % 4]] / 2;
    tone(bass, 5, 0.18, "sine", 0, bass, musicBus, 0.37);
    bar++;
    nextMusic = t + tempo * 8 + (bar % 4 ? 0 : 7 + rand() * 16);
  }
}
