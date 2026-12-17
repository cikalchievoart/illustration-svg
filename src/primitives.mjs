// Pure unstroked flat SVG primitives (ZERO outlines, ZERO ground, ZERO backdrop)

export function dotTrail(points, color, r = 1.6) {
  return `<g>${points
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`)
    .join('')}</g>`;
}

export function flatCard(
  x,
  y,
  w,
  h,
  p,
  innerSvg = '',
  { offsetTint = true, tilt = 0, tintColor = null, cardColor = null, headerBar = false, accentStrip = false } = {}
) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const transform = tilt ? ` transform="rotate(${tilt} ${cx} ${cy})"` : '';
  const shadowFill = tintColor || p.accentSoft;
  const bodyFill = cardColor || p.uiCard;
  const headerSvg = headerBar
    ? `
      <path d="M${x} ${y + 12} C${x} ${y + 5.4}, ${x + 5.4} ${y}, ${x + 12} ${y} H${x + w - 12} C${x + w - 5.4} ${y}, ${x + w} ${y + 5.4}, ${x + w} ${y + 12} V${y + 20} H${x} Z" fill="${p.uiShadow}"/>
      <circle cx="${x + 11}" cy="${y + 10}" r="2.2" fill="${p.accent}"/>
      <circle cx="${x + 18.5}" cy="${y + 10}" r="2.2" fill="${p.uiMuted}"/>
      <circle cx="${x + 26}" cy="${y + 10}" r="2.2" fill="${p.uiMuted}" opacity="0.65"/>
      <rect x="${x + 36}" y="${y + 7.2}" width="${Math.max(18, w - 48)}" height="5.6" rx="2.8" fill="${p.uiCardInner}" opacity="0.85"/>
    `
    : '';
  const stripSvg = accentStrip
    ? `<path d="M${x} ${y + 12} C${x} ${y + 5.4}, ${x + 5.4} ${y}, ${x + 12} ${y} H${x + w - 12} C${x + w - 5.4} ${y}, ${x + w} ${y + 5.4}, ${x + w} ${y + 12} V${y + 13} H${x} Z" fill="${p.accent}"/>`
    : '';
  return `
    <g${transform}>
      ${offsetTint ? `<rect x="${x + 6}" y="${y + 7}" width="${w}" height="${h}" rx="12" fill="${shadowFill}"/>` : ''}
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${bodyFill}"/>
      <rect x="${x + 1.5}" y="${y + 1.5}" width="${w - 3}" height="${h - 3}" rx="10.5" fill="${bodyFill}"/>
      ${headerSvg}
      ${stripSvg}
      ${innerSvg}
    </g>
  `;
}

export function flatPhone(x, y, w, h, p, innerSvg = '', { offsetTint = true } = {}) {
  const sx = x + 5;
  const sy = y + 7;
  const sw = w - 10;
  const sh = h - 14;
  return `
    <g>
      ${offsetTint ? `<rect x="${x + 6}" y="${y + 7}" width="${w}" height="${h}" rx="15" fill="${p.accentSoft}"/>` : ''}
      <!-- Side hardware buttons -->
      <rect x="${x - 2}" y="${y + 24}" width="3" height="12" rx="1.5" fill="${p.uiFrame}"/>
      <rect x="${x - 2}" y="${y + 40}" width="3" height="12" rx="1.5" fill="${p.uiFrame}"/>
      <rect x="${x + w - 1}" y="${y + 30}" width="3" height="18" rx="1.5" fill="${p.uiFrame}"/>
      <!-- Chassis bezel -->
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="15" fill="${p.uiFrame}"/>
      <!-- Screen glass -->
      <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="10" fill="${p.uiCardInner}"/>
      <!-- Top status bar + Dynamic Island pill -->
      <rect x="${x + w / 2 - 11}" y="${sy + 3.5}" width="22" height="4.8" rx="2.4" fill="${p.uiFrame}"/>
      <circle cx="${x + w / 2 + 6.8}" cy="${sy + 5.9}" r="1.3" fill="${p.accent}"/>
      <rect x="${sx + 5}" y="${sy + 4.8}" width="8" height="2.2" rx="1.1" fill="${p.uiMuted}" opacity="0.65"/>
      <rect x="${sx + sw - 13}" y="${sy + 4.8}" width="8" height="2.2" rx="1.1" fill="${p.uiMuted}" opacity="0.65"/>
      ${innerSvg}
      <!-- Bottom home indicator -->
      <rect x="${x + w / 2 - 11}" y="${sy + sh - 5}" width="22" height="2.4" rx="1.2" fill="${p.uiMuted}" opacity="0.7"/>
    </g>
  `;
}

export function flatServerRack(x, y, p, tiers = 3, { w = 88, activeTier = 0 } = {}) {
  const padX = 6;
  const padTop = 9;
  const padBot = 9;
  const bladeH = 22;
  const gap = 5;
  const innerW = w - padX * 2;
  const cabinetH = padTop + tiers * bladeH + (tiers - 1) * gap + padBot;
  const ventCount = Math.max(4, Math.floor((innerW - 44) / 5));

  let blades = '';
  for (let i = 0; i < tiers; i++) {
    const by = y + padTop + i * (bladeH + gap);
    const isAlert = i === activeTier;
    const ledMain = isAlert ? p.accent : p.uiMuted;
    const ledSub = isAlert ? p.accent : p.uiShadow;
    let vents = '';
    const ventStartX = x + padX + 26;
    for (let v = 0; v < ventCount; v++) {
      vents += `<rect x="${ventStartX + v * 5}" y="${by + 5.5}" width="2.4" height="11" rx="1.2" fill="${p.uiShadow}"/>`;
    }
    const bayX = x + padX + innerW - 15;
    blades += `
      <!-- Blade chassis -->
      <rect x="${x + padX}" y="${by}" width="${innerW}" height="${bladeH}" rx="4.5" fill="${p.uiCard}"/>
      <!-- Left active status bar -->
      <rect x="${x + padX}" y="${by + 3.5}" width="3" height="${bladeH - 7}" rx="1.5" fill="${isAlert ? p.accent : p.uiMuted}" opacity="${isAlert ? '1' : '0.45'}"/>
      <!-- Status LEDs -->
      <circle cx="${x + padX + 9.5}" cy="${by + 8}" r="2.6" fill="${ledMain}"/>
      <circle cx="${x + padX + 16.5}" cy="${by + 8}" r="1.9" fill="${ledSub}" opacity="0.8"/>
      <rect x="${x + padX + 7}" y="${by + 13.5}" width="12" height="2.4" rx="1.2" fill="${p.uiMuted}" opacity="0.7"/>
      <!-- Ventilation grille slits -->
      ${vents}
      <!-- Right drive caddy handle -->
      <rect x="${bayX}" y="${by + 4.5}" width="11" height="13" rx="2.5" fill="${isAlert ? p.accentSoft : p.uiCardInner}"/>
      <rect x="${bayX + 3}" y="${by + 9.8}" width="5" height="2.4" rx="1.2" fill="${isAlert ? p.accent : p.uiMuted}"/>
    `;
  }

  return `
    <g>
      <!-- Offset depth card -->
      <rect x="${x + 6}" y="${y + 7}" width="${w}" height="${cabinetH}" rx="9" fill="${p.accentSoft}"/>
      <!-- Cabinet feet -->
      <rect x="${x + 10}" y="${y + cabinetH - 2}" width="12" height="6" rx="2.5" fill="${p.uiFrame}"/>
      <rect x="${x + w - 22}" y="${y + cabinetH - 2}" width="12" height="6" rx="2.5" fill="${p.uiFrame}"/>
      <!-- Main dark cabinet frame -->
      <rect x="${x}" y="${y}" width="${w}" height="${cabinetH}" rx="8" fill="${p.uiFrame}"/>
      <!-- Top bezel highlight & indicator -->
      <rect x="${x + 10}" y="${y + 3.2}" width="18" height="2.4" rx="1.2" fill="${p.uiMuted}" opacity="0.5"/>
      <circle cx="${x + w - 11}" cy="${y + 4.4}" r="1.8" fill="${p.accent}"/>
      <!-- Inner rack cavity -->
      <rect x="${x + padX - 2}" y="${y + padTop - 2}" width="${innerW + 4}" height="${cabinetH - padTop - padBot + 4}" rx="5" fill="${p.uiCardInner}"/>
      ${blades}
    </g>
  `;
}

// Pure filled rounded vector glyphs (zero stroke attributes)
export function filledGlyph(iconType, cx, cy, s, color) {
  switch (iconType) {
    case 'excl': {
      const w = 0.19 * s;
      const r = w / 2;
      return `
        <rect x="${cx - r}" y="${cy - 0.45 * s}" width="${w}" height="${0.58 * s}" rx="${r}" fill="${color}"/>
        <circle cx="${cx}" cy="${cy + 0.34 * s}" r="${0.11 * s}" fill="${color}"/>
      `;
    }
    case 'quest':
      return `
        <g transform="translate(${cx}, ${cy}) scale(${s / 24})">
          <path d="M-5.2 -5.5 C-5.2 -10.5, 5.4 -10.8, 5.4 -4.8 C5.4 -1.2, 1.8 -0.2, 1.8 2.4 C1.8 3.4, 1.0 4.2, 0 4.2 C-1.0 4.2, -1.8 3.4, -1.8 2.4 C-1.8 -1.4, 1.8 -2.2, 1.8 -4.8 C1.8 -6.8, -1.6 -7.0, -1.8 -4.8 C-1.9 -3.8, -2.7 -3.1, -3.7 -3.2 C-4.6 -3.3, -5.2 -4.3, -5.2 -5.5 Z" fill="${color}"/>
          <circle cx="0" cy="8.4" r="2.2" fill="${color}"/>
        </g>
      `;
    case 'check':
      return `
        <g transform="translate(${cx}, ${cy}) scale(${s / 24})">
          <path d="M-8.2 0.8 L-2.4 6.6 L8.4 -5.4 C9.1 -6.2, 9.0 -7.4, 8.2 -8.1 C7.4 -8.8, 6.2 -8.7, 5.5 -7.9 L-2.5 1.1 L-5.5 -1.9 C-6.3 -2.7, -7.5 -2.7, -8.2 -1.9 C-9.0 -1.1, -9.0 0.1, -8.2 0.8 Z" fill="${color}"/>
        </g>
      `;
    case 'cross':
      return `
        <g transform="translate(${cx}, ${cy}) scale(${s / 24})">
          <rect x="-2.1" y="-9.5" width="4.2" height="19" rx="2.1" fill="${color}" transform="rotate(45)"/>
          <rect x="-2.1" y="-9.5" width="4.2" height="19" rx="2.1" fill="${color}" transform="rotate(-45)"/>
        </g>
      `;
    case 'forbid':
      return `
        <g transform="translate(${cx}, ${cy}) scale(${s / 24})">
          <path fill-rule="evenodd" d="M0 -9.5 A9.5 9.5 0 1 0 0 9.5 A9.5 9.5 0 1 0 0 -9.5 Z M0 -6.0 A6.0 6.0 0 1 1 0 6.0 A6.0 6.0 0 1 1 0 -6.0 Z" fill="${color}"/>
          <rect x="-1.8" y="-8.2" width="3.6" height="16.4" rx="1.8" fill="${color}" transform="rotate(45)"/>
        </g>
      `;
    case 'clock':
      return `
        <g transform="translate(${cx}, ${cy}) scale(${s / 24})">
          <path fill-rule="evenodd" d="M0 -9.5 A9.5 9.5 0 1 0 0 9.5 A9.5 9.5 0 1 0 0 -9.5 Z M0 -6.3 A6.3 6.3 0 1 1 0 6.3 A6.3 6.3 0 1 1 0 -6.3 Z" fill="${color}"/>
          <rect x="-1.5" y="-5.2" width="3" height="6.4" rx="1.5" fill="${color}"/>
          <rect x="-1.2" y="-1.4" width="6.2" height="2.8" rx="1.4" fill="${color}" transform="rotate(32)"/>
        </g>
      `;
    case 'lock':
      return `
        <g transform="translate(${cx}, ${cy}) scale(${s / 24})">
          <path fill-rule="evenodd" d="M-5.2 -1.2 V-4.6 C-5.2 -7.6, -2.9 -9.6, 0 -9.6 C2.9 -9.6, 5.2 -7.6, 5.2 -4.6 V-1.2 H6.8 C7.8 -1.2, 8.6 -0.4, 8.6 0.6 V7.8 C8.6 8.8, 7.8 9.6, 6.8 9.6 H-6.8 C-7.8 9.6, -8.6 8.8, -8.6 7.8 V0.6 C-8.6 -0.4, -7.8 -1.2, -6.8 -1.2 H-5.2 Z M-2.4 -4.6 C-2.4 -6.0, -1.4 -6.8, 0 -6.8 C1.4 -6.8, 2.4 -6.0, 2.4 -4.6 V-1.2 H-2.4 V-4.6 Z" fill="${color}"/>
        </g>
      `;
    case 'arrowUp':
      return `
        <g transform="translate(${cx}, ${cy}) scale(${s / 24})">
          <path d="M0 -9.0 L7.6 -1.4 C8.3 -0.7, 8.3 0.5, 7.6 1.2 C6.9 1.9, 5.7 1.9, 5.0 1.2 L1.8 -2.0 V7.4 C1.8 8.4, 1.0 9.2, 0 9.2 C-1.0 9.2, -1.8 8.4, -1.8 7.4 V-2.0 L-5.0 1.2 C-5.7 1.9, -6.9 1.9, -7.6 1.2 C-8.3 0.5, -8.3 -0.7, -7.6 -1.4 Z" fill="${color}"/>
        </g>
      `;
    case 'arrowBack':
      return `
        <g transform="translate(${cx}, ${cy}) scale(${s / 24})">
          <path d="M-9.2 -2.6 L-3.6 -8.0 C-2.9 -8.7, -1.7 -8.6, -1.1 -7.9 C-0.4 -7.2, -0.5 -6.0, -1.2 -5.4 L-2.8 -3.8 H3.0 C6.8 -3.8, 9.6 -1.1, 9.6 2.5 C9.6 6.1, 6.8 8.6, 3.0 8.6 H-3.4 C-4.4 8.6, -5.2 7.8, -5.2 6.8 C-5.2 5.8, -4.4 5.0, -3.4 5.0 H3.0 C4.8 5.0, 6.0 3.9, 6.0 2.5 C6.0 1.0, 4.8 -0.2, 3.0 -0.2 H-2.8 L-1.2 1.3 C-0.5 2.0, -0.4 3.1, -1.1 3.8 C-1.7 4.5, -2.9 4.6, -3.6 3.9 L-9.2 -1.4 C-9.6 -1.8, -9.6 -2.2, -9.2 -2.6 Z" fill="${color}"/>
        </g>
      `;
    case 'arrowExit':
      return `
        <g transform="translate(${cx}, ${cy}) scale(${s / 24})">
          <path d="M-7.2 -8.4 H0.6 C1.6 -8.4, 2.4 -7.6, 2.4 -6.6 C2.4 -5.6, 1.6 -4.8, 0.6 -4.8 H-4.8 V4.8 H0.6 C1.6 4.8, 2.4 5.6, 2.4 6.6 C2.4 7.6, 1.6 8.4, 0.6 8.4 H-7.2 C-8.2 8.4, -9.0 7.6, -9.0 6.6 V-6.6 C-9.0 -7.6, -8.2 -8.4, -7.2 -8.4 Z" fill="${color}"/>
          <path d="M9.2 0 L4.2 -5.0 C3.5 -5.7, 2.3 -5.7, 1.6 -5.0 C0.9 -4.3, 0.9 -3.1, 1.6 -2.4 L2.4 -1.6 H-1.6 C-2.5 -1.6, -3.2 -0.9, -3.2 0 C-3.2 0.9, -2.5 1.6, -1.6 1.6 H2.4 L1.6 2.4 C0.9 3.1, 0.9 4.3, 1.6 5.0 C2.3 5.7, 3.5 5.7, 4.2 5.0 Z" fill="${color}"/>
        </g>
      `;
    default:
      return '';
  }
}

export function flatBadge(cx, cy, r, iconType, p, { filled = true } = {}) {
  const bg = filled ? p.accent : p.uiCardInner;
  const fg = filled ? p.badgeFg : p.accent;
  return `
    <g>
      <circle cx="${cx + 3.5}" cy="${cy + 3.5}" r="${r}" fill="${p.accentSoft}"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${bg}"/>
      ${filledGlyph(iconType, cx, cy, r * 1.15, fg)}
    </g>
  `;
}

export function flatGear(cx, cy, r, p) {
  let teeth = '';
  for (let i = 0; i < 8; i++) {
    const a = i * 45;
    teeth += `<path d="M${cx - 3.6} ${cy - r + 1} L${cx - 2.6} ${cy - r - 4.4} H${cx + 2.6} L${cx + 3.6} ${cy - r + 1} Z" fill="${p.uiFrame}" transform="rotate(${a} ${cx} ${cy})"/>`;
  }
  let holes = '';
  for (let i = 0; i < 4; i++) {
    const a = i * 90 + 45;
    holes += `<circle cx="${cx}" cy="${cy - r * 0.56}" r="${Math.max(2, r * 0.14)}" fill="${p.uiCardInner}" transform="rotate(${a} ${cx} ${cy})"/>`;
  }
  return `
    <g>
      ${teeth}
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${p.uiFrame}"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.74}" fill="${p.uiCard}"/>
      ${holes}
      <circle cx="${cx}" cy="${cy}" r="${r * 0.36}" fill="${p.uiFrame}"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.2}" fill="${p.accent}"/>
    </g>
  `;
}

export function flatCloud(x, y, s, p) {
  return `
    <g transform="translate(${x}, ${y}) scale(${s})">
      <path d="M21 49 H75 C86 49, 93 41, 93 32 C93 23, 86 16, 77 16 C74 6, 64 -1, 52 -1 C40 -1, 30 7, 28 17 C17 18, 9 25, 9 35 C9 43, 14 49, 21 49 Z" fill="${p.accentSoft}"/>
      <path d="M16 44 H70 C81 44, 88 36, 88 27 C88 18, 81 11, 72 11 C69 1, 59 -6, 47 -6 C35 -6, 25 2, 23 12 C12 13, 4 20, 4 30 C4 38, 9 44, 16 44 Z" fill="${p.uiCard}"/>
      <!-- Subtle upper puff highlight -->
      <path d="M28 12 C31 3, 39 -2, 48 -2 C57 -2, 65 3, 68 11 C62 7, 55 5, 47 5 C39 5, 33 8, 28 12 Z" fill="${p.uiCardInner}" opacity="0.65"/>
      <!-- Bottom cloud contour shadow -->
      <rect x="14" y="38.5" width="60" height="3.2" rx="1.6" fill="${p.uiShadow}" opacity="0.7"/>
    </g>
  `;
}

export function flatWifiSlash(cx, cy, r, p) {
  const s = r / 20;
  return `
    <g transform="translate(${cx}, ${cy}) scale(${s})">
      <path d="M-19 -4 C-8.5 -15, 8.5 -15, 19 -4 C19.8 -3.1, 19.8 -1.7, 18.9 -0.9 C18.0 -0.1, 16.6 -0.2, 15.8 -1.1 C7.1 -10.1, -7.1 -10.1, -15.8 -1.1 C-16.6 -0.2, -18.0 -0.1, -18.9 -0.9 C-19.8 -1.7, -19.8 -3.1, -19 -4 Z" fill="${p.uiFrame}"/>
      <path d="M-12.5 3.2 C-5.5 -4.0, 5.5 -4.0, 12.5 3.2 C13.3 4.0, 13.3 5.4, 12.4 6.2 C11.5 7.0, 10.2 6.9, 9.4 6.0 C4.1 0.6, -4.1 0.6, -9.4 6.0 C-10.2 6.9, -11.5 7.0, -12.4 6.2 C-13.3 5.4, -13.3 4.0, -12.5 3.2 Z" fill="${p.uiFrame}"/>
      <circle cx="0" cy="11.2" r="3.4" fill="${p.accent}"/>
      <rect x="-2.1" y="-17.5" width="4.2" height="35" rx="2.1" fill="${p.accent}" transform="rotate(46)"/>
    </g>
  `;
}

export function flatPadlock(cx, cy, s, p) {
  return `
    <g transform="translate(${cx}, ${cy}) scale(${s})">
      <!-- Metallic shackle -->
      <path fill-rule="evenodd" d="M-12.5 -3 V-14.5 C-12.5 -22.5, -6.8 -28, 0 -28 C6.8 -28, 12.5 -22.5, 12.5 -14.5 V-3 H7.4 V-14.5 C7.4 -19.2, 4.3 -22.8, 0 -22.8 C-4.3 -22.8, -7.4 -19.2, -7.4 -14.5 V-3 Z" fill="${p.uiFrame}"/>
      <!-- Shackle highlight -->
      <path d="M-10.2 -14 C-10.2 -20.2, -5.8 -25, 0 -25 C-3.2 -24.5, -8.2 -20, -8.2 -14 V-5 H-10.2 Z" fill="${p.uiMuted}" opacity="0.5"/>
      <!-- Body depth -->
      <rect x="-15" y="-1" width="35" height="27" rx="7.5" fill="${p.accentSoft}"/>
      <!-- Main body -->
      <rect x="-17.5" y="-4" width="35" height="27" rx="7.5" fill="${p.accent}"/>
      <!-- Right-side bevel shade -->
      <path d="M10 -4 H10 C14.1 -4, 17.5 -0.6, 17.5 3.5 V15.5 C17.5 19.6, 14.1 23, 10 23 H8.5 V-4 Z" fill="${p.accentDeep}" opacity="0.35"/>
      <!-- Keyhole plate -->
      <circle cx="0" cy="6.8" r="3.6" fill="${p.badgeFg}"/>
      <path d="M-1.7 8.8 L-2.4 15.2 C-2.5 16.0, -1.8 16.6, -1.0 16.6 H1.0 C1.8 16.6, 2.5 16.0, 2.4 15.2 L1.7 8.8 Z" fill="${p.badgeFg}"/>
    </g>
  `;
}

export function flatKey(cx, cy, s, p, tilt = -28) {
  return `
    <g transform="translate(${cx}, ${cy}) rotate(${tilt}) scale(${s})">
      <!-- Shadow -->
      <g transform="translate(2, 2.5)" opacity="0.45">
        <circle cx="-2" cy="0" r="10.5" fill="${p.accentSoft}"/>
        <rect x="6" y="-2.5" width="24" height="5" rx="2.5" fill="${p.accentSoft}"/>
      </g>
      <!-- Key bow with ergonomic hole -->
      <path fill-rule="evenodd" d="M-12.5 0 A10.5 10.5 0 1 0 8.5 0 A10.5 10.5 0 1 0 -12.5 0 Z M-6.2 0 A3.6 3.6 0 1 1 1.0 0 A3.6 3.6 0 1 1 -6.2 0 Z" fill="${p.accent}"/>
      <!-- Collar ring -->
      <rect x="6.5" y="-4" width="3.5" height="8" rx="1.6" fill="${p.accentDeep}"/>
      <!-- Blade & stepped bitting teeth -->
      <rect x="9" y="-2.4" width="21" height="4.8" rx="2.2" fill="${p.accent}"/>
      <rect x="11" y="-0.6" width="16" height="1.2" rx="0.6" fill="${p.accentDeep}" opacity="0.5"/>
      <rect x="17" y="1.8" width="3.8" height="6.2" rx="1.4" fill="${p.accent}"/>
      <rect x="23.8" y="1.8" width="4.2" height="8.2" rx="1.4" fill="${p.accent}"/>
    </g>
  `;
}

export function flatMagnifier(cx, cy, r, p) {
  const angle = 45;
  return `
    <g>
      <g transform="translate(${cx}, ${cy}) rotate(${angle})">
        <!-- Metal collar ferrule -->
        <rect x="${r * 0.74}" y="-4" width="${r * 0.34}" height="8" rx="2" fill="${p.uiFrame}"/>
        <!-- Ergonomic handle -->
        <rect x="${r * 1.0}" y="-4.4" width="${r * 1.05}" height="8.8" rx="4.4" fill="${p.accent}"/>
        <rect x="${r * 1.1}" y="-2.2" width="${r * 0.75}" height="2" rx="1" fill="${p.accentSoft}" opacity="0.55"/>
      </g>
      <!-- Outer rim -->
      <circle cx="${cx + 2}" cy="${cy + 2.5}" r="${r}" fill="${p.accentSoft}" opacity="0.6"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${p.uiFrame}"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.84}" fill="${p.uiMuted}" opacity="0.35"/>
      <!-- Glass lens -->
      <circle cx="${cx}" cy="${cy}" r="${r * 0.76}" fill="${p.accentSoft}"/>
      <!-- Primary & secondary lens specular reflections -->
      <path d="M${cx - r * 0.48} ${cy - r * 0.32} C${cx - r * 0.25} ${cy - r * 0.62}, ${cx + r * 0.18} ${cy - r * 0.64}, ${cx + r * 0.4} ${cy - r * 0.38} C${cx + r * 0.14} ${cy - r * 0.48}, ${cx - r * 0.18} ${cy - r * 0.46}, ${cx - r * 0.48} ${cy - r * 0.32} Z" fill="${p.uiCardInner}" opacity="0.9"/>
      <circle cx="${cx - r * 0.38}" cy="${cy + r * 0.28}" r="${r * 0.1}" fill="${p.uiCardInner}" opacity="0.7"/>
    </g>
  `;
}

export function flatDoorway(x, y, w, h, p, { swingOut = false } = {}) {
  const frameT = 7.5;
  const innerX = x + frameT;
  const innerY = y + frameT;
  const innerW = w - frameT * 2;
  const innerH = h - frameT;
  const hingeX = x + w - frameT;

  if (swingOut) {
    // Wide-open architectural doorway with door leaf swung outward-right in 2.5D perspective
    const leafW = 36;
    const edgeX = hingeX + leafW;
    const topFlare = 8;
    const botFlare = 8;
    const midY = innerY + innerH * 0.5;
    return `
      <g>
        <!-- Soft portal depth halo behind frame -->
        <rect x="${x + 5}" y="${y + 6}" width="${w}" height="${h}" rx="7" fill="${p.accentSoft}" opacity="0.65"/>
        <!-- Outer architectural door frame (jambs + lintel) -->
        <path d="M${x} ${y + h} V${y + 6} C${x} ${y + 2.5}, ${x + 2.5} ${y}, ${x + 6} ${y} H${x + w - 6} C${x + w - 2.5} ${y}, ${x + w} ${y + 2.5}, ${x + w} ${y + 6} V${y + h} Z" fill="${p.uiFrame}"/>
        <!-- Subtle top lintel trim -->
        <rect x="${x + 6}" y="${y + 2.4}" width="${w - 12}" height="2.2" rx="1.1" fill="${p.uiMuted}" opacity="0.38"/>
        <!-- Luminous wide-open doorway passage -->
        <rect x="${innerX}" y="${innerY}" width="${innerW}" height="${innerH}" rx="2" fill="${p.accentSoft}"/>
        <!-- Soft diagonal daylight shafts inside doorway -->
        <path d="M${innerX} ${innerY} H${innerX + innerW * 0.62} L${innerX + innerW * 0.34} ${y + h} H${innerX} Z" fill="${p.themeKey === 'forDarkTheme' ? p.accent : p.uiCardInner}" opacity="${p.themeKey === 'forDarkTheme' ? '0.16' : '0.58'}"/>
        <path d="M${innerX + innerW * 0.72} ${innerY} H${innerX + innerW * 0.88} L${innerX + innerW * 0.60} ${y + h} H${innerX + innerW * 0.44} Z" fill="${p.themeKey === 'forDarkTheme' ? p.accent : p.uiCardInner}" opacity="${p.themeKey === 'forDarkTheme' ? '0.10' : '0.34'}"/>
        <!-- Threshold sill plate -->
        <rect x="${x - 5}" y="${y + h - 3.5}" width="${w + 10}" height="5" rx="2.5" fill="${p.uiFrame}"/>
        <!-- Door hinges on right jamb -->
        <rect x="${hingeX - 1.5}" y="${innerY + 22}" width="3.5" height="9" rx="1.6" fill="${p.uiMuted}"/>
        <rect x="${hingeX - 1.5}" y="${y + h - 34}" width="3.5" height="9" rx="1.6" fill="${p.uiMuted}"/>
        <!-- Open door leaf swung outward-right toward viewer -->
        <path d="M${hingeX} ${innerY} L${edgeX} ${innerY - topFlare} V${y + h + botFlare} L${hingeX} ${y + h} Z" fill="${p.uiCard}"/>
        <!-- 3D thickness on outer vertical edge of open door -->
        <path d="M${edgeX} ${innerY - topFlare} L${edgeX + 4} ${innerY - topFlare + 1} V${y + h + botFlare - 1} L${edgeX} ${y + h + botFlare} Z" fill="${p.uiMuted}"/>
        <!-- Upper recessed architectural molding panel -->
        <path d="M${hingeX + 6} ${innerY + 12} L${edgeX - 6} ${innerY - topFlare + 14} V${midY - 6} L${hingeX + 6} ${midY - 4} Z" fill="${p.uiShadow}"/>
        <!-- Lower recessed architectural molding panel -->
        <path d="M${hingeX + 6} ${midY + 8} L${edgeX - 6} ${midY + 8} V${y + h + botFlare - 14} L${hingeX + 6} ${y + h - 12} Z" fill="${p.uiShadow}"/>
        <!-- Metallic lever handle + escutcheon plate on inner door face -->
        <rect x="${edgeX - 10}" y="${midY - 2}" width="3.8" height="12" rx="1.9" fill="${p.uiFrame}"/>
        <rect x="${edgeX - 16}" y="${midY + 2}" width="9" height="3.4" rx="1.7" fill="${p.accent}"/>
      </g>
    `;
  }

  // Open door leaf hinged on right inner jamb, swinging inward/left with realistic perspective
  const leafW = Math.round(innerW * 0.56);
  const leafEdgeX = hingeX - leafW;
  const topSlope = 8;
  const botSlope = 6;
  return `
    <g>
      <!-- Offset depth card -->
      <rect x="${x + 6}" y="${y + 7}" width="${w}" height="${h}" rx="7" fill="${p.accentSoft}"/>
      <!-- Outer architectural jamb frame -->
      <path d="M${x} ${y + h} V${y + 6} C${x} ${y + 2.5}, ${x + 2.5} ${y}, ${x + 6} ${y} H${x + w - 6} C${x + w - 2.5} ${y}, ${x + w} ${y + 2.5}, ${x + w} ${y + 6} V${y + h} Z" fill="${p.uiFrame}"/>
      <!-- Subtle top lintel highlight -->
      <rect x="${x + 6}" y="${y + 2.4}" width="${w - 12}" height="2.2" rx="1.1" fill="${p.uiMuted}" opacity="0.35"/>
      <!-- Luminous open portal interior (clear exit space) -->
      <rect x="${innerX}" y="${innerY}" width="${innerW}" height="${innerH}" rx="2" fill="${p.accentSoft}"/>
      <!-- Light ray cast across threshold -->
      <path d="M${innerX} ${innerY} H${leafEdgeX + 2} V${y + h} H${innerX} Z" fill="${p.uiCardInner}" opacity="0.55"/>
      <!-- Door leaf 3D thickness edge -->
      <path d="M${leafEdgeX - 3.5} ${innerY + topSlope} L${leafEdgeX} ${innerY + topSlope} V${y + h - botSlope} L${leafEdgeX - 3.5} ${y + h - botSlope} Z" fill="${p.uiMuted}"/>
      <!-- Angled open door panel -->
      <path d="M${hingeX} ${innerY} L${leafEdgeX} ${innerY + topSlope} V${y + h - botSlope} L${hingeX} ${y + h} Z" fill="${p.uiCard}"/>
      <!-- Upper recessed door molding panel -->
      <path d="M${hingeX - 6} ${innerY + 13} L${leafEdgeX + 6} ${innerY + topSlope + 12} V${innerY + innerH * 0.44} L${hingeX - 6} ${innerY + innerH * 0.46} Z" fill="${p.uiShadow}"/>
      <!-- Lower recessed door molding panel -->
      <path d="M${hingeX - 6} ${innerY + innerH * 0.54} L${leafEdgeX + 6} ${innerY + innerH * 0.52} V${y + h - botSlope - 12} L${hingeX - 6} ${y + h - 12} Z" fill="${p.uiShadow}"/>
      <!-- Door hinge pins on right jamb -->
      <rect x="${hingeX - 1.5}" y="${innerY + 20}" width="3" height="8" rx="1.5" fill="${p.uiMuted}"/>
      <rect x="${hingeX - 1.5}" y="${y + h - 32}" width="3" height="8" rx="1.5" fill="${p.uiMuted}"/>
      <!-- Lever handle + escutcheon plate -->
      <rect x="${leafEdgeX + 4.5}" y="${y + h * 0.50}" width="3.6" height="11" rx="1.8" fill="${p.uiFrame}"/>
      <rect x="${leafEdgeX + 5.5}" y="${y + h * 0.535}" width="8.5" height="3.2" rx="1.6" fill="${p.accent}"/>
      <!-- Threshold sill plate -->
      <rect x="${x - 4}" y="${y + h - 3.5}" width="${w + 8}" height="5" rx="2.5" fill="${p.uiFrame}"/>
    </g>
  `;
}

export function flatTrashBin(x, y, p) {
  return `
    <g>
      <!-- Depth shadow -->
      <path d="M${x + 9} ${y + 18} L${x + 14} ${y + 60} C${x + 14.5} ${y + 63}, ${x + 17} ${y + 65}, ${x + 20} ${y + 65} H${x + 46} C${x + 49} ${y + 65}, ${x + 51.5} ${y + 63}, ${x + 52} ${y + 60} L${x + 57} ${y + 18} Z" fill="${p.accentSoft}"/>
      <!-- Inner dark mouth cavity -->
      <ellipse cx="${x + 28}" cy="${y + 15}" rx="23" ry="4.5" fill="${p.uiCardInner}"/>
      <!-- Main tapered bin body -->
      <path d="M${x + 4} ${y + 15} L${x + 9.5} ${y + 56.5} C${x + 10} ${y + 59.5}, ${x + 12.5} ${y + 61.5}, ${x + 15.5} ${y + 61.5} H${x + 40.5} C${x + 43.5} ${y + 61.5}, ${x + 46} ${y + 59.5}, ${x + 46.5} ${y + 56.5} L${x + 52} ${y + 15} Z" fill="${p.uiFrame}"/>
      <!-- Top rolled rim collar -->
      <rect x="${x + 2}" y="${y + 13}" width="52" height="5.5" rx="2.75" fill="${p.uiCard}"/>
      <!-- Subtle vertical flute ribs -->
      <rect x="${x + 15.5}" y="${y + 23.5}" width="3.8" height="29.5" rx="1.9" fill="${p.uiMuted}" opacity="0.85"/>
      <rect x="${x + 26.1}" y="${y + 23.5}" width="3.8" height="29.5" rx="1.9" fill="${p.uiMuted}" opacity="0.85"/>
      <rect x="${x + 36.7}" y="${y + 23.5}" width="3.8" height="29.5" rx="1.9" fill="${p.uiMuted}" opacity="0.85"/>
      <!-- Bottom foot rim -->
      <rect x="${x + 12}" y="${y + 58}" width="32" height="3.5" rx="1.75" fill="${p.uiMuted}" opacity="0.4"/>
      <!-- Open tilted lid with ergonomic handle -->
      <g transform="rotate(-18 ${x + 8} ${y + 11})">
        <rect x="${x - 1}" y="${y + 2.5}" width="56" height="8" rx="4" fill="${p.uiCard}"/>
        <rect x="${x + 2}" y="${y + 7.5}" width="50" height="3" rx="1.5" fill="${p.uiShadow}"/>
        <path d="M${x + 18} ${y + 2.5} V${y - 1.5} C${x + 18} ${y - 4}, ${x + 36} ${y - 4}, ${x + 36} ${y - 1.5} V${y + 2.5} H${x + 31.5} V${y - 0.5} H${x + 22.5} V${y + 2.5} Z" fill="${p.uiFrame}"/>
      </g>
    </g>
  `;
}

export function flatOpenBox(x, y, p) {
  return `
    <g>
      <!-- Offset depth shadow -->
      <path d="M${x + 15} ${y + 28} L${x + 47} ${y + 16} L${x + 79} ${y + 28} V${y + 62} L${x + 47} ${y + 74} L${x + 15} ${y + 62} Z" fill="${p.accentSoft}"/>
      <!-- Inner box cavity (dark back walls) -->
      <path d="M${x + 10} ${y + 22} L${x + 42} ${y + 10} L${x + 74} ${y + 22} L${x + 42} ${y + 34} Z" fill="${p.uiFrame}"/>
      <path d="M${x + 42} ${y + 10} L${x + 74} ${y + 22} L${x + 42} ${y + 34} Z" fill="${p.uiCardInner}" opacity="0.45"/>
      <!-- Back open flaps -->
      <path d="M${x + 10} ${y + 22} L${x + 1} ${y + 11} L${x + 32} ${y + 1} L${x + 42} ${y + 10} Z" fill="${p.uiShadow}"/>
      <path d="M${x + 74} ${y + 22} L${x + 83} ${y + 11} L${x + 52} ${y + 1} L${x + 42} ${y + 10} Z" fill="${p.uiShadow}"/>
      <!-- Left front face -->
      <path d="M${x + 10} ${y + 22} V${y + 56} L${x + 42} ${y + 68} V${y + 34} Z" fill="${p.uiCard}"/>
      <!-- Right front face -->
      <path d="M${x + 74} ${y + 22} V${y + 56} L${x + 42} ${y + 68} V${y + 34} Z" fill="${p.uiShadow}"/>
      <!-- Shipping label sticker on left face -->
      <path d="M${x + 17} ${y + 42} L${x + 32} ${y + 47.5} V${y + 56} L${x + 17} ${y + 50.5} Z" fill="${p.uiCardInner}"/>
      <path d="M${x + 19.5} ${y + 45.2} L${x + 29} ${y + 48.8} V${y + 50.8} L${x + 19.5} ${y + 47.2} Z" fill="${p.accent}" opacity="0.75"/>
      <!-- Front open flaps folding outward -->
      <path d="M${x + 10} ${y + 22} L${x - 2} ${y + 30} L${x + 29} ${y + 42} L${x + 42} ${y + 34} Z" fill="${p.uiCardInner}" opacity="0.9"/>
      <path d="M${x + 74} ${y + 22} L${x + 86} ${y + 30} L${x + 55} ${y + 42} L${x + 42} ${y + 34} Z" fill="${p.uiCard}"/>
    </g>
  `;
}

export function flatTrafficCone(x, y, p) {
  return `
    <g>
      <!-- Two-tier weighted rubber base -->
      <rect x="${x - 18}" y="${y - 5}" width="36" height="5" rx="2.5" fill="${p.uiFrame}"/>
      <rect x="${x - 14}" y="${y - 8}" width="28" height="4" rx="2" fill="${p.uiFrame}"/>
      <!-- Tapered cone body -->
      <path d="M${x - 11.5} ${y - 7.5} L${x - 3.6} ${y - 40} C${x - 3.1} ${y - 42.5}, ${x + 3.1} ${y - 42.5}, ${x + 3.6} ${y - 40} L${x + 11.5} ${y - 7.5} Z" fill="${p.accent}"/>
      <!-- Right-side cone shading -->
      <path d="M${x + 1} ${y - 42} L${x + 3.6} ${y - 40} L${x + 11.5} ${y - 7.5} H${x + 3.5} Z" fill="${p.accentDeep}" opacity="0.35"/>
      <!-- Dual reflective collar bands -->
      <path d="M${x - 8.8} ${y - 16} H${x + 8.8} L${x + 7.5} ${y - 22} H${x - 7.5} Z" fill="${p.uiCardInner}"/>
      <path d="M${x - 6.2} ${y - 27.5} H${x + 6.2} L${x + 5.1} ${y - 32.5} H${x - 5.1} Z" fill="${p.uiCardInner}"/>
    </g>
  `;
}

export function flatWarningTriangle(cx, cy, r, p) {
  const h = r * 1.56;
  const topY = cy - h * 0.54;
  const botY = cy + h * 0.46;
  return `
    <g>
      <!-- Soft offset depth -->
      <path d="M${cx + 4} ${topY + 4} L${cx + r + 4} ${botY + 4} C${cx + r + 7} ${botY + 9}, ${cx + r + 2} ${botY + 13}, ${cx + r - 3} ${botY + 13} H${cx - r + 11} C${cx - r + 6} ${botY + 13}, ${cx - r + 1} ${botY + 9}, ${cx - r + 4} ${botY + 4} Z" fill="${p.accentSoft}"/>
      <!-- Bold outer accent triangle -->
      <path d="M${cx - 4.2} ${topY + 2} C${cx - 1.6} ${topY - 3}, ${cx + 1.6} ${topY - 3}, ${cx + 4.2} ${topY + 2} L${cx + r} ${botY} C${cx + r + 3} ${botY + 5}, ${cx + r - 1} ${botY + 9}, ${cx + r - 6} ${botY + 9} H${cx - r + 6} C${cx - r + 1} ${botY + 9}, ${cx - r - 3} ${botY + 5}, ${cx - r} ${botY} Z" fill="${p.accent}"/>
      <!-- Crisp inner triangle recess -->
      <path d="M${cx - 2.4} ${topY + 11} C${cx - 0.8} ${topY + 8}, ${cx + 0.8} ${topY + 8}, ${cx + 2.4} ${topY + 11} L${cx + r - 9} ${botY - 2} C${cx + r - 7} ${botY + 1}, ${cx + r - 9} ${botY + 3}, ${cx + r - 12} ${botY + 3} H${cx - r + 12} C${cx - r + 9} ${botY + 3}, ${cx - r + 7} ${botY + 1}, ${cx - r + 9} ${botY - 2} Z" fill="${p.uiCardInner}"/>
      <!-- Bold exclamation mark -->
      ${filledGlyph('excl', cx, cy + 5.5, r * 0.62, p.accent)}
    </g>
  `;
}

export function flatShield(cx, topY, w, h, p) {
  const hw = w / 2;
  const midY = topY + h * 0.56;
  const botY = topY + h;
  return `
    <g>
      <!-- Offset depth -->
      <path d="M${cx + 6} ${topY + 6} L${cx + hw + 6} ${topY + 19} V${midY} C${cx + hw + 6} ${botY - 14}, ${cx + 6} ${botY + 5}, ${cx + 6} ${botY + 5} C${cx + 6} ${botY + 5}, ${cx - hw + 6} ${botY - 14}, ${cx - hw + 6} ${midY} V${topY + 19} Z" fill="${p.accentSoft}"/>
      <!-- Outer beveled metallic frame -->
      <path d="M${cx} ${topY} L${cx + hw} ${topY + 13} V${midY - 5} C${cx + hw} ${botY - 19}, ${cx} ${botY}, ${cx} ${botY} C${cx} ${botY}, ${cx - hw} ${botY - 19}, ${cx - hw} ${midY - 5} V${topY + 13} Z" fill="${p.uiFrame}"/>
      <!-- Inner security plate -->
      <path d="M${cx} ${topY + 9.5} L${cx + hw - 9.5} ${topY + 20} V${midY - 7} C${cx + hw - 9.5} ${botY - 24}, ${cx} ${botY - 10}, ${cx} ${botY - 10} C${cx} ${botY - 10}, ${cx - hw + 9.5} ${botY - 24}, ${cx - hw + 9.5} ${midY - 7} V${topY + 20} Z" fill="${p.uiCard}"/>
      <!-- Classic two-tone right-half editorial facet -->
      <path d="M${cx} ${topY + 9.5} L${cx + hw - 9.5} ${topY + 20} V${midY - 7} C${cx + hw - 9.5} ${botY - 24}, ${cx} ${botY - 10}, ${cx} ${botY - 10} Z" fill="${p.uiShadow}" opacity="0.65"/>
      <!-- Top crest highlight bar -->
      <path d="M${cx} ${topY + 16} L${cx - hw + 17} ${topY + 24.5} V${topY + 29} L${cx} ${topY + 20.5} L${cx + hw - 17} ${topY + 29} V${topY + 24.5} Z" fill="${p.uiCardInner}" opacity="0.5"/>
    </g>
  `;
}

export function flatStopwatch(cx, cy, r, p) {
  const ir = r * 0.68;
  return `
    <g>
      <!-- Top crown & stem -->
      <rect x="${cx - 10}" y="${cy - r - 13}" width="20" height="6.5" rx="3.2" fill="${p.uiFrame}"/>
      <rect x="${cx - 4}" y="${cy - r - 7.5}" width="8" height="8.5" fill="${p.uiFrame}"/>
      <!-- Angled start/stop pusher -->
      <rect x="${cx + r * 0.63}" y="${cy - r * 0.9}" width="10" height="5.5" rx="2.5" fill="${p.accent}" transform="rotate(42 ${cx + r * 0.63} ${cy - r * 0.9})"/>
      <!-- Offset depth -->
      <circle cx="${cx + 5.5}" cy="${cy + 6}" r="${r}" fill="${p.accentSoft}"/>
      <!-- Outer bezel & inner chapter ring -->
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${p.uiFrame}"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.84}" fill="${p.uiCard}"/>
      <circle cx="${cx}" cy="${cy}" r="${ir}" fill="${p.uiCardInner}"/>
      <!-- Active elapsed time sector (12 to 3:30) -->
      <path d="M${cx} ${cy} V${cy - ir + 2} A${ir - 2} ${ir - 2} 0 0 1 ${cx + (ir - 2) * 0.86} ${cy + (ir - 2) * 0.48} Z" fill="${p.accentSoft}"/>
      <!-- Dial tick marks (12, 3, 6, 9) -->
      <rect x="${cx - 1.3}" y="${cy - ir + 2}" width="2.6" height="5.2" rx="1.3" fill="${p.uiMuted}"/>
      <rect x="${cx - 1.3}" y="${cy + ir - 7.2}" width="2.6" height="5.2" rx="1.3" fill="${p.uiMuted}"/>
      <rect x="${cx - ir + 2}" y="${cy - 1.3}" width="5.2" height="2.6" rx="1.3" fill="${p.uiMuted}"/>
      <rect x="${cx + ir - 7.2}" y="${cy - 1.3}" width="5.2" height="2.6" rx="1.3" fill="${p.uiMuted}"/>
      <!-- Hands -->
      <rect x="${cx - 2}" y="${cy - r * 0.46}" width="4" height="${r * 0.5}" rx="2" fill="${p.accent}"/>
      <rect x="${cx - 1.5}" y="${cy - 2}" width="${r * 0.48}" height="3.8" rx="1.9" fill="${p.uiFrame}" transform="rotate(28 ${cx} ${cy})"/>
      <!-- Center cap -->
      <circle cx="${cx}" cy="${cy}" r="4.5" fill="${p.uiFrame}"/>
      <circle cx="${cx}" cy="${cy}" r="1.8" fill="${p.accent}"/>
    </g>
  `;
}

export function flatLeaf(x, y, s, p, tilt = -18) {
  return `
    <g transform="translate(${x}, ${y}) rotate(${tilt}) scale(${s})">
      <path d="M0 14 C-10 4, -8 -10, 0 -16 C8 -10, 10 4, 0 14 Z" fill="${p.accentSoft}"/>
      <path d="M0 14 C-4 5, -3 -5, 0 -12 C1 -5, 1 5, 0 14 Z" fill="${p.accent}"/>
    </g>
  `;
}

export function flatWrench(cx, cy, s, p, tilt = -32) {
  return `
    <g transform="translate(${cx}, ${cy}) rotate(${tilt}) scale(${s})">
      <!-- Handle shaft -->
      <path d="M-3.4 -9 V12 C-3.4 15.5, 3.4 15.5, 3.4 12 V-9 Z" fill="${p.uiFrame}"/>
      <!-- Recessed shaft groove -->
      <rect x="-1.1" y="-6" width="2.2" height="14" rx="1.1" fill="${p.uiMuted}" opacity="0.65"/>
      <!-- Open-end jaw head -->
      <path d="M-8 -18.5 C-8 -11.5, -3.5 -7.5, 0 -7.5 C3.5 -7.5, 8 -11.5, 8 -18.5 C8 -21.8, 5.5 -24, 3.6 -24 V-15.2 H-3.6 V-24 C-5.5 -24, -8 -21.8, -8 -18.5 Z" fill="${p.uiFrame}"/>
      <!-- Ring-end eye -->
      <circle cx="0" cy="14" r="5" fill="${p.uiFrame}"/>
      <circle cx="0" cy="14" r="2.1" fill="${p.accent}"/>
    </g>
  `;
}

export function flatPuzzleNotch(x, y, size, color, tilt = 16) {
  return `
    <g transform="translate(${x}, ${y}) rotate(${tilt})">
      <path d="M0 0 H${size * 0.36} C${size * 0.36} ${-size * 0.16}, ${size * 0.64} ${-size * 0.16}, ${size * 0.64} 0 H${size} V${size} H0 V${size * 0.64} C${size * 0.16} ${size * 0.64}, ${size * 0.16} ${size * 0.36}, 0 ${size * 0.36} Z" fill="${color}" rx="3"/>
    </g>
  `;
}

/**
 * unDraw-grade Anatomical Faceless Character (~7 Heads Tall, Total Height ~136 units)
 * 100% unstroked pure flat vector with tapered Bézier limbs, neck shadow,
 * layered top/inner shirt, contrapposto/stride legs, and 4 organic hair styles.
 *
 * Poses:
 *  - standingInspect
 *  - leaningConfused
 *  - steppingBack
 *  - holdingPhone
 *  - reachingFix
 *  - celebrating
 *  - walkingAway
 *  - closeupHandPhone
 */
export function character(
  pose,
  {
    x,
    y = 214,
    scale = 1,
    flip = false,
    skinIndex = 0,
    hairIndex = 0,
    hairStyle = 'swept',
    outfitStyle = 'jacket',
    pantsAlt = false,
    p,
  }
) {
  const skin = p.skins[skinIndex % p.skins.length];
  const hair = p.hairs[hairIndex % p.hairs.length];
  const pantsF = pantsAlt ? p.pantsAltFront : p.pantsFront;
  const pantsB = pantsAlt ? p.pantsAltBack : p.pantsBack;
  const sx = flip ? -scale : scale;

  if (pose === 'closeupHandPhone') {
    // Inspired by unDraw "Connection Failed": natural left hand gripping smartphone (pure flat, zero outlines)
    return `
      <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})">
        <!-- Continuous forearm -> wrist -> back of palm behind phone -->
        <path d="M-34 8 L-18 -26 C-17 -34, -15 -68, -12 -82 H29 V-34 L3 -28 L-13 8 Z" fill="${skin.base}"/>
        <path d="M-22 8 L-5 -28 L3 -28 L-13 8 Z" fill="${skin.shadow}" opacity="0.55"/>

        <!-- Sleek smartphone body -->
        <rect x="-14" y="-110" width="44" height="78" rx="9" fill="${p.uiFrame}"/>
        <rect x="-10" y="-102" width="36" height="62" rx="5" fill="${p.accent}"/>
        <rect x="0" y="-106.5" width="16" height="2" rx="1" fill="${p.uiMuted}"/>

        <!-- Inner alert badge on phone screen -->
        <circle cx="8" cy="-71" r="10.5" fill="${p.uiCardInner}"/>
        ${filledGlyph('excl', 8, -71, 12.5, p.accent)}

        <!-- Continuous organic palm heel + slender proportional thumb gripping left bezel -->
        <path d="M-22.6 -16 C-19.5 -24, -18.5 -32, -18 -40 C-17.8 -48, -17 -54, -14.2 -61 C-11.8 -67.2, -9.2 -73.2, -6.4 -74.2 C-4.2 -75, -3.0 -72.6, -4.2 -70.2 C-6.2 -66.2, -8.4 -60.2, -10.2 -54.5 C-8.4 -45.5, -9.5 -36.8, -11.5 -30.5 C-13.2 -25, -15 -20, -16.5 -16 Z" fill="${skin.base}"/>
        <path d="M-17.8 -39 C-16.5 -33.5, -13.5 -30.5, -11.2 -31.8 C-12 -35.5, -15.2 -37.2, -17.8 -39 Z" fill="${skin.shadow}" opacity="0.45"/>

        <!-- Curled fingertips wrapping cleanly around right bezel -->
        <g transform="translate(29.5, -81.5) rotate(-10)">
          <rect x="-5.2" y="-3.5" width="10.5" height="7" rx="3.5" fill="${skin.shadow}"/>
          <rect x="-5.2" y="-3.5" width="10.5" height="5.4" rx="2.7" fill="${skin.base}"/>
        </g>
        <g transform="translate(30, -72) rotate(-10)">
          <rect x="-5.2" y="-3.5" width="10.5" height="7" rx="3.5" fill="${skin.shadow}"/>
          <rect x="-5.2" y="-3.5" width="10.5" height="5.4" rx="2.7" fill="${skin.base}"/>
        </g>
        <g transform="translate(29.2, -62.5) rotate(-10)">
          <rect x="-5" y="-3.4" width="10" height="6.8" rx="3.4" fill="${skin.shadow}"/>
          <rect x="-5" y="-3.4" width="10" height="5.2" rx="2.6" fill="${skin.base}"/>
        </g>
      </g>
    `;
  }

  // Sleeve/outer tone depends on outfitStyle
  const outerColor = outfitStyle === 'cardigan' ? p.topNeutral : p.topAccent;
  const outerDeep = outfitStyle === 'cardigan' ? p.topNeutralDeep : p.topAccentDeep;

  // Realistic sculpted hand with tapered wrist bridge, palm, thumb & curved fingers
  const hand = (hx, hy, rotDeg = 0, fill = skin.base, flipY = false) => {
    const sy = flipY ? -1 : 1;
    const shade = fill === skin.shadow ? skin.shadow : skin.shadow;
    return `
      <g transform="translate(${hx}, ${hy}) rotate(${rotDeg}) scale(1, ${sy})">
        <!-- Tapered wrist bridge -->
        <path d="M-4.6 -1.7 L-1.2 -2.1 L-1.2 2.1 L-4.6 1.7 Z" fill="${fill}"/>
        <!-- Palm + gracefully curved fingers -->
        <path d="M-1.8 -2.2 C0.8 -2.7, 4.6 -2.3, 6.8 -0.8 C7.6 -0.2, 7.2 1.6, 5.8 2.1 C4.0 2.7, 1.0 2.5, -1.6 2.1 C-2.4 1.9, -2.6 -1.9, -1.8 -2.2 Z" fill="${fill}"/>
        <!-- Sculpted thumb -->
        <path d="M-0.6 -1.8 C0.9 -3.6, 3.2 -3.7, 3.8 -2.4 C4.1 -1.5, 2.5 -0.8, 0.8 -0.8 Z" fill="${fill}"/>
        <!-- Subtle inner palm fold -->
        <path d="M0.4 0.8 C2.2 1.0, 4.0 0.7, 5.2 0.2 C4.2 1.3, 2.2 1.6, 0.4 1.3 Z" fill="${shade}" opacity="0.28"/>
      </g>
    `;
  };

  // Realistic sleeve cuff band placed smoothly at wrist end of sleeve
  const cuff = (cx, cy, rotDeg = 0, w = 5.4, fill = outerDeep) => `
    <g transform="translate(${cx}, ${cy}) rotate(${rotDeg})">
      <rect x="${-w / 2}" y="-1.3" width="${w}" height="2.6" rx="1.2" fill="${fill}" opacity="0.65"/>
    </g>
  `;

  // Realistic modern lifestyle sneaker with 3/4 foreshortening (natural angle) or walking profile
  const shoe = (cx, yBottom, back = false, tilt = 0, profile = false) => {
    const upper = back ? p.shoesBack : p.shoes;
    const ankleFill = back ? skin.shadow : skin.base;
    const panelFill = back ? p.uiFrame : p.shoesBack;
    // Slight horizontal foreshortening for 3/4 standing feet so feet match 3/4 body angle
    const toeX = profile ? 11.4 : 8.8;
    const soleEnd = profile ? 11.8 : 9.2;
    return `
      <g transform="translate(${cx}, ${yBottom}) rotate(${tilt})">
        <!-- Natural exposed ankle transitioning from trouser hem into shoe collar -->
        <path d="M-3.2 -9.4 H1.4 L1.7 -5.2 H-3.4 Z" fill="${ankleFill}"/>
        <path d="M-3.3 -6.6 H1.5 L1.7 -5.0 H-3.4 Z" fill="${skin.shadow}" opacity="0.48"/>
        <!-- Sneaker upper: heel tab, curved collar, tongue, sloping vamp & rounded 3/4 toe box -->
        <path d="M-5.2 -6.5 C-4.8 -7.4, -3.9 -7.6, -3.1 -6.6 C-2.1 -5.6, -0.5 -5.6, 0.8 -6.6 C1.5 -7.2, 2.4 -6.8, 3.1 -5.8 C4.5 -4.4, ${toeX - 3.6} -3.8, ${toeX - 1.2} -3.0 C${toeX} -2.6, ${toeX + 0.6} -1.8, ${toeX + 0.4} -0.8 L${toeX - 0.2} -0.2 H-4.8 C-5.8 -0.8, -5.8 -4.8, -5.2 -6.5 Z" fill="${upper}"/>
        <!-- Subtle heel counter overlay panel -->
        <path d="M-5.1 -5.8 C-4.0 -5.4, -2.5 -4.4, -2.2 -1.8 H-4.8 C-5.6 -2.4, -5.6 -4.6, -5.1 -5.8 Z" fill="${panelFill}" opacity="0.42"/>
        <!-- Minimalist flat lace bars on vamp -->
        <rect x="2.0" y="-5.5" width="2.1" height="0.95" rx="0.48" fill="${p.shoeSole}" transform="rotate(28 3.0 -5.0)"/>
        <rect x="3.5" y="-4.4" width="2.1" height="0.95" rx="0.48" fill="${p.shoeSole}" transform="rotate(24 4.5 -3.9)"/>
        <!-- Sculpted sneaker midsole -->
        <path d="M-5.2 -2.2 H${soleEnd - 1.4} C${soleEnd - 0.2} -2.2, ${soleEnd + 0.5} -1.7, ${soleEnd + 0.6} -0.9 C${soleEnd + 0.5} -0.2, ${soleEnd - 0.2} 0, ${soleEnd - 1.2} 0 H-4.6 C-5.5 0, -5.7 -1.2, -5.2 -2.2 Z" fill="${p.shoeSole}"/>
        <!-- Crisp thin outsole tread -->
        <path d="M-4.6 -0.5 H${soleEnd - 0.8} C${soleEnd - 0.2} -0.5, ${soleEnd + 0.3} -0.7, ${soleEnd + 0.5} -0.9 C${soleEnd + 0.4} -0.2, ${soleEnd - 0.3} 0.2, ${soleEnd - 1.2} 0.2 H-4.4 C-4.9 0.2, -5.0 -0.3, -4.6 -0.5 Z" fill="${p.uiFrame}" opacity="0.52"/>
      </g>
    `;
  };

  // Unified 3/4 Right-Facing Editorial Human (~7 heads tall, real arm length, consistent camera angle)
  const isFem = hairStyle !== 'swept';
  // True 3/4 foreshortened torso: broader near-left back/flank, narrower far-right chest
  const backShX = isFem ? -11.4 : -12.8;
  const frontShX = isFem ? 9.6 : 10.6;
  const backWaistX = isFem ? -8.6 : -10.2;
  const frontWaistX = isFem ? 8.2 : 9.4;
  const backHipX = isFem ? -11.2 : -11.0;
  const frontHipX = isFem ? 10.2 : 10.4;

  // Proportional 3/4 neck anchored cleanly under collar + sculpted 3/4 head & lush volumetric hair
  const headAndNeck = (neckX = -0.8, headTilt = 0) => {
    const headCx = neckX + 1.4;
    const headCy = -124.5;

    let hairBack = '';
    let hairFront = '';

    if (hairStyle === 'ponytail') {
      hairBack = `
        <path d="M${headCx - 7.5} ${headCy - 3} C${headCx - 15} ${headCy - 2}, ${headCx - 18.5} ${headCy + 8}, ${headCx - 14.5} ${headCy + 19.5} C${headCx - 12.2} ${headCy + 21.5}, ${headCx - 9} ${headCy + 18}, ${headCx - 9} ${headCy + 10.5} C${headCx - 9} ${headCy + 5}, ${headCx - 7} ${headCy + 2}, ${headCx - 5.5} ${headCy + 0.5} Z" fill="${hair.main}"/>
        <circle cx="${headCx - 8.8}" cy="${headCy - 1.5}" r="2.2" fill="${p.accent}"/>
      `;
      hairFront = `
        <path d="M${headCx - 6.8} ${headCy + 5.8} C${headCx - 11.2} ${headCy + 1.5}, ${headCx - 11.2} ${headCy - 11.5}, ${headCx + 0.4} ${headCy - 12.6} C${headCx + 7.2} ${headCy - 13.0}, ${headCx + 10.2} ${headCy - 7.2}, ${headCx + 8.8} ${headCy - 3.2} C${headCx + 4.8} ${headCy - 6.0}, ${headCx - 1.6} ${headCy - 6.0}, ${headCx - 4.8} ${headCy - 2.0} C${headCx - 6.2} ${headCy}, ${headCx - 5.4} ${headCy + 3.8}, ${headCx - 6.8} ${headCy + 5.8} Z" fill="${hair.main}"/>
        <path d="M${headCx - 4.8} ${headCy - 9.0} Q${headCx + 1.2} ${headCy - 11.2} ${headCx + 6.0} ${headCy - 8.2}" fill="${hair.highlight}" opacity="0.7"/>
      `;
    } else if (hairStyle === 'shoulder') {
      hairBack = `
        <path d="M${headCx - 9.5} ${headCy - 4.5} C${headCx - 13.2} ${headCy + 2.5}, ${headCx - 13.2} ${headCy + 13.5}, ${headCx - 8.6} ${headCy + 19.5} C${headCx - 5.8} ${headCy + 21.2}, ${headCx - 2.2} ${headCy + 19.0}, ${headCx - 1} ${headCy + 16.0} H${headCx + 4.4} C${headCx + 5.8} ${headCy + 18.5}, ${headCx + 8.2} ${headCy + 17.5}, ${headCx + 8.8} ${headCy + 12.0} C${headCx + 9.4} ${headCy + 5.0}, ${headCx + 9.2} ${headCy - 2.5}, ${headCx + 7.6} ${headCy - 6.8} Z" fill="${hair.main}"/>
      `;
      hairFront = `
        <path d="M${headCx - 8.8} ${headCy + 4.2} C${headCx - 11.5} ${headCy - 2.2}, ${headCx - 10.5} ${headCy - 12.5}, ${headCx + 0.6} ${headCy - 13.2} C${headCx + 7.4} ${headCy - 13.4}, ${headCx + 10.2} ${headCy - 7.0}, ${headCx + 8.8} ${headCy - 2.6} C${headCx + 4.6} ${headCy - 6.2}, ${headCx - 1.6} ${headCy - 6.2}, ${headCx - 4.8} ${headCy - 1.6} C${headCx - 6.2} ${headCy + 0.8}, ${headCx - 6.2} ${headCy + 3.2}, ${headCx - 8.8} ${headCy + 4.2} Z" fill="${hair.main}"/>
        <path d="M${headCx - 5.2} ${headCy - 9.4} Q${headCx + 1.2} ${headCy - 11.6} ${headCx + 6.4} ${headCy - 8.2}" fill="${hair.highlight}" opacity="0.7"/>
      `;
    } else if (hairStyle === 'bun') {
      hairBack = `
        <g transform="translate(${headCx - 9.4}, ${headCy - 6.0}) rotate(-22)">
          <ellipse cx="0" cy="0" rx="5.8" ry="4.8" fill="${hair.main}"/>
          <ellipse cx="-0.6" cy="-1.2" rx="3.0" ry="2.2" fill="${hair.highlight}" opacity="0.55"/>
        </g>
      `;
      hairFront = `
        <path d="M${headCx - 6.8} ${headCy + 5.6} C${headCx - 11.0} ${headCy + 1.2}, ${headCx - 10.8} ${headCy - 11.4}, ${headCx + 0.4} ${headCy - 12.5} C${headCx + 7.2} ${headCy - 12.8}, ${headCx + 9.8} ${headCy - 7.2}, ${headCx + 8.8} ${headCy - 3.0} C${headCx + 4.8} ${headCy - 6.0}, ${headCx - 1.6} ${headCy - 6.0}, ${headCx - 4.6} ${headCy - 1.8} C${headCx - 6.0} ${headCy + 0.2}, ${headCx - 5.4} ${headCy + 3.8}, ${headCx - 6.8} ${headCy + 5.6} Z" fill="${hair.main}"/>
      `;
    } else {
      // swept lush modern short crop
      hairFront = `
        <path d="M${headCx - 6.8} ${headCy + 6.0} C${headCx - 11.0} ${headCy + 1.8}, ${headCx - 11.2} ${headCy - 10.8}, ${headCx + 0.2} ${headCy - 13.0} C${headCx + 7.4} ${headCy - 13.8}, ${headCx + 10.6} ${headCy - 7.8}, ${headCx + 8.8} ${headCy - 3.4} C${headCx + 5.4} ${headCy - 6.4}, ${headCx - 1.2} ${headCy - 6.2}, ${headCx - 4.5} ${headCy - 2.2} C${headCx - 6.0} ${headCy - 0.2}, ${headCx - 5.4} ${headCy + 4.0}, ${headCx - 6.8} ${headCy + 6.0} Z" fill="${hair.main}"/>
        <path d="M${headCx - 4.4} ${headCy - 9.4} Q${headCx + 1.4} ${headCy - 11.8} ${headCx + 6.6} ${headCy - 8.4}" fill="${hair.highlight}" opacity="0.7"/>
      `;
    }

    const neckW = isFem ? 3.1 : 3.6;
    return `
      <g>
        <!-- Natural 3/4 neck aligned with upper spine -->
        <path d="M${neckX - neckW} ${headCy + 5.5} H${neckX + neckW} L${neckX + neckW + 1.8} ${headCy + 16.8} C${neckX + neckW + 1.8} ${headCy + 18.4}, ${neckX - neckW - 1.2} ${headCy + 18.4}, ${neckX - neckW - 1.2} ${headCy + 16.8} Z" fill="${skin.base}"/>
        <!-- Subtle curved jaw shadow on upper neck -->
        <path d="M${neckX - neckW} ${headCy + 6.0} H${neckX + neckW} V${headCy + 10.6} Q${neckX + 0.8} ${headCy + 12.6} ${neckX - neckW} ${headCy + 10.4} Z" fill="${skin.shadow}"/>
        <!-- Head & volumetric hair pivot smoothly around top of neck -->
        <g transform="rotate(${headTilt} ${neckX} ${headCy + 7.5})">
          ${hairBack}
          <!-- Sculpted 3/4 oval head facing right with gentle jaw/chin contour -->
          <path d="M${headCx + 0.4} ${headCy - 9.6} C${headCx + 6.4} ${headCy - 9.6}, ${headCx + 9.0} ${headCy - 4.6}, ${headCx + 8.6} ${headCy + 1.0} C${headCx + 8.2} ${headCy + 6.2}, ${headCx + 4.6} ${headCy + 9.4}, ${headCx + 0.8} ${headCy + 9.6} C${headCx - 3.8} ${headCy + 9.5}, ${headCx - 7.6} ${headCy + 6.0}, ${headCx - 8.0} ${headCy + 0.6} C${headCx - 8.4} ${headCy - 5.2}, ${headCx - 5.4} ${headCy - 9.6}, ${headCx + 0.4} ${headCy - 9.6} Z" fill="${skin.base}"/>
          <!-- Subtle ear on back-cheek -->
          <ellipse cx="${headCx - 6.4}" cy="${headCy + 1.2}" rx="1.9" ry="2.7" fill="${skin.base}"/>
          <path d="M${headCx - 6.6} ${headCy + 0.2} A1.1 1.6 0 0 1 ${headCx - 6.6} ${headCy + 2.4}" fill="${skin.shadow}"/>
          ${hairFront}
        </g>
      </g>
    `;
  };

  // True 3/4 Right-Facing Torso: chest centerline shifted right (+3.2), natural upper-back curve on left
  const renderTorso = () => {
    const collarY = -110.2;
    const shoulderY = -104.5;
    const chestY = -92.0;
    const waistY = -76.0;
    const hipY = -61.0;

    if (outfitStyle === 'jacket') {
      return `
        <g>
          <!-- Inner crew-neck tee shifted naturally forward-right for 3/4 chest perspective -->
          <path d="M-2.2 ${collarY} Q2.6 ${collarY + 2.8} 6.6 ${collarY + 0.4} L${frontHipX - 1.2} ${hipY + 0.6} H0.4 Z" fill="${p.shirtInner}"/>
          <!-- Broad near/left jacket body wrapping around shoulder blade & lumbar to hip -->
          <path d="M-4.6 ${collarY - 0.6} C-8.0 ${collarY + 0.4}, ${backShX + 0.8} ${shoulderY - 1.2}, ${backShX} ${shoulderY + 4.2} C${backShX - 0.4} ${chestY}, ${backWaistX} ${waistY + 1}, ${backHipX} ${hipY} C${backHipX + 4.2} ${hipY + 2.2}, -0.8 ${hipY + 2.2}, 2.4 ${hipY + 1.4} L1.4 ${collarY + 5.2} Z" fill="${p.topAccent}"/>
          <!-- Foreshortened far/right jacket lapel on chest edge -->
          <path d="M5.6 ${collarY} C8.0 ${collarY + 1.0}, ${frontShX - 0.2} ${shoulderY + 0.4}, ${frontShX} ${shoulderY + 4.4} C${frontShX + 0.6} ${chestY}, ${frontWaistX + 0.6} ${waistY + 1}, ${frontHipX} ${hipY} C${frontHipX - 1.6} ${hipY + 1.8}, 7.6 ${hipY + 1.8}, 6.2 ${hipY + 1.4} L5.8 ${collarY + 4.4} Z" fill="${p.topAccent}"/>
          <!-- Subtle inner lapel fold shadow -->
          <path d="M-2.2 ${collarY + 0.2} L1.4 ${collarY + 5.2} L2.4 ${hipY + 1.4} H-0.2 L-0.8 ${collarY + 5.2} Z" fill="${p.topAccentDeep}" opacity="0.36"/>
        </g>
      `;
    }
    if (outfitStyle === 'cardigan') {
      return `
        <g>
          <!-- Accent inner shirt shifted forward-right -->
          <path d="M-2.2 ${collarY} Q2.6 ${collarY + 2.8} 6.6 ${collarY + 0.4} L${frontHipX - 1.2} ${hipY + 0.6} H0.4 Z" fill="${p.topAccent}"/>
          <!-- Broad near/left cardigan body -->
          <path d="M-4.6 ${collarY - 0.6} C-8.0 ${collarY + 0.4}, ${backShX + 0.8} ${shoulderY - 1.2}, ${backShX} ${shoulderY + 4.2} C${backShX - 0.4} ${chestY}, ${backWaistX} ${waistY + 1}, ${backHipX - 0.4} ${hipY + 0.8} C${backHipX + 4.0} ${hipY + 2.6}, -0.8 ${hipY + 2.4}, 2.2 ${hipY + 1.6} L1.2 ${collarY + 5.6} Z" fill="${p.topNeutral}"/>
          <!-- Foreshortened far/right cardigan lapel -->
          <path d="M5.6 ${collarY} C8.0 ${collarY + 1.0}, ${frontShX - 0.2} ${shoulderY + 0.4}, ${frontShX} ${shoulderY + 4.4} C${frontShX + 0.6} ${chestY}, ${frontWaistX + 0.6} ${waistY + 1}, ${frontHipX + 0.3} ${hipY + 0.8} C${frontHipX - 1.4} ${hipY + 2.2}, 7.6 ${hipY + 2.0}, 6.2 ${hipY + 1.6} L5.8 ${collarY + 4.8} Z" fill="${p.topNeutral}"/>
          <path d="M-2.2 ${collarY + 0.2} L1.2 ${collarY + 5.6} L2.2 ${hipY + 1.6} H-0.4 L-1.0 ${collarY + 5.6} Z" fill="${p.topNeutralDeep}" opacity="0.5"/>
        </g>
      `;
    }
    // True 3/4 editorial pullover sweater: asymmetric right-shifted crewneck, back curve on left, chest fullness on right
    return `
      <g>
        <path d="M-4.6 ${collarY - 0.6} C-8.0 ${collarY + 0.4}, ${backShX + 0.8} ${shoulderY - 1.2}, ${backShX} ${shoulderY + 4.4} C${backShX - 0.4} ${chestY}, ${backWaistX} ${waistY + 1}, ${backHipX} ${hipY} Q0.5 ${hipY + 3.2} ${frontHipX} ${hipY} C${frontWaistX + 0.6} ${waistY + 1}, ${frontShX + 0.8} ${chestY}, ${frontShX} ${shoulderY + 4.4} C${frontShX - 0.6} ${shoulderY + 0.4}, 7.8 ${collarY + 0.8}, 4.8 ${collarY - 0.2} Q1.2 ${collarY + 4.6} -4.6 ${collarY - 0.6} Z" fill="${p.topAccent}"/>
        <!-- 3/4 crewneck collar shifted naturally toward right chest -->
        <path d="M-3.8 ${collarY - 0.2} Q1.6 ${collarY + 5.0} 5.4 ${collarY} Q1.6 ${collarY + 2.2} -3.8 ${collarY - 0.2} Z" fill="${p.shirtInner}"/>
        <!-- Subtle back-flank 3/4 depth shading -->
        <path d="M${backShX} ${shoulderY + 4.8} C${backShX - 0.2} ${chestY}, ${backWaistX} ${waistY + 1}, ${backHipX} ${hipY} L${backHipX + 3.4} ${hipY + 1.0} C${backWaistX + 3.0} ${waistY + 1}, ${backShX + 3.4} ${chestY}, ${backShX + 3.4} ${shoulderY + 4.8} Z" fill="${p.topAccentDeep}" opacity="0.28"/>
        <!-- Subtle ribbed knit bottom hem -->
        <path d="M${backHipX + 0.4} ${hipY - 2.6} Q0.5 ${hipY + 0.4} ${frontHipX - 0.4} ${hipY - 2.6} L${frontHipX} ${hipY} Q0.5 ${hipY + 3.2} ${backHipX} ${hipY} Z" fill="${p.topAccentDeep}" opacity="0.26"/>
      </g>
    `;
  };

  // True 3/4 Right-Facing Legs: Far leg (right, pantsB) slightly behind/further; Near leg (left, pantsF) in foreground!
  // Zero toe-into-heel overlap, natural 2-segment femur/knee/calf anatomy
  const legsContrapposto = () => `
    ${shoe(9.2, -1.6, true, 0, false)}
    ${shoe(-7.6, 0, false, 0, false)}
    <!-- Far/Right leg (darker, slightly forward-right in 3/4 ground plane) -->
    <path d="M-1.0 -63.0 H${frontHipX - 0.2} C11.4 -54.0, 12.0 -43.5, 11.8 -33.5 C11.8 -29.5, 11.8 -22.5, 11.6 -15.5 L11.4 -9.6 H5.8 C5.2 -16.5, 4.8 -24.5, 4.6 -32.0 C4.4 -37.5, 2.8 -44.5, 0.2 -50.5 Z" fill="${pantsB}"/>
    <rect x="5.6" y="-11.6" width="6.0" height="2.2" rx="0.9" fill="${pantsF}" opacity="0.3"/>
    <!-- Near/Left standing leg (brighter foreground leg rooted cleanly into 3/4 pelvis) -->
    <path d="M${backHipX} -63.0 H${frontHipX - 2.6} C7.2 -55.0, 3.2 -50.5, -1.8 -49.2 C-2.4 -42.5, -3.2 -36.5, -3.8 -31.5 C-4.2 -24.5, -4.6 -16.0, -4.8 -8.2 H-10.6 C-11.2 -15.5, -12.0 -22.8, -11.4 -29.8 C-11.2 -32.6, -11.4 -36.0, -11.8 -41.5 C-12.2 -49.2, ${backHipX - 0.8} -56.2, ${backHipX} -63.0 Z" fill="${pantsF}"/>
    <!-- Subtle knee articulation crease on near leg -->
    <path d="M-10.6 -32.6 C-8.4 -31.8, -6.2 -32.4, -4.4 -33.8 C-6.4 -31.2, -8.6 -30.8, -10.8 -31.6 Z" fill="${pantsB}" opacity="0.34"/>
    <rect x="-10.8" y="-10.4" width="6.2" height="2.3" rx="0.9" fill="${pantsB}" opacity="0.46"/>
  `;

  const legsBraced = () => `
    ${shoe(12.2, -1.6, true, 0, false)}
    ${shoe(-11.2, 0, false, 0, false)}
    <!-- Far/Right braced leg stepping forward-right toward UI -->
    <path d="M-1.0 -63.0 H${frontHipX} C12.6 -54.0, 14.0 -43.5, 14.6 -33.5 C14.8 -29.5, 14.8 -22.5, 14.6 -15.5 L14.4 -9.6 H8.8 C8.0 -16.5, 7.2 -24.5, 6.8 -32.0 C6.4 -37.5, 4.0 -44.5, 0.2 -50.5 Z" fill="${pantsB}"/>
    <rect x="8.6" y="-11.6" width="6.0" height="2.2" rx="0.9" fill="${pantsF}" opacity="0.3"/>
    <!-- Near/Left braced leg planted firmly back-left -->
    <path d="M${backHipX} -63.0 H${frontHipX - 2.4} C7.4 -55.0, 3.0 -50.8, -2.0 -49.5 C-3.6 -43.2, -5.0 -37.5, -6.2 -32.5 C-7.4 -25.2, -8.2 -16.5, -8.6 -8.2 H-14.4 C-14.8 -15.5, -15.0 -22.8, -14.0 -30.2 C-13.4 -33.6, -13.2 -37.2, -12.8 -42.5 C-12.4 -49.5, ${backHipX - 0.8} -56.5, ${backHipX} -63.0 Z" fill="${pantsF}"/>
    <path d="M-13.4 -33.2 C-11.0 -32.4, -8.6 -33.0, -6.8 -34.4 C-8.8 -31.8, -11.2 -31.4, -13.6 -32.2 Z" fill="${pantsB}" opacity="0.34"/>
    <rect x="-14.6" y="-10.4" width="6.2" height="2.3" rx="0.9" fill="${pantsB}" opacity="0.46"/>
  `;

  const legsWalking = () => `
    ${shoe(-16.6, -4.2, true, 16, true)}
    ${shoe(13.2, 0, false, 0, true)}
    <!-- Far/Trailing leg (push-off phase: angled thigh -> bent knee -> angled shin/calf) -->
    <path d="M${backHipX + 0.6} -63.0 H2.0 L-1.8 -49.0 C-3.6 -43.2, -5.2 -38.0, -6.6 -33.8 C-9.4 -26.5, -12.0 -18.5, -14.2 -10.4 L-19.6 -12.4 C-17.6 -19.8, -15.8 -26.5, -13.8 -33.2 C-13.2 -35.2, -13.2 -37.2, -12.6 -41.5 C-12.0 -48.8, ${backHipX} -56.2, ${backHipX + 0.6} -63.0 Z" fill="${pantsB}"/>
    <!-- Near/Leading striding leg (forward thigh -> bent front knee -> vertical shin with rear calf curve) -->
    <path d="M${backHipX} -63.0 H${frontHipX} C13.2 -54.0, 15.2 -43.8, 16.0 -33.8 C16.2 -30.5, 16.0 -23.5, 15.8 -15.8 L15.6 -8.2 H9.8 C8.8 -16.0, 7.8 -23.5, 7.6 -31.2 C7.4 -35.2, 5.2 -42.5, 1.0 -49.2 C-0.4 -51.4, -2.6 -52.6, -5.2 -53.2 C-8.8 -54.2, ${backHipX - 0.4} -58.2, ${backHipX} -63.0 Z" fill="${pantsF}"/>
    <path d="M8.2 -33.5 C10.6 -32.6, 13.0 -33.2, 14.8 -34.8 C12.8 -32.0, 10.4 -31.4, 8.0 -32.2 Z" fill="${pantsB}" opacity="0.35"/>
    <rect x="9.6" y="-10.4" width="6.2" height="2.3" rx="0.9" fill="${pantsB}" opacity="0.48"/>
  `;

  // Helper: subtle cast shadow directly under near-arm sleeve so foreground arm separates cleanly from torso (zero stroke)
  const nearArmCast = (d) => `<path d="${d}" fill="${outerDeep}" opacity="0.28"/>`;

  let body = '';
  // Unified 3/4 shoulder anchors:
  // Far/Right arm emerges from behind front-right chest edge (x = frontShX - 2.6)
  // Near/Left arm sits cleanly on foreground near shoulder (x = backShX + 4.4)
  const farShX = frontShX - 2.4;
  const nearShX = backShX + 4.2;

  switch (pose) {
    case 'standingInspect':
      body = `
        ${legsContrapposto()}
        <g>
          <!-- Far/Right arm (behind chest): bent cleanly up so hand rests naturally near chin -->
          <path d="M${farShX} -104.2 C${farShX + 6.8} -100.8, ${farShX + 10.8} -92.5, ${farShX + 10.4} -85.2 C${farShX + 10.0} -80.4, ${farShX + 4.4} -80.4, ${farShX + 2.8} -85.2 L${farShX - 2.0} -98.8 Z" fill="${outerDeep}"/>
          <path d="M${farShX + 10.2} -85.0 C${farShX + 10.0} -80.6, ${farShX + 4.4} -80.6, ${farShX + 3.4} -85.4 C${farShX + 1.8} -92.4, ${farShX - 0.6} -100.0, ${farShX - 3.6} -107.6 L${farShX + 0.8} -108.8 C${farShX + 4.6} -100.8, ${farShX + 8.8} -92.2, ${farShX + 10.2} -85.0 Z" fill="${outerDeep}"/>
          ${cuff(farShX - 1.4, -108.2, -18, 4.6, p.uiFrame)}
          ${hand(farShX - 2.8, -112.2, -108, skin.shadow)}
          ${headAndNeck(-0.8, -2)}
          ${renderTorso()}
          <!-- Near/Left arm (foreground): real human length hanging naturally down to hip/upper thigh -->
          ${nearArmCast(`M${nearShX + 2.2} -101.0 C${nearShX + 1.2} -90.0, ${nearShX + 0.8} -78.0, ${nearShX + 2.6} -66.5 L${nearShX + 4.6} -67.0 C${nearShX + 3.0} -78.2, ${nearShX + 3.4} -90.0, ${nearShX + 4.2} -100.5 Z`)}
          <path d="M${nearShX - 3.2} -103.5 C${nearShX - 6.8} -94.0, ${nearShX - 7.4} -82.5, ${nearShX - 5.2} -70.5 C${nearShX - 4.4} -66.0, ${nearShX - 3.2} -61.2, ${nearShX - 1.8} -57.8 L${nearShX + 3.0} -58.8 C${nearShX + 1.8} -63.0, ${nearShX + 1.0} -68.0, ${nearShX + 0.4} -73.0 C${nearShX - 0.4} -82.0, ${nearShX + 0.6} -92.0, ${nearShX + 2.4} -100.8 C${nearShX + 1.4} -104.0, ${nearShX - 1.8} -105.0, ${nearShX - 3.2} -103.5 Z" fill="${outerColor}"/>
          <path d="M${nearShX - 3.8} -78.2 C${nearShX - 2.2} -77.2, ${nearShX - 0.6} -77.4, ${nearShX + 0.6} -78.6 C${nearShX - 0.8} -76.2, ${nearShX - 2.6} -76.0, ${nearShX - 4.2} -77.2 Z" fill="${outerDeep}" opacity="0.38"/>
          ${cuff(nearShX + 0.6, -58.3, -12, 4.9, outerDeep)}
          ${hand(nearShX + 1.6, -53.8, 80, skin.base)}
        </g>
      `;
      break;

    case 'leaningConfused':
      body = `
        ${legsContrapposto()}
        <g transform="rotate(2.2 0 -61)">
          <!-- Far/Right arm (behind chest): gesturing forward-right palm-up -->
          <path d="M${farShX} -104.2 C${farShX + 6.4} -100.8, ${farShX + 10.6} -93.2, ${farShX + 18.2} -88.8 L${farShX + 15.8} -84.0 C${farShX + 7.6} -88.6, ${farShX + 3.4} -96.4, ${farShX - 2.0} -99.2 Z" fill="${outerDeep}"/>
          ${cuff(farShX + 17.0, -86.4, -60, 4.9, p.uiFrame)}
          ${hand(farShX + 21.0, -87.6, -28, skin.shadow)}
          ${headAndNeck(-0.8, 4)}
          ${renderTorso()}
          <!-- Near/Left arm (foreground): natural hand-on-hip pose (real elbow-to-waist-to-hip proportions) -->
          ${nearArmCast(`M${nearShX + 2.0} -100.5 C${nearShX + 0.6} -92.0, ${nearShX - 1.2} -85.0, ${nearShX + 1.8} -75.0 L${nearShX + 3.8} -76.0 C${nearShX + 1.2} -85.2, ${nearShX + 2.6} -92.0, ${nearShX + 4.0} -100.0 Z`)}
          <path d="M${nearShX - 3.0} -103.5 C${nearShX - 8.4} -95.0, ${nearShX - 10.8} -84.5, ${nearShX - 9.4} -78.2 C${nearShX - 8.0} -72.0, ${nearShX - 2.6} -66.8, ${nearShX + 2.6} -64.4 L${nearShX + 4.0} -69.0 C${nearShX - 0.2} -71.0, ${nearShX - 3.6} -74.8, ${nearShX - 4.0} -78.8 C${nearShX - 4.4} -84.2, ${nearShX - 1.8} -93.0, ${nearShX + 2.4} -100.8 C${nearShX + 1.4} -104.0, ${nearShX - 1.8} -105.0, ${nearShX - 3.0} -103.5 Z" fill="${outerColor}"/>
          ${cuff(nearShX + 3.3, -66.7, -72, 4.8, outerDeep)}
          ${hand(nearShX + 7.2, -65.6, 18, skin.base)}
        </g>
      `;
      break;

    case 'steppingBack':
      body = `
        ${legsBraced()}
        <g transform="rotate(-2.0 0 -61)">
          <!-- Far/Right arm (behind chest): raised gently forward-right in stop/caution gesture -->
          <path d="M${farShX} -104.2 C${farShX + 6.4} -101.2, ${farShX + 10.4} -97.0, ${farShX + 15.2} -96.8 C${farShX + 17.8} -96.6, ${farShX + 20.2} -99.4, ${farShX + 22.4} -103.0 L${farShX + 26.4} -100.6 C${farShX + 23.6} -95.8, ${farShX + 20.0} -91.6, ${farShX + 15.0} -91.6 C${farShX + 8.8} -91.6, ${farShX + 4.2} -96.0, ${farShX - 2.0} -99.2 Z" fill="${outerDeep}"/>
          ${cuff(farShX + 24.4, -101.8, 30, 4.8, p.uiFrame)}
          ${hand(farShX + 27.2, -105.4, -68, skin.shadow)}
          ${headAndNeck(-0.8, -2)}
          ${renderTorso()}
          <!-- Near/Left arm (foreground): full natural human arm length hanging along left side -->
          ${nearArmCast(`M${nearShX + 2.0} -100.8 C${nearShX + 0.6} -89.5, ${nearShX - 0.6} -77.5, ${nearShX - 1.2} -66.5 L${nearShX + 0.8} -66.8 C${nearShX + 1.4} -77.5, ${nearShX + 2.6} -89.5, ${nearShX + 4.0} -100.2 Z`)}
          <path d="M${nearShX - 3.2} -103.5 C${nearShX - 7.4} -93.8, ${nearShX - 8.6} -81.8, ${nearShX - 8.2} -69.5 L${nearShX - 7.2} -57.8 L${nearShX - 2.2} -58.2 L${nearShX - 2.6} -70.5 C${nearShX - 2.8} -81.0, ${nearShX - 0.8} -92.0, ${nearShX + 2.4} -100.8 C${nearShX + 1.4} -104.0, ${nearShX - 1.8} -105.0, ${nearShX - 3.2} -103.5 Z" fill="${outerColor}"/>
          <path d="M${nearShX - 7.2} -78.2 C${nearShX - 5.4} -77.2, ${nearShX - 3.8} -77.4, ${nearShX - 2.6} -78.6 C${nearShX - 4.0} -76.2, ${nearShX - 5.8} -76.0, ${nearShX - 7.4} -77.2 Z" fill="${outerDeep}" opacity="0.38"/>
          ${cuff(nearShX - 4.7, -58.0, 4, 5.0, outerDeep)}
          ${hand(nearShX - 4.4, -53.4, 94, skin.base)}
        </g>
      `;
      break;

    case 'holdingPhone':
      body = `
        ${legsContrapposto()}
        <g transform="rotate(1.2 0 -61)">
          <!-- Far/Right arm (behind chest): bent forward holding phone cleanly -->
          <path d="M${farShX} -104.2 C${farShX + 6.4} -98.4, ${farShX + 9.2} -90.8, ${farShX + 15.2} -88.2 L${farShX + 13.8} -83.4 C${farShX + 6.8} -86.2, ${farShX + 3.6} -94.8, ${farShX - 2.0} -99.2 Z" fill="${outerDeep}"/>
          ${cuff(farShX + 14.5, -85.8, -72, 4.9, p.uiFrame)}
          ${hand(farShX + 18.2, -86.8, -18, skin.shadow)}
          <g transform="translate(${farShX + 21.6}, -94.4) rotate(14)">
            <rect x="-4.4" y="-8" width="9" height="16" rx="2.4" fill="${p.uiFrame}"/>
            <rect x="-2.9" y="-5.8" width="6" height="11.6" rx="1.3" fill="${p.uiCardInner}"/>
          </g>
          ${headAndNeck(-0.8, 6)}
          ${renderTorso()}
          <!-- Near/Left arm (foreground): relaxed full-length arm resting smoothly down to hip -->
          ${nearArmCast(`M${nearShX + 2.2} -101.0 C${nearShX + 1.0} -90.0, ${nearShX + 0.6} -78.0, ${nearShX + 2.2} -66.5 L${nearShX + 4.2} -67.0 C${nearShX + 2.6} -78.2, ${nearShX + 3.2} -90.0, ${nearShX + 4.2} -100.5 Z`)}
          <path d="M${nearShX - 3.2} -103.5 C${nearShX - 6.8} -94.0, ${nearShX - 7.4} -82.5, ${nearShX - 5.2} -70.5 C${nearShX - 4.4} -66.0, ${nearShX - 3.2} -61.2, ${nearShX - 1.8} -57.8 L${nearShX + 3.0} -58.8 C${nearShX + 1.8} -63.0, ${nearShX + 1.0} -68.0, ${nearShX + 0.4} -73.0 C${nearShX - 0.4} -82.0, ${nearShX + 0.6} -92.0, ${nearShX + 2.4} -100.8 C${nearShX + 1.4} -104.0, ${nearShX - 1.8} -105.0, ${nearShX - 3.2} -103.5 Z" fill="${outerColor}"/>
          ${cuff(nearShX + 0.6, -58.3, -12, 4.9, outerDeep)}
          ${hand(nearShX + 1.6, -53.8, 80, skin.base)}
        </g>
      `;
      break;

    case 'reachingFix':
      body = `
        ${legsBraced()}
        <g transform="rotate(2.8 0 -61)">
          <!-- Far/Right arm (behind chest): extended forward reaching cleanly onto UI/server -->
          <path d="M${farShX} -104.2 C${farShX + 8.0} -101.2, ${farShX + 15.6} -99.6, ${farShX + 26.2} -101.4 L${farShX + 25.8} -96.2 C${farShX + 15.4} -94.4, ${farShX + 7.4} -95.8, ${farShX - 2.0} -99.2 Z" fill="${outerDeep}"/>
          ${cuff(farShX + 26.0, -98.8, 82, 5.1, p.uiFrame)}
          ${hand(farShX + 30.4, -99.0, -6, skin.shadow)}
          ${headAndNeck(-0.8, 4)}
          ${renderTorso()}
          <!-- Near/Left arm (foreground): full-length arm hanging naturally slightly back to counterbalance reach -->
          ${nearArmCast(`M${nearShX + 2.0} -100.8 C${nearShX + 0.4} -89.8, ${nearShX - 0.8} -78.0, ${nearShX - 0.8} -66.8 L${nearShX + 1.2} -67.2 C${nearShX + 1.4} -78.0, ${nearShX + 2.4} -89.8, ${nearShX + 4.0} -100.2 Z`)}
          <path d="M${nearShX - 3.2} -103.5 C${nearShX - 7.0} -93.8, ${nearShX - 8.2} -82.0, ${nearShX - 7.4} -70.0 L${nearShX - 5.6} -58.2 L${nearShX - 0.8} -59.0 L${nearShX - 1.8} -71.0 C${nearShX - 2.2} -81.2, ${nearShX - 0.4} -92.0, ${nearShX + 2.4} -100.8 C${nearShX + 1.4} -104.0, ${nearShX - 1.8} -105.0, ${nearShX - 3.2} -103.5 Z" fill="${outerColor}"/>
          ${cuff(nearShX - 3.2, -58.6, -8, 4.9, outerDeep)}
          ${hand(nearShX - 2.4, -54.0, 84, skin.base)}
        </g>
      `;
      break;

    case 'celebrating':
      body = `
        ${legsContrapposto()}
        <g>
          <!-- Far/Right arm (behind chest): lifted cheerfully high -->
          <path d="M${farShX} -104.2 C${farShX + 7.2} -108.0, ${farShX + 14.0} -117.0, ${farShX + 17.6} -127.0 L${farShX + 22.0} -125.0 C${farShX + 18.0} -112.6, ${farShX + 10.6} -102.4, ${farShX - 1.4} -98.8 Z" fill="${outerDeep}"/>
          ${cuff(farShX + 19.8, -126.0, 24, 4.9, p.uiFrame)}
          ${hand(farShX + 21.6, -130.4, -68, skin.shadow)}
          ${headAndNeck(-0.8, 0)}
          ${renderTorso()}
          <!-- Near/Left arm (foreground): confident hand resting naturally on hip -->
          ${nearArmCast(`M${nearShX + 2.0} -100.5 C${nearShX + 0.6} -92.0, ${nearShX - 1.2} -85.0, ${nearShX + 1.8} -75.0 L${nearShX + 3.8} -76.0 C${nearShX + 1.2} -85.2, ${nearShX + 2.6} -92.0, ${nearShX + 4.0} -100.0 Z`)}
          <path d="M${nearShX - 3.0} -103.5 C${nearShX - 8.4} -95.0, ${nearShX - 10.8} -84.5, ${nearShX - 9.4} -78.2 C${nearShX - 8.0} -72.0, ${nearShX - 2.6} -66.8, ${nearShX + 2.6} -64.4 L${nearShX + 4.0} -69.0 C${nearShX - 0.2} -71.0, ${nearShX - 3.6} -74.8, ${nearShX - 4.0} -78.8 C${nearShX - 4.4} -84.2, ${nearShX - 1.8} -93.0, ${nearShX + 2.4} -100.8 C${nearShX + 1.4} -104.0, ${nearShX - 1.8} -105.0, ${nearShX - 3.0} -103.5 Z" fill="${outerColor}"/>
          ${cuff(nearShX + 3.3, -66.7, -72, 4.8, outerDeep)}
          ${hand(nearShX + 7.2, -65.6, 18, skin.base)}
        </g>
      `;
      break;

    case 'walkingAway':
    default:
      body = `
        ${legsWalking()}
        <g transform="rotate(2.2 0 -61)">
          <!-- Far/Right arm (behind chest): swinging naturally forward in contralateral gait -->
          <path d="M${farShX} -104.2 C${farShX + 6.4} -96.5, ${farShX + 11.4} -86.5, ${farShX + 14.8} -73.8 L${farShX + 10.2} -72.2 C${farShX + 7.2} -84.0, ${farShX + 3.0} -93.8, ${farShX - 2.0} -99.2 Z" fill="${outerDeep}"/>
          ${cuff(farShX + 12.5, -73.0, -20, 4.9, p.uiFrame)}
          ${hand(farShX + 14.2, -68.6, 66, skin.shadow)}
          ${headAndNeck(-0.8, -3)}
          ${renderTorso()}
          <!-- Near/Left arm (foreground): full-length arm swinging naturally back in contralateral gait -->
          ${nearArmCast(`M${nearShX + 1.4} -100.2 C${nearShX - 0.6} -94.0, ${nearShX - 2.0} -89.0, ${nearShX - 2.6} -85.2 L${nearShX - 0.4} -85.0 C${nearShX + 0.4} -89.2, ${nearShX + 1.8} -94.2, ${nearShX + 3.2} -99.8 Z`)}
          <path d="M${nearShX - 3.2} -103.5 C${nearShX - 8.8} -94.0, ${nearShX - 13.0} -82.5, ${nearShX - 16.4} -68.8 L${nearShX - 11.6} -67.2 C${nearShX - 8.4} -80.0, ${nearShX - 4.2} -91.0, ${nearShX + 2.4} -100.8 C${nearShX + 1.4} -104.0, ${nearShX - 1.8} -105.0, ${nearShX - 3.2} -103.5 Z" fill="${outerColor}"/>
          ${cuff(nearShX - 14.0, -68.0, 18, 5.0, outerDeep)}
          ${hand(nearShX - 15.6, -63.6, 112, skin.base)}
        </g>
      `;
      break;
  }

  return `
    <g transform="translate(${x}, ${y}) scale(${sx}, ${scale})">
      ${body}
    </g>
  `;
}
