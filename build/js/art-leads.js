function leadSvg(inner) {
  return '<svg viewBox="0 0 300 132" xmlns="http://www.w3.org/2000/svg">' + inner + "</svg>";
}
function banner(label) {
  return '<rect y="114" width="300" height="18" fill="#b42318"/>' +
    '<text x="150" y="127" text-anchor="middle" fill="#fff" font-family="Segoe UI,Arial" font-size="13" font-weight="700">' +
    label + "</text>";
}
function leadArt(n) {
  if (n === 1) {
    return leadSvg(
      '<rect width="300" height="132" fill="#d7e6f3"/>' +
      '<rect y="86" width="300" height="28" fill="#c4a574"/>' +
      '<rect y="78" width="300" height="9" fill="#7a5430"/>' +
      '<g fill="#2c7a46">' +
      '<rect x="16" y="52" width="14" height="26"/><rect x="34" y="46" width="14" height="32"/>' +
      '<rect x="52" y="40" width="14" height="38"/><rect x="70" y="46" width="14" height="32"/>' +
      '<rect x="88" y="52" width="14" height="26"/>' +
      '<rect x="198" y="52" width="14" height="26"/><rect x="216" y="46" width="14" height="32"/>' +
      '<rect x="234" y="40" width="14" height="38"/><rect x="252" y="46" width="14" height="32"/>' +
      '<rect x="270" y="52" width="14" height="26"/></g>' +
      '<rect x="147" y="34" width="6" height="46" fill="#6b4a2a"/>' +
      '<rect x="120" y="32" width="60" height="5" fill="#d4a017"/>' +
      '<path d="M122 37 L112 54 L134 54 Z" fill="#d4a017"/>' +
      '<path d="M178 37 L168 54 L190 54 Z" fill="#d4a017"/>' +
      '<rect x="146" y="22" width="8" height="12" fill="#1b2744"/>' +
      banner("65 SEATS APIECE")
    );
  }
  if (n === 2) {
    return leadSvg(
      '<rect width="300" height="132" fill="#d5ead8"/>' +
      '<path d="M0 70 L70 40 L130 62 L190 36 L260 58 L300 44 L300 114 L0 114 Z" fill="#3d7a45"/>' +
      '<path d="M70 114 L130 78 L170 114 Z" fill="#c4a46a"/>' +
      '<rect x="24" y="58" width="4" height="36" fill="#5c4030"/>' +
      '<rect x="28" y="58" width="46" height="22" fill="#f4efe4" stroke="#1b2744" stroke-width="1.5"/>' +
      '<text x="51" y="73" text-anchor="middle" fill="#1b2744" font-family="Segoe UI,Arial" font-size="11" font-weight="700">LUBERO</text>' +
      '<rect x="118" y="62" width="16" height="28" fill="#2f5d34"/>' +
      '<circle cx="126" cy="58" r="6" fill="#e0b080"/>' +
      '<rect x="150" y="64" width="16" height="26" fill="#2f5d34"/>' +
      '<circle cx="158" cy="60" r="6" fill="#e0b080"/>' +
      '<rect x="168" y="66" width="22" height="14" fill="#111"/>' +
      '<rect x="168" y="70" width="22" height="3" fill="#f4d000"/>' +
      '<rect x="168" y="73" width="22" height="3" fill="#d00000"/>' +
      '<rect x="210" y="72" width="52" height="16" fill="#5c6b4a"/>' +
      '<circle cx="222" cy="90" r="6" fill="#222"/><circle cx="250" cy="90" r="6" fill="#222"/>' +
      banner("WITHIN 2 WEEKS")
    );
  }
  return leadSvg(
    '<rect width="300" height="132" fill="#e7dcc8"/>' +
    '<rect x="0" y="20" width="300" height="46" fill="#efe6d6"/>' +
    '<rect x="18" y="28" width="36" height="48" fill="#1b2744"/>' +
    '<rect x="22" y="34" width="28" height="4" fill="#e6c56b"/>' +
    '<rect x="60" y="34" width="36" height="42" fill="#1b2744"/>' +
    '<rect x="64" y="40" width="28" height="4" fill="#e6c56b"/>' +
    '<rect x="102" y="40" width="36" height="36" fill="#b42318"/>' +
    '<text x="120" y="64" text-anchor="middle" fill="#fff" font-family="Georgia,serif" font-size="16" font-weight="700">?</text>' +
    '<rect x="160" y="70" width="70" height="8" fill="#6b4a2a"/>' +
    '<rect x="188" y="48" width="8" height="24" fill="#6b4a2a"/>' +
    '<circle cx="204" cy="50" r="10" fill="#d4a017"/>' +
    '<rect x="230" y="36" width="4" height="40" fill="#6b4a2a"/>' +
    '<rect x="214" y="40" width="36" height="4" fill="#d4a017"/>' +
    '<path d="M216 44 L208 58 L226 58 Z" fill="#d4a017"/>' +
    '<path d="M248 46 L240 64 L258 64 Z" fill="#d4a017"/>' +
    banner("ONE CASE LOOKS WEAK")
  );
}
