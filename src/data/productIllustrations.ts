const toSvgDataUri = (svg: string): string =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}`;

const studioBackdrop = (id: string) => `
  <defs>
    <radialGradient id="bg-${id}" cx="48%" cy="40%" r="72%">
      <stop offset="0%" stop-color="#FAF6F1"/>
      <stop offset="55%" stop-color="#F1E7DC"/>
      <stop offset="100%" stop-color="#E4D6C7"/>
    </radialGradient>
    <linearGradient id="stone-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EDE2D5"/>
      <stop offset="100%" stop-color="#DDD0C0"/>
    </linearGradient>
    <linearGradient id="gold-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F2DC9B"/>
      <stop offset="45%" stop-color="#C9A255"/>
      <stop offset="100%" stop-color="#8C672A"/>
    </linearGradient>
    <linearGradient id="resin-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.82"/>
      <stop offset="50%" stop-color="#F7ECEF" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#EBDDE2" stop-opacity="0.72"/>
    </linearGradient>
    <filter id="shadow-${id}" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#5C4A3A" flood-opacity="0.18"/>
    </filter>
  </defs>
  <rect width="800" height="600" fill="url(#bg-${id})"/>
  <polygon points="0,435 800,395 800,600 0,600" fill="url(#stone-${id})"/>
  <line x1="0" y1="435" x2="800" y2="395" stroke="#D2C2B0" stroke-width="1.5"/>
  <ellipse cx="400" cy="465" rx="205" ry="26" fill="#6E5A49" fill-opacity="0.14"/>
