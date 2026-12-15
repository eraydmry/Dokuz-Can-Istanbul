function skyline() {
  // Terraced silhouettes beyond the playable streets continue around the ferry route.
  let old = seed;
  function facade(x, y, z, height, width, a, n) {
    let c = pick([14662562, 15785162, 11841439, 13478806]);
    box(x, y + height * 0.5, z, width, height, width, c, a);
    box(x, y + height + 0.14, z, width + 0.37, 0.31, width + 0.37, 8143413, a);
    box(x - 1, y + height + 0.7, z + 1, 0.52, 1.23, 0.5, 9135693);
    let W = width * 0.5 + 0.07;
    for (let s of [-1, 1]) {
      flat(x + W * s, y + height / 2, z, width, height, c, facades[(n + 1) % 4], PI / 2 * s);
      flat(x, y + height / 2, z + W * s, width, height, c, facades[n % 4], s < 0 ? PI : 0);
    }
  }
  for (let i = 0; i < 3; i++) {
    let l = 8 + i * 0.7;
    for (let sign of [-1, 1]) for (let j = -18; j < 4; j++) {
      let x = sign * (74 + abs(j) * l), z = -29 + i * 14 + sin(j * 1.1) * 2;
      if (j >= 0) {
        x = sign * (78 + i * 13);
        z = 3 + j * 18;
      }
      facade(x, 0, z, 9 + rand() * 9 + i * 5, l, 0, floor(rand() * 4));
    }
    for (let j = -11; j < 12; j++) {
      let h = 16 + i * 5 + rand() * 7;
      facade(j * 8.5, 0, 85 + i * 13, h, 8.3, 0, floor(rand() * 4));
    }
  }
  for (let sign of [-1, 1]) box(sign * 143, -0.7, 33, 147, 1.36, 135, 8417377);
  for (let i = -7; i <= 7; i++) if (abs(i) >= 3) {
    let x = i * 22, z = 57 + rand() * 44;
    pole(x, 18, z, 1.14, 36, cream);
    for (let y of [26, 31, 36]) pole(x, y, z, 1.62, 0.66, 10063223);
    put(minaretRoof, matte, 5067864, x, 40, z, 1.36, 9, 1.36);
  }
  flush();
  seed = old;
}
const minaretRoof = new T.ConeGeometry(1, 1, 12);
