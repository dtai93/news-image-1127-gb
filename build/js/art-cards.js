function cardSvg(inner) {
  return '<svg viewBox="0 0 200 70" xmlns="http://www.w3.org/2000/svg">' + inner + "</svg>";
}
function cardArt(n) {
  const sky = '<rect width="200" height="70" fill="#d7e6f3"/>';
  if (n === 4) {
    return cardSvg('<rect width="200" height="70" fill="#1b2744"/>' +
      '<text x="58" y="46" text-anchor="middle" fill="#7dcea0" font-family="Georgia,serif" font-size="28" font-weight="700">124</text>' +
      '<text x="142" y="46" text-anchor="middle" fill="#f5b7b1" font-family="Georgia,serif" font-size="28" font-weight="700">120</text>' +
      '<text x="100" y="64" text-anchor="middle" fill="#e6c56b" font-family="Segoe UI,Arial" font-size="11" font-weight="700">CENSURE LOST</text>');
  }
  if (n === 5) {
    return cardSvg(sky + '<rect y="40" width="200" height="30" fill="#3d7ea6"/>' +
      '<rect x="16" y="30" width="78" height="16" fill="#8d6a3e"/><rect x="28" y="22" width="40" height="10" fill="#c4a574"/>' +
      '<rect x="118" y="28" width="28" height="22" fill="#f4efe4" stroke="#1b2744"/>' +
      '<path d="M150 50 L168 28 A22 22 0 0 1 186 50 Z" fill="#d4a017"/>' +
      '<text x="168" y="46" text-anchor="middle" fill="#1b2744" font-family="Segoe UI,Arial" font-size="11" font-weight="700">20%</text>');
  }
  if (n === 6) {
    return cardSvg('<rect width="200" height="70" fill="#f4efe4"/>' +
      '<polyline points="12,54 48,48 80,40 112,28 150,16" fill="none" stroke="#1c6b38" stroke-width="4"/>' +
      '<polygon points="150,8 162,20 142,18" fill="#1c6b38"/>' +
      '<circle cx="172" cy="36" r="14" fill="#d4a017"/><rect x="170" y="22" width="4" height="10" fill="#6b4a2a"/>' +
      '<text x="40" y="24" fill="#1c6b38" font-family="Georgia,serif" font-size="16" font-weight="700">+2%</text>');
  }
  if (n === 7) {
    return cardSvg('<rect width="200" height="70" fill="#efe4d0"/>' +
      '<rect x="8" y="16" width="22" height="16" fill="#1b2744"/><rect x="34" y="16" width="22" height="16" fill="#1b2744"/>' +
      '<rect x="60" y="16" width="22" height="16" fill="#1b2744"/>' +
      '<rect x="12" y="20" width="14" height="8" fill="#7dcea0"/><rect x="38" y="20" width="14" height="8" fill="#7dcea0"/>' +
      '<rect x="64" y="20" width="14" height="8" fill="#7dcea0"/>' +
      '<rect x="110" y="18" width="28" height="40" fill="#6b4a2a"/>' +
      '<circle cx="150" cy="32" r="7" fill="#e0b080"/><rect x="142" y="40" width="16" height="18" fill="#1b2744"/>' +
      '<circle cx="176" cy="34" r="7" fill="#e0b080"/><rect x="168" y="42" width="16" height="16" fill="#2c7a46"/>' +
      '<text x="46" y="58" fill="#1b2744" font-family="Georgia,serif" font-size="14" font-weight="700">164</text>');
  }
  if (n === 8) {
    return cardSvg('<rect width="200" height="70" fill="#efe6d6"/>' +
      '<rect x="20" y="40" width="90" height="16" fill="#6b4a2a"/>' +
      '<rect x="58" y="22" width="8" height="22" fill="#6b4a2a"/><circle cx="74" cy="26" r="10" fill="#d4a017"/>' +
      '<rect x="130" y="14" width="52" height="40" fill="#1b2744"/>' +
      '<text x="156" y="42" text-anchor="middle" fill="#fff" font-family="Georgia,serif" font-size="18" font-weight="700">25y</text>');
  }
  if (n === 9) {
    return cardSvg('<rect width="200" height="70" fill="#d5ead8"/>' +
      '<rect x="18" y="16" width="4" height="36" fill="#f4efe4"/><rect x="30" y="16" width="4" height="36" fill="#f4efe4"/>' +
      '<rect x="42" y="16" width="4" height="36" fill="#f4efe4"/><rect x="16" y="16" width="32" height="4" fill="#f4efe4"/>' +
      '<text x="120" y="46" text-anchor="middle" fill="#1b2744" font-family="Georgia,serif" font-size="28" font-weight="700">108</text>');
  }
  if (n === 10) {
    return cardSvg('<rect width="200" height="70" fill="#e7eef4"/>' +
      '<rect x="24" y="36" width="70" height="10" fill="#b42318"/><circle cx="40" cy="50" r="9" fill="#222"/><circle cx="80" cy="50" r="9" fill="#222"/>' +
      '<polygon points="150,14 168,14 168,28 186,28 186,42 150,42" fill="#111"/>' +
      '<rect x="150" y="14" width="8" height="28" fill="#f4efe4"/>' +
      '<text x="118" y="30" fill="#1b2744" font-family="Segoe UI,Arial" font-size="12" font-weight="700">LAST</text>');
  }
  if (n === 11) {
    return cardSvg('<rect width="200" height="70" fill="#f4efe4"/>' +
      '<rect x="28" y="16" width="10" height="28" fill="#5c6b7a"/><circle cx="33" cy="14" r="8" fill="#c0c6ce"/>' +
      '<rect x="100" y="22" width="40" height="32" fill="#1b2744"/>' +
      '<rect x="108" y="28" width="24" height="8" fill="#f4efe4"/>' +
      '<text x="156" y="42" fill="#8c2a1a" font-family="Georgia,serif" font-size="16" font-weight="700">SUN</text>');
  }
  if (n === 12) {
    return cardSvg('<rect width="200" height="70" fill="#f4efe4"/>' +
      '<rect x="16" y="40" width="16" height="16" fill="#8d6a3e"/><rect x="38" y="30" width="16" height="26" fill="#b4332a"/>' +
      '<rect x="60" y="18" width="16" height="38" fill="#1c6b38"/>' +
      '<text x="100" y="46" fill="#1b2744" font-family="Georgia,serif" font-size="26" font-weight="700">2.9%</text>');
  }
  return cardSvg(sky +
    '<path d="M20 40 L70 28 L78 36 L36 48 Z" fill="#1b2744"/>' +
    '<path d="M40 32 L90 20 L98 28 L52 40 Z" fill="#5c6b7a"/>' +
    '<ellipse cx="140" cy="30" rx="16" ry="6" fill="#b4332a"/>' +
    '<rect x="16" y="52" width="170" height="4" fill="#6b4a2a"/>' +
    '<text x="150" y="64" fill="#1b2744" font-family="Segoe UI,Arial" font-size="11" font-weight="700">DRONE</text>');
}
