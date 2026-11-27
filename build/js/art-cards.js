function cardSvg(inner) {
  return '<svg viewBox="0 0 200 70" xmlns="http://www.w3.org/2000/svg">' + inner + "</svg>";
}
function cardArt(n) {
  if (n === 4) {
    return cardSvg('<rect width="200" height="70" fill="#1b2744"/>' +
      '<text x="58" y="44" text-anchor="middle" fill="#7dcea0" font-family="Georgia,serif" font-size="26" font-weight="700">124</text>' +
      '<text x="142" y="44" text-anchor="middle" fill="#f5b7b1" font-family="Georgia,serif" font-size="26" font-weight="700">120</text>' +
      '<text x="100" y="62" text-anchor="middle" fill="#e6c56b" font-family="Segoe UI,Arial" font-size="12" font-weight="700">CENSURE LOST</text>');
  }
  if (n === 5) {
    return cardSvg('<rect width="200" height="70" fill="#c5d8ea"/>' +
      '<rect y="46" width="200" height="24" fill="#2f6f93"/>' +
      '<rect x="8" y="34" width="86" height="16" fill="#6b4a2a"/>' +
      '<rect x="22" y="24" width="34" height="12" fill="#d7c4a0"/>' +
      '<rect x="70" y="28" width="10" height="8" fill="#1b2744"/>' +
      '<polygon points="8,50 4,40 18,40" fill="#6b4a2a"/>' +
      '<rect x="112" y="30" width="26" height="20" fill="#f4efe4" stroke="#1b2744"/>' +
      '<polygon points="110,30 125,18 140,30" fill="#b42318"/>' +
      '<circle cx="164" cy="36" r="16" fill="#e6c56b"/>' +
      '<path d="M164 36 L164 20 A16 16 0 0 1 178 42 Z" fill="#1b2744"/>' +
      '<text x="158" y="40" fill="#1b2744" font-family="Segoe UI,Arial" font-size="11" font-weight="700">20%</text>');
  }
  if (n === 6) {
    return cardSvg('<rect width="200" height="70" fill="#f4efe4"/>' +
      '<polyline points="16,52 50,46 84,36 118,24 148,14" fill="none" stroke="#1c6b38" stroke-width="5"/>' +
      '<polygon points="148,6 164,18 140,16" fill="#1c6b38"/>' +
      '<circle cx="174" cy="38" r="12" fill="#d4a017"/>' +
      '<rect x="172" y="24" width="4" height="10" fill="#6b4a2a"/>' +
      '<text x="18" y="28" fill="#1c6b38" font-family="Georgia,serif" font-size="16" font-weight="700">+2%</text>');
  }
  if (n === 7) {
    return cardSvg('<rect width="200" height="70" fill="#efe4d0"/>' +
      '<rect x="8" y="18" width="70" height="36" fill="#1b2744"/>' +
      '<rect x="14" y="24" width="16" height="12" fill="#7dcea0"/>' +
      '<rect x="34" y="24" width="16" height="12" fill="#7dcea0"/>' +
      '<rect x="54" y="24" width="16" height="12" fill="#7dcea0"/>' +
      '<rect x="96" y="16" width="22" height="42" fill="#6b4a2a"/>' +
      '<circle cx="140" cy="30" r="7" fill="#e0b080"/><rect x="132" y="38" width="16" height="16" fill="#1e4d8c"/>' +
      '<circle cx="166" cy="32" r="7" fill="#e0b080"/><rect x="158" y="40" width="16" height="14" fill="#2c7a46"/>' +
      '<text x="112" y="64" fill="#1b2744" font-family="Georgia,serif" font-size="13" font-weight="700">164 OUT</text>');
  }
  if (n === 8) {
    return cardSvg('<rect width="200" height="70" fill="#efe6d6"/>' +
      '<rect x="16" y="42" width="78" height="12" fill="#6b4a2a"/>' +
      '<rect x="48" y="24" width="7" height="20" fill="#6b4a2a"/>' +
      '<circle cx="66" cy="26" r="11" fill="#d4a017"/>' +
      '<rect x="124" y="12" width="58" height="42" fill="#1b2744"/>' +
      '<text x="153" y="40" text-anchor="middle" fill="#fff" font-family="Georgia,serif" font-size="20" font-weight="700">25y</text>');
  }
  if (n === 9) {
    return cardSvg('<rect width="200" height="70" fill="#d5ead8"/>' +
      '<rect x="14" y="18" width="36" height="4" fill="#f7f3ea"/>' +
      '<rect x="16" y="18" width="4" height="34" fill="#f7f3ea"/>' +
      '<rect x="30" y="18" width="4" height="34" fill="#f7f3ea"/>' +
      '<rect x="44" y="18" width="4" height="34" fill="#f7f3ea"/>' +
      '<text x="118" y="46" text-anchor="middle" fill="#1b2744" font-family="Georgia,serif" font-size="28" font-weight="700">108</text>');
  }
  if (n === 10) {
    return cardSvg('<rect width="200" height="70" fill="#e7eef4"/>' +
      '<rect y="56" width="200" height="14" fill="#9aa7b2"/>' +
      '<rect y="54" width="200" height="3" fill="#f7f3ea"/>' +
      '<circle cx="46" cy="50" r="14" fill="#222"/><circle cx="46" cy="50" r="6" fill="#ddd"/>' +
      '<circle cx="108" cy="50" r="14" fill="#222"/><circle cx="108" cy="50" r="6" fill="#ddd"/>' +
      '<path d="M54 48 L92 48 L102 36 L74 32 L58 42 Z" fill="#b42318"/>' +
      '<path d="M74 32 L66 20 L86 18 L98 32 Z" fill="#1b2744"/>' +
      '<circle cx="82" cy="18" r="8" fill="#c0392b"/>' +
      '<rect x="146" y="8" width="4" height="46" fill="#222"/>' +
      '<rect x="150" y="8" width="11" height="11" fill="#111"/><rect x="161" y="8" width="11" height="11" fill="#f4efe4"/>' +
      '<rect x="150" y="19" width="11" height="11" fill="#f4efe4"/><rect x="161" y="19" width="11" height="11" fill="#111"/>' +
      '<text x="172" y="48" text-anchor="middle" fill="#1b2744" font-family="Segoe UI,Arial" font-size="12" font-weight="700">LAST</text>');
  }
  if (n === 11) {
    return cardSvg('<rect width="200" height="70" fill="#f4efe4"/>' +
      '<rect x="24" y="20" width="12" height="28" fill="#5c6b7a"/>' +
      '<circle cx="30" cy="16" r="9" fill="#c0c6ce"/>' +
      '<rect x="96" y="24" width="36" height="28" fill="#1b2744"/>' +
      '<rect x="104" y="30" width="20" height="6" fill="#f4efe4"/>' +
      '<text x="148" y="44" fill="#8c2a1a" font-family="Georgia,serif" font-size="18" font-weight="700">SUN</text>');
  }
  if (n === 12) {
    return cardSvg('<rect width="200" height="70" fill="#f4efe4"/>' +
      '<rect x="14" y="40" width="14" height="16" fill="#c4a574"/>' +
      '<rect x="32" y="30" width="14" height="26" fill="#b4332a"/>' +
      '<rect x="50" y="18" width="14" height="38" fill="#1c6b38"/>' +
      '<text x="78" y="46" fill="#1b2744" font-family="Georgia,serif" font-size="26" font-weight="700">2.9%</text>');
  }
  return cardSvg('<rect width="200" height="70" fill="#d7e6f3"/>' +
    '<path d="M18 36 L58 28 L66 34 L28 44 Z" fill="#1b2744"/>' +
    '<path d="M58 28 L70 24 L74 30 L66 34 Z" fill="#5c6b7a"/>' +
    '<path d="M36 30 L78 22 L86 28 L46 38 Z" fill="#1b2744"/>' +
    '<path d="M78 22 L90 18 L94 24 L86 28 Z" fill="#5c6b7a"/>' +
    '<circle cx="132" cy="28" r="4" fill="#b42318"/>' +
    '<rect x="112" y="26" width="40" height="3" fill="#b42318"/>' +
    '<rect x="130" y="16" width="3" height="28" fill="#b42318"/>' +
    '<rect x="12" y="50" width="176" height="3" fill="#6b4a2a"/>' +
    '<rect x="20" y="46" width="3" height="8" fill="#6b4a2a"/>' +
    '<rect x="48" y="46" width="3" height="8" fill="#6b4a2a"/>' +
    '<text x="150" y="44" fill="#1b2744" font-family="Segoe UI,Arial" font-size="11" font-weight="700">DRONE</text>');
}
