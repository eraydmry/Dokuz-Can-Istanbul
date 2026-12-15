function mirrorPuzzle() {
  modal("mirrors", "Kırık ışık", "KIZ KULESİ   /   MERCEK", '<p>Aynalara dokunarak soldaki ışığı sağ üstteki merceğe ulaştır. Işık altı aynayı da ziyaret etmeli.</p><canvas width="700" height="560" id="map"></canvas><p id="rayMessage"></p>' + btn("rayHint", "İpucu al"));
  let board = $("#map"), g = board.getContext("2d");
  let mirrors = [[1, 3, 1], [1, 1, 0], [3, 1, 0], [3, 4, 1], [5, 4, 1], [5, 0, 1]], answer = [0, 0, 1, 1, 0, 0], won = false;
  function draw() {
    let points = [[-1, 3]], visited = /* @__PURE__ */ new Set(), x = -1, y = 3, dx = 1, dy = 0;
    g.fillStyle = "#0d2229";
    g.fillRect(0, 0, 700, 560);
    for (let u = 0; u < 6; u++) for (let v = 0; v < 5; v++) {
      g.fillStyle = "#254049";
      g.beginPath();
      g.arc(100 + 100 * u, 80 + v * 100, 4, 0, TAU);
      g.fill();
    }
    for (let i = 0; i < 60; i++) {
      x += dx;
      y += dy;
      if (x < 0 || y < 0 || x > 5 || y > 4) {
        points.push([x, y]);
        break;
      }
      let j = mirrors.findIndex((m) => m[0] === x && m[1] === y);
      if (j >= 0) {
        points.push([x, y]);
        visited.add(j);
        let sign = mirrors[j][2] ? 1 : -1;
        [dx, dy] = [dy * sign, dx * sign];
      }
    }
    won = x === 6 && y === 0 && visited.size === mirrors.length;
    g.beginPath();
    for (let [a, b] of points) g.lineTo(100 + a * 100, 80 + b * 100);
    g.strokeStyle = won ? "#81ffdf" : "#ffba54";
    g.shadowBlur = 24;
    g.shadowColor = g.strokeStyle;
    g.lineWidth = 9;
    g.stroke();
    g.lineWidth = 3;
    g.strokeStyle = "#fffaec";
    g.stroke();
    g.shadowBlur = 0;
    for (let [i, [a, b, d]] of mirrors.entries()) {
      g.save();
      g.translate(100 + a * 100, 80 + b * 100);
      g.beginPath();
      g.arc(0, 0, 42, 0, TAU);
      g.lineWidth = 2;
      g.strokeStyle = visited.has(i) ? "#f2c272" : "#5b848c";
      g.stroke();
      g.rotate(d ? PI / 4 : -PI / 4);
      g.fillStyle = "#e2f7ff";
      g.fillRect(-37, -6, 74, 12);
      g.fillStyle = "#718e9a";
      g.fillRect(-37, 4, 74, 4);
      g.restore();
    }
    g.fillStyle = "#ffcb72";
    g.beginPath();
    g.arc(19, 380, 18, 0, TAU);
    g.fill();
    g.strokeStyle = won ? "#acffda" : "#bcffff";
    g.beginPath();
    g.arc(674, 80, 21, 0, TAU);
    g.lineWidth = 5;
    g.stroke();
    $("#rayMessage").textContent = won ? "Işık merceğe ulaştı!" : "Işık alan ayna  ·  " + visited.size + " / 6";
    if (won) {
      chime(784);
      chime(988, 0.21);
      chime(1318, 0.48);
      setTimeout(() => {
        if (dialog === "mirrors" && board.isConnected) islandAdvance();
      }, 1150);
    }
  }
  board.onclick = (e) => {
    if (won) return;
    let r = board.getBoundingClientRect(), x = (e.clientX - r.left) * 700 / r.width, y = (e.clientY - r.top) * 560 / r.height;
    let q = mirrors.find(([u, v]) => hypot(u * 100 + 100 - x, v * 100 + 80 - y) < 49);
    if (q) {
      q[2] = 1 - q[2];
      chime(428);
      draw();
    }
  };
  $('#body [data-do="rayHint"]').onclick = () => {
    if (won) return;
    let i = mirrors.findIndex((m, j) => m[2] !== answer[j]);
    if (i >= 0) {
      mirrors[i][2] = answer[i];
      draw();
    }
  };
  draw();
}
