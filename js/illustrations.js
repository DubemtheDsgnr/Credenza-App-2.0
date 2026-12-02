/* Credenza illustrations: original SVG line art in the brand palette. */
(function () {
  const INK = "#123b3b", TEAL = "#008081", T1 = "#cfe9e8", T2 = "#e8f4f3", SLATE = "#e7ecf2", SAND = "#f3ede4", WHITE = "#ffffff", GOLD = "#c9a227";
  const S = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
  const bg = (cx = 130, cy = 100, r = 84, c = T2) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`;
  const scene = (inner, label, vb = "0 0 260 200") => `<svg class="illo" viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;

  /* Website hero: a phone wallet with credential cards and a verified seal */
  function hero() {
    const card = (x, y, w, h, fill, t1, t2, chip) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" ${S}/>${chip ? `<rect x="${x + 12}" y="${y + 12}" width="24" height="16" rx="4" fill="${GOLD}" opacity=".85"/>` : ""}<text x="${x + 12}" y="${y + h - 22}" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="${fill === TEAL ? WHITE : INK}">${t1}</text><text x="${x + 12}" y="${y + h - 9}" font-family="Inter,sans-serif" font-size="9" fill="${fill === TEAL ? "#d5eeee" : "#4d6666"}">${t2}</text>`;
    return `<svg class="illo hero-illo" viewBox="0 0 560 500" role="img" aria-label="A phone showing the Credenza wallet with verified credential cards">
      <circle cx="290" cy="250" r="200" fill="${T2}"/>
      <circle cx="290" cy="250" r="150" fill="none" stroke="${T1}" stroke-width="2" stroke-dasharray="4 8"/>
      <g class="drift-a"><rect x="70" y="150" width="180" height="112" rx="16" fill="${WHITE}" ${S} transform="rotate(-10 160 206)"/>
        <g transform="rotate(-10 160 206)"><rect x="88" y="168" width="34" height="24" rx="5" fill="${T1}"/><path d="M88 214 h110 M88 232 h70" ${S}/></g></g>
      <g class="drift-b"><rect x="340" y="118" width="170" height="110" rx="16" fill="${WHITE}" ${S} transform="rotate(8 425 173)"/>
        <g transform="rotate(8 425 173)"><circle cx="372" cy="156" r="14" fill="${T1}"/><path d="M396 150 h88 M396 166 h56 M360 198 h120" ${S}/></g></g>
      <rect x="190" y="60" width="190" height="380" rx="36" fill="${INK}"/>
      <rect x="202" y="80" width="166" height="342" rx="26" fill="#f7fafa"/>
      <rect x="260" y="68" width="50" height="8" rx="4" fill="#2e5252"/>
      <text x="218" y="116" font-family="Inter,sans-serif" font-weight="800" font-size="15" fill="${INK}">My credentials</text>
      ${card(216, 130, 138, 78, TEAL, "BSc Degree", "University of Benin", true)}
      ${card(216, 220, 138, 56, WHITE, "WAEC Result", "Verified", false)}
      ${card(216, 288, 138, 56, WHITE, "Certificate", "Lagos Business School", false)}
      <rect x="216" y="360" width="138" height="38" rx="19" fill="${TEAL}"/>
      <text x="285" y="384" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="12" fill="${WHITE}">Share credential</text>
      <path class="draw-check d2" pathLength="1" d="M334 244 l5 5 l9 -10 M334 312 l5 5 l9 -10" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="drift-a"><circle cx="460" cy="350" r="50" fill="${WHITE}" ${S}/><circle cx="460" cy="350" r="40" fill="none" stroke="${GOLD}" stroke-width="2" stroke-dasharray="3 4"/>
        <path class="draw-check" pathLength="1" d="M444 350 l11 11 l20 -22" fill="none" stroke="${TEAL}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g class="drift-b"><rect x="80" y="330" width="120" height="70" rx="14" fill="${WHITE}" ${S}/><path d="M98 352 h60 M98 368 h84 M98 384 h44" ${S}/></g>
    </svg>`;
  }

  function empty(kind = "cards") {
    const items = {
      cards: `<rect x="72" y="64" width="116" height="76" rx="12" fill="${WHITE}" ${S} stroke-dasharray="6 6"/><path d="M130 88 v28 M116 102 h28" ${S}/>`,
      folder: `<path d="M68 72 h40 l12 12 h72 v66 a8 8 0 0 1 -8 8 h-108 a8 8 0 0 1 -8 -8z" fill="${WHITE}" ${S}/><path d="M68 94 h124" ${S}/>`,
      resume: `<rect x="88" y="42" width="88" height="116" rx="8" fill="${WHITE}" ${S}/><path d="M102 66 h56 M102 82 h40 M102 100 h56 M102 116 h46 M102 132 h32" ${S}/><circle cx="166" cy="146" r="14" fill="${TEAL}"/><path d="M166 139 v14 M159 146 h14" stroke="${WHITE}" stroke-width="2.5" stroke-linecap="round"/>`,
      inbox: `<path d="M66 116 l20 -46 h88 l20 46 v34 a8 8 0 0 1 -8 8 h-112 a8 8 0 0 1 -8 -8z" fill="${WHITE}" ${S}/><path d="M66 116 h40 q4 16 24 16 q20 0 24 -16 h40" fill="none" ${S}/>`,
    }[kind];
    return scene(bg() + items, "Nothing here yet");
  }
  function search() { return scene(bg(130, 100, 84, SLATE) + `<circle cx="120" cy="92" r="38" fill="${WHITE}" ${S}/><circle cx="120" cy="92" r="26" fill="${T2}"/><path d="M148 120 l34 34" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M106 92 h28 M120 78 v28" stroke="${TEAL}" stroke-width="2" stroke-linecap="round" opacity=".5"/>`, "Searching"); }
  function trophy() { return scene(bg() + `<circle cx="130" cy="94" r="46" fill="${WHITE}" ${S}/><circle cx="130" cy="94" r="36" fill="none" stroke="${GOLD}" stroke-width="2" stroke-dasharray="3 4"/><path d="M112 94 l12 12 l24 -26" fill="none" stroke="${TEAL}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M108 136 l-10 34 l18 -8 l10 16 l8 -36 M152 136 l10 34 l-18 -8 l-10 16 l-8 -36" fill="${T1}" ${S}/>`, "Verified"); }
  function lock() { return scene(bg(130, 100, 84, SLATE) + `<path d="M106 90 v-16 a24 24 0 0 1 48 0 v16" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><rect x="90" y="88" width="80" height="66" rx="12" fill="${TEAL}"/><circle cx="130" cy="116" r="7" fill="${WHITE}"/><path d="M130 122 v12" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`, "Locked"); }
  function slip() { return scene(bg(130, 100, 84, SAND) + `<rect x="84" y="36" width="92" height="128" rx="8" fill="${WHITE}" ${S}/><rect x="96" y="50" width="68" height="12" rx="3" fill="${GOLD}" opacity=".7"/><path d="M98 80 h40 M98 96 h56 M98 112 h34 M98 128 h48 M146 80 h16 M146 112 h16" ${S}/><circle cx="172" cy="150" r="16" fill="${TEAL}"/><path d="M165 150 l5 5 l9 -10" fill="none" stroke="${WHITE}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`, "Result slip"); }
  function lost() { return scene(bg(130, 100, 84, SLATE) + `<text x="130" y="122" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="64" fill="${TEAL}">404</text>`, "Page not found"); }
  function idcheck() { return scene(bg() + `<rect x="62" y="56" width="136" height="88" rx="12" fill="${WHITE}" ${S}/><circle cx="96" cy="92" r="16" fill="${T1}"/><path d="M78 126 q18 -14 36 0" fill="none" ${S}/><path d="M126 82 h50 M126 98 h38 M126 114 h46" ${S}/><circle cx="194" cy="142" r="18" fill="${TEAL}"/><path d="M186 142 l6 6 l11 -12" fill="none" stroke="${WHITE}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`, "Identity check"); }

  window.ILLO = { hero, empty, search, trophy, lock, slip, lost, idcheck };
})();
