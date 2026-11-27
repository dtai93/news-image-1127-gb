const LON0 = -140, LON1 = 192, LAT0 = -50, LAT1 = 78;
const LAND = [
  [[-130, 55], [-124, 48], [-120, 34], [-112, 28], [-104, 22], [-97, 16], [-88, 16], [-81, 25], [-76, 35], [-70, 41], [-66, 45], [-62, 47], [-68, 58], [-84, 64], [-100, 73], [-120, 72], [-138, 68], [-130, 55]],
  [[-80, 12], [-62, 10], [-52, 5], [-36, -6], [-40, -16], [-44, -23], [-50, -28], [-64, -40], [-72, -55], [-76, -48], [-76, -36], [-78, -16], [-81, 0], [-79, 8], [-80, 12]],
  [[-17, 21], [-16, 32], [-6, 35], [10, 32], [25, 32], [33, 30], [43, 12], [51, 11], [42, -2], [38, -16], [32, -28], [20, -35], [14, -18], [8, 4], [-6, 5], [-16, 12], [-17, 21]],
  [[-10, 36], [-9, 43], [-8, 51], [-5, 59], [6, 58], [8, 54], [12, 62], [26, 70], [32, 70], [30, 60], [24, 42], [12, 38], [-2, 36], [-10, 36]],
  [[-8, 50], [-6, 58], [-2, 59], [1, 52], [1, 50], [-5, 50], [-8, 50]],
  [[32, 40], [48, 38], [58, 25], [68, 24], [73, 8], [80, 8], [77, 20], [88, 26], [97, 8], [104, 1], [109, 14], [121, 23], [128, 34], [140, 42], [155, 55], [168, 66], [180, 70], [140, 73], [90, 72], [60, 68], [40, 62], [32, 48]],
  [[130, 32], [134, 34], [138, 35], [141, 41], [145, 43], [145, 40], [141, 35], [136, 34], [131, 31], [130, 32]],
  [[113, -22], [124, -15], [132, -12], [141, -11], [146, -16], [153, -26], [150, -38], [141, -38], [130, -33], [115, -34], [113, -26]],
  [[166, -46], [169, -41], [172, -39], [175, -37], [178, -39], [174, -43], [168, -47], [166, -46]],
  [[95, -8], [112, -2], [120, -8], [132, -8], [141, -2], [128, 4], [112, 2], [96, 4], [95, -8]],
  [[43, -12], [50, -15], [48, -25], [43, -25], [43, -12]]
];
function mapXY(lon, lat, w, h) {
  return [((lon - LON0) / (LON1 - LON0)) * w, ((LAT1 - lat) / (LAT1 - LAT0)) * h];
}
function regionFill(name) {
  for (let i = 0; i < REGIONS.length; i++) {
    if (REGIONS[i][0] === name) return REGIONS[i][1];
  }
  return "#1b2744";
}
function renderMap(host) {
  const w = host.clientWidth || 284;
  const h = host.clientHeight || 220;
  let d = "";
  LAND.forEach(function (poly) {
    poly.forEach(function (p, i) {
      const xy = mapXY(p[0], p[1], w, h);
      d += (i ? "L" : "M") + xy[0].toFixed(1) + " " + xy[1].toFixed(1);
    });
    d += "Z";
  });
  const eq = mapXY(0, 0, w, h);
  host.innerHTML = '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '">' +
    '<rect width="' + w + '" height="' + h + '" fill="#1a4d78"/>' +
    '<path d="' + d + '" fill="#f0e2c4" stroke="#b9a27a" stroke-width="1"/>' +
    '<line x1="0" y1="' + eq[1].toFixed(1) + '" x2="' + w + '" y2="' + eq[1].toFixed(1) + '" stroke="#2d6a9a" stroke-width="1"/>' +
    "</svg>";
  const placed = [];
  STORIES.forEach(function (s) {
    if (s.tier === "also") return;
    let xy = mapXY(s.lon, s.lat, w, h);
    let k = 0;
    while (placed.some(function (p) { return Math.hypot(p[0] - xy[0], p[1] - xy[1]) < 14; }) && k < 12) {
      xy = [xy[0] + Math.cos(k * 1.4) * (8 + k), xy[1] + Math.sin(k * 1.4) * (6 + k)];
      k++;
    }
    xy[0] = Math.max(8, Math.min(w - 8, xy[0]));
    xy[1] = Math.max(8, Math.min(h - 8, xy[1]));
    placed.push(xy);
    const pin = document.createElement("span");
    pin.className = "pin";
    pin.textContent = String(s.n);
    pin.style.cssText = "position:absolute;left:" + (xy[0] - 7) + "px;top:" + (xy[1] - 7) + "px;width:14px;height:14px;border-radius:50%;background:" +
      regionFill(s.region) + ";color:#fff;font-size:10.5px;font-weight:700;line-height:14px;text-align:center;border:1px solid #fff;";
    host.appendChild(pin);
  });
}
