const REGIONS = [
  ["Europe", "#1e4d8c", 5],
  ["Middle East", "#9a6b12", 1],
  ["Africa", "#2a6b32", 2],
  ["Asia", "#b4332a", 17],
  ["Americas", "#5c3d8a", 3],
  ["Oceania", "#0d7a6f", 8]
];
const FIGURES = [
  ["65–65", "NZ seats apiece, final count"],
  ["164", "Freed from a Noida scam hub"],
  ["58,711", "Nikkei close, up 2.11%"],
  ["2.9%", "Tokyo core inflation, November"],
  ["25 yrs", "Sentence for ex-governor Obado"],
  ["108", "Australia all out at the Gabba"]
];
const TIMELINE = [
  ["00:07", "Solomons quake"],
  ["01:00", "NZ final count"],
  ["02:13", "Vanuatu quake"],
  ["04:44", "Chile quake"],
  ["06:00", "Nikkei up 2%"],
  ["06:30", "KOSPI higher"]
];
const LEFT_OUT = [
  "Macy's parade postponed to Saturday, 26 Nov",
  "Thanksgiving storm cut power for nearly 1 million, 26 Nov",
  "Two Italians killed in a Kuwait drone strike, 26 Nov",
  "EU budget summit ended with no deal, 26 Nov",
  "De Cos named next ECB president, 26 Nov",
  "Kim Jong Un toured nuclear sites, 26 Nov"
];
const KEYS = ["n", "tier", "status", "region", "field", "place", "lat", "lon", "headline", "dek", "source"];
const RAW = [
  [1, "lead", "OFFICIAL", "Oceania", "politics", "Wellington", -41.29, 174.78, "New Zealand count leaves no majority", "Each bloc holds 65 of 130 seats.", "RNZ; BBC"],
  [2, "lead", "OFFICIAL", "Africa", "war", "Lubero", -0.16, 29.22, "Uganda to quit Lubero within weeks", "Handover in North Kivu within two weeks.", "BBC"],
  [3, "lead", "REPORTED", "Middle East", "law", "Jerusalem", 31.78, 35.21, "Judges urge end to Netanyahu trial", "Low conviction chance in one of three cases.", "Guardian"],
  [4, "main", "RESULT", "Asia", "politics", "Nagatacho", 35.68, 139.74, "Japan's Senate saves education minister", "Lost 124–120 in the Senate.", "Japan Times"],
  [5, "main", "OFFICIAL", "Oceania", "economy", "Canberra", -35.28, 149.13, "Australia orders gas kept for home use", "Hold back 20% of LNG from 2028.", "Japan Times"],
  [6, "main", "RESULT", "Asia", "markets", "Kabutocho", 35.68, 139.78, "Tokyo shares rise more than 2 percent", "Up 1,212 to close at 58,711.", "Kabutan"],
  [7, "main", "OFFICIAL", "Asia", "crime", "Noida", 28.54, 77.39, "India frees 164 people from a scam hub", "92 Indonesians, 72 Malaysians.", "BBC"],
  [8, "main", "RESULT", "Africa", "law", "Nairobi", -1.29, 36.82, "Former governor jailed 25 years in Kenya", "Obado and an aide got 25 years.", "BBC"],
  [9, "main", "RESULT", "Oceania", "sport", "Brisbane", -27.48, 153.03, "England thrash Australia at the Gabba", "All out 108; Overton took 5-12.", "BBC Sport"],
  [10, "main", "OFFICIAL", "Europe", "sport", "Valencia", 39.46, -0.38, "Marquez will retire after Sunday's race", "Last MotoGP race is Sunday.", "BBC Sport"],
  [11, "main", "CLAIM", "Europe", "politics", "Madrid", 40.42, -3.7, "Sanchez insists he will not lose", "Expects a left win on Sunday.", "Guardian"],
  [12, "main", "OFFICIAL", "Asia", "economy", "Shinjuku", 35.69, 139.7, "Tokyo core prices rise 2.9 percent", "Core CPI rose from 2.6%.", "Japan Times"],
  [13, "main", "OFFICIAL", "Europe", "war", "Ludza", 56.54, 27.72, "Nato jets scramble over Latvian airspace", "One drone crossed overnight.", "Guardian"],
  [14, "also", "OFFICIAL", "Oceania", "law", "Leongatha", -38.48, 145.95, "Last High Court bid filed", "Filed by Friday's deadline.", "BBC"],
  [15, "also", "REPORTED", "Asia", "health", "New Delhi", 28.61, 77.21, "Marital rape laws still fail", "Partner violence 35% above average.", "BBC"],
  [16, "also", "CLAIM", "Asia", "politics", "Dhaka", 23.81, 90.41, "Hasina sets 16 December return", "Says she will leave Delhi that day.", "BBC"],
  [17, "also", "OFFICIAL", "Americas", "politics", "Caracas", 10.48, -66.9, "Moves to lift an office ban", "Speaker wants the law repealed.", "BBC"],
  [18, "also", "OFFICIAL", "Europe", "sport", "Cardiff", 51.48, -3.18, "Fury cleared to box Joshua", "Cleared for 11 December in Cardiff.", "BBC Sport"],
  [19, "also", "CLAIM", "Oceania", "sport", "Perth", -31.95, 115.86, "Lyon set to miss the Test", "Spinner with 577 wickets set to sit out.", "BBC Sport"],
  [20, "also", "RESULT", "Asia", "markets", "Seoul", 37.57, 126.98, "KOSPI closes 204 points up", "Up 204.47 points to 4,915.68.", "Kabutan"],
  [21, "also", "OFFICIAL", "Asia", "education", "Kasumigaseki", 35.67, 139.75, "Truancy hit 359,424", "359,424 pupils absent 30 days or more.", "Japan Times"],
  [22, "also", "OFFICIAL", "Asia", "economy", "Otemachi", 35.69, 139.77, "Queries a 15% US tariff", "Akazawa said a 15% duty could hurt.", "Japan Times"],
  [23, "also", "REPORTED", "Europe", "health", "London", 51.51, -0.13, "45% faced racism at work", "Of 2,506 adults, 45% reported racism.", "Guardian"],
  [24, "also", "ONGOING", "Asia", "politics", "Taipei", 25.03, 121.57, "Local elections on Saturday", "Mayors in 22 districts; vote is Saturday.", "Guardian"],
  [25, "also", "OFFICIAL", "Oceania", "science", "Auki", -9.58, 161.24, "M5.1 quake, no tsunami", "Magnitude 5.1 at 00:07 UTC, no tsunami.", "USGS"],
  [26, "also", "OFFICIAL", "Americas", "science", "Puerto Aysen", -44.57, -79.76, "M5.0 quake, no tsunami", "Magnitude 5.0 at 04:44 UTC, no tsunami.", "USGS"],
  [27, "also", "OFFICIAL", "Asia", "culture", "Minato", 35.66, 139.75, "Walkman up to 655,000 yen", "New line costs up to 655,000 yen.", "Japan Times"],
  [28, "also", "OFFICIAL", "Asia", "economy", "Kobe", 34.69, 135.2, "Vacant-condo tax of 0.7%", "Draft levy is 0.7% of assessed value.", "Japan Times"],
  [29, "also", "ONGOING", "Americas", "disaster", "New York", 40.71, -74.01, "Flight delays ran into Friday", "Hundreds more flights delayed Friday.", "BBC"],
  [30, "also", "OFFICIAL", "Oceania", "science", "Sola", -14.63, 167.86, "M5.0 quake, no tsunami", "Magnitude 5.0 at 02:13 UTC, no tsunami.", "USGS"],
  [31, "also", "REPORTED", "Asia", "markets", "Marunouchi", 35.68, 139.76, "Dollar in the lower 159s", "Dollar hovered in the lower 159-yen range.", "Kabutan"],
  [32, "also", "OFFICIAL", "Asia", "markets", "Nihonbashi", 35.68, 139.77, "Foreigners sold 918.8bn yen", "A fourth weekly net sale of that sum.", "Kabutan"],
  [33, "also", "OFFICIAL", "Asia", "science", "Tobelo", 2.04, 126.65, "M4.6 quake, no tsunami", "Magnitude 4.6 at 04:17 UTC, no tsunami.", "USGS"],
  [34, "also", "REPORTED", "Oceania", "media", "Adelaide", -34.93, 138.6, "Site posts banned Spain polls", "Carries polls in Spain's five-day blackout.", "Guardian"],
  [35, "also", "OFFICIAL", "Asia", "crime", "Chiyoda", 35.69, 139.75, "Warns of drink spiking", "Spiking up by more than half; 93% men.", "Japan Times"],
  [36, "also", "OFFICIAL", "Asia", "science", "Vilyuchinsk", 51.39, 159.37, "M4.8 quake, no tsunami", "Magnitude 4.8 at 11:02 UTC, no tsunami.", "USGS"]
];
const STORIES = RAW.map(function (r) {
  const o = {};
  KEYS.forEach(function (k, i) { o[k] = r[i]; });
  return o;
});
const PAGE = {
  kicker: "THE WORLD IN ONE DAY",
  count: "36 STORIES · 6 REGIONS",
  date: "Friday 27 November 2026",
  tagline: "New Zealand deadlocks at 65 seats · Uganda to leave Lubero · Judges urge Netanyahu case end"
};