`;

export const ILLUSTRATED_PRODUCT_IMAGES: Record<string, string> = {
  'prod-paperweight-heart': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('heart')}
      <g filter="url(#shadow-heart)">
        <path d="M400 455 C400 455 215 340 215 225 C215 162 265 118 324 118 C362 118 389 139 400 163 C411 139 438 118 476 118 C535 118 585 162 585 225 C585 340 400 455 400 455 Z" fill="url(#resin-heart)" stroke="#FFF" stroke-width="3"/>
        <path d="M242 222 C242 175 279 139 324 139" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
        <g transform="translate(345 245)">
          <path d="M0 70 Q-25 20 -45 -18 M0 70 Q15 18 36 -25 M0 70 Q-6 25 -4 -30" stroke="#5D7452" stroke-width="3" fill="none" stroke-linecap="round"/>
          <ellipse cx="-48" cy="-22" rx="16" ry="8" transform="rotate(-25 -48 -22)" fill="#7A946B"/>
          <ellipse cx="38" cy="-28" rx="16" ry="8" transform="rotate(28 38 -28)" fill="#6C875E"/>
          <circle cx="-18" cy="18" r="24" fill="#FFFDF9"/>
          <circle cx="-18" cy="18" r="9" fill="#E3B34C"/>
          <circle cx="32" cy="12" r="21" fill="#F9E3E8"/>
          <circle cx="32" cy="12" r="8" fill="#D59A4B"/>
          <circle cx="5" cy="-22" r="18" fill="#FFFDF9"/>
          <circle cx="5" cy="-22" r="7" fill="#E3B34C"/>
        </g>
        <path d="M295 190 l8 4 l-4 9 l-8 -5 z M475 210 l10 3 l-5 10 l-8 -6 z M415 345 l9 4 l-6 8 l-7 -6 z M330 330 l7 5 l-5 7 l-6 -5 z" fill="url(#gold-heart)"/>
      </g>
    </svg>
  `),

  'prod-teardrop-candle-holder': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('candle')}
      <g filter="url(#shadow-candle)">
        <g transform="translate(295 360)">
          <ellipse cx="0" cy="40" rx="92" ry="26" fill="url(#resin-candle)" stroke="#FFF" stroke-width="2"/>
          <path d="M-92 40 L-76 -28 Q0 -62 76 -28 L92 40 Q0 68 -92 40 Z" fill="url(#resin-candle)" stroke="#FFF" stroke-width="2"/>
          <ellipse cx="0" cy="-26" rx="54" ry="16" fill="#C9A255" opacity="0.65"/>
          <ellipse cx="0" cy="-26" rx="44" ry="12" fill="#FFF8EC"/>
          <path d="M0 -30 Q-12 -52 0 -74 Q12 -52 0 -30 Z" fill="#F6B84C"/>
          <path d="M0 -32 Q-6 -47 0 -62 Q6 -47 0 -32 Z" fill="#FFF4B8"/>
          <circle cx="-46" cy="10" r="13" fill="#E88A3E" opacity="0.85"/>
          <circle cx="42" cy="15" r="11" fill="#BA5263" opacity="0.85"/>
          <circle cx="-12" cy="24" r="9" fill="#D59A4B" opacity="0.85"/>
        </g>
        <g transform="translate(505 335)">
          <ellipse cx="0" cy="36" rx="84" ry="24" fill="url(#resin-candle)" stroke="#FFF" stroke-width="2"/>
          <path d="M-84 36 L-70 -26 Q0 -58 70 -26 L84 36 Q0 62 -84 36 Z" fill="url(#resin-candle)" stroke="#FFF" stroke-width="2"/>
          <ellipse cx="0" cy="-24" rx="48" ry="14" fill="#C9A255" opacity="0.65"/>
          <ellipse cx="0" cy="-24" rx="38" ry="10" fill="#FFF8EC"/>
          <path d="M0 -28 Q-11 -48 0 -68 Q11 -48 0 -28 Z" fill="#F6B84C"/>
          <path d="M0 -30 Q-5 -44 0 -57 Q5 -44 0 -30 Z" fill="#FFF4B8"/>
          <circle cx="-38" cy="12" r="11" fill="#BA5263" opacity="0.85"/>
          <circle cx="36" cy="8" r="12" fill="#E88A3E" opacity="0.85"/>
        </g>
      </g>
    </svg>
  `),

  'prod-pressed-serving-board': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('board')}
      <g filter="url(#shadow-board)" transform="translate(400 315) rotate(-8)">
        <rect x="-255" y="-115" width="430" height="230" rx="22" fill="#5B3F2D"/>
        <rect x="170" y="-28" width="95" height="56" rx="26" fill="#5B3F2D"/>
        <circle cx="236" cy="0" r="9" fill="#EDE2D5"/>
        <path d="M-255 -18 Q-120 -55 -20 -12 Q95 30 175 -16 L175 34 Q90 78 -25 36 Q-125 -8 -255 30 Z" fill="#B5D3C9" opacity="0.86"/>
        <path d="M-255 -10 Q-120 -46 -20 -4 Q95 36 175 -8" fill="none" stroke="#FFF" stroke-width="3" opacity="0.65"/>
        <path d="M-160 8 L-120 -6 M-95 16 L-55 2 M20 26 L65 18" stroke="#4D6D56" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="-110" cy="-2" r="9" fill="#FFFDF9"/>
        <circle cx="52" cy="18" r="10" fill="#FFFDF9"/>
        <circle cx="115" cy="14" r="7" fill="#E8B974"/>
      </g>
    </svg>
  `),

  'prod-pet-paw-keepsake': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('paw')}
      <g filter="url(#shadow-paw)">
        <ellipse cx="295" cy="215" rx="38" ry="48" transform="rotate(-18 295 215)" fill="url(#resin-paw)" stroke="#FFF" stroke-width="2.5"/>
        <ellipse cx="368" cy="165" rx="34" ry="46" transform="rotate(-6 368 165)" fill="url(#resin-paw)" stroke="#FFF" stroke-width="2.5"/>
        <ellipse cx="445" cy="168" rx="34" ry="46" transform="rotate(8 445 168)" fill="url(#resin-paw)" stroke="#FFF" stroke-width="2.5"/>
        <ellipse cx="512" cy="222" rx="37" ry="46" transform="rotate(20 512 222)" fill="url(#resin-paw)" stroke="#FFF" stroke-width="2.5"/>
        <path d="M300 325 C300 265 348 242 400 242 C452 242 500 265 500 325 C500 388 456 430 400 430 C344 430 300 388 300 325 Z" fill="url(#resin-paw)" stroke="#FFF" stroke-width="3"/>
        <circle cx="368" cy="165" r="14" fill="#85B3DE"/>
        <circle cx="445" cy="168" r="13" fill="#85B3DE"/>
        <circle cx="295" cy="215" r="13" fill="#F2CED8"/>
        <circle cx="512" cy="222" r="13" fill="#F2CED8"/>
        <path d="M360 315 Q400 285 440 318 Q405 345 365 328 Z" fill="#C9A255" opacity="0.55"/>
        <rect x="342" y="362" width="116" height="32" rx="4" fill="url(#gold-paw)"/>
        <text x="400" y="383" text-anchor="middle" font-family="Georgia, serif" font-size="16" fill="#4A3519">BRUNO · 2025</text>
      </g>
    </svg>
  `),

  'prod-cake-stand-tiered': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('stand')}
      <g filter="url(#shadow-stand)">
        <rect x="392" y="135" width="16" height="295" rx="6" fill="url(#gold-stand)"/>
        <circle cx="400" cy="126" r="14" fill="none" stroke="url(#gold-stand)" stroke-width="6"/>
        <ellipse cx="400" cy="428" rx="95" ry="18" fill="url(#gold-stand)"/>
        <ellipse cx="400" cy="340" rx="220" ry="38" fill="url(#resin-stand)" stroke="url(#gold-stand)" stroke-width="5"/>
        <ellipse cx="400" cy="215" rx="155" ry="28" fill="url(#resin-stand)" stroke="url(#gold-stand)" stroke-width="4.5"/>
        <circle cx="305" cy="342" r="14" fill="#C96D7E"/>
        <circle cx="482" cy="336" r="15" fill="#D98B9A"/>
        <circle cx="355" cy="356" r="11" fill="#FFFDF9"/>
        <circle cx="440" cy="354" r="12" fill="#E8B974"/>
        <circle cx="345" cy="216" r="11" fill="#D98B9A"/>
        <circle cx="456" cy="218" r="10" fill="#FFFDF9"/>
      </g>
    </svg>
  `),

  'prod-desk-pen-holder': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('pen')}
      <g filter="url(#shadow-pen)">
        <g transform="translate(415 205) rotate(14)">
          <rect x="-8" y="-105" width="16" height="190" rx="6" fill="url(#gold-pen)"/>
          <polygon points="-8,85 8,85 0,112" fill="#3D312A"/>
        </g>
        <g transform="translate(370 215) rotate(-11)">
          <rect x="-7" y="-85" width="14" height="170" rx="5" fill="#6E2A35"/>
          <rect x="-7" y="-85" width="14" height="24" rx="4" fill="url(#gold-pen)"/>
        </g>
        <polygon points="310,245 490,245 470,445 330,445" fill="url(#resin-pen)" stroke="#FFF" stroke-width="2.5"/>
        <ellipse cx="400" cy="245" rx="90" ry="20" fill="#E9E0D6" stroke="#FFF" stroke-width="2"/>
        <path d="M375 415 Q390 345 368 290 M375 415 Q415 355 438 302" stroke="#4D6E52" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <ellipse cx="362" cy="325" rx="18" ry="8" transform="rotate(-25 362 325)" fill="#628566"/>
        <ellipse cx="428" cy="336" rx="18" ry="8" transform="rotate(24 428 336)" fill="#557859"/>
        <path d="M350 375 l12 4 l-5 11 l-9 -6 z M432 390 l11 5 l-6 10 l-8 -6 z" fill="url(#gold-pen)"/>
      </g>
    </svg>
  `),

  'prod-monogram-door-sign': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('sign')}
      <g filter="url(#shadow-sign)">
        <polyline points="280,220 400,115 520,220" fill="none" stroke="url(#gold-sign)" stroke-width="4" stroke-dasharray="6 4"/>
        <circle cx="400" cy="115" r="7" fill="url(#gold-sign)"/>
        <path d="M235 235 Q400 185 565 235 L565 410 Q400 445 235 410 Z" fill="#F9EFF2" stroke="#FFF" stroke-width="3"/>
        <circle cx="275" cy="260" r="16" fill="#C96D7E"/>
        <circle cx="298" cy="276" r="11" fill="#FFFDF9"/>
        <circle cx="525" cy="382" r="16" fill="#D98B9A"/>
        <circle cx="498" cy="390" r="12" fill="#829A77"/>
        <text x="400" y="320" text-anchor="middle" font-family="Georgia, serif" font-size="30" fill="#8C672A">THE VERMA HOME</text>
        <text x="400" y="356" text-anchor="middle" font-family="monospace" font-size="16" fill="#6E2A35">EST. 2026 · 402</text>
      </g>
    </svg>
  `),

  'prod-chess-keepsake-set': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('chess')}
      <g filter="url(#shadow-chess)">
        <polygon points="165,425 400,320 635,425 400,520" fill="#F7ECEF" stroke="url(#gold-chess)" stroke-width="3"/>
        <polygon points="282,372 400,320 518,372 400,425" fill="#EED3DC"/>
        <g transform="translate(335 355)">
          <ellipse cx="0" cy="0" rx="28" ry="9" fill="#9E3848"/>
          <path d="M-20 0 Q-12 -55 -8 -92 L8 -92 Q12 -55 20 0 Z" fill="#B54959" opacity="0.88"/>
          <circle cx="0" cy="-102" r="15" fill="#B54959"/>
          <path d="M0 -128 L0 -110 M-8 -119 L8 -119" stroke="url(#gold-chess)" stroke-width="4" stroke-linecap="round"/>
        </g>
        <g transform="translate(465 365)">
          <ellipse cx="0" cy="0" rx="26" ry="8" fill="#E8DED2"/>
          <path d="M-18 0 Q-10 -46 -7 -80 L7 -80 Q10 -46 18 0 Z" fill="url(#resin-chess)" stroke="#FFF" stroke-width="2"/>
          <circle cx="0" cy="-88" r="14" fill="#FFFDF9" stroke="url(#gold-chess)" stroke-width="2"/>
          <circle cx="-4" cy="-35" r="5" fill="#C9A255"/>
          <circle cx="5" cy="-52" r="4" fill="#C9A255"/>
        </g>
        <g transform="translate(245 395)">
          <ellipse cx="0" cy="0" rx="20" ry="7" fill="#9E3848"/>
          <path d="M-14 0 L-7 -52 L7 -52 L14 0 Z" fill="#B54959" opacity="0.88"/>
          <circle cx="0" cy="-58" r="11" fill="#B54959"/>
        </g>
        <g transform="translate(550 395)">
          <ellipse cx="0" cy="0" rx="20" ry="7" fill="#E8DED2"/>
          <path d="M-14 0 L-7 -50 L7 -50 L14 0 Z" fill="url(#resin-chess)" stroke="#FFF" stroke-width="2"/>
          <circle cx="0" cy="-56" r="11" fill="#FFFDF9"/>
        </g>
      </g>
    </svg>
  `),

  'prod-baby-hospital-block': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('cube')}
      <g filter="url(#shadow-cube)">
        <polygon points="275,215 400,155 525,215 400,275" fill="#FFFFFF" opacity="0.86" stroke="#FFF" stroke-width="2"/>
        <polygon points="275,215 400,275 400,450 275,390" fill="url(#resin-cube)" stroke="#FFF" stroke-width="2"/>
        <polygon points="525,215 400,275 400,450 525,390" fill="#F2E4E8" opacity="0.72" stroke="#FFF" stroke-width="2"/>
        <path d="M305 320 Q365 290 425 325" fill="none" stroke="#F4D3DC" stroke-width="14" stroke-linecap="round"/>
        <circle cx="345" cy="365" r="18" fill="#D98B9A"/>
        <circle cx="448" cy="350" r="15" fill="#FFFDF9"/>
        <text x="338" y="318" font-family="Georgia, serif" font-size="16" fill="#8C672A" transform="skewY(22)">Baby Aarav</text>
        <text x="418" y="425" font-family="monospace" font-size="13" fill="#6E2A35" transform="skewY(-22)">3.2 KG · 08:14 AM</text>
      </g>
    </svg>
  `),

  'prod-incense-holder-boat': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('incense')}
      <g filter="url(#shadow-incense)">
        <path d="M165 375 Q400 325 635 375 Q520 425 165 375 Z" fill="url(#resin-incense)" stroke="#FFF" stroke-width="2.5"/>
        <circle cx="290" cy="378" r="12" fill="#E89A3C"/>
        <circle cx="355" cy="374" r="10" fill="#FFFDF9"/>
        <circle cx="420" cy="376" r="12" fill="#E89A3C"/>
        <circle cx="485" cy="378" r="10" fill="#FFFDF9"/>
        <circle cx="565" cy="366" r="16" fill="url(#gold-incense)"/>
        <line x1="565" y1="364" x2="295" y2="275" stroke="#5A4232" stroke-width="4" stroke-linecap="round"/>
        <circle cx="295" cy="275" r="5" fill="#F07D42"/>
        <path d="M295 268 Q270 220 315 180 Q345 145 295 105" fill="none" stroke="#B6A89E" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
      </g>
    </svg>
  `),

  'prod-wine-bottle-stopper': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('stopper')}
      <g filter="url(#shadow-stopper)">
        <rect x="380" y="295" width="40" height="140" rx="8" fill="#C9C5BF"/>
        <ellipse cx="400" cy="355" rx="28" ry="7" fill="#3B3532"/>
        <ellipse cx="400" cy="382" rx="26" ry="7" fill="#3B3532"/>
        <ellipse cx="400" cy="408" rx="24" ry="7" fill="#3B3532"/>
        <polygon points="400,120 482,195 452,295 348,295 318,195" fill="url(#resin-stopper)" stroke="#FFF" stroke-width="2.5"/>
        <polyline points="318,195 482,195 400,295 318,195" fill="none" stroke="#FFF" stroke-width="1.5" opacity="0.7"/>
        <circle cx="400" cy="212" r="24" fill="#BA5263"/>
        <circle cx="382" cy="196" r="14" fill="#E397A5"/>
        <path d="M425 225 l9 4 l-5 8 l-7 -5 z" fill="url(#gold-stopper)"/>
      </g>
    </svg>
  `),

  'prod-hair-comb-bridal': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('comb')}
      <g filter="url(#shadow-comb)">
        <path d="M240 310 Q400 280 560 310" fill="none" stroke="url(#gold-comb)" stroke-width="7" stroke-linecap="round"/>
        <g stroke="url(#gold-comb)" stroke-width="4.5" stroke-linecap="round">
          <line x1="265" y1="312" x2="265" y2="425"/>
          <line x1="295" y1="308" x2="295" y2="430"/>
          <line x1="325" y1="304" x2="325" y2="434"/>
          <line x1="355" y1="300" x2="355" y2="436"/>
          <line x1="385" y1="298" x2="385" y2="436"/>
          <line x1="415" y1="298" x2="415" y2="436"/>
          <line x1="445" y1="300" x2="445" y2="436"/>
          <line x1="475" y1="304" x2="475" y2="434"/>
          <line x1="505" y1="308" x2="505" y2="430"/>
          <line x1="535" y1="312" x2="535" y2="425"/>
        </g>
        <circle cx="315" cy="272" r="22" fill="url(#resin-comb)" stroke="#FFF" stroke-width="2"/>
        <circle cx="400" cy="250" r="28" fill="url(#resin-comb)" stroke="#FFF" stroke-width="2"/>
        <circle cx="485" cy="272" r="22" fill="url(#resin-comb)" stroke="#FFF" stroke-width="2"/>
        <circle cx="355" cy="260" r="12" fill="#FFFDF9"/>
        <circle cx="445" cy="260" r="12" fill="#FFFDF9"/>
        <circle cx="400" cy="250" r="13" fill="#E8B8C4"/>
        <circle cx="272" cy="285" r="9" fill="#FFFDF9"/>
        <circle cx="528" cy="285" r="9" fill="#FFFDF9"/>
      </g>
    </svg>
  `),

  'prod-cufflinks-floral': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('cuff')}
      <g filter="url(#shadow-cuff)">
        <g transform="translate(310 310)">
          <circle cx="0" cy="0" r="78" fill="url(#gold-cuff)"/>
          <circle cx="0" cy="0" r="64" fill="#F9EFF2"/>
          <circle cx="-12" cy="-8" r="24" fill="#A62D3F"/>
          <circle cx="18" cy="14" r="20" fill="#C95264"/>
          <path d="M-25 25 l10 4 l-6 10 z M22 -24 l9 5 l-6 8 z" fill="url(#gold-cuff)"/>
          <circle cx="0" cy="0" r="64" fill="url(#resin-cuff)"/>
        </g>
        <g transform="translate(495 335)">
          <circle cx="0" cy="0" r="78" fill="url(#gold-cuff)"/>
          <circle cx="0" cy="0" r="64" fill="#F9EFF2"/>
          <circle cx="10" cy="-10" r="23" fill="#A62D3F"/>
          <circle cx="-16" cy="15" r="19" fill="#C95264"/>
          <path d="M-24 -22 l9 4 l-5 9 z M20 22 l10 4 l-6 9 z" fill="url(#gold-cuff)"/>
          <circle cx="0" cy="0" r="64" fill="url(#resin-cuff)"/>
        </g>
      </g>
    </svg>
  `),

  'prod-bar-pendant-ash': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('bar')}
      <g filter="url(#shadow-bar)">
        <path d="M350 95 L400 215 L450 95" fill="none" stroke="url(#gold-bar)" stroke-width="3.5"/>
        <circle cx="400" cy="215" r="9" fill="none" stroke="url(#gold-bar)" stroke-width="4"/>
        <rect x="366" y="226" width="68" height="205" rx="10" fill="url(#gold-bar)"/>
        <rect x="376" y="240" width="48" height="177" rx="6" fill="#F8F5F2"/>
        <path d="M385 385 Q402 330 395 275 M406 392 Q415 340 408 288" stroke="#CFC7C0" stroke-width="5" fill="none" stroke-linecap="round"/>
        <polygon points="390,295 402,285 408,302 394,308" fill="#B5E0E8" opacity="0.8"/>
        <polygon points="402,355 415,346 418,365 404,370" fill="#E8C6DF" opacity="0.8"/>
        <rect x="376" y="240" width="48" height="177" rx="6" fill="url(#resin-bar)"/>
      </g>
    </svg>
  `),

  'prod-crescent-studs': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('studs')}
      <g filter="url(#shadow-studs)">
        <g transform="translate(310 305)">
          <path d="M25 -75 A78 78 0 1 0 25 75 A56 62 0 1 1 25 -75 Z" fill="url(#gold-studs)"/>
          <circle cx="-28" cy="-12" r="14" fill="#FFFDF9"/>
          <circle cx="-28" cy="-12" r="5" fill="#E3B34C"/>
          <circle cx="-18" cy="28" r="12" fill="#FFFDF9"/>
          <circle cx="-18" cy="28" r="4.5" fill="#E3B34C"/>
        </g>
        <g transform="translate(490 305) scale(-1, 1)">
          <path d="M25 -75 A78 78 0 1 0 25 75 A56 62 0 1 1 25 -75 Z" fill="url(#gold-studs)"/>
          <circle cx="-28" cy="-12" r="14" fill="#FFFDF9"/>
          <circle cx="-28" cy="-12" r="5" fill="#E3B34C"/>
          <circle cx="-18" cy="28" r="12" fill="#FFFDF9"/>
          <circle cx="-18" cy="28" r="4.5" fill="#E3B34C"/>
        </g>
      </g>
    </svg>
  `),

  'prod-sweater-brooch': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('brooch')}
      <g filter="url(#shadow-brooch)">
        <ellipse cx="400" cy="300" rx="115" ry="145" fill="url(#gold-brooch)"/>
        <ellipse cx="400" cy="300" rx="96" ry="126" fill="#FBF5EE"/>
        <path d="M400 390 Q395 315 370 245 M400 390 Q412 315 432 252" stroke="#6B7E5E" stroke-width="3.5" fill="none"/>
        <circle cx="370" cy="245" r="24" fill="#FFFDF9"/>
        <circle cx="432" cy="252" r="20" fill="#F2C6D2"/>
        <circle cx="400" cy="295" r="17" fill="#D58697"/>
        <ellipse cx="400" cy="300" rx="96" ry="126" fill="url(#resin-brooch)"/>
      </g>
    </svg>
  `),

  'prod-tie-pin-wedding': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('tie')}
      <g filter="url(#shadow-tie)" transform="translate(400 305) rotate(-12)">
        <rect x="-215" y="-26" width="430" height="52" rx="8" fill="url(#gold-tie)"/>
        <rect x="-185" y="-14" width="370" height="28" rx="4" fill="#FAF2F4"/>
        <circle cx="-120" cy="0" r="11" fill="#A62D3F"/>
        <circle cx="-45" cy="2" r="10" fill="#C95264"/>
        <circle cx="35" cy="-2" r="11" fill="#A62D3F"/>
        <circle cx="115" cy="1" r="9" fill="#E397A5"/>
        <rect x="-185" y="-14" width="370" height="28" rx="4" fill="url(#resin-tie)"/>
      </g>
    </svg>
  `),

  'prod-anklet-shell-petal': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('anklet')}
      <g filter="url(#shadow-anklet)">
        <ellipse cx="400" cy="285" rx="165" ry="95" fill="none" stroke="url(#gold-anklet)" stroke-width="4" stroke-dasharray="9 6"/>
        <circle cx="275" cy="350" r="11" fill="#FFFDF9" stroke="#E6DCD1"/>
        <circle cx="328" cy="372" r="11" fill="#FFFDF9" stroke="#E6DCD1"/>
        <circle cx="472" cy="372" r="11" fill="#FFFDF9" stroke="#E6DCD1"/>
        <circle cx="525" cy="350" r="11" fill="#FFFDF9" stroke="#E6DCD1"/>
        <circle cx="400" cy="410" r="36" fill="url(#gold-anklet)"/>
        <circle cx="400" cy="410" r="28" fill="#F5EEF8"/>
        <ellipse cx="400" cy="410" rx="8" ry="18" fill="#8C74B8"/>
        <circle cx="400" cy="410" r="28" fill="url(#resin-anklet)"/>
      </g>
    </svg>
  `),

  'prod-pastel-baby-portrait': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('baby')}
      <g filter="url(#shadow-baby)">
        <rect x="245" y="105" width="310" height="390" rx="4" fill="#FCF8F2" stroke="#E4D7C8" stroke-width="2"/>
        <rect x="278" y="138" width="244" height="310" fill="#F9ECEF"/>
        <circle cx="400" cy="260" r="56" fill="#F3D6C9"/>
        <path d="M362 225 Q400 198 438 226" fill="none" stroke="#8C6B57" stroke-width="6" stroke-linecap="round"/>
        <path d="M378 258 Q386 252 394 258 M406 258 Q414 252 422 258" stroke="#5A453B" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M390 282 Q400 292 410 282" stroke="#B66E76" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M330 390 Q400 325 470 390 Z" fill="#F6DFE5"/>
        <text x="400" y="472" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#6E5A49">Sweet Milestone Study</text>
      </g>
    </svg>
  `),

  'prod-bridal-lehenga-sketch': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('lehenga')}
      <g filter="url(#shadow-lehenga)">
        <rect x="255" y="95" width="290" height="410" rx="3" fill="#FFFDF9" stroke="#E4D7C8" stroke-width="2"/>
        <circle cx="400" cy="175" r="22" fill="#EBD0C0"/>
        <path d="M380 155 Q400 132 420 155" fill="#4A352C"/>
        <path d="M376 205 L424 205 L414 248 L386 248 Z" fill="#9E2A3B"/>
        <path d="M386 255 L414 255 L488 445 Q400 470 312 445 Z" fill="#C44D60" opacity="0.88"/>
        <path d="M342 385 Q400 402 458 385 M325 425 Q400 445 475 425" fill="none" stroke="url(#gold-lehenga)" stroke-width="3.5"/>
        <path d="M378 205 Q325 270 335 390" fill="none" stroke="#DF98A7" stroke-width="14" stroke-linecap="round" opacity="0.55"/>
      </g>
    </svg>
  `),

  'prod-family-tree-botanical': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('tree')}
      <g filter="url(#shadow-tree)">
        <rect x="235" y="95" width="330" height="405" rx="4" fill="#FCF9F3" stroke="#E4D7C8" stroke-width="2"/>
        <path d="M400 435 L400 280 M400 325 Q350 285 320 235 M400 325 Q450 285 480 235 M400 280 Q380 220 400 170" stroke="#745946" stroke-width="8" fill="none" stroke-linecap="round"/>
        <circle cx="320" cy="230" r="46" fill="#9BB392" opacity="0.55"/>
        <circle cx="480" cy="230" r="46" fill="#9BB392" opacity="0.55"/>
        <circle cx="400" cy="175" r="56" fill="#89A47F" opacity="0.65"/>
        <circle cx="365" cy="185" r="10" fill="#D58697"/>
        <circle cx="435" cy="195" r="10" fill="#D58697"/>
        <circle cx="315" cy="232" r="9" fill="#E3B34C"/>
        <circle cx="485" cy="232" r="9" fill="#E3B34C"/>
        <text x="400" y="472" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#5A453B">THE KAPUR FAMILY TREE</text>
      </g>
    </svg>
  `),

  'prod-silhouette-cameo-duo': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('cameo')}
      <g filter="url(#shadow-cameo)">
        <g transform="translate(290 295)">
          <ellipse cx="0" cy="0" rx="108" ry="145" fill="url(#gold-cameo)"/>
          <ellipse cx="0" cy="0" rx="94" ry="130" fill="#F9E8EC"/>
          <path d="M-12 65 L-12 30 Q-32 10 -26 -25 Q-20 -58 10 -58 Q36 -54 38 -25 L46 -12 L38 -4 L42 8 L35 16 L24 22 L20 65 Z" fill="#2A2321"/>
        </g>
        <g transform="translate(510 295)">
          <ellipse cx="0" cy="0" rx="108" ry="145" fill="url(#gold-cameo)"/>
          <ellipse cx="0" cy="0" rx="94" ry="130" fill="#F9E8EC"/>
          <path d="M12 65 L12 28 Q35 12 30 -25 Q26 -58 -6 -58 Q-32 -52 -34 -24 L-44 -10 L-35 -2 L-38 10 L-30 18 L-20 24 L-16 65 Z" fill="#2A2321"/>
        </g>
      </g>
    </svg>
  `),

  'prod-wedding-blessing-egift': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${studioBackdrop('egift')}
      <g filter="url(#shadow-egift)">
        <rect x="200" y="160" width="400" height="255" rx="18" fill="#6E2A35"/>
        <rect x="216" y="176" width="368" height="223" rx="12" fill="none" stroke="url(#gold-egift)" stroke-width="2"/>
        <circle cx="530" cy="340" r="28" fill="#A62D3F" stroke="url(#gold-egift)" stroke-width="2.5"/>
        <text x="400" y="245" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="#FDF2F4">MEMORY MARBLE</text>
        <text x="400" y="280" text-anchor="middle" font-family="Georgia, serif" font-size="16" fill="#EBD6DA">Bridal &amp; Anniversary Collector E-Gift</text>
        <text x="245" y="365" font-family="monospace" font-size="18" fill="#F2DC9B">₹2,500 · INSTANT EMAIL</text>
      </g>
    </svg>
  `),
};
