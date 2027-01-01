window.PartiApp = window.PartiApp || {};

window.PartiApp.Icons = {
  // Brand 4-point glowing star mark
  brandStar: `<svg viewBox="0 0 36 36" width="24" height="24" fill="none">
    <defs>
      <linearGradient id="bsGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="50%" stop-color="#e879f9"/>
        <stop offset="100%" stop-color="#fbbf24"/>
      </linearGradient>
    </defs>
    <path d="M18 3l3.6 9.4L31 16l-9.4 3.6L18 29l-3.6-9.4L5 16l9.4-3.6L18 3Z" fill="url(#bsGrad)"/>
    <circle cx="28" cy="8" r="2" fill="#7dd3fc"/>
    <circle cx="8" cy="27" r="1.6" fill="#f472b6"/>
  </svg>`,

  // Featured Tool Illustrations (for Parti Maratonu & Kim Başlasın? cards)
  marathonArt: `<svg viewBox="0 0 120 90" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="mLoop1" x1="15" y1="10" x2="105" y2="85" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="50%" stop-color="#c084fc"/>
        <stop offset="100%" stop-color="#f43f5e"/>
      </linearGradient>
      <linearGradient id="mLoop2" x1="100" y1="15" x2="25" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#e879f9"/>
        <stop offset="100%" stop-color="#6366f1"/>
      </linearGradient>
    </defs>
    <ellipse cx="66" cy="48" rx="34" ry="18" transform="rotate(-32 66 48)" stroke="url(#mLoop1)" stroke-width="5.5" opacity="0.92"/>
    <ellipse cx="66" cy="48" rx="34" ry="18" transform="rotate(34 66 48)" stroke="url(#mLoop2)" stroke-width="5" opacity="0.88"/>
    <ellipse cx="66" cy="48" rx="26" ry="13" transform="rotate(86 66 48)" stroke="#a855f7" stroke-width="3.5" opacity="0.65"/>
    <circle cx="88" cy="24" r="13" fill="rgba(168,85,247,0.34)" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
    <path d="M84 20h8v4a4 4 0 0 1-8 0v-4Zm4 8v3m-3 0h6" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  wheelArt: `<svg viewBox="0 0 120 90" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="wGold" x1="30" y1="8" x2="105" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="55%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#ea580c"/>
      </linearGradient>
    </defs>
    <circle cx="78" cy="52" r="34" fill="rgba(245,158,11,0.16)" stroke="url(#wGold)" stroke-width="4.5"/>
    <circle cx="78" cy="52" r="24" stroke="rgba(253,224,71,0.45)" stroke-width="1.5" stroke-dasharray="6 5"/>
    <path d="M78 18v68M44 52h68M54 28l48 48M102 28L54 76" stroke="rgba(253,224,71,0.35)" stroke-width="2"/>
    <circle cx="78" cy="52" r="7" fill="#fde047"/>
    <polygon points="78,10 72,22 84,22" fill="#fde047"/>
    <path d="M38 42a40 40 0 0 1 18-24" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
    <path d="M51 15l7 2-3 7" stroke="#fde047" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  // Navigation & UI icons
  edit: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  back: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
  trophy: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2ZM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8Zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1Z"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  fingerprint: `<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/></svg>`,

  // Bespoke Mockup-Matched Game Icons (crisp rounded stroke/duotone SVGs)
  game: {
    taboo: `<svg viewBox="0 0 64 64" fill="none"><path d="M12 18a8 8 0 0 1 8-8h24a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H28l-11 9v-9h-1a4 4 0 0 1-4-4V18Z" stroke="currentColor" stroke-width="4.2" stroke-linejoin="round"/><path d="M23 23h18M23 31h12" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M17 15l30 26" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" opacity="0.85"/></svg>`,
    wavelength: `<svg viewBox="0 0 64 64" fill="none"><path d="M10 44a22 22 0 0 1 44 0" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><path d="M18 44a14 14 0 0 1 28 0" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" opacity="0.55"/><path d="M32 44l12-16" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><circle cx="32" cy="44" r="4.5" fill="currentColor"/></svg>`,
    vampireVillage: `<svg viewBox="0 0 64 64" fill="none"><path d="M39 11a20 20 0 1 0 14 33A16 16 0 0 1 39 11Z" stroke="currentColor" stroke-width="4.4" stroke-linejoin="round"/><path d="M45 18l1.6 3.4L50 23l-3.4 1.6L45 28l-1.6-3.4L40 23l3.4-1.6L45 18Z" fill="currentColor" opacity="0.85"/><circle cx="52" cy="31" r="2.2" fill="currentColor" opacity="0.7"/></svg>`,
    blindRanking: `<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="13" width="44" height="10" rx="4" stroke="currentColor" stroke-width="4.2"/><rect x="10" y="28" width="33" height="10" rx="4" stroke="currentColor" stroke-width="4.2" opacity="0.85"/><rect x="10" y="43" width="22" height="10" rx="4" stroke="currentColor" stroke-width="4.2" opacity="0.65"/></svg>`,
    fiveSeconds: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="36" r="19" stroke="currentColor" stroke-width="4.4"/><path d="M25 11h14M32 11v6M46 21l4-4" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/><path d="M37 28h-9l-1 7.5c2-1.5 9-1.2 9.5 3.8.4 4.2-4.5 6.8-10 4.5" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    fakeArtist: `<svg viewBox="0 0 64 64" fill="none"><path d="M48 10l6 6-24 24-9 3 3-9L48 10Z" stroke="currentColor" stroke-width="4.2" stroke-linejoin="round"/><path d="M21 43c-3 0-7 2-8 7 5 0 9-2 10-5" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M41 17l6 6" stroke="currentColor" stroke-width="4"/></svg>`,
    headsUp: `<svg viewBox="0 0 64 64" fill="none"><rect x="15" y="9" width="34" height="46" rx="8" stroke="currentColor" stroke-width="4.2"/><circle cx="32" cy="27" r="6" stroke="currentColor" stroke-width="3.8"/><path d="M22 44c1.8-5 5.5-7.5 10-7.5s8.2 2.5 10 7.5" stroke="currentColor" stroke-width="3.8" stroke-linecap="round"/></svg>`,
    charades: `<svg viewBox="0 0 64 64" fill="none"><path d="M10 17c0-3 2.5-5 5.5-5h17c3 0 5.5 2 5.5 5v12c0 8.5-6.2 14.5-14 14.5S10 37.5 10 29V17Z" stroke="currentColor" stroke-width="4"/><circle cx="19" cy="24" r="2.2" fill="currentColor"/><circle cx="29" cy="24" r="2.2" fill="currentColor"/><path d="M18 32c3 3 9 3 12 0" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M35 23h13.5c3 0 5.5 2 5.5 5v11c0 8-5.8 14-13.5 14-5.4 0-10-3-12-7.5" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="45" cy="34" r="2" fill="currentColor"/><path d="M36 44c2.8-2.4 7.5-2.4 10 0" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>`,
    draft20: `<svg viewBox="0 0 64 64" fill="none"><path d="M24 14l14 14-8 8-14-14 8-8Z" stroke="currentColor" stroke-width="4.2" stroke-linejoin="round"/><path d="M34 32l17 17" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M12 52h24" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>`,
    hotBomb: `<svg viewBox="0 0 64 64" fill="none"><circle cx="27" cy="38" r="17" stroke="currentColor" stroke-width="4.4"/><path d="M39 25l6-6c3-3 7-3 10 0" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/><path d="M51 10v5M57 16h-5M46 12l-3-3" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M20 34a7 7 0 0 1 7-7" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" opacity="0.72"/></svg>`,
    timerImpostor: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="36" r="19" stroke="currentColor" stroke-width="4.4"/><path d="M25 11h14M32 11v6" stroke="currentColor" stroke-width="4.4" stroke-linecap="round"/><path d="M32 36V25M32 36l8 5" stroke="currentColor" stroke-width="4.4" stroke-linecap="round"/></svg>`,
    whoIsSpy: `<svg viewBox="0 0 64 64" fill="none"><path d="M10 34h44" stroke="currentColor" stroke-width="4.4" stroke-linecap="round"/><path d="M18 34l4-16h20l4 16" stroke="currentColor" stroke-width="4.4" stroke-linejoin="round"/><circle cx="23" cy="45" r="6" stroke="currentColor" stroke-width="4"/><circle cx="41" cy="45" r="6" stroke="currentColor" stroke-width="4"/><path d="M29 45h6" stroke="currentColor" stroke-width="4"/></svg>`,
    redGreenFlag: `<svg viewBox="0 0 64 64" fill="none"><path d="M16 54V12" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><path d="M16 14h28l-6 11 6 11H16" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round"/></svg>`,
    truthOrDare: `<svg viewBox="0 0 64 64" fill="none"><path d="M34 8c2 10-8 14-8 23 0 5 3.5 9 8 9 5.5 0 10-4.5 10-11 0-4-1.5-8-4-11 7 4 12 12 12 20 0 11-9 20-20 20S12 49 12 38c0-11 9-20 22-30Z" stroke="currentColor" stroke-width="4.4" stroke-linejoin="round"/></svg>`,
    thisOrThat: `<svg viewBox="0 0 64 64" fill="none"><rect x="9" y="15" width="20" height="34" rx="6" stroke="currentColor" stroke-width="4.2"/><rect x="35" y="15" width="20" height="34" rx="6" stroke="currentColor" stroke-width="4.2" opacity="0.78"/><path d="M15.5 32h7M41.5 32h7M45 28.5v7" stroke="currentColor" stroke-width="3.8" stroke-linecap="round"/></svg>`,
    mostLikelyTo: `<svg viewBox="0 0 64 64" fill="none"><path d="M15 32h30" stroke="currentColor" stroke-width="4.8" stroke-linecap="round"/><path d="M35 19l13 13-13 13" stroke="currentColor" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="19" r="3.5" fill="currentColor" opacity="0.6"/><circle cx="14" cy="45" r="3.5" fill="currentColor" opacity="0.6"/></svg>`,
    wrongAnswers: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="21" stroke="currentColor" stroke-width="4.4"/><path d="M24 24l16 16M40 24L24 40" stroke="currentColor" stroke-width="4.4" stroke-linecap="round"/></svg>`,
    neverHaveIEver: `<svg viewBox="0 0 64 64" fill="none"><path d="M18 36V19a3 3 0 0 1 6 0v13M24 32V14a3 3 0 0 1 6 0v18M30 32V16a3 3 0 0 1 6 0v16M36 32V21a3 3 0 0 1 6 0v17c0 10-6 16-14 16s-14-6-14-15v-5a3 3 0 0 1 4-2.8" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  }
};
