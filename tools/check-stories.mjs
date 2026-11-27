import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("../data/stories.json", import.meta.url)));
const need = ["n", "tier", "status", "region", "field", "place", "lat", "lon", "headline", "dek", "source", "scene", "url"];
const tiers = { lead: 0, main: 0, also: 0 };
const regions = {};
const places = new Map();
const errors = [];
const words = (s) => s.trim().split(/\s+/).filter(Boolean);

if (!Array.isArray(data.stories)) errors.push("stories missing");
const stories = data.stories ?? [];
if (stories.length < 36 || stories.length > 42) errors.push(`story count ${stories.length}`);
if (!Array.isArray(data.figures) || data.figures.length !== 6) errors.push("figures must be 6");
if (!Array.isArray(data.timeline) || data.timeline.length < 5 || data.timeline.length > 6) errors.push("timeline must be 5-6");
if (!Array.isArray(data.date_check) || data.date_check.length < 4) errors.push("date_check short");

stories.forEach((s, i) => {
  for (const k of need) if (s[k] === undefined || s[k] === "") errors.push(`#${s.n} missing ${k}`);
  if (s.n !== i + 1) errors.push(`n ${s.n} out of order`);
  tiers[s.tier] = (tiers[s.tier] ?? 0) + 1;
  regions[s.region] = (regions[s.region] ?? 0) + 1;
  const hw = words(s.headline);
  if (hw.length > 8) errors.push(`#${s.n} headline ${hw.length} words`);
  if (s.tier === "also" && s.headline.length > 48) errors.push(`#${s.n} also headline ${s.headline.length} chars`);
  if (words(s.dek).length > 16) errors.push(`#${s.n} dek ${words(s.dek).length} words`);
  if (words(s.timelineText || "").length) {}
  const key = String(s.place).toLowerCase();
  if (places.has(key)) errors.push(`duplicate place ${s.place} (#${places.get(key)} and #${s.n})`);
  places.set(key, s.n);
  if (typeof s.lat !== "number" || typeof s.lon !== "number") errors.push(`#${s.n} lat/lon`);
});

for (const t of data.timeline ?? []) {
  if (words(t.text).length > 5) errors.push(`timeline "${t.text}" too long`);
  if (!stories.some((s) => s.n === t.story)) errors.push(`timeline story ${t.story} missing`);
}
for (const f of data.figures ?? []) {
  if (!stories.some((s) => s.n === f.story)) errors.push(`figure story ${f.story} missing`);
}
if (tiers.lead !== 3) errors.push(`leads ${tiers.lead}`);
if (tiers.main !== 10) errors.push(`mains ${tiers.main}`);

console.log("stories", stories.length);
console.log("tiers", tiers);
console.log("regions", regions);
if (errors.length) {
  console.log("FAIL");
  for (const e of errors) console.log(" -", e);
  process.exit(1);
}
console.log("OK");
