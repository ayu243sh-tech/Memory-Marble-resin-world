const toSvgDataUri = (svg: string): string =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}`;

const crochetBackdrop = (id: string) => `
  <defs>
    <radialGradient id="cbg-${id}" cx="48%" cy="38%" r="74%">
      <stop offset="0%" stop-color="#FBF7F2"/>
      <stop offset="56%" stop-color="#F2E9DF"/>
      <stop offset="100%" stop-color="#E5D7C8"/>
    </radialGradient>
    <linearGradient id="cstone-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFE4D7"/>
      <stop offset="100%" stop-color="#DDD0C1"/>
    </linearGradient>
    <linearGradient id="cgold-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F1DA98"/>
      <stop offset="50%" stop-color="#C9A255"/>
      <stop offset="100%" stop-color="#8B662A"/>
    </linearGradient>
    <filter id="cshadow-${id}" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#5A4738" flood-opacity="0.18"/>
    </filter>
  </defs>
  <rect width="800" height="600" fill="url(#cbg-${id})"/>
  <polygon points="0,435 800,395 800,600 0,600" fill="url(#cstone-${id})"/>
  <line x1="0" y1="435" x2="800" y2="395" stroke="#D1C2B1" stroke-width="1.5"/>
  <ellipse cx="400" cy="468" rx="200" ry="24" fill="#6E5A49" fill-opacity="0.14"/>
