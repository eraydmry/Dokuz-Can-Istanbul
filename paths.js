const navW = 269, navH = 249, navSize = navW * navH, free = new Uint8Array(navSize), prevNode = new Int32Array(navSize), frontier = new Int32Array(navSize);
const cell = (x, z) => Math.round((x + 67) * 2) + navW * Math.round((z + 48) * 2);
function node(i) {
  return point(i % navW * 0.5 - 67, floor(i / navW) * 0.5 - 48);
}
function preparePaths() {
  for (let i = 0; i < navSize; i++) {
    let { x, z } = node(i);
    if (abs(x) < 65 && z <= 74 && z >= -45.5 && (z >= -35.5 || abs(x + 32) <= 1.75 || abs(x - 38) <= 1.75)) free[i] = 1;
  }
  for (let b of solids) {
    if (b.b > 0.4) continue;
    let l = floor((b.x0 + 67) * 2) - 1, r = Math.ceil((b.x1 + 67) * 2) + 1, u = floor((b.z0 + 48) * 2) - 1, d = Math.ceil((b.z1 + 48) * 2) + 1;
    for (let x = l; x <= r; x++) for (let z = u; z <= d; z++) if (inside(x * 0.5 - 67, z * 0.5 - 48, b, 0.43)) free[z * navW + x] = 0;
  }
}
function nearestOpen(q) {
  let i = cell(q.x, q.z);
  if (free[i]) return i;
  let best = i, dist = Infinity;
  for (let r = 1; r < 28 && r < dist * 2 + 2; r++) {
    for (let n = -r; n <= r; n++) for (let k of [i + r * navW + n, i - r * navW + n, i + r + n * navW, i - r + n * navW]) {
      if (!free[k]) continue;
      let d = gap(q, node(k));
      if (d < dist) {
        dist = d;
        best = k;
      }
    }
  }
  return best;
}
function groundPath(start, finish) {
  const src = nearestOpen(start), dst = nearestOpen(finish);
  if (!free[src] || !free[dst]) return [start, finish];
  prevNode.fill(-1);
  prevNode[src] = src;
  frontier[0] = src;
  let l = 0, r = 1;
  const moves = [1, -1, navW, -navW, navW + 1, navW - 1, -navW + 1, -navW - 1];
  while (l < r && prevNode[dst] < 0) {
    let a = frontier[l++];
    for (let m of moves) {
      let b = a + m;
      if (!free[b] || prevNode[b] !== -1) continue;
      if (abs(m) !== 1 && abs(m) !== navW && (!free[a + Math.sign(m) * navW] || !free[b - Math.sign(m) * navW])) continue;
      prevNode[b] = a;
      frontier[r++] = b;
    }
  }
  if (prevNode[dst] === -1) return [start, finish];
  let path = [];
  for (let k = dst; k !== src; k = prevNode[k]) path.push(node(k));
  path.push(node(src));
  path.reverse();
  function visible(a, b) {
    let n = Math.ceil(gap(a, b) * 5);
    for (let i = 1; i < n; i++) if (!free[cell(mix(a.x, b.x, i / n), mix(a.z, b.z, i / n))]) return false;
    return true;
  }
  let result = [start, path[0]];
  for (let i = 0; i < path.length - 1; ) {
    let j = path.length - 1;
    while (j > i + 1 && !visible(path[i], path[j])) j--;
    result.push(path[j]);
    i = j;
  }
  result.push(finish);
  return result;
}
