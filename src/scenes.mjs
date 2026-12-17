import {
  character,
  dotTrail,
  filledGlyph,
  flatBadge,
  flatCard,
  flatCloud,
  flatDoorway,
  flatGear,
  flatKey,
  flatLeaf,
  flatMagnifier,
  flatOpenBox,
  flatPadlock,
  flatPhone,
  flatPuzzleNotch,
  flatServerRack,
  flatShield,
  flatStopwatch,
  flatTrafficCone,
  flatTrashBin,
  flatWarningTriangle,
  flatWifiSlash,
  flatWrench,
} from './primitives.mjs';

export const SCENES = [
  // 1. 400 Bad Request -> Cracked / malformed request form card right beside gesturing character
  {
    slug: 'http-400',
    code: '400',
    group: '4xx',
    category: 'error',
    title: 'Permintaan Tidak Valid',
    subtitle: 'Format data yang dikirim belum sesuai. Periksa kembali isian kamu lalu coba lagi.',
    primaryCta: 'Periksa Input',
    secondaryCta: 'Kembali',
    render(p) {
      const cardInner = `
        <!-- Form field 1 -->
        <rect x="142" y="92" width="80" height="16" rx="4.5" fill="${p.uiCardInner}"/>
        <rect x="148" y="98" width="44" height="4" rx="2" fill="${p.uiMuted}"/>
        <!-- Form field 2 (malformed highlight) -->
        <rect x="142" y="114" width="80" height="22" rx="5" fill="${p.accentSoft}"/>
        <circle cx="152" cy="125" r="5" fill="${p.accent}"/>
        ${filledGlyph('cross', 152, 125, 6, p.badgeFg)}
        <rect x="162" y="121" width="42" height="4" rx="2" fill="${p.accent}"/>
        <rect x="162" y="128" width="28" height="3" rx="1.5" fill="${p.uiMuted}"/>
        <!-- Bottom action skeleton -->
        <rect x="142" y="144" width="38" height="11" rx="5.5" fill="${p.uiShadow}"/>
        <!-- Jagged flat fracture -->
        <path d="M174 140 L185 150 L177 161 L188 174 L193 174 L182 161 L190 150 L179 140 Z" fill="${p.uiCardInner}"/>
      `;
      const brokenChip = `
        <g transform="translate(226, 152) rotate(16)">
          <rect x="2" y="3" width="28" height="20" rx="5" fill="${p.accentSoft}"/>
          <rect x="0" y="0" width="28" height="20" rx="5" fill="${p.uiCard}"/>
          <rect x="5" y="5.5" width="16" height="3.5" rx="1.75" fill="${p.accent}"/>
          <rect x="5" y="11.5" width="11" height="3" rx="1.5" fill="${p.uiMuted}"/>
        </g>
      `;
      return `
        ${flatCard(130, 62, 104, 112, p, cardInner, { tilt: -3, headerBar: true })}
        ${brokenChip}
        ${flatBadge(232, 66, 18, 'excl', p)}
        ${character('leaningConfused', { x: 96, y: 206, skinIndex: 0, hairIndex: 0, hairStyle: 'swept', outfitStyle: 'jacket', pantsAlt: false, p })}
      `;
    },
  },

  // 2. 401 Unauthorized -> Character right next to modern locked login phone + detached key
  {
    slug: 'http-401',
    code: '401',
    group: '4xx',
    category: 'error',
    title: 'Sesi Berakhir',
    subtitle: 'Kamu perlu masuk ulang untuk melanjutkan aktivitas di halaman ini.',
    primaryCta: 'Masuk Kembali',
    secondaryCta: 'Nanti Saja',
    render(p) {
      const screen = `
        <!-- Avatar badge -->
        <circle cx="184" cy="108" r="15" fill="${p.accentSoft}"/>
        <circle cx="184" cy="103.5" r="5.5" fill="${p.accent}"/>
        <path d="M174 117.5 C174 111.5, 194 111.5, 194 117.5 Z" fill="${p.accent}"/>
        <!-- Username bar -->
        <rect x="162" y="129" width="44" height="4.5" rx="2.25" fill="${p.uiMuted}"/>
        <!-- Masked password field -->
        <rect x="158" y="139" width="52" height="14" rx="4.5" fill="${p.uiCard}"/>
        <circle cx="168" cy="146" r="2" fill="${p.uiFrame}"/>
        <circle cx="176" cy="146" r="2" fill="${p.uiFrame}"/>
        <circle cx="184" cy="146" r="2" fill="${p.uiFrame}"/>
        <circle cx="192" cy="146" r="2" fill="${p.uiFrame}"/>
        <circle cx="200" cy="146" r="2" fill="${p.uiFrame}"/>
        <!-- Sign-in CTA button -->
        <rect x="158" y="159" width="52" height="13" rx="6.5" fill="${p.accent}"/>
        <rect x="172" y="164" width="24" height="3" rx="1.5" fill="${p.badgeFg}" opacity="0.85"/>
      `;
      return `
        ${flatPhone(146, 64, 76, 130, p, screen)}
        ${flatPadlock(184, 70, 0.88, p)}
        ${dotTrail([[226, 114], [234, 120], [240, 128]], p.accent, 1.8)}
        ${flatKey(246, 146, 0.9, p, -28)}
        ${character('steppingBack', { x: 102, y: 206, skinIndex: 1, hairIndex: 1, hairStyle: 'shoulder', outfitStyle: 'cardigan', pantsAlt: false, p })}
      `;
    },
  },

  // 3. 403 Forbidden -> Character standing directly in front of layered security shield
  {
    slug: 'http-403',
    code: '403',
    group: '4xx',
    category: 'error',
    title: 'Akses Dibatasi',
    subtitle: 'Akun kamu belum memiliki izin untuk membuka halaman atau fitur ini.',
    primaryCta: 'Kembali',
    secondaryCta: 'Minta Akses',
    render(p) {
      return `
        ${flatShield(192, 62, 110, 126, p)}
        ${flatBadge(192, 122, 22, 'forbid', p)}
        ${character('steppingBack', { x: 102, y: 206, skinIndex: 2, hairIndex: 2, hairStyle: 'bun', outfitStyle: 'sweater', pantsAlt: true, p })}
      `;
    },
  },

  // 4. 404 Not Found -> Character inspecting realistic browser window with missing content (ZERO digits!)
  {
    slug: 'http-404',
    code: '404',
    group: '4xx',
    category: 'error',
    title: 'Halaman Tidak Ditemukan',
    subtitle: 'Konten yang kamu cari sudah dipindahkan, dihapus, atau alamatnya keliru.',
    primaryCta: 'Ke Beranda',
    secondaryCta: 'Muat Ulang',
    render(p) {
      const pageInner = `
        <!-- Heading & text lines -->
        <rect x="138" y="92" width="52" height="5.5" rx="2.75" fill="${p.uiFrame}" opacity="0.8"/>
        <rect x="138" y="103" width="38" height="4" rx="2" fill="${p.uiMuted}"/>
        <!-- Broken image placeholder card -->
        <rect x="138" y="114" width="44" height="34" rx="6" fill="${p.uiCardInner}"/>
        <circle cx="150" cy="125" r="3.5" fill="${p.accentSoft}"/>
        <path d="M142 144 L152 132 L160 140 L166 135 L178 144 Z" fill="${p.uiShadow}"/>
        <!-- Empty missing puzzle socket on right -->
        <rect x="188" y="114" width="34" height="34" rx="6" fill="${p.uiCardInner}"/>
        <rect x="138" y="156" width="66" height="4.5" rx="2.25" fill="${p.uiShadow}"/>
      `;
      return `
        ${flatLeaf(242, 66, 0.9, p, 22)}
        ${flatCard(126, 62, 108, 116, p, pageInner, { headerBar: true })}
        ${dotTrail([[204, 134], [213, 137], [221, 140]], p.accent, 1.6)}
        ${flatPuzzleNotch(227, 132, 26, p.accent, 16)}
        ${flatMagnifier(176, 136, 20, p)}
        ${character('standingInspect', { x: 96, y: 206, skinIndex: 0, hairIndex: 1, hairStyle: 'ponytail', outfitStyle: 'jacket', pantsAlt: false, p })}
      `;
    },
  },

  // 5. 408 Request Timeout -> Tight connection from phone-holding character to detailed stopwatch
  {
    slug: 'http-408',
    code: '408',
    group: '4xx',
    category: 'error',
    title: 'Waktu Permintaan Habis',
    subtitle: 'Koneksi terlalu lama merespons. Pastikan jaringan stabil lalu coba ulangi.',
    primaryCta: 'Coba Lagi',
    secondaryCta: 'Batal',
    render(p) {
      return `
        ${flatStopwatch(200, 126, 44, p)}
        ${dotTrail([[130, 118], [139, 120], [148, 122]], p.accent, 2)}
        ${character('holdingPhone', { x: 96, y: 206, skinIndex: 1, hairIndex: 0, hairStyle: 'swept', outfitStyle: 'cardigan', pantsAlt: false, p })}
      `;
    },
  },

  // 6. 409 Conflict -> Character reaching right onto two colliding versioned document cards
  {
    slug: 'http-409',
    code: '409',
    group: '4xx',
    category: 'error',
    title: 'Konflik Data Terdeteksi',
    subtitle: 'Ada perubahan terbaru dari sesi lain. Muat ulang data sebelum menyimpan.',
    primaryCta: 'Muat Ulang Data',
    secondaryCta: 'Batal',
    render(p) {
      const leftCard = flatCard(126, 72, 68, 86, p, `
        <circle cx="141" cy="102" r="5" fill="${p.accentSoft}"/>
        <rect x="150" y="99.5" width="32" height="4.5" rx="2.25" fill="${p.uiFrame}" opacity="0.75"/>
        <rect x="136" y="114" width="46" height="4" rx="2" fill="${p.uiMuted}"/>
        <rect x="136" y="124" width="46" height="22" rx="5" fill="${p.uiCardInner}"/>
        <rect x="142" y="130" width="26" height="3.5" rx="1.75" fill="${p.accent}"/>
        <rect x="142" y="137" width="34" height="3" rx="1.5" fill="${p.uiMuted}"/>
      `, { tilt: -7, offsetTint: false, headerBar: true });
      const rightCard = flatCard(184, 84, 68, 86, p, `
        <circle cx="199" cy="114" r="5" fill="${p.accent}"/>
        <rect x="208" y="111.5" width="32" height="4.5" rx="2.25" fill="${p.uiFrame}" opacity="0.75"/>
        <rect x="194" y="126" width="46" height="4" rx="2" fill="${p.uiMuted}"/>
        <rect x="194" y="136" width="46" height="22" rx="5" fill="${p.accentSoft}"/>
        <rect x="200" y="142" width="28" height="3.5" rx="1.75" fill="${p.accent}"/>
        <rect x="200" y="149" width="22" height="3" rx="1.5" fill="${p.uiMuted}"/>
      `, { tilt: 7, headerBar: true });
      return `
        ${leftCard}
        ${rightCard}
        ${flatBadge(188, 122, 17, 'excl', p)}
        ${character('reachingFix', { x: 94, y: 206, skinIndex: 2, hairIndex: 2, hairStyle: 'shoulder', outfitStyle: 'sweater', pantsAlt: true, p })}
      `;
    },
  },

  // 7. 422 Unprocessable Entity -> Character pointing onto structured validation form card
  {
    slug: 'http-422',
    code: '422',
    group: '4xx',
    category: 'error',
    title: 'Data Tidak Dapat Diproses',
    subtitle: 'Beberapa kolom masih keliru. Lengkapi bagian yang ditandai untuk lanjut.',
    primaryCta: 'Perbaiki Form',
    secondaryCta: 'Tutup',
    render(p) {
      const formInner = `
        <!-- Validated input row 1 -->
        <rect x="144" y="90" width="92" height="20" rx="5.5" fill="${p.uiCardInner}"/>
        <circle cx="155" cy="100" r="6" fill="${p.accentSoft}"/>
        ${filledGlyph('check', 155, 100, 7.5, p.accent)}
        <rect x="166" y="97.5" width="50" height="4.5" rx="2.25" fill="${p.uiMuted}"/>

        <!-- Validated input row 2 -->
        <rect x="144" y="115" width="92" height="20" rx="5.5" fill="${p.uiCardInner}"/>
        <circle cx="155" cy="125" r="6" fill="${p.accentSoft}"/>
        ${filledGlyph('check', 155, 125, 7.5, p.accent)}
        <rect x="166" y="122.5" width="42" height="4.5" rx="2.25" fill="${p.uiMuted}"/>

        <!-- Invalid highlighted field -->
        <rect x="144" y="140" width="92" height="24" rx="6.5" fill="${p.accentSoft}"/>
        <circle cx="156" cy="152" r="6.8" fill="${p.accent}"/>
        ${filledGlyph('cross', 156, 152, 8, p.badgeFg)}
        <rect x="168" y="147.5" width="54" height="4.5" rx="2.25" fill="${p.accent}"/>
        <rect x="168" y="154.5" width="34" height="3" rx="1.5" fill="${p.uiMuted}"/>
      `;
      return `
        ${flatCard(134, 62, 112, 114, p, formInner, { headerBar: true })}
        ${character('reachingFix', { x: 96, y: 206, skinIndex: 0, hairIndex: 1, hairStyle: 'bun', outfitStyle: 'jacket', pantsAlt: false, p })}
      `;
    },
  },

  // 8. 429 Too Many Requests -> Queued API request packets stopped behind realistic barrier bollard
  {
    slug: 'http-429',
    code: '429',
    group: '4xx',
    category: 'error',
    title: 'Terlalu Banyak Permintaan',
    subtitle: 'Aktivitas terlalu cepat. Tunggu beberapa saat sebelum mencoba lagi.',
    primaryCta: 'Tunggu Sebentar',
    secondaryCta: 'Kembali',
    render(p) {
      const queue = `
        <!-- Stacked queued request packet cards -->
        <g>
          <rect x="138" y="68" width="56" height="16" rx="5.5" fill="${p.uiCard}"/>
          <circle cx="147" cy="76" r="3" fill="${p.uiMuted}"/>
          <rect x="155" y="74" width="30" height="4" rx="2" fill="${p.uiMuted}"/>

          <rect x="150" y="88" width="56" height="16" rx="5.5" fill="${p.uiCard}"/>
          <circle cx="159" cy="96" r="3" fill="${p.accent}"/>
          <rect x="167" y="94" width="30" height="4" rx="2" fill="${p.uiMuted}"/>

          <rect x="162" y="108" width="56" height="16" rx="5.5" fill="${p.accentSoft}"/>
          <circle cx="171" cy="116" r="3" fill="${p.accent}"/>
          <rect x="179" y="114" width="30" height="4" rx="2" fill="${p.accent}"/>
        </g>
        <!-- Weighted barrier bollard post & base -->
        <rect x="184" y="198" width="30" height="7" rx="3.5" fill="${p.uiFrame}"/>
        <rect x="191" y="130" width="16" height="72" rx="6" fill="${p.uiFrame}"/>
        <rect x="195" y="136" width="8" height="58" rx="3" fill="${p.uiCard}" opacity="0.22"/>
        <!-- Barrier pivot housing -->
        <circle cx="199" cy="138" r="8" fill="${p.uiCard}"/>
        <circle cx="199" cy="138" r="4" fill="${p.accent}"/>
        <!-- Striped barrier arm -->
        <g transform="rotate(-8 199 138)">
          <rect x="142" y="130" width="116" height="15" rx="6" fill="${p.uiCard}"/>
          <path d="M156 130 L149 145 H160 L167 130 Z M180 130 L173 145 H184 L191 130 Z M204 130 L197 145 H208 L215 130 Z M228 130 L221 145 H232 L239 130 Z" fill="${p.accent}"/>
          <circle cx="199" cy="137.5" r="4.5" fill="${p.uiFrame}"/>
        </g>
      `;
      return `
        ${queue}
        ${flatBadge(242, 86, 19, 'clock', p)}
        ${character('steppingBack', { x: 98, y: 206, skinIndex: 1, hairIndex: 0, hairStyle: 'swept', outfitStyle: 'sweater', pantsAlt: true, p })}
      `;
    },
  },

  // 9. 500 Internal Server Error -> Realistic server cabinet + dual interlocking gears + diagnostic alert
  {
    slug: 'http-500',
    code: '500',
    group: '5xx',
    category: 'error',
    title: 'Terjadi Kesalahan Server',
    subtitle: 'Sistem kami sedang mengalami kendala teknis. Tim kami sedang menanganinya.',
    primaryCta: 'Coba Lagi',
    secondaryCta: 'Laporkan',
    render(p) {
      // Compact floating telemetry/alert chip above cabinet
      const statusChip = `
        <g>
          <rect x="150" y="64" width="60" height="22" rx="7" fill="${p.uiCard}"/>
          <circle cx="160" cy="75" r="3.2" fill="${p.accent}"/>
          <path d="M168 78 L173 72 L177 77 L183 69 L188 76 L194 73 L200 78 L194 76 L188 79 L183 73 L177 80 L173 75 Z" fill="${p.accent}"/>
          <rect x="168" y="74" width="34" height="2.4" rx="1.2" fill="${p.uiShadow}" opacity="0.5"/>
        </g>
      `;
      return `
        ${statusChip}
        ${dotTrail([[180, 90], [180, 96]], p.accent, 1.7)}
        ${flatServerRack(140, 102, p, 3, { w: 92, activeTier: 1 })}
        ${flatGear(242, 166, 15, p)}
        ${flatGear(224, 188, 9.5, p)}
        ${flatBadge(234, 96, 18, 'excl', p)}
        ${character('reachingFix', { x: 98, y: 206, skinIndex: 2, hairIndex: 2, hairStyle: 'ponytail', outfitStyle: 'cardigan', pantsAlt: false, p })}
      `;
    },
  },

  // 10. 502 Bad Gateway -> Dual realistic server cabinets connected by broken gateway route
  {
    slug: 'http-502',
    code: '502',
    group: '5xx',
    category: 'error',
    title: 'Koneksi Gateway Bermasalah',
    subtitle: 'Server tidak menerima respons yang valid dari layanan utama.',
    primaryCta: 'Muat Ulang',
    secondaryCta: 'Kembali',
    render(p) {
      return `
        ${flatServerRack(124, 122, p, 2, { w: 66, activeTier: 0 })}
        ${flatServerRack(208, 122, p, 2, { w: 66, activeTier: 1 })}
        ${dotTrail([[157, 114], [157, 102], [166, 94], [176, 94]], p.uiFrame, 2)}
        ${dotTrail([[241, 114], [241, 102], [232, 94], [222, 94]], p.accent, 2)}
        ${flatBadge(199, 94, 17, 'excl', p)}
        ${character('leaningConfused', { x: 88, y: 206, skinIndex: 0, hairIndex: 1, hairStyle: 'swept', outfitStyle: 'jacket', pantsAlt: true, p })}
      `;
    },
  },

  // 11. 503 Service Unavailable -> Realistic server cabinet + machined gear + wrench + 2-stripe cone
  {
    slug: 'http-503',
    code: '503',
    group: '5xx',
    category: 'error',
    title: 'Layanan Sedang Pemeliharaan',
    subtitle: 'Server sementara tidak tersedia karena perawatan atau beban tinggi.',
    primaryCta: 'Coba Nanti',
    secondaryCta: 'Cek Status',
    render(p) {
      return `
        ${flatServerRack(138, 96, p, 3, { w: 88, activeTier: 0 })}
        ${flatGear(232, 86, 16, p)}
        ${flatWrench(142, 190, 0.9, p, -35)}
        ${flatTrafficCone(242, 202, p)}
        ${character('reachingFix', { x: 96, y: 206, skinIndex: 1, hairIndex: 0, hairStyle: 'bun', outfitStyle: 'sweater', pantsAlt: false, p })}
      `;
    },
  },

  // 12. 504 Gateway Timeout -> Close-up hand-phone connected to realistic server cabinet via clock
  {
    slug: 'http-504',
    code: '504',
    group: '5xx',
    category: 'error',
    title: 'Gateway Tidak Merespons',
    subtitle: 'Server membutuhkan waktu terlalu lama untuk menyelesaikan permintaanmu.',
    primaryCta: 'Coba Lagi',
    secondaryCta: 'Kembali',
    render(p) {
      return `
        ${flatServerRack(182, 80, p, 3, { w: 88, activeTier: 1 })}
        ${dotTrail([[130, 120], [139, 114], [148, 108]], p.accent, 2)}
        ${flatBadge(164, 98, 19, 'clock', p)}
        ${character('closeupHandPhone', { x: 94, y: 212, skinIndex: 2, p })}
      `;
    },
  },

  // 13. Net Offline -> Character beside disconnected modern phone & layered cloud
  {
    slug: 'net-offline',
    code: 'OFFLINE',
    group: '5xx',
    category: 'error',
    title: 'Tidak Ada Koneksi Internet',
    subtitle: 'Periksa Wi-Fi atau paket data selulermu, lalu coba muat ulang halaman.',
    primaryCta: 'Coba Lagi',
    secondaryCta: 'Pengaturan',
    render(p) {
      const screen = `
        <circle cx="188" cy="136" r="22" fill="${p.accentSoft}"/>
        ${flatWifiSlash(188, 136, 16, p)}
        <rect x="170" y="166" width="36" height="4.5" rx="2.25" fill="${p.uiMuted}"/>
        <rect x="166" y="177" width="44" height="12" rx="6" fill="${p.accent}"/>
        <rect x="178" y="181.5" width="20" height="3" rx="1.5" fill="${p.badgeFg}" opacity="0.85"/>
      `;
      return `
        ${flatCloud(136, 40, 0.85, p)}
        ${dotTrail([[178, 80], [178, 88]], p.accent, 1.9)}
        ${flatPhone(154, 94, 68, 112, p, screen)}
        ${character('holdingPhone', { x: 102, y: 206, skinIndex: 0, hairIndex: 2, hairStyle: 'shoulder', outfitStyle: 'jacket', pantsAlt: true, p })}
      `;
    },
  },

  // 14. Question / Confirmation -> Character right beside modern confirmation dialog card
  {
    slug: 'action-question',
    code: 'QUESTION',
    group: 'action',
    category: 'info',
    title: 'Yakin Ingin Melanjutkan?',
    subtitle: 'Pastikan pilihan kamu sudah sesuai sebelum perubahan diterapkan.',
    primaryCta: 'Ya, Lanjutkan',
    secondaryCta: 'Batal',
    render(p) {
      const dialogInner = `
        <!-- Dialog title & body skeleton -->
        <rect x="144" y="106" width="66" height="5.5" rx="2.75" fill="${p.uiFrame}" opacity="0.85"/>
        <rect x="144" y="118" width="76" height="4" rx="2" fill="${p.uiMuted}"/>
        <rect x="144" y="126" width="54" height="4" rx="2" fill="${p.uiShadow}"/>
        <!-- Primary & secondary modal buttons -->
        <rect x="144" y="139" width="44" height="15" rx="7.5" fill="${p.accent}"/>
        <rect x="155" y="145" width="22" height="3" rx="1.5" fill="${p.badgeFg}" opacity="0.9"/>
        <rect x="193" y="139" width="32" height="15" rx="7.5" fill="${p.uiCardInner}"/>
        <rect x="201" y="145" width="16" height="3" rx="1.5" fill="${p.uiMuted}"/>
      `;
      return `
        ${flatCard(130, 76, 108, 92, p, dialogInner, { headerBar: true })}
        ${flatBadge(232, 74, 21, 'quest', p)}
        ${character('standingInspect', { x: 98, y: 206, skinIndex: 1, hairIndex: 1, hairStyle: 'shoulder', outfitStyle: 'cardigan', pantsAlt: false, p })}
      `;
    },
  },

  // 15. Correct / Verified -> Character celebrating closely beside verification checklist card
  {
    slug: 'state-correct',
    code: 'CORRECT',
    group: 'state',
    category: 'success',
    title: 'Data Sudah Tepat',
    subtitle: 'Informasi berhasil diverifikasi dan sesuai dengan ketentuan yang berlaku.',
    primaryCta: 'Lanjutkan',
    secondaryCta: null,
    render(p) {
      const verifyInner = `
        <!-- Verified item card 1 -->
        <rect x="140" y="96" width="88" height="28" rx="7" fill="${p.uiCardInner}"/>
        <circle cx="154" cy="110" r="8" fill="${p.accentSoft}"/>
        ${filledGlyph('check', 154, 110, 9.5, p.accent)}
        <rect x="168" y="104.5" width="48" height="4.5" rx="2.25" fill="${p.uiFrame}" opacity="0.85"/>
        <rect x="168" y="113" width="34" height="3.5" rx="1.75" fill="${p.uiMuted}"/>

        <!-- Verified item card 2 -->
        <rect x="140" y="132" width="88" height="28" rx="7" fill="${p.uiCardInner}"/>
        <circle cx="154" cy="146" r="8" fill="${p.accentSoft}"/>
        ${filledGlyph('check', 154, 146, 9.5, p.accent)}
        <rect x="168" y="140.5" width="44" height="4.5" rx="2.25" fill="${p.uiFrame}" opacity="0.85"/>
        <rect x="168" y="149" width="30" height="3.5" rx="1.75" fill="${p.uiMuted}"/>
      `;
      return `
        ${flatCard(130, 72, 108, 102, p, verifyInner, { accentStrip: true })}
        ${flatBadge(234, 74, 20, 'check', p)}
        ${character('celebrating', { x: 96, y: 206, skinIndex: 2, hairIndex: 0, hairStyle: 'swept', outfitStyle: 'jacket', pantsAlt: false, p })}
      `;
    },
  },

  // 16. Success -> Character celebrating closely beside realistic confirmation receipt card
  {
    slug: 'state-success',
    code: 'SUCCESS',
    group: 'state',
    category: 'success',
    title: 'Berhasil Disimpan!',
    subtitle: 'Semua proses telah selesai dijalankan tanpa kendala.',
    primaryCta: 'Selesai',
    secondaryCta: null,
    render(p) {
      const inner = `
        <!-- Soft halo behind emblem -->
        <circle cx="184" cy="96" r="29" fill="${p.accentSoft}" opacity="0.65"/>
        <!-- Title & subtitle bars -->
        <rect x="154" y="132" width="60" height="5.5" rx="2.75" fill="${p.uiFrame}" opacity="0.85"/>
        <rect x="164" y="143" width="40" height="4" rx="2" fill="${p.uiMuted}"/>
        <!-- Primary CTA button bar -->
        <rect x="154" y="155" width="60" height="13" rx="6.5" fill="${p.accent}"/>
        <rect x="171" y="160" width="26" height="3" rx="1.5" fill="${p.badgeFg}" opacity="0.9"/>
      `;
      const confetti = `
        <circle cx="138" cy="60" r="3.8" fill="${p.accent}"/>
        <rect x="236" y="64" width="9" height="9" rx="2.5" fill="${p.accentSoft}" transform="rotate(20 240 68)"/>
        <rect x="246" y="106" width="10" height="4" rx="2" fill="${p.accent}" transform="rotate(-24 251 108)"/>
        <circle cx="248" cy="134" r="3.6" fill="${p.accentSoft}"/>
        <rect x="128" y="162" width="7.5" height="7.5" rx="2" fill="${p.accentSoft}" transform="rotate(-15 131 165)"/>
      `;
      return `
        ${confetti}
        ${flatCard(132, 74, 104, 104, p, inner)}
        ${flatBadge(184, 96, 22, 'check', p)}
        ${character('celebrating', { x: 96, y: 206, skinIndex: 0, hairIndex: 2, hairStyle: 'ponytail', outfitStyle: 'cardigan', pantsAlt: true, p })}
      `;
    },
  },

  // 17. Logout -> Character halfway across doorway threshold, stepping naturally through the open door
  {
    slug: 'action-logout',
    code: 'LOGOUT',
    group: 'action',
    category: 'warning',
    title: 'Keluar dari Akun?',
    subtitle: 'Kamu perlu masuk kembali nanti untuk mengakses data dan riwayat akunmu.',
    primaryCta: 'Ya, Keluar',
    secondaryCta: 'Tetap Masuk',
    render(p) {
      return `
        ${flatDoorway(114, 54, 86, 152, p, { swingOut: true })}
        ${flatBadge(157, 46, 17, 'arrowExit', p)}
        ${character('walkingAway', { x: 118, y: 206, skinIndex: 1, hairIndex: 0, hairStyle: 'swept', outfitStyle: 'jacket', pantsAlt: false, p })}
      `;
    },
  },

  // 18. Back / Return -> Tight composition with character stepping back from realistic draft editor card
  {
    slug: 'action-back',
    code: 'BACK',
    group: 'action',
    category: 'warning',
    title: 'Kembali ke Halaman Sebelumnya?',
    subtitle: 'Perubahan yang belum disimpan di halaman ini akan dibatalkan.',
    primaryCta: 'Ya, Kembali',
    secondaryCta: 'Lanjut Edit',
    render(p) {
      const draftInner = `
        <!-- Draft document title & text -->
        <rect x="160" y="100" width="54" height="5" rx="2.5" fill="${p.uiFrame}" opacity="0.85"/>
        <rect x="160" y="110" width="64" height="3.8" rx="1.9" fill="${p.uiMuted}"/>
        <rect x="160" y="118" width="44" height="3.8" rx="1.9" fill="${p.uiShadow}"/>
        <!-- Unsaved media preview block -->
        <rect x="160" y="128" width="64" height="32" rx="6" fill="${p.accentSoft}"/>
        <circle cx="173" cy="139" r="3.5" fill="${p.accent}"/>
        <path d="M166 155 L178 143 L187 151 L195 145 L218 155 Z" fill="${p.accent}" opacity="0.45"/>
      `;
      return `
        ${flatCard(148, 70, 88, 102, p, draftInner, { headerBar: true })}
        ${flatBadge(152, 74, 20, 'arrowBack', p)}
        ${character('walkingAway', { x: 112, y: 206, flip: true, skinIndex: 2, hairIndex: 1, hairStyle: 'bun', outfitStyle: 'sweater', pantsAlt: true, p })}
      `;
    },
  },

  // 19. Warning -> Character facing realistic warning dialog card with high-contrast triangle
  {
    slug: 'state-warning',
    code: 'WARNING',
    group: 'state',
    category: 'warning',
    title: 'Perhatian Diperlukan',
    subtitle: 'Tindakan ini berdampak pada pengaturan aktif. Pastikan kamu sudah meninjaunya.',
    primaryCta: 'Saya Mengerti',
    secondaryCta: 'Batal',
    render(p) {
      const warnInner = `
        <rect x="156" y="148" width="66" height="5" rx="2.5" fill="${p.uiFrame}" opacity="0.8"/>
        <rect x="166" y="158" width="46" height="4" rx="2" fill="${p.uiMuted}"/>
      `;
      return `
        ${flatCard(132, 68, 114, 106, p, warnInner, { accentStrip: true })}
        ${flatWarningTriangle(189, 112, 31, p)}
        ${character('steppingBack', { x: 98, y: 206, skinIndex: 0, hairIndex: 2, hairStyle: 'shoulder', outfitStyle: 'cardigan', pantsAlt: false, p })}
      `;
    },
  },

  // 20. Delete Confirmation -> Character tightly beside realistic ribbed trash bin & folded-corner document
  {
    slug: 'action-delete',
    code: 'DELETE',
    group: 'action',
    category: 'error',
    title: 'Hapus Item Ini?',
    subtitle: 'Data yang sudah dihapus tidak dapat dikembalikan lagi setelah dikonfirmasi.',
    primaryCta: 'Hapus Permanen',
    secondaryCta: 'Batal',
    render(p) {
      const fallingDoc = `
        <g transform="translate(152, 58) rotate(13 28 34)">
          <!-- Offset tint -->
          <path d="M6 7 H42 L56 21 V68 C56 71.5, 53.5 74, 50 74 H12 C8.5 74, 6 71.5, 6 68 Z" fill="${p.accentSoft}"/>
          <!-- Page body with dog-ear corner -->
          <path d="M0 6 C0 2.5, 2.5 0, 6 0 H38 L52 14 V62 C52 65.5, 49.5 68, 46 68 H6 C2.5 68, 0 65.5, 0 62 Z" fill="${p.uiCard}"/>
          <!-- Folded dog-ear flap -->
          <path d="M38 0 V10 C38 12.2, 39.8 14, 42 14 H52 Z" fill="${p.uiShadow}"/>
          <!-- Document lines -->
          <rect x="10" y="18" width="24" height="5" rx="2.5" fill="${p.uiFrame}" opacity="0.8"/>
          <rect x="10" y="29" width="32" height="4" rx="2" fill="${p.uiMuted}"/>
          <rect x="10" y="38" width="28" height="4" rx="2" fill="${p.uiShadow}"/>
          <rect x="10" y="48" width="32" height="10" rx="4" fill="${p.accentSoft}"/>
        </g>
      `;
      return `
        ${fallingDoc}
        ${flatTrashBin(174, 144, p)}
        ${flatBadge(228, 82, 18, 'cross', p)}
        ${character('walkingAway', { x: 108, y: 206, skinIndex: 1, hairIndex: 0, hairStyle: 'ponytail', outfitStyle: 'jacket', pantsAlt: true, p })}
      `;
    },
  },

  // 21. Empty State -> Character closely inspecting realistic isometric open box & floating ghost card
  {
    slug: 'state-empty',
    code: 'EMPTY',
    group: 'state',
    category: 'warning',
    title: 'Belum Ada Data',
    subtitle: 'Daftar ini masih kosong. Tambahkan item baru atau ubah kata kunci pencarian.',
    primaryCta: 'Tambah Data',
    secondaryCta: 'Tutup',
    render(p) {
      const ghostCard = flatCard(150, 60, 70, 48, p, `
        <circle cx="164" cy="78" r="6" fill="${p.uiCardInner}" opacity="0.85"/>
        <rect x="175" y="74" width="34" height="4.5" rx="2.25" fill="${p.uiMuted}"/>
        <rect x="175" y="82.5" width="22" height="3.5" rx="1.75" fill="${p.uiShadow}"/>
        <rect x="158" y="92" width="52" height="6" rx="3" fill="${p.uiCardInner}" opacity="0.65"/>
      `, { offsetTint: false, tilt: -6, cardColor: p.accentSoft });
      return `
        ${flatLeaf(234, 72, 0.85, p, 24)}
        ${ghostCard}
        ${dotTrail([[188, 134], [192, 124], [196, 114]], p.uiMuted, 1.8)}
        ${flatOpenBox(144, 138, p)}
        ${character('standingInspect', { x: 102, y: 206, skinIndex: 2, hairIndex: 1, hairStyle: 'swept', outfitStyle: 'sweater', pantsAlt: false, p })}
      `;
    },
  },

  // 22. App Update Available -> Character celebrating closely beside modern update smartphone
  {
    slug: 'app-update',
    code: 'UPDATE',
    group: 'state',
    category: 'info',
    title: 'Pembaruan Tersedia',
    subtitle: 'Versi terbaru menghadirkan peningkatan performa dan perbaikan stabilitas.',
    primaryCta: 'Perbarui Sekarang',
    secondaryCta: 'Nanti Saja',
    render(p) {
      const screen = `
        <!-- App icon tile halo -->
        <rect x="166" y="90" width="40" height="40" rx="11" fill="${p.accentSoft}"/>
        <!-- Progress bar track & fill -->
        <rect x="160" y="140" width="52" height="8" rx="4" fill="${p.uiCard}"/>
        <rect x="160" y="140" width="36" height="8" rx="4" fill="${p.accent}"/>
        <rect x="163" y="142" width="22" height="2" rx="1" fill="${p.badgeFg}" opacity="0.35"/>
        <!-- Version detail bar -->
        <rect x="168" y="155" width="36" height="4" rx="2" fill="${p.uiMuted}"/>
        <!-- Update CTA button -->
        <rect x="162" y="166" width="48" height="12" rx="6" fill="${p.accent}"/>
        <rect x="174" y="170.5" width="24" height="3" rx="1.5" fill="${p.badgeFg}" opacity="0.9"/>
      `;
      return `
        ${flatPhone(150, 68, 72, 126, p, screen)}
        ${flatBadge(186, 110, 17, 'arrowUp', p)}
        ${character('celebrating', { x: 104, y: 206, skinIndex: 0, hairIndex: 2, hairStyle: 'bun', outfitStyle: 'cardigan', pantsAlt: true, p })}
      `;
    },
  },
];