`;

export const CROCHET_PRODUCT_IMAGES: Record<string, string> = {
  'prod-crochet-tulip-bundle': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('tulips')}
      <g filter="url(#cshadow-tulips)">
        <path d="M350 450 L372 230 M385 450 L388 185 M412 450 L414 195 M436 450 L446 240 M400 450 L398 220" stroke="#6E8A64" stroke-width="9" stroke-linecap="round"/>
        <path d="M362 365 Q300 305 322 245 Q358 300 368 360 Z" fill="#7D9B72" stroke="#5E7A55" stroke-width="2"/>
        <path d="M432 360 Q495 300 475 242 Q440 296 425 358 Z" fill="#6D8B63" stroke="#536E4A" stroke-width="2"/>
        <g transform="translate(388 175)">
          <path d="M-28 -10 C-30 34 30 34 28 -10 C22 -32 8 -34 0 -18 C-8 -34 -22 -32 -28 -10 Z" fill="#F2B8C6" stroke="#D994A6" stroke-width="2"/>
          <path d="M-12 -18 Q0 -42 12 -18" fill="#F9D5DF" stroke="#D994A6" stroke-width="2"/>
        </g>
        <g transform="translate(344 218) rotate(-14)">
          <path d="M-24 -8 C-26 30 26 30 24 -8 C18 -28 7 -30 0 -15 C-7 -30 -18 -28 -24 -8 Z" fill="#F4D37B" stroke="#D4AF4E" stroke-width="2"/>
        </g>
        <g transform="translate(438 222) rotate(15)">
          <path d="M-24 -8 C-26 30 26 30 24 -8 C18 -28 7 -30 0 -15 C-7 -30 -18 -28 -24 -8 Z" fill="#C9B3DC" stroke="#A68DC0" stroke-width="2"/>
        </g>
        <g transform="translate(414 192) rotate(6)">
          <path d="M-25 -8 C-27 32 27 32 25 -8 C19 -29 7 -31 0 -16 C-7 -31 -19 -29 -25 -8 Z" fill="#FFF7EB" stroke="#DECBB4" stroke-width="2"/>
        </g>
        <path d="M312 310 L488 310 L452 465 L348 465 Z" fill="#EFE4D2" stroke="#D5C4AC" stroke-width="2.5"/>
        <path d="M342 385 Q400 398 458 385" fill="none" stroke="#B65B6F" stroke-width="14" stroke-linecap="round"/>
        <ellipse cx="384" cy="395" rx="20" ry="9" transform="rotate(-18 384 395)" fill="#C96B7F"/>
        <ellipse cx="416" cy="395" rx="20" ry="9" transform="rotate(18 416 395)" fill="#B65B6F"/>
      </g>
    </svg>
  `),

  'prod-crochet-daisy-coaster-set': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('coaster')}
      <g filter="url(#cshadow-coaster)">
        <g transform="translate(320 355)">
          <circle cx="0" cy="0" r="105" fill="#7D9B74" stroke="#627E5A" stroke-width="3" stroke-dasharray="10 6"/>
          <circle cx="0" cy="0" r="82" fill="#FFF9F0" stroke="#E5D8C5" stroke-width="3" stroke-dasharray="12 8"/>
          <circle cx="0" cy="0" r="38" fill="#EBB44A" stroke="#CE932A" stroke-width="2"/>
        </g>
        <g transform="translate(478 330)">
          <circle cx="0" cy="0" r="105" fill="#D58695" stroke="#B46575" stroke-width="3" stroke-dasharray="10 6"/>
          <circle cx="0" cy="0" r="82" fill="#FFF9F0" stroke="#E5D8C5" stroke-width="3" stroke-dasharray="12 8"/>
          <circle cx="0" cy="0" r="38" fill="#EBB44A" stroke="#CE932A" stroke-width="2"/>
        </g>
        <g transform="translate(400 285)">
          <circle cx="0" cy="0" r="108" fill="#FAF4E8" stroke="#D9CCB7" stroke-width="4" stroke-dasharray="14 6"/>
          <g fill="#FFFFFF" stroke="#E2D5C2" stroke-width="2">
            <ellipse cx="0" cy="-62" rx="18" ry="30"/>
            <ellipse cx="0" cy="62" rx="18" ry="30"/>
            <ellipse cx="-62" cy="0" rx="30" ry="18"/>
            <ellipse cx="62" cy="0" rx="30" ry="18"/>
            <ellipse cx="-44" cy="-44" rx="18" ry="30" transform="rotate(-45 -44 -44)"/>
            <ellipse cx="44" cy="-44" rx="18" ry="30" transform="rotate(45 44 -44)"/>
            <ellipse cx="-44" cy="44" rx="18" ry="30" transform="rotate(45 -44 44)"/>
            <ellipse cx="44" cy="44" rx="18" ry="30" transform="rotate(-45 44 44)"/>
          </g>
          <circle cx="0" cy="0" r="36" fill="#EBB44A" stroke="#C78C26" stroke-width="3"/>
          <circle cx="0" cy="0" r="24" fill="none" stroke="#F6D585" stroke-width="2" stroke-dasharray="4 4"/>
        </g>
      </g>
    </svg>
  `),

  'prod-crochet-cardigan-floral': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('cardigan')}
      <g filter="url(#cshadow-cardigan)">
        <path d="M275 150 L355 125 Q400 142 445 125 L525 150 L625 265 L565 305 L525 235 L525 465 L275 465 L275 235 L235 305 L175 265 Z" fill="#F7EFE2" stroke="#D9CCB8" stroke-width="3"/>
        <line x1="400" y1="140" x2="400" y2="465" stroke="#D4C4AE" stroke-width="3"/>
        <rect x="275" y="438" width="250" height="27" fill="#EAE0CE" stroke="#D4C4AE" stroke-width="2"/>
        <circle cx="388" cy="215" r="6" fill="#9E7B4F"/>
        <circle cx="388" cy="280" r="6" fill="#9E7B4F"/>
        <circle cx="388" cy="345" r="6" fill="#9E7B4F"/>
        <circle cx="388" cy="410" r="6" fill="#9E7B4F"/>
        <g transform="translate(332 230)">
          <circle cx="0" cy="-16" r="10" fill="#FFFFFF"/><circle cx="15" cy="-5" r="10" fill="#FFFFFF"/><circle cx="9" cy="13" r="10" fill="#FFFFFF"/><circle cx="-9" cy="13" r="10" fill="#FFFFFF"/><circle cx="-15" cy="-5" r="10" fill="#FFFFFF"/><circle cx="0" cy="0" r="9" fill="#E8B24B"/>
        </g>
        <g transform="translate(468 230)">
          <circle cx="0" cy="-16" r="10" fill="#FFFFFF"/><circle cx="15" cy="-5" r="10" fill="#FFFFFF"/><circle cx="9" cy="13" r="10" fill="#FFFFFF"/><circle cx="-9" cy="13" r="10" fill="#FFFFFF"/><circle cx="-15" cy="-5" r="10" fill="#FFFFFF"/><circle cx="0" cy="0" r="9" fill="#E8B24B"/>
        </g>
        <g transform="translate(332 365)">
          <circle cx="0" cy="-16" r="10" fill="#F2C7D0"/><circle cx="15" cy="-5" r="10" fill="#F2C7D0"/><circle cx="9" cy="13" r="10" fill="#F2C7D0"/><circle cx="-9" cy="13" r="10" fill="#F2C7D0"/><circle cx="-15" cy="-5" r="10" fill="#F2C7D0"/><circle cx="0" cy="0" r="9" fill="#E8B24B"/>
        </g>
        <g transform="translate(468 365)">
          <circle cx="0" cy="-16" r="10" fill="#F2C7D0"/><circle cx="15" cy="-5" r="10" fill="#F2C7D0"/><circle cx="9" cy="13" r="10" fill="#F2C7D0"/><circle cx="-9" cy="13" r="10" fill="#F2C7D0"/><circle cx="-15" cy="-5" r="10" fill="#F2C7D0"/><circle cx="0" cy="0" r="9" fill="#E8B24B"/>
        </g>
      </g>
    </svg>
  `),

  'prod-crochet-bucket-hat': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('hat')}
      <g filter="url(#cshadow-hat)">
        <ellipse cx="400" cy="210" rx="115" ry="38" fill="#859E7C" stroke="#6B8363" stroke-width="2.5"/>
        <path d="M285 210 L262 340 Q400 370 538 340 L515 210 Q400 236 285 210 Z" fill="#F7EFE2" stroke="#D5C6B1" stroke-width="2.5"/>
        <rect x="280" y="255" width="44" height="42" fill="#859E7C" opacity="0.9"/>
        <rect x="368" y="262" width="44" height="42" fill="#859E7C" opacity="0.9"/>
        <rect x="456" y="255" width="44" height="42" fill="#859E7C" opacity="0.9"/>
        <rect x="324" y="298" width="44" height="42" fill="#859E7C" opacity="0.9"/>
        <rect x="412" y="298" width="44" height="42" fill="#859E7C" opacity="0.9"/>
        <path d="M262 340 C200 375 182 408 212 430 C320 472 480 472 588 430 C618 408 600 375 538 340 Q400 372 262 340 Z" fill="#EFE5D5" stroke="#CFC0AA" stroke-width="3"/>
        <path d="M204 414 Q400 462 596 414" fill="none" stroke="#859E7C" stroke-width="5" stroke-dasharray="10 6"/>
      </g>
    </svg>
  `),

  'prod-crochet-teddy-bear': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('bear')}
      <g filter="url(#cshadow-bear)">
        <circle cx="315" cy="168" r="36" fill="#C9A882" stroke="#A8865F" stroke-width="2.5"/>
        <circle cx="315" cy="168" r="20" fill="#E8D3B7"/>
        <circle cx="485" cy="168" r="36" fill="#C9A882" stroke="#A8865F" stroke-width="2.5"/>
        <circle cx="485" cy="168" r="20" fill="#E8D3B7"/>
        <ellipse cx="400" cy="360" rx="88" ry="102" fill="#C9A882" stroke="#A8865F" stroke-width="2.5"/>
        <ellipse cx="400" cy="368" rx="52" ry="62" fill="#E8D3B7"/>
        <ellipse cx="305" cy="340" rx="28" ry="52" transform="rotate(24 305 340)" fill="#C9A882" stroke="#A8865F" stroke-width="2"/>
        <ellipse cx="495" cy="340" rx="28" ry="52" transform="rotate(-24 495 340)" fill="#C9A882" stroke="#A8865F" stroke-width="2"/>
        <circle cx="332" cy="436" r="40" fill="#C9A882" stroke="#A8865F" stroke-width="2.5"/>
        <circle cx="332" cy="436" r="22" fill="#E8D3B7"/>
        <circle cx="468" cy="436" r="40" fill="#C9A882" stroke="#A8865F" stroke-width="2.5"/>
        <circle cx="468" cy="436" r="22" fill="#E8D3B7"/>
        <circle cx="400" cy="222" r="82" fill="#C9A882" stroke="#A8865F" stroke-width="2.5"/>
        <ellipse cx="400" cy="246" rx="36" ry="28" fill="#EFE0CC"/>
        <ellipse cx="400" cy="236" rx="13" ry="9" fill="#4A3423"/>
        <path d="M400 245 L400 256 M390 256 Q400 264 410 256" stroke="#4A3423" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <circle cx="366" cy="206" r="7" fill="#2A1D13"/>
        <circle cx="434" cy="206" r="7" fill="#2A1D13"/>
        <path d="M342 290 Q400 315 458 290" fill="none" stroke="#8F3F4D" stroke-width="18" stroke-linecap="round"/>
        <ellipse cx="378" cy="304" rx="20" ry="10" transform="rotate(-18 378 304)" fill="#A95463"/>
        <ellipse cx="422" cy="304" rx="20" ry="10" transform="rotate(18 422 304)" fill="#8F3F4D"/>
      </g>
    </svg>
  `),

  'prod-crochet-baby-booties': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('booties')}
      <g filter="url(#cshadow-booties)">
        <g transform="translate(275 340)">
          <path d="M-55 55 C-55 20 -35 0 0 0 L28 -55 L92 -55 L88 30 C92 65 65 82 15 82 L-25 82 C-50 82 -55 72 -55 55 Z" fill="#FBF5EC" stroke="#D8C9B5" stroke-width="3"/>
          <rect x="24" y="-58" width="70" height="22" rx="6" fill="#F2CFD7" stroke="#D5A6B2" stroke-width="2"/>
          <circle cx="-8" cy="26" r="6" fill="#FFF" stroke="#D8C9B5" stroke-width="1.5"/>
          <circle cx="8" cy="24" r="6" fill="#FFF" stroke="#D8C9B5" stroke-width="1.5"/>
        </g>
        <g transform="translate(485 352)">
          <path d="M-55 55 C-55 20 -35 0 0 0 L28 -55 L92 -55 L88 30 C92 65 65 82 15 82 L-25 82 C-50 82 -55 72 -55 55 Z" fill="#FBF5EC" stroke="#D8C9B5" stroke-width="3"/>
          <rect x="24" y="-58" width="70" height="22" rx="6" fill="#F2CFD7" stroke="#D5A6B2" stroke-width="2"/>
          <circle cx="-8" cy="26" r="6" fill="#FFF" stroke="#D8C9B5" stroke-width="1.5"/>
          <circle cx="8" cy="24" r="6" fill="#FFF" stroke="#D8C9B5" stroke-width="1.5"/>
        </g>
        <g transform="translate(400 198)">
          <path d="M-85 35 C-85 -35 -48 -78 0 -78 C48 -78 85 -35 85 35 C58 52 -58 52 -85 35 Z" fill="#FBF5EC" stroke="#D8C9B5" stroke-width="3"/>
          <path d="M-78 24 Q0 42 78 24" fill="none" stroke="#F2CFD7" stroke-width="12" stroke-dasharray="10 6"/>
        </g>
      </g>
    </svg>
  `),

  'prod-crochet-bookmark-vine': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('vinebook')}
      <g filter="url(#cshadow-vinebook)">
        <rect x="255" y="135" width="290" height="330" rx="10" fill="#F7F1E5" stroke="#D6C6B2" stroke-width="3"/>
        <line x1="278" y1="135" x2="278" y2="465" stroke="#E0D3BF" stroke-width="2"/>
        <path d="M405 110 C395 210 420 310 398 485" stroke="#6E8E63" stroke-width="8" fill="none" stroke-linecap="round"/>
        <ellipse cx="372" cy="185" rx="22" ry="12" transform="rotate(-28 372 185)" fill="#7E9F72" stroke="#5E7D54" stroke-width="2"/>
        <ellipse cx="436" cy="255" rx="22" ry="12" transform="rotate(26 436 255)" fill="#7E9F72" stroke="#5E7D54" stroke-width="2"/>
        <ellipse cx="374" cy="335" rx="22" ry="12" transform="rotate(-22 374 335)" fill="#7E9F72" stroke="#5E7D54" stroke-width="2"/>
        <circle cx="404" cy="112" r="24" fill="#D57388" stroke="#B25167" stroke-width="2"/>
        <circle cx="404" cy="112" r="12" fill="#F3B8C5"/>
        <circle cx="398" cy="490" r="18" fill="#D57388" stroke="#B25167" stroke-width="2"/>
      </g>
    </svg>
  `),

  'prod-crochet-cushion-mandala': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('cushion')}
      <g filter="url(#cshadow-cushion)" transform="translate(400 295)">
        <rect x="-165" y="-165" width="330" height="330" rx="28" fill="#F5EBDC" stroke="#D6C4AC" stroke-width="3"/>
        <circle cx="0" cy="0" r="128" fill="#FAF5EC" stroke="#C8A57B" stroke-width="4" stroke-dasharray="14 6"/>
        <circle cx="0" cy="0" r="96" fill="#E5C4C9" stroke="#B97C87" stroke-width="3" stroke-dasharray="10 6"/>
        <circle cx="0" cy="0" r="64" fill="#A9BCA0" stroke="#7A9170" stroke-width="3" stroke-dasharray="8 5"/>
        <circle cx="0" cy="0" r="32" fill="#E6B65C" stroke="#BF8B2C" stroke-width="2.5"/>
        <circle cx="-162" cy="-162" r="14" fill="#E5C4C9"/><circle cx="162" cy="-162" r="14" fill="#E5C4C9"/><circle cx="-162" cy="162" r="14" fill="#E5C4C9"/><circle cx="162" cy="162" r="14" fill="#E5C4C9"/>
      </g>
    </svg>
  `),

  'prod-crochet-hanging-pothos': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('pothos')}
      <g filter="url(#cshadow-pothos)">
        <circle cx="400" cy="82" r="14" fill="none" stroke="url(#cgold-pothos)" stroke-width="5"/>
        <line x1="400" y1="96" x2="318" y2="235" stroke="#DECBB4" stroke-width="4"/>
        <line x1="400" y1="96" x2="482" y2="235" stroke="#DECBB4" stroke-width="4"/>
        <line x1="400" y1="96" x2="400" y2="235" stroke="#DECBB4" stroke-width="4"/>
        <path d="M312 235 L488 235 L462 340 Q400 365 338 340 Z" fill="#C99D77" stroke="#A67A55" stroke-width="3"/>
        <ellipse cx="400" cy="235" rx="88" ry="18" fill="#DFB894" stroke="#A67A55" stroke-width="2.5"/>
        <path d="M342 240 Q305 320 322 425 M400 245 Q412 340 392 448 M458 240 Q495 315 478 415" stroke="#628056" stroke-width="5" fill="none" stroke-linecap="round"/>
        <ellipse cx="315" cy="300" rx="22" ry="14" transform="rotate(-30 315 300)" fill="#799B6B"/>
        <ellipse cx="326" cy="375" rx="20" ry="13" transform="rotate(20 326 375)" fill="#88AC7A"/>
        <ellipse cx="412" cy="318" rx="24" ry="15" transform="rotate(25 412 318)" fill="#6C8E5F"/>
        <ellipse cx="390" cy="398" rx="22" ry="14" transform="rotate(-18 390 398)" fill="#799B6B"/>
        <ellipse cx="484" cy="295" rx="22" ry="14" transform="rotate(32 484 295)" fill="#88AC7A"/>
        <ellipse cx="476" cy="368" rx="20" ry="13" transform="rotate(-24 476 368)" fill="#6C8E5F"/>
      </g>
    </svg>
  `),

  'prod-crochet-shoulder-hobo': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('hobo')}
      <g filter="url(#cshadow-hobo)">
        <path d="M290 250 C290 120 510 120 510 250" fill="none" stroke="#D5BC9B" stroke-width="28" stroke-linecap="round"/>
        <path d="M250 255 Q400 310 550 255 C572 355 520 450 400 455 C280 450 228 355 250 255 Z" fill="#E6D2B5" stroke="#C6AF8E" stroke-width="3"/>
        <path d="M262 308 Q400 360 538 308 M274 358 Q400 408 526 358 M296 404 Q400 444 504 404" fill="none" stroke="#CEB695" stroke-width="4" stroke-dasharray="10 8"/>
      </g>
    </svg>
  `),

  'prod-crochet-lavender-sachet': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('sachet')}
      <g filter="url(#cshadow-sachet)">
        <g transform="translate(320 300) rotate(-8)">
          <rect x="-68" y="-95" width="136" height="190" rx="18" fill="#EFE4F4" stroke="#C6B0D6" stroke-width="3"/>
          <path d="M-68 -48 Q0 -34 68 -48" fill="none" stroke="#8C6AA6" stroke-width="10"/>
          <line x1="0" y1="62" x2="0" y2="-16" stroke="#6E8B63" stroke-width="4"/>
          <circle cx="-8" cy="-14" r="7" fill="#9E7BB8"/><circle cx="8" cy="-10" r="7" fill="#8C6AA6"/><circle cx="-7" cy="2" r="7" fill="#B293CA"/><circle cx="8" cy="6" r="7" fill="#9E7BB8"/><circle cx="0" cy="-26" r="7" fill="#B293CA"/>
        </g>
        <g transform="translate(478 312) rotate(10)">
          <rect x="-68" y="-95" width="136" height="190" rx="18" fill="#EFE4F4" stroke="#C6B0D6" stroke-width="3"/>
          <path d="M-68 -48 Q0 -34 68 -48" fill="none" stroke="#8C6AA6" stroke-width="10"/>
          <line x1="0" y1="62" x2="0" y2="-16" stroke="#6E8B63" stroke-width="4"/>
          <circle cx="-8" cy="-14" r="7" fill="#9E7BB8"/><circle cx="8" cy="-10" r="7" fill="#8C6AA6"/><circle cx="-7" cy="2" r="7" fill="#B293CA"/><circle cx="8" cy="6" r="7" fill="#9E7BB8"/><circle cx="0" cy="-26" r="7" fill="#B293CA"/>
        </g>
      </g>
    </svg>
  `),

  'prod-crochet-bridal-shawl': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('shawl')}
      <g filter="url(#cshadow-shawl)">
        <path d="M180 185 Q400 220 620 185 L400 455 Z" fill="#FCF8F0" stroke="#DFD3C0" stroke-width="3"/>
        <path d="M220 205 Q400 235 580 205 L400 412 Z" fill="none" stroke="#D8C9B4" stroke-width="3" stroke-dasharray="8 8"/>
        <path d="M265 235 Q400 262 535 235 L400 368 Z" fill="none" stroke="#D8C9B4" stroke-width="2.5" stroke-dasharray="6 6"/>
        <circle cx="400" cy="458" r="8" fill="#F2E7D8"/><circle cx="325" cy="368" r="7" fill="#F2E7D8"/><circle cx="475" cy="368" r="7" fill="#F2E7D8"/><circle cx="255" cy="278" r="7" fill="#F2E7D8"/><circle cx="545" cy="278" r="7" fill="#F2E7D8"/>
      </g>
    </svg>
  `),

  'prod-crochet-strawberry-pouch': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('berry')}
      <g filter="url(#cshadow-berry)" transform="translate(400 315)">
        <path d="M-98 -65 C-112 45 -52 135 0 135 C52 135 112 45 98 -65 Z" fill="#D55C6F" stroke="#B24153" stroke-width="3"/>
        <path d="M-98 -65 Q-52 -32 0 -65 Q52 -32 98 -65 Q48 -98 0 -86 Q-48 -98 -98 -65 Z" fill="#719462" stroke="#537346" stroke-width="2.5"/>
        <circle cx="-42" cy="4" r="5" fill="#F8E1A6"/><circle cx="0" cy="-6" r="5" fill="#F8E1A6"/><circle cx="42" cy="4" r="5" fill="#F8E1A6"/>
        <circle cx="-24" cy="48" r="5" fill="#F8E1A6"/><circle cx="24" cy="48" r="5" fill="#F8E1A6"/><circle cx="0" cy="88" r="5" fill="#F8E1A6"/>
        <path d="M-38 -82 C-42 -135 42 -135 38 -82" fill="none" stroke="#719462" stroke-width="6" stroke-linecap="round"/>
      </g>
    </svg>
  `),

  'prod-crochet-cat-amigurumi': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('kitty')}
      <g filter="url(#cshadow-kitty)">
        <ellipse cx="400" cy="368" rx="76" ry="86" fill="#E7C29E" stroke="#C59D77" stroke-width="2.5"/>
        <ellipse cx="400" cy="376" rx="44" ry="54" fill="#FAF3E8"/>
        <path d="M328 205 L318 132 L374 166 Z" fill="#E7C29E" stroke="#C59D77" stroke-width="2.5"/>
        <path d="M472 205 L482 132 L426 166 Z" fill="#E7C29E" stroke="#C59D77" stroke-width="2.5"/>
        <circle cx="400" cy="232" r="76" fill="#E7C29E" stroke="#C59D77" stroke-width="2.5"/>
        <ellipse cx="400" cy="252" rx="34" ry="22" fill="#FAF3E8"/>
        <polygon points="393,245 407,245 400,254" fill="#D58390"/>
        <circle cx="368" cy="218" r="7" fill="#2A1D13"/><circle cx="432" cy="218" r="7" fill="#2A1D13"/>
        <path d="M346 250 L315 245 M346 260 L315 264 M454 250 L485 245 M454 260 L485 264" stroke="#7A5B40" stroke-width="2"/>
        <path d="M352 296 Q400 318 448 296" fill="none" stroke="#7E9F72" stroke-width="14" stroke-linecap="round"/>
      </g>
    </svg>
  `),

  'prod-crochet-whale-rattle': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('whale')}
      <g filter="url(#cshadow-whale)" transform="translate(400 300)">
        <circle cx="0" cy="82" r="68" fill="none" stroke="#D9B791" stroke-width="26"/>
        <path d="M-85 -25 C-85 -115 75 -115 88 -28 L128 -48 L112 -8 L138 14 L82 4 C65 36 -85 36 -85 -25 Z" fill="#94B5C9" stroke="#7194AA" stroke-width="3"/>
        <path d="M-80 -12 Q0 28 78 -8 Q0 42 -80 -12 Z" fill="#FAF5EC"/>
        <circle cx="-36" cy="-34" r="6" fill="#1F2B34"/>
        <path d="M-6 -102 Q-18 -130 -32 -120 M-6 -102 Q6 -130 20 -120" stroke="#94B5C9" stroke-width="5" fill="none" stroke-linecap="round"/>
      </g>
    </svg>
  `),

  'prod-crochet-lily-desk-lamp': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('lilylamp')}
      <g filter="url(#cshadow-lilylamp)">
        <ellipse cx="400" cy="445" rx="82" ry="20" fill="#B88E65" stroke="#926A45" stroke-width="2.5"/>
        <path d="M398 440 C392 315 365 215 435 170" fill="none" stroke="#6F9063" stroke-width="10" stroke-linecap="round"/>
        <ellipse cx="358" cy="345" rx="34" ry="15" transform="rotate(-32 358 345)" fill="#7E9F71"/>
        <path d="M435 170 C395 190 368 250 380 290 C425 275 452 290 492 275 C495 235 468 188 435 170 Z" fill="#FAF0DC" stroke="#DEC9A8" stroke-width="3"/>
        <circle cx="434" cy="268" r="28" fill="#FBE19C" opacity="0.72"/>
      </g>
    </svg>
  `),

  'prod-crochet-mug-cozy-duo': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('mug')}
      <g filter="url(#cshadow-mug)">
        <circle cx="400" cy="410" r="135" fill="#D5C2AA" stroke="#B8A288" stroke-width="3" stroke-dasharray="14 6"/>
        <rect x="315" y="210" width="165" height="190" rx="18" fill="#FAF6EE" stroke="#DDD1C0" stroke-width="3"/>
        <path d="M480 250 C535 250 535 350 480 350" fill="none" stroke="#FAF6EE" stroke-width="18" stroke-linecap="round"/>
        <rect x="312" y="245" width="171" height="120" rx="8" fill="#B36572" stroke="#924A56" stroke-width="2.5"/>
        <path d="M340 255 L340 355 M378 255 L378 355 M416 255 L416 355 M454 255 L454 355" stroke="#D38C98" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round"/>
      </g>
    </svg>
  `),

  'prod-crochet-earrings-hibiscus': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('hibiscus')}
      <g filter="url(#cshadow-hibiscus)">
        <g transform="translate(310 285)">
          <circle cx="0" cy="-108" r="14" fill="none" stroke="url(#cgold-hibiscus)" stroke-width="5"/>
          <circle cx="0" cy="0" r="54" fill="none" stroke="url(#cgold-hibiscus)" stroke-width="5"/>
          <g transform="translate(0 38)" fill="#BA485D" stroke="#943043" stroke-width="2">
            <circle cx="0" cy="-26" r="22"/><circle cx="24" cy="-8" r="22"/><circle cx="15" cy="21" r="22"/><circle cx="-15" cy="21" r="22"/><circle cx="-24" cy="-8" r="22"/>
            <circle cx="0" cy="0" r="11" fill="#F2C85B"/>
          </g>
        </g>
        <g transform="translate(490 285)">
          <circle cx="0" cy="-108" r="14" fill="none" stroke="url(#cgold-hibiscus)" stroke-width="5"/>
          <circle cx="0" cy="0" r="54" fill="none" stroke="url(#cgold-hibiscus)" stroke-width="5"/>
          <g transform="translate(0 38)" fill="#BA485D" stroke="#943043" stroke-width="2">
            <circle cx="0" cy="-26" r="22"/><circle cx="24" cy="-8" r="22"/><circle cx="15" cy="21" r="22"/><circle cx="-15" cy="21" r="22"/><circle cx="-24" cy="-8" r="22"/>
            <circle cx="0" cy="0" r="11" fill="#F2C85B"/>
          </g>
        </g>
      </g>
    </svg>
  `),

  'prod-crochet-collar-lace': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('collar')}
      <g filter="url(#cshadow-collar)" transform="translate(400 285)">
        <path d="M-40 -105 C-140 -85 -195 15 -140 95 C-80 120 -15 80 -8 10 Z" fill="#FCF7EE" stroke="#DDD0BD" stroke-width="3"/>
        <path d="M40 -105 C140 -85 195 15 140 95 C80 120 15 80 8 10 Z" fill="#FCF7EE" stroke="#DDD0BD" stroke-width="3"/>
        <path d="M-12 20 Q-48 88 -76 145 M12 20 Q48 88 76 145" stroke="#DECDB6" stroke-width="7" fill="none" stroke-linecap="round"/>
        <circle cx="0" cy="14" r="10" fill="#FFFDF9" stroke="#C9B79D" stroke-width="2"/>
      </g>
    </svg>
  `),

  'prod-crochet-bandana-floral': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('bandana')}
      <g filter="url(#cshadow-bandana)">
        <path d="M180 205 L620 205 L400 425 Z" fill="#7E9B74" stroke="#627E58" stroke-width="3"/>
        <path d="M180 205 L105 245 M620 205 L695 245" stroke="#7E9B74" stroke-width="10" stroke-linecap="round"/>
        <g transform="translate(330 265)"><circle cx="0" cy="-14" r="10" fill="#FFF"/><circle cx="14" cy="-4" r="10" fill="#FFF"/><circle cx="8" cy="12" r="10" fill="#FFF"/><circle cx="-8" cy="12" r="10" fill="#FFF"/><circle cx="-14" cy="-4" r="10" fill="#FFF"/><circle cx="0" cy="0" r="8" fill="#EBB44A"/></g>
        <g transform="translate(470 265)"><circle cx="0" cy="-14" r="10" fill="#FFF"/><circle cx="14" cy="-4" r="10" fill="#FFF"/><circle cx="8" cy="12" r="10" fill="#FFF"/><circle cx="-8" cy="12" r="10" fill="#FFF"/><circle cx="-14" cy="-4" r="10" fill="#FFF"/><circle cx="0" cy="0" r="8" fill="#EBB44A"/></g>
        <g transform="translate(400 340)"><circle cx="0" cy="-14" r="10" fill="#FFF"/><circle cx="14" cy="-4" r="10" fill="#FFF"/><circle cx="8" cy="12" r="10" fill="#FFF"/><circle cx="-8" cy="12" r="10" fill="#FFF"/><circle cx="-14" cy="-4" r="10" fill="#FFF"/><circle cx="0" cy="0" r="8" fill="#EBB44A"/></g>
      </g>
    </svg>
  `),

  'prod-crochet-storage-baskets': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('baskets')}
      <g filter="url(#cshadow-baskets)">
        <g transform="translate(320 335)">
          <rect x="-112" y="-75" width="224" height="165" rx="22" fill="#E8DCCB" stroke="#CBBBA4" stroke-width="3"/>
          <ellipse cx="0" cy="-75" rx="112" ry="26" fill="#F5EDE1" stroke="#CBBBA4" stroke-width="3"/>
          <ellipse cx="0" cy="-75" rx="92" ry="18" fill="#C9B7A0"/>
        </g>
        <g transform="translate(500 375)">
          <rect x="-86" y="-58" width="172" height="125" rx="18" fill="#D4B5BA" stroke="#B69097" stroke-width="3"/>
          <ellipse cx="0" cy="-58" rx="86" ry="20" fill="#E8CFD3" stroke="#B69097" stroke-width="3"/>
          <ellipse cx="0" cy="-58" rx="68" ry="14" fill="#B8939A"/>
        </g>
      </g>
    </svg>
  `),

  'prod-crochet-garland-bunting': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('garland')}
      <g filter="url(#cshadow-garland)">
        <path d="M135 190 Q400 315 665 190" fill="none" stroke="#D2C0AA" stroke-width="6"/>
        <polygon points="205,222 280,248 228,332" fill="#EBC5CE" stroke="#CF9DA9" stroke-width="2.5"/>
        <polygon points="300,252 380,264 332,354" fill="#A9BEA1" stroke="#859C7C" stroke-width="2.5"/>
        <polygon points="400,266 480,256 444,354" fill="#F8E9CA" stroke="#D9C396" stroke-width="2.5"/>
        <polygon points="502,250 580,224 554,332" fill="#EBC5CE" stroke="#CF9DA9" stroke-width="2.5"/>
        <circle cx="290" cy="252" r="10" fill="url(#cgold-garland)"/>
        <circle cx="390" cy="266" r="10" fill="url(#cgold-garland)"/>
        <circle cx="492" cy="252" r="10" fill="url(#cgold-garland)"/>
      </g>
    </svg>
  `),

  'prod-crochet-wedding-varmala-mini': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('varmala')}
      <g filter="url(#cshadow-varmala)" transform="translate(400 290)">
        <circle cx="0" cy="0" r="132" fill="none" stroke="#859E7A" stroke-width="24"/>
        <circle cx="-92" cy="-92" r="28" fill="#B5495C"/><circle cx="0" cy="-132" r="30" fill="#F4C7D0"/><circle cx="92" cy="-92" r="28" fill="#B5495C"/>
        <circle cx="132" cy="0" r="28" fill="#FFFDF9"/><circle cx="92" cy="92" r="28" fill="#F4C7D0"/><circle cx="0" cy="132" r="30" fill="#B5495C"/>
        <circle cx="-92" cy="92" r="28" fill="#FFFDF9"/><circle cx="-132" cy="0" r="28" fill="#F4C7D0"/>
        <path d="M-24 148 L-48 212 M24 148 L48 212" stroke="#D8B37B" stroke-width="10" stroke-linecap="round"/>
      </g>
    </svg>
  `),

  'prod-crochet-laptop-sleeve': toSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      ${crochetBackdrop('laptop')}
      <g filter="url(#cshadow-laptop)" transform="translate(400 305)">
        <rect x="-185" y="-128" width="370" height="256" rx="18" fill="#90A48A" stroke="#71866B" stroke-width="3"/>
        <path d="M-185 -110 L0 12 L185 -110" fill="#9DB197" stroke="#71866B" stroke-width="3"/>
        <rect x="-165" y="-10" width="330" height="118" fill="none" stroke="#7C9276" stroke-width="2" stroke-dasharray="8 8"/>
        <circle cx="0" cy="12" r="14" fill="#E8D8BE" stroke="#B7A384" stroke-width="2.5"/>
      </g>
    </svg>
  `)
};
