const LON0 = -100, LON1 = 185, LAT0 = -56, LAT1 = 75;
const LAND = [
  [[-124, 49], [-123, 38], [-117, 32], [-110, 24], [-105, 22], [-97, 16], [-90, 16], [-81, 25], [-80, 31], [-76, 35], [-74, 40], [-70, 42], [-66, 45], [-60, 47], [-64, 58], [-80, 64], [-96, 68], [-115, 66], [-124, 52]],
  [[-78, 9], [-70, 12], [-61, 10], [-50, 5], [-35, -5], [-40, -18], [-48, -28], [-58, -38], [-66, -48], [-72, -55], [-75, -48], [-74, -36], [-73, -18], [-77, -8], [-80, 1], [-77, 7]],
  [[-17, 21], [-16, 32], [-8, 35], [2, 36], [10, 33], [25, 32], [32, 31], [43, 12], [51, 12], [43, 0], [40, -15], [34, -28], [19, -35], [12, -17], [8, 4], [-6, 6], [-15, 12]],
  [[-9, 37], [-8, 43], [-9, 49], [-2, 50], [2, 51], [8, 54], [14, 58], [22, 66], [28, 71], [34, 64], [32, 56], [26, 50], [18, 42], [8, 38], [-5, 36]],
  [[-8, 50], [-5, 55], [-3, 59], [-1, 53], [1, 51], [-5, 50]],
  [[-10, 52], [-8, 55], [-6, 55], [-6, 51], [-9, 51]],
  [[32, 42], [40, 37], [48, 30], [58, 26], [68, 25], [73, 18], [77, 8], [82, 16], [88, 22], [98, 16], [104, 1], [109, 14], [114, 22], [122, 30], [128, 38], [135, 46], [145, 52], [156, 51], [163, 56], [158, 64], [175, 68], [140, 72], [80, 72], [50, 66], [34, 50]],
  [[128, 30], [132, 33], [136, 34], [140, 36], [142, 41], [146, 44], [147, 38], [143, 33], [138, 32], [132, 30]],
  [[113, -22], [125, -15], [136, -12], [142, -11], [146, -17], [155, -25], [155, -29], [151, -38], [136, -35], [124, -33], [115, -34], [113, -26]],
  [[168, -33], [174, -34], [180, -36], [181, -43], [174, -44], [168, -40]],
  [[165, -43], [170, -42], [174, -45], [172, -49], [166, -48]],
  [[95, 6], [106, 0], [118, -4], [128, -8], [138, -4], [128, 2], [114, 2], [100, 4]],
  [[43, -12], [50, -16], [47, -25], [44, -25]]
];
const NUDGE = { 2: [-14, -8], 4: [-6, -28], 5: [-20, 16], 6: [28, 0], 8: [18, 10], 9: [16, -18], 10: [-22, 16], 11: [20, -18], 12: [6, 28] };
function renderMap(host) {
  const W = host.clientWidth || 284;
  const H = host.clientHeight || 210;
  const scale = Math.min(W / (LON1 - LON0), H / (LAT1 - LAT0));
  const ox = (W - (LON1 - LON0) * scale) / 2;
  const oy = (H - (LAT1 - LAT0) * scale) / 2;
  const xy = function (lon, lat) {
    return [ox + (lon - LON0) * scale, oy + (LAT1 - lat) * scale];
  };
  let d = "";
  LAND.forEach(function (poly) {
    poly.forEach(function (p, i) {
      const q = xy(p[0], p[1]);
      d += (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1);
    });
    d += "Z";
  });
  const eq = xy(0, 0);
  host.innerHTML = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '">' +
    '<rect width="' + W + '" height="' + H + '" fill="#1a4d78"/>' +
    '<path d="' + d + '" fill="#f3e6cc" stroke="#8d7348" stroke-width="0.8"/>' +
    '<line x1="0" y1="' + eq[1].toFixed(1) + '" x2="' + W + '" y2="' + eq[1].toFixed(1) + '" stroke="#2a6d9c" stroke-width="0.6"/>' +
    "</svg>";
  const placed = [];
  STORIES.forEach(function (s) {
    if (s.tier === "also") return;
    const q = xy(s.lon, s.lat);
    const n = NUDGE[s.n];
    if (n) { q[0] += n[0]; q[1] += n[1]; }
    let k = 0;
    while (placed.some(function (p) { return Math.hypot(p[0] - q[0], p[1] - q[1]) < 18; }) && k < 8) {
      q[0] += k % 2 ? 6 : -6;
      q[1] += k % 2 ? 10 : -10;
      k++;
    }
    q[0] = Math.max(9, Math.min(W - 9, q[0]));
    q[1] = Math.max(9, Math.min(H - 9, q[1]));
    placed.push(q.slice());
    let fill = "#1b2744";
    REGIONS.forEach(function (r) { if (r[0] === s.region) fill = r[1]; });
    const pin = document.createElement("span");
    pin.textContent = String(s.n);
    pin.style.cssText = "position:absolute;left:" + (q[0] - 7) + "px;top:" + (q[1] - 7) + "px;width:15px;height:15px;border-radius:50%;background:" +
      fill + ";color:#fff;font-size:10px;font-weight:700;line-height:15px;text-align:center;border:1px solid #fff;box-sizing:border-box;";
    host.appendChild(pin);
  });
}
