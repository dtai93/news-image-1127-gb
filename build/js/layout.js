function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function storyCard(s, cls) {
  const a = el("article", cls);
  const art = el("div", "art");
  art.innerHTML = cls === "lead" ? leadArt(s.n) : cardArt(s.n);
  const cap = el("div", "cap");
  cap.appendChild(el("span", null, s.place.toUpperCase()));
  cap.appendChild(el("span", null, s.field.toUpperCase()));
  art.appendChild(cap);
  art.appendChild(el("span", "badge", String(s.n)));
  a.appendChild(art);
  a.appendChild(el("h2", null, s.headline));
  const dek = el("p", "dek", s.dek);
  a.appendChild(dek);
  const meta = el("div", "meta");
  meta.appendChild(el("span", "src", s.source));
  meta.appendChild(el("span", "st " + s.status, s.status));
  a.appendChild(meta);
  return a;
}
function numbers() {
  const box = el("aside", "nums");
  box.appendChild(el("h3", null, "THE DAY IN NUMBERS"));
  FIGURES.forEach(function (f) {
    const row = el("div", "num");
    row.appendChild(el("div", "v", f[0]));
    row.appendChild(el("div", "l", f[1]));
    box.appendChild(row);
  });
  return box;
}
function alsoList() {
  const box = el("section", "also");
  box.appendChild(el("h3", null, "ALSO ON FRIDAY 27 NOVEMBER"));
  const cols = el("div", "also-cols");
  const also = STORIES.filter(function (s) { return s.tier === "also"; });
  const mid = Math.ceil(also.length / 2);
  [also.slice(0, mid), also.slice(mid)].forEach(function (chunk) {
    const ol = el("ol");
    chunk.forEach(function (s) {
      const li = el("li");
      li.appendChild(el("span", "n", String(s.n)));
      li.appendChild(document.createTextNode(" " + s.place + " — " + s.headline));
      ol.appendChild(li);
    });
    cols.appendChild(ol);
  });
  box.appendChild(cols);
  return box;
}
function render() {
  const page = document.getElementById("page");
  const top = el("header", "topbar");
  top.appendChild(el("span", null, PAGE.kicker));
  top.appendChild(el("span", "count", PAGE.count));
  page.appendChild(top);
  page.appendChild(el("h1", "mast", PAGE.date));
  page.appendChild(el("p", "tag", PAGE.tagline));
  const chips = el("div", "chips");
  REGIONS.forEach(function (r) {
    const c = el("span", "chip", r[0].toUpperCase() + " " + r[2]);
    c.style.background = r[1];
    chips.appendChild(c);
  });
  page.appendChild(chips);
  const tl = el("div", "timeline");
  tl.appendChild(el("span", "tl-k", "THE DAY IN UTC"));
  TIMELINE.forEach(function (t) {
    const s = el("span");
    s.appendChild(el("b", null, t[0]));
    s.appendChild(document.createTextNode(" " + t[1]));
    tl.appendChild(s);
  });
  page.appendChild(tl);
  const mid = el("div", "mid");
  STORIES.forEach(function (s) { if (s.tier === "lead") mid.appendChild(storyCard(s, "lead")); });
  mid.appendChild(numbers());
  page.appendChild(mid);
  const mains = el("div", "mains");
  STORIES.forEach(function (s) { if (s.tier === "main") mains.appendChild(storyCard(s, "card")); });
  page.appendChild(mains);
  const lower = el("div", "lower");
  lower.appendChild(alsoList());
  const mapbox = el("section", "mapbox");
  mapbox.appendChild(el("h3", null, "WHERE IT HAPPENED"));
  const map = el("div");
  map.id = "map";
  mapbox.appendChild(map);
  mapbox.appendChild(el("div", "mapnote", "Pins 1–13 match the cards"));
  lower.appendChild(mapbox);
  page.appendChild(lower);
  const dc = el("section", "datecheck");
  const p1 = el("p");
  p1.appendChild(el("span", "dh", "DATE CHECK "));
  p1.appendChild(document.createTextNode("Every story on this page happened or was first reported on 27 November 2026 (any time zone)."));
  dc.appendChild(p1);
  dc.appendChild(el("p", null, "Left out: " + LEFT_OUT.join(" · ")));
  page.appendChild(dc);
  page.appendChild(el("footer", "foot", "Sources: RNZ · BBC · Guardian · Japan Times · Kabutan · Nikkei Asia · Jiji · Reuters · USGS. Scenes are drawn illustrations, not photographs."));
  renderMap(document.getElementById("map"));
}
render();
