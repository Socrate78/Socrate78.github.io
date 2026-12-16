// Voitures vues du dessus (dessins originaux), couleurs et pass de saison.
// Partagé par BlipNav, Braquage IRL et l'overlay de stream.
(() => {
  const CARS = [
    { id: 'compact', name: 'Citadine', lvl: 1 },
    { id: 'moto', name: 'Moto', lvl: 2 },
    { id: 'sport', name: 'Sportive', lvl: 3 },
    { id: 'suv', name: 'SUV', lvl: 5 },
    { id: 'muscle', name: 'Muscle car', lvl: 7 },
    { id: 'super', name: 'Supercar', lvl: 10 }
  ];
  const COLORS = [
    { id: 'coral', name: 'Corail', hex: '#FF5F6D', lvl: 1 },
    { id: 'lagoon', name: 'Lagon', hex: '#2EF2D0', lvl: 1 },
    { id: 'white', name: 'Blanc', hex: '#F2F2F2', lvl: 1 },
    { id: 'black', name: 'Noir', hex: '#1C1C24', lvl: 1 },
    { id: 'mango', name: 'Mangue', hex: '#FFC46B', lvl: 4 },
    { id: 'violet', name: 'Violet', hex: '#9B6BFF', lvl: 6 },
    { id: 'lime', name: 'Citron vert', hex: '#B6FF3B', lvl: 8 },
    { id: 'gold', name: 'Or', hex: '#E8B923', lvl: 12, metal: true },
    { id: 'chrome', name: 'Chrome', hex: '#D7DEE2', lvl: 15, metal: true },
    { id: 'rose', name: 'Rose néon (caisse)', hex: '#FF4FD8', lvl: 99, loot: true },
    { id: 'midnight', name: 'Bleu nuit (caisse)', hex: '#2B3CFF', lvl: 99, loot: true }
  ];
  const SEASON = { name: 'Saison 1 · Coucher de soleil', end: '2027-02-28' };

  const shade = (hex, k) => {
    const n = parseInt(hex.slice(1), 16), f = c => Math.max(0, Math.min(255, Math.round(c * k)));
    return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
  };

  // viewBox 40 x 72, avant de la voiture en haut
  function body(model, c, d, l) {
    const glass = '#0E1220', lights = '<rect x="8" y="4" width="7" height="3" rx="1.5" fill="#FFF6C8"/><rect x="25" y="4" width="7" height="3" rx="1.5" fill="#FFF6C8"/>';
    const tail = '<rect x="8" y="66" width="7" height="2.5" rx="1" fill="#FF3B4E"/><rect x="25" y="66" width="7" height="2.5" rx="1" fill="#FF3B4E"/>';
    switch (model) {
      case 'moto': return `
        <ellipse cx="20" cy="36" rx="7" ry="30" fill="${d}"/>
        <rect x="17" y="4" width="6" height="12" rx="3" fill="#222"/><rect x="17" y="58" width="6" height="12" rx="3" fill="#222"/>
        <rect x="9" y="22" width="22" height="3" rx="1.5" fill="#333"/>
        <ellipse cx="20" cy="34" rx="6" ry="14" fill="${c}"/>
        <circle cx="20" cy="38" r="6" fill="${l}" stroke="#111" stroke-width="1.5"/><path d="M15 36a5 5 0 0 1 10 0" fill="${glass}"/>
        <rect x="18" y="2" width="4" height="3" rx="1" fill="#FFF6C8"/>`;
      case 'sport': return `
        <path d="M20 2C30 2 34 12 34 22L35 58Q35 69 20 70Q5 69 5 58L6 22C6 12 10 2 20 2Z" fill="${c}"/>
        <path d="M9 24Q20 16 31 24L29 33H11Z" fill="${glass}"/>
        <path d="M11 34H29V50H11Z" fill="${d}"/>
        <path d="M11 52H29L27 60H13Z" fill="${glass}"/>
        <path d="M5 40h3v10H5zM32 40h3v10h-3z" fill="${d}"/>${lights}${tail}`;
      case 'muscle': return `
        <rect x="4" y="3" width="32" height="66" rx="7" fill="${c}"/>
        <rect x="15" y="3" width="3.5" height="66" fill="#fff" opacity=".9"/><rect x="21.5" y="3" width="3.5" height="66" fill="#fff" opacity=".9"/>
        <rect x="14" y="10" width="12" height="6" rx="2" fill="${d}"/>
        <path d="M8 24H32L30 33H10Z" fill="${glass}"/>
        <rect x="10" y="34" width="20" height="16" rx="2" fill="${d}"/>
        <path d="M10 51H30L31 58H9Z" fill="${glass}"/>${lights}${tail}`;
      case 'suv': return `
        <rect x="5" y="3" width="30" height="66" rx="6" fill="${c}"/>
        <rect x="8" y="20" width="24" height="9" rx="2" fill="${glass}"/>
        <rect x="9" y="30" width="22" height="26" rx="2" fill="${l}"/>
        <rect x="9" y="31" width="2" height="24" fill="#222"/><rect x="29" y="31" width="2" height="24" fill="#222"/>
        <rect x="8" y="57" width="24" height="7" rx="2" fill="${glass}"/>${lights}${tail}`;
      case 'super': return `
        <path d="M20 1C28 1 35 14 36 30L36 60Q36 70 20 70Q4 70 4 60L4 30C5 14 12 1 20 1Z" fill="${c}"/>
        <path d="M12 22Q20 14 28 22L28 44Q20 48 12 44Z" fill="${glass}"/>
        <path d="M14 46H26L25 56H15Z" fill="${d}"/>
        <path d="M4 34l4 2v10l-4 2zM36 34l-4 2v10l4 2z" fill="${d}"/>
        <rect x="5" y="62" width="30" height="4" rx="1.5" fill="${d}"/>
        <rect x="11" y="3" width="6" height="2.5" rx="1" fill="#FFF6C8"/><rect x="23" y="3" width="6" height="2.5" rx="1" fill="#FFF6C8"/>
        <rect x="8" y="67" width="24" height="2" rx="1" fill="#FF3B4E"/>`;
      default: return `
        <rect x="6" y="4" width="28" height="64" rx="12" fill="${c}"/>
        <path d="M9 22Q20 16 31 22L29 31H11Z" fill="${glass}"/>
        <rect x="11" y="32" width="18" height="18" rx="3" fill="${l}"/>
        <path d="M11 52H29L28 59H12Z" fill="${glass}"/>${lights}${tail}`;
    }
  }

  function carSVG(model = 'compact', colorId = 'coral', h = 44, rot = 0, glow = '') {
    const col = COLORS.find(c => c.id === colorId) || COLORS[0];
    const c = col.hex, d = shade(c, .72), l = shade(c, 1.18);
    const metal = col.metal ? `<rect x="0" y="0" width="40" height="72" fill="url(#m)" opacity=".35" style="mix-blend-mode:screen"/>` : '';
    const w = Math.round(h * 40 / 72);
    return `<svg width="${w}" height="${h}" viewBox="0 0 40 72" style="transform:rotate(${rot}deg);${glow ? `filter:drop-shadow(0 0 5px ${glow})` : 'filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))'}" aria-hidden="true">
      ${col.metal ? '<defs><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>' : ''}
      ${body(model, c, d, l)}${metal}</svg>`;
  }

  // Récompenses du pass, triées par niveau
  const PASS = [...CARS.map(c => ({ kind: 'car', id: c.id, name: c.name, lvl: c.lvl })), ...COLORS.filter(c => !c.loot).map(c => ({ kind: 'color', id: c.id, name: c.name, lvl: c.lvl }))]
    .filter(r => r.lvl > 1).sort((a, b) => a.lvl - b.lvl);

  window.Cars = { CARS, COLORS, SEASON, PASS, carSVG,
    unlockedCar: (id, lvl) => (CARS.find(c => c.id === id)?.lvl ?? 99) <= lvl,
    unlockedColor: (id, lvl, loot = []) => { const c = COLORS.find(c => c.id === id); return !!c && (c.loot ? loot.includes(id) : c.lvl <= lvl); } };
})();
